/* ==========================================================================
   MewLog — Cat Personality Test Application Controller
   Views: cover | quiz | revealing | result | match | cats | catDetail
   ========================================================================== */

(function () {
  const DATA = window.MEWLOG_DATA;
  const ART = window.MEWLOG_ART;
  const POSTER = window.MEWLOG_POSTER;

  const STORAGE_KEY = 'mewlog_butter_hatch_v2';
  const LEGACY_KEY = 'mewlog_butter_hatch_v1';
  const LETTERS = ['A', 'B', 'C', 'D'];
  const CHAPTER_PLATE_COLORS = ['straw', 'sage', 'dusk', 'clay'];

  const state = {
    view: 'cover',          // 'cover' | 'quiz' | 'revealing' | 'result' | 'match' | 'cats' | 'catDetail'
    draftQ: 0,              // 0..19 in-progress quiz index
    draftAnswers: {},       // in-progress answers (never wipes lastResult until finished!)
    lastResult: null,       // completed evaluated result
    nickname: '',           // optional poster signature
    activeCategory: '全部',
    inspectCatId: null,
    sharedMeta: null,       // { catId, match, nick } when opened via shared link
    // Dual-cat chemistry state
    matchCatA: 'ragdoll',
    matchCatB: 'orange',
    pickingSlot: null,      // null | 'A' | 'B'
    // Poster modal state
    posterOpen: false,
    posterMode: 'single',   // 'single' | 'match'
    posterPayload: null,
    posterUrl: null,
    isAdvancing: false
  };

  let toastTimer = null;
  let revealTimer = null;
  let nickDebounceTimer = null;

  /* ------------------------------------------------------------------------
     Persistence & Shared URL Parsing (#cat=ragdoll&m=92&n=...)
     ------------------------------------------------------------------------ */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          state.draftAnswers = parsed.draftAnswers || {};
          state.draftQ = typeof parsed.draftQ === 'number' ? parsed.draftQ : 0;
          state.nickname = typeof parsed.nickname === 'string' ? parsed.nickname : '';
          if (parsed.completedAnswers && Object.keys(parsed.completedAnswers).length === DATA.QUESTIONS.length) {
            state.lastResult = DATA.evaluateAnswers(parsed.completedAnswers);
            state.completedAnswers = parsed.completedAnswers;
          }
        }
      } else {
        // Migrate cleanly from v1 if present
        const oldRaw = localStorage.getItem(LEGACY_KEY);
        if (oldRaw) {
          const old = JSON.parse(oldRaw);
          if (old && old.answers && Object.keys(old.answers).length === DATA.QUESTIONS.length) {
            state.completedAnswers = old.answers;
            state.lastResult = DATA.evaluateAnswers(old.answers);
          } else if (old && old.answers) {
            state.draftAnswers = old.answers;
            state.draftQ = old.currentQ || 0;
          }
        }
      }
    } catch (e) {}

    if (state.lastResult) {
      state.matchCatA = state.lastResult.cat.id;
      state.matchCatB = state.lastResult.cat.bestMatchId;
    }

    applyHashRoute();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        draftAnswers: state.draftAnswers,
        draftQ: state.draftQ,
        completedAnswers: state.completedAnswers || null,
        nickname: state.nickname
      }));
    } catch (e) {}
  }

  function applyHashRoute() {
    const hash = window.location.hash || '';
    if (!hash || !hash.startsWith('#cat=')) return;
    const params = new URLSearchParams(hash.slice(1));
    const catId = (params.get('cat') || '').toLowerCase();
    const target = DATA.CATS.find((c) => c.id === catId);
    if (target) {
      const m = Number(params.get('m'));
      const nick = (params.get('n') || '').trim().slice(0, 12);
      state.inspectCatId = target.id;
      state.sharedMeta = (m >= 60 && m <= 100) ? { catId: target.id, match: m, nick } : null;
      state.view = 'catDetail';
    }
  }

  function clearHash() {
    state.sharedMeta = null;
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  function draftCount() {
    return Object.keys(state.draftAnswers).length;
  }

  function showToast(message) {
    const el = document.getElementById('bh-toast');
    if (!el) return;
    el.textContent = message;
    el.classList.toggle('is-top', state.posterOpen);
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 2200);
  }

  function hideToast() {
    const el = document.getElementById('bh-toast');
    if (!el) return;
    clearTimeout(toastTimer);
    el.classList.remove('is-visible');
  }

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* ------------------------------------------------------------------------
     Quiz & Navigation Actions
     ------------------------------------------------------------------------ */
  function startNewQuiz() {
    // Only clears draftAnswers; preserves state.lastResult until new 20 Qs finish!
    state.draftAnswers = {};
    state.draftQ = 0;
    state.view = 'quiz';
    saveState();
    clearHash();
    render();
    scrollTop();
  }

  function continueOrStartQuiz() {
    const count = draftCount();
    if (count > 0 && count < DATA.QUESTIONS.length) {
      const firstUnanswered = DATA.QUESTIONS.findIndex((q) => typeof state.draftAnswers[q.id] !== 'number');
      state.draftQ = firstUnanswered >= 0 ? firstUnanswered : 0;
      state.view = 'quiz';
      clearHash();
      render();
      scrollTop();
    } else {
      startNewQuiz();
    }
  }

  function selectOption(questionId, optionIndex) {
    if (state.isAdvancing) return;
    state.draftAnswers[questionId] = optionIndex;
    saveState();
    render();

    state.isAdvancing = true;
    setTimeout(() => {
      state.isAdvancing = false;
      if (state.draftQ < DATA.QUESTIONS.length - 1) {
        state.draftQ += 1;
        saveState();
        render();
        scrollTop();
      } else {
        finishQuizWithRitual();
      }
    }, 200);
  }

  function finishQuizWithRitual() {
    const completed = Object.assign({}, state.draftAnswers);
    state.completedAnswers = completed;
    state.lastResult = DATA.evaluateAnswers(completed);
    state.matchCatA = state.lastResult.cat.id;
    state.matchCatB = state.lastResult.cat.bestMatchId;
    state.draftAnswers = {};
    state.draftQ = 0;
    saveState();

    // 1.15s hand-bound reveal ritual
    state.view = 'revealing';
    render();
    scrollTop();

    clearTimeout(revealTimer);
    revealTimer = setTimeout(() => {
      state.view = 'result';
      render();
      scrollTop();
    }, 1150);
  }

  function prevQuestion() {
    if (state.draftQ > 0) {
      state.draftQ -= 1;
      saveState();
      render();
    } else {
      state.view = 'cover';
      render();
    }
  }

  function nextQuestion() {
    const q = DATA.QUESTIONS[state.draftQ];
    if (typeof state.draftAnswers[q.id] !== 'number') return;
    if (state.draftQ < DATA.QUESTIONS.length - 1) {
      state.draftQ += 1;
      saveState();
      render();
      scrollTop();
    } else {
      finishQuizWithRitual();
    }
  }

  function openCatDetail(catId) {
    state.sharedMeta = null;
    state.inspectCatId = catId;
    state.view = 'catDetail';
    render();
    scrollTop();
  }

  function openMatchWith(catA, catB) {
    if (catA) state.matchCatA = catA;
    if (catB) state.matchCatB = catB;
    state.pickingSlot = null;
    clearHash();
    state.view = 'match';
    render();
    scrollTop();
  }

  function switchTab(tab) {
    clearHash();
    if (tab === 'quiz') {
      if (draftCount() > 0 && draftCount() < DATA.QUESTIONS.length) {
        continueOrStartQuiz();
      } else {
        state.view = 'cover';
        render();
        scrollTop();
      }
      return;
    }
    if (tab === 'result') {
      if (state.lastResult) {
        state.view = 'result';
      } else {
        showToast('完成 20 题测试即可解锁你的猫格档案');
        continueOrStartQuiz();
        return;
      }
    } else if (tab === 'match') {
      state.pickingSlot = null;
      state.view = 'match';
    } else if (tab === 'cats') {
      state.view = 'cats';
    }
    render();
    scrollTop();
  }

  /* ------------------------------------------------------------------------
     Poster Modal & Share Helpers
     ------------------------------------------------------------------------ */
  async function refreshPosterImage() {
    if (!state.posterPayload) return;
    const opts = { nickname: state.nickname };
    const url = state.posterMode === 'match'
      ? await POSTER.generateMatchPosterDataUrl(state.posterPayload, opts)
      : await POSTER.generatePosterDataUrl(state.posterPayload, opts);
    if (!url) {
      showToast('海报生成失败，请重试');
      return;
    }
    state.posterUrl = url;
    const imgEl = document.getElementById('bh-poster-img');
    if (imgEl && state.posterOpen) {
      imgEl.src = url;
    } else if (state.posterOpen) {
      renderModal();
    }
  }

  async function openSinglePoster(payload) {
    if (!payload) return;
    state.posterMode = 'single';
    state.posterPayload = payload;
    showToast('正在手绘猫格海报...');
    const url = await POSTER.generatePosterDataUrl(payload, { nickname: state.nickname });
    if (!url) {
      showToast('海报生成失败，请重试');
      return;
    }
    state.posterUrl = url;
    state.posterOpen = true;
    hideToast();
    renderModal();
  }

  async function openMatchPoster() {
    const pair = DATA.evaluatePairChemistry(state.matchCatA, state.matchCatB);
    state.posterMode = 'match';
    state.posterPayload = pair;
    showToast('正在手绘双猫默契海报...');
    const url = await POSTER.generateMatchPosterDataUrl(pair, { nickname: state.nickname });
    if (!url) {
      showToast('海报生成失败，请重试');
      return;
    }
    state.posterUrl = url;
    state.posterOpen = true;
    hideToast();
    renderModal();
  }

  function closePosterModal() {
    state.posterOpen = false;
    hideToast();
    renderModal();
  }

  function downloadPoster() {
    if (!state.posterUrl) return;
    if (/MicroMessenger/i.test(navigator.userAgent || '')) {
      showToast('微信内请直接长按上方海报图片保存相册');
      return;
    }
    let fileName = 'MewLog-猫格海报.png';
    if (state.posterMode === 'match' && state.posterPayload) {
      fileName = `MewLog-${state.posterPayload.catA.name}x${state.posterPayload.catB.name}-默契海报.png`;
    } else if (state.posterPayload && state.posterPayload.cat) {
      fileName = `MewLog-${state.posterPayload.cat.name}-性格海报.png`;
    }
    const a = document.createElement('a');
    a.href = state.posterUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('海报已开始下载');
  }

  function copyShareText(cat, match) {
    const isHttp = /^https?:$/i.test(window.location.protocol);
    let urlPart = '';
    if (isHttp) {
      const base = window.location.href.split('#')[0];
      const q = new URLSearchParams({ cat: cat.id });
      if (match) q.set('m', String(match));
      if (state.nickname.trim()) q.set('n', state.nickname.trim().slice(0, 12));
      urlPart = ' ' + base + '#' + q.toString();
    }

    const prefix = state.nickname.trim() ? `${state.nickname.trim()}测出` : '我测出';
    const text = match
      ? `${prefix}性格像「${cat.name} · ${cat.title}」（匹配度 ${match}%）：${cat.tagline} 来测测你像哪种猫吧！${urlPart}`
      : `快来看看猫格图鉴「${cat.name} · ${cat.title}」：${cat.tagline}${urlPart}`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(isHttp ? '已复制分享文案与专属链接' : '已复制分享文案（上线后自动附带链接）'),
        () => fallbackCopy(text, isHttp)
      );
    } else {
      fallbackCopy(text, isHttp);
    }
  }

  function fallbackCopy(text, isHttp) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(isHttp ? '已复制分享文案与专属链接' : '已复制分享文案（上线后自动附带链接）');
    } catch (e) {
      showToast('请手动复制浏览器地址栏链接');
    }
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------------------
     Shared Plate Helper
     ------------------------------------------------------------------------ */
  function renderPlate(cat, sizeClass, withBookmark) {
    const isDark = cat.plateColor === 'dark';
    return `
      <div class="bh-plate bh-plate--${cat.plateColor} ${sizeClass}">
        <div class="bh-plate__frame"></div>
        <div class="bh-plate__serial">${cat.serial}</div>
        <div class="bh-plate__art">${ART.catPortrait(cat.id, isDark)}</div>
        ${withBookmark ? `<div class="bh-bookmark">${ART.bookmarkRibbon()}</div>` : ''}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     View 1: Cover Screen
     ------------------------------------------------------------------------ */
  function renderCover() {
    const dCount = draftCount();
    const hasDraft = dCount > 0 && dCount < DATA.QUESTIONS.length;
    const hasResult = Boolean(state.lastResult);

    const primaryLabel = hasDraft
      ? `继续测试（已完成 ${dCount}/20 题）`
      : (hasResult ? '重新开始 20 题测试' : '开始 20 题性格测试');

    const secondaryLabel = hasResult
      ? `查看我的结果：${state.lastResult.cat.name} · ${state.lastResult.cat.title}`
      : '先逛逛 12 种猫格图鉴';

    return `
      <section class="bh-cover bh-fade-in">
        <div>
          <header class="bh-cover-top">
            <span class="bh-wordmark">MewLog</span>
            <span class="bh-caps">CAT PERSONALITY · 20 Qs</span>
          </header>

          <h1 class="bh-cover-headline">你的性格<br>像哪一只<br>小猫咪？</h1>
          <p class="bh-aside bh-cover-sub">20 道生活微观察，翻开属于你的四维猫格手账，还能和朋友测双猫默契。</p>
        </div>

        <div class="bh-cover-art">
          ${ART.coverScene()}
        </div>

        <div class="bh-cover-actions">
          <button class="bh-capsule" data-action="cover-primary">${primaryLabel}</button>
          <button class="bh-text-link" data-action="cover-secondary">
            <span>${secondaryLabel}</span>
            ${ART.squiggle(124)}
          </button>
          <div class="bh-cover-disclaimer">本测试仅供趣味娱乐参考 · 无需登录 · 进度自动保存在本地</div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     View 2: 20-Question Quiz Screen (with Whispers & Next Navigation)
     ------------------------------------------------------------------------ */
  function renderQuiz() {
    const q = DATA.QUESTIONS[state.draftQ];
    const chapter = DATA.CHAPTERS[q.chapter];
    const plateColor = CHAPTER_PLATE_COLORS[q.chapter] || 'straw';
    const progressPct = Math.round(((state.draftQ + 1) / DATA.QUESTIONS.length) * 100);
    const chosenIdx = state.draftAnswers[q.id];
    const hasChosen = typeof chosenIdx === 'number';
    const serial = 'No. ' + String(q.id).padStart(2, '0');
    const whisper = DATA.QUIZ_WHISPERS[q.id];

    const chapterStrip = DATA.CHAPTERS.map((ch) => {
      const isDone = q.chapter > ch.index;
      const isCurrent = q.chapter === ch.index;
      return `
        <div class="bh-chapter-node ${isDone ? 'is-done' : ''} ${isCurrent ? 'is-current' : ''}">
          <span class="bh-chapter-dot ${isDone ? 'is-done' : ''} ${isCurrent ? 'is-current' : ''}">
            ${isDone ? ART.uiIcon('check', '#F0EAD8') : ''}
          </span>
          <span class="bh-chapter-name">${ch.title}</span>
        </div>
      `;
    }).join('');

    const optionRows = q.options.map((opt, idx) => {
      const isSelected = chosenIdx === idx;
      return `
        <button class="bh-option-row ${isSelected ? 'is-selected' : ''}"
                data-action="pick-option"
                data-qid="${q.id}"
                data-idx="${idx}">
          <span class="bh-step-marker">
            ${isSelected ? ART.uiIcon('check', '#F0EAD8') : ''}
          </span>
          <div class="bh-option-content">
            <div class="bh-option-title">${opt.label}</div>
            <div class="bh-option-sub">${opt.sub}</div>
          </div>
          <span class="bh-option-letter">${LETTERS[idx]}</span>
        </button>
      `;
    }).join('');

    return `
      <section class="bh-fade-in">
        <header class="bh-detail-header">
          <button class="bh-round-key" data-action="prev-q" aria-label="上一题">
            ${ART.uiIcon('back')}
          </button>
          <span class="bh-detail-header__label">QUESTION ${String(q.id).padStart(2, '0')} / 20</span>
          <button class="bh-round-key" data-action="go-cover" aria-label="返回封面">
            ${ART.uiIcon('close')}
          </button>
        </header>

        <div class="bh-hero-wrap">
          <div class="bh-hero-sticker">
            <div class="bh-bookmark">${ART.bookmarkRibbon()}</div>
            <div class="bh-plate bh-plate--${plateColor} bh-plate--hero">
              <div class="bh-plate__frame"></div>
              <div class="bh-plate__serial">${serial}</div>
              <div class="bh-plate__art">${ART.doodle(q.doodle, 'plate')}</div>
            </div>
            <div class="bh-hero-sticker__body">
              <div>
                <div class="bh-live-row">
                  <span class="bh-live-dot"></span>
                  <span class="bh-caps bh-caps--green bh-caps--cjk">${chapter.code} · ${chapter.title}</span>
                </div>
                <h2 class="bh-hero-sticker__title">${q.title}</h2>
                <p class="bh-hero-sticker__aside">${q.aside}</p>
              </div>
              <div class="bh-thin-bar-wrap">
                <div class="bh-thin-bar-head">
                  <span class="bh-caps bh-caps--cjk">测评进度</span>
                  <span class="bh-thin-bar-pct">${progressPct}%</span>
                </div>
                <div class="bh-thin-bar-track">
                  <div class="bh-thin-bar-fill" style="width:${progressPct}%"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="bh-quiz-chapters">${chapterStrip}</div>

        <div class="bh-section-head">
          <h3 class="bh-section-head__title">凭直觉选一项</h3>
          <span class="bh-caps">4 CHOICES</span>
        </div>

        <div class="bh-option-list">
          ${optionRows}
        </div>

        ${whisper ? `<div class="bh-quiz-whisper">${whisper}</div>` : ''}

        <div class="bh-quiz-footer">
          <button class="bh-text-link" data-action="prev-q">
            <span>${state.draftQ === 0 ? '返回封面' : '回到上一题'}</span>
            ${ART.squiggle(58)}
          </button>
          ${hasChosen ? `
            <button class="bh-text-link" data-action="next-q">
              <span>${state.draftQ === DATA.QUESTIONS.length - 1 ? '查看猫格结果' : '前往下一题'}</span>
              ${ART.squiggle(66)}
            </button>
          ` : `
            <span class="bh-caps">${20 - state.draftQ - 1 === 0 ? '最后一题' : `还剩 ${20 - state.draftQ - 1} 题`}</span>
          `}
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     View 2.5: 1.15s Hand-Bound Reveal Ritual
     ------------------------------------------------------------------------ */
  function renderRevealing() {
    return `
      <section class="bh-reveal-screen bh-fade-in">
        <div class="bh-reveal-art">${ART.doodle('yarn')}</div>
        <div class="bh-live-row" style="margin-top:8px">
          <span class="bh-live-dot"></span>
          <span class="bh-caps bh-caps--green">BINDING YOUR JOURNAL</span>
        </div>
        <h2 class="bh-reveal-title">正在装订你的猫格手账…</h2>
        <p class="bh-aside">校准四维性格坐标，挑选最契合你的那只小猫</p>
        <div class="bh-reveal-bar">
          <div class="bh-thin-bar-track">
            <div class="bh-thin-bar-fill" style="width:88%"></div>
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     View 3 & 6: Result Screen & Encyclopedia / Shared-Friend Detail Screen
     ------------------------------------------------------------------------ */
  function renderCatReport(payload, isPersonalResult) {
    const { cat, match, scores, topAxis, runnerUp } = payload;
    const bestMatch = DATA.getCatById(cat.bestMatchId);
    const rivalMatch = DATA.getCatById(cat.rivalMatchId);
    const shared = !isPersonalResult && state.sharedMeta && state.sharedMeta.catId === cat.id
      ? state.sharedMeta
      : null;

    const barsHtml = DATA.AXES.map((axis) => {
      const val = scores[axis.key];
      const barPx = Math.max(12, Math.round((val / 100) * 92));
      const isHighlight = axis.key === topAxis.key;
      return `
        <div class="bh-bar-col">
          <span class="bh-bar-val">${val}%</span>
          <div class="bh-bar-stick-wrap" style="height:${barPx}px">
            ${isHighlight ? `<div class="bh-bar-butter" style="height:${barPx}px"></div>` : ''}
            <div class="bh-bar-ink" style="height:${barPx}px"></div>
          </div>
        </div>
      `;
    }).join('');

    const barLabelsHtml = DATA.AXES.map((axis) => {
      const val = scores[axis.key];
      return `
        <div>
          <div class="bh-bar-axis-name">${axis.label}</div>
          <div class="bh-bar-axis-pole">${val >= 50 ? axis.highLabel : axis.lowLabel}</div>
        </div>
      `;
    }).join('');

    const timelineHtml = cat.breakdown.map((item, idx) => {
      const dotClass = idx < 2 ? '' : (idx === 2 ? 'is-butter' : 'is-paper');
      const rowClass = idx < 2 ? 'is-done' : '';
      return `
        <div class="bh-timeline-row ${rowClass}">
          <div class="bh-timeline-rail">
            <span class="bh-timeline-dot ${dotClass}">
              ${idx < 2 ? ART.uiIcon('check', '#F0EAD8') : ''}
            </span>
            <span class="bh-timeline-line"></span>
          </div>
          <div class="bh-timeline-body">
            <div class="bh-timeline-head">
              <span class="bh-timeline-title">${item.stage}</span>
              <span class="bh-timeline-meta">${item.tag}</span>
            </div>
            <p class="bh-timeline-desc">${item.text}</p>
          </div>
        </div>
      `;
    }).join('');

    const topScore = scores[topAxis.key];
    const headerTitle = isPersonalResult
      ? `CAT ${cat.serial.toUpperCase()} · 你的猫格档案`
      : (shared ? `CAT ${cat.serial.toUpperCase()} · 好友分享档案` : `CAT ${cat.serial.toUpperCase()} · 猫格图鉴`);

    return `
      <section class="bh-fade-in">
        <header class="bh-detail-header">
          <button class="bh-round-key" data-action="${isPersonalResult ? 'go-cats' : 'back-cats'}" aria-label="返回">
            ${ART.uiIcon('back')}
          </button>
          <span class="bh-detail-header__label">${headerTitle}</span>
          <button class="bh-round-key" data-action="share-cat" data-catid="${cat.id}" data-match="${isPersonalResult ? match : (shared ? shared.match : '')}" aria-label="分享">
            ${ART.uiIcon('share')}
          </button>
        </header>

        ${shared ? `
          <div class="bh-shared-banner">
            <span class="bh-shared-banner__text">${shared.nick ? `${shared.nick} 测出了「${cat.name}」` : `好友测出了「${cat.name}」`} · 匹配度 ${shared.match}%</span>
            <button class="bh-text-link" data-action="start-quiz" style="font-size:13px">
              <span>我也测测</span>
              ${ART.squiggle(48)}
            </button>
          </div>
        ` : ''}

        <div class="bh-detail-hero">
          ${renderPlate(cat, 'bh-plate--detail', true)}
          <div class="bh-detail-hero__info">
            <span class="bh-caps bh-caps--cjk">${isPersonalResult ? '你的本命猫格' : (shared ? '好友的本命猫格' : cat.category)} · ${cat.enName}</span>
            <h1 class="bh-detail-hero__name">${cat.name}</h1>
            <div class="bh-detail-hero__subtitle">${cat.title}</div>
            <p class="bh-detail-hero__tagline">${cat.tagline}</p>
            <div class="bh-status-pill">
              ${ART.uiIcon('spark', '#FDFCF7')}
              <span>${isPersonalResult ? `匹配度 ${match}%` : (shared ? `好友匹配度 ${shared.match}%` : `稀有度 ${cat.rarity}`)}</span>
            </div>
          </div>
        </div>

        <div class="bh-figure-strip">
          <div class="bh-figure-cell">
            <div class="bh-figure-num">${topScore}%</div>
            <span class="bh-caps bh-caps--cjk bh-figure-label">${topAxis.label}</span>
          </div>
          <div class="bh-figure-cell">
            <div class="bh-figure-num">${cat.rarity}</div>
            <span class="bh-caps bh-caps--cjk bh-figure-label">全网稀有度</span>
          </div>
          <div class="bh-figure-cell">
            <div class="bh-figure-num">${isPersonalResult && runnerUp ? runnerUp.name : cat.category}</div>
            <span class="bh-caps bh-caps--cjk bh-figure-label">${isPersonalResult ? '潜在第二猫格' : '性格阵营'}</span>
          </div>
        </div>

        <div class="bh-sheet-section">
          <div class="bh-sheet">
            <div class="bh-sheet-title-zone">
              <div class="bh-sheet-doodle">${ART.doodle('fish')}</div>
              <div class="bh-sheet-heading">
                <h2 class="bh-sheet-heading__main">四维图谱</h2>
                <div class="bh-sheet-heading__sub bh-latin-italic">${cat.serial} · 4D Profile</div>
              </div>
              <div class="bh-sheet-doodle bh-sheet-doodle--right">${ART.doodle('paw')}</div>
            </div>
            <div class="bh-sheet-rule"></div>

            <div class="bh-pen-chart">
              <div class="bh-pen-chart__plot">${barsHtml}</div>
              <div class="bh-pen-chart__labels">${barLabelsHtml}</div>
            </div>
          </div>

          <div class="bh-sticker-cluster">
            <div class="bh-small-sticker bh-sketch-sticker">
              <div class="bh-sketch-sticker__art">${ART.doodle(cat.sketchDoodle)}</div>
              <div class="bh-hand bh-sketch-sticker__caption">${cat.sketchCaption}</div>
            </div>

            <div class="bh-small-sticker bh-gauge-sticker">
              <div class="bh-gauge-box">
                ${ART.halfGauge(topScore)}
                <div class="bh-gauge-num">${topScore}%</div>
              </div>
              <div class="bh-gauge-title">${cat.topTraitLabel}</div>
              <div class="bh-caps bh-caps--sm bh-caps--cjk bh-gauge-sub">${cat.topTraitSub}</div>
            </div>

            <div class="bh-small-sticker bh-badge-pill">
              <span class="bh-badge-pill__circle">${ART.uiIcon('pawSolid', '#FDFCF7')}</span>
              <div>
                <div class="bh-badge-pill__title">${cat.badgeTitle}</div>
                <div class="bh-badge-pill__sub">${cat.badgeSub}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="bh-section-head">
          <h3 class="bh-section-head__title">猫格深潜手册</h3>
          <span class="bh-caps">4 STAGES</span>
        </div>
        <div class="bh-timeline">${timelineHtml}</div>

        <div class="bh-section-head">
          <h3 class="bh-section-head__title">猫咪相处指南</h3>
          <button class="bh-caps bh-caps--ink" data-action="open-match-pair" data-a="${cat.id}" data-b="${bestMatch.id}">测默契 →</button>
        </div>
        <div class="bh-plain-list">
          <button class="bh-plain-row" data-action="inspect-cat" data-catid="${bestMatch.id}">
            ${renderPlate(bestMatch, 'bh-plate--row', false)}
            <div class="bh-plain-row__body">
              <div class="bh-plain-row__title">最佳贴贴搭子 · ${bestMatch.name}</div>
              <div class="bh-plain-row__aside">${cat.bestMatchReason}</div>
            </div>
            <span class="bh-plain-row__trail">${bestMatch.serial}</span>
          </button>

          <button class="bh-plain-row" data-action="inspect-cat" data-catid="${rivalMatch.id}">
            ${renderPlate(rivalMatch, 'bh-plate--row', false)}
            <div class="bh-plain-row__body">
              <div class="bh-plain-row__title">欢喜冤家 · ${rivalMatch.name}</div>
              <div class="bh-plain-row__aside">${cat.rivalMatchReason}</div>
            </div>
            <span class="bh-plain-row__trail">${rivalMatch.serial}</span>
          </button>
        </div>

        <div class="bh-note-wrap">
          <div class="bh-note-card">
            <div class="bh-note-pencil">${ART.notePencil()}</div>
            <span class="bh-caps">NOTE TO THIS CAT · 给这只小猫的纸条</span>
            <p class="bh-note-text">${cat.noteToSelf}</p>
            ${ART.squiggle(76)}
          </div>
        </div>

        <div class="bh-result-actions">
          ${isPersonalResult
            ? `<button class="bh-capsule" data-action="open-poster">生成并保存猫格海报</button>`
            : `<button class="bh-capsule" data-action="start-quiz">测测我的本命猫格（20 题）</button>`
          }
          <div class="bh-link-row">
            ${isPersonalResult ? `
              <button class="bh-text-link" data-action="open-match-pair" data-a="${cat.id}" data-b="${bestMatch.id}">
                <span>和 TA 测双猫默契</span>
                ${ART.squiggle(88)}
              </button>
            ` : `
              <button class="bh-text-link" data-action="open-cat-poster" data-catid="${cat.id}">
                <span>生成该猫格卡片</span>
                ${ART.squiggle(82)}
              </button>
            `}
            <button class="bh-text-link" data-action="share-cat" data-catid="${cat.id}" data-match="${isPersonalResult ? match : (shared ? shared.match : '')}">
              <span>复制分享链接</span>
              ${ART.squiggle(74)}
            </button>
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     View 4: Dual-Cat Chemistry Screen (Zero-Backend Viral Mode!)
     ------------------------------------------------------------------------ */
  function renderMatchScreen() {
    const pair = DATA.evaluatePairChemistry(state.matchCatA, state.matchCatB);
    const { catA, catB } = pair;

    let pickerHtml = '';
    if (state.pickingSlot) {
      const currentSelected = state.pickingSlot === 'A' ? state.matchCatA : state.matchCatB;
      pickerHtml = `
        <div class="bh-match-picker bh-fade-in">
          <div class="bh-match-picker__head">
            <span class="bh-caps bh-caps--ink bh-caps--cjk">选择${state.pickingSlot === 'A' ? '左侧（我的猫）' : '右侧（TA 的猫）'}</span>
            <button class="bh-caps" data-action="close-picker">收起</button>
          </div>
          <div class="bh-match-picker__grid">
            ${DATA.CATS.map((c) => `
              <button class="bh-mini-pick ${c.id === currentSelected ? 'is-active' : ''}"
                      data-action="choose-match-cat"
                      data-catid="${c.id}">
                ${renderPlate(c, 'bh-plate--row', false)}
                <span class="bh-mini-pick__label">${c.name}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    const stages = [
      { stage: '初次见面', tag: '破冰信号', text: pair.firstMeet, dot: '' },
      { stage: '日常高甜瞬间', tag: '顺毛时刻', text: pair.sweetMoment, dot: 'is-butter' },
      { stage: '斗嘴名场面', tag: '小摩擦预警', text: pair.squabbleScene, dot: 'is-paper' }
    ];

    return `
      <section class="bh-fade-in">
        <header class="bh-header">
          <div class="bh-header-left">
            <div class="bh-avatar">${ART.headerAvatar()}</div>
            <div>
              <div class="bh-caps">CAT CHEMISTRY · 144 PAIRINGS</div>
              <h1 class="bh-header-title">双猫默契</h1>
            </div>
          </div>
          <button class="bh-round-key" data-action="swap-match" aria-label="交换两只猫" title="交换两只猫">
            ${ART.uiIcon('swap')}
          </button>
        </header>

        <!-- Two Interactive Tilted Picture Plates -->
        <div class="bh-match-stage">
          <div class="bh-match-slot bh-match-slot--left ${state.pickingSlot === 'A' ? 'is-picking' : ''}">
            <button class="bh-match-plate-btn" data-action="toggle-picker" data-slot="A">
              ${renderPlate(catA, '', false)}
            </button>
            <div class="bh-match-slot__name">${catA.name}</div>
            <span class="bh-caps bh-caps--sm bh-caps--cjk">${state.pickingSlot === 'A' ? '正在挑选...' : '点此更换 · 我'}</span>
          </div>

          <div class="bh-match-center">
            <span class="bh-caps">VS</span>
            <div class="bh-status-pill" style="padding:0 10px">
              <span>${pair.overall}%</span>
            </div>
          </div>

          <div class="bh-match-slot bh-match-slot--right ${state.pickingSlot === 'B' ? 'is-picking' : ''}">
            <button class="bh-match-plate-btn" data-action="toggle-picker" data-slot="B">
              ${renderPlate(catB, '', false)}
            </button>
            <div class="bh-match-slot__name">${catB.name}</div>
            <span class="bh-caps bh-caps--sm bh-caps--cjk">${state.pickingSlot === 'B' ? '正在挑选...' : '点此更换 · TA'}</span>
          </div>
        </div>

        ${pickerHtml}

        <!-- Sheet Panel with Half-Circle Gauge & 3-Column Strip -->
        <div class="bh-sheet-section" style="padding-top:8px">
          <div class="bh-sheet" style="padding-bottom:18px">
            <div class="bh-match-gauge-zone">
              <div class="bh-match-gauge-box">
                ${ART.halfGauge(pair.overall)}
                <div class="bh-gauge-num">${pair.overall}%</div>
              </div>
              <h2 class="bh-match-pair-title">${pair.pairTitle}</h2>
              <div class="bh-live-row">
                <span class="bh-live-dot"></span>
                <span class="bh-caps bh-caps--green bh-caps--cjk">${pair.pairTag} · ${catA.name} × ${catB.name}</span>
              </div>
            </div>

            <div class="bh-figure-strip" style="margin:0 4px">
              <div class="bh-figure-cell">
                <div class="bh-figure-num">${pair.syncAffection}%</div>
                <span class="bh-caps bh-caps--cjk bh-figure-label">贴贴同步率</span>
              </div>
              <div class="bh-figure-cell">
                <div class="bh-figure-num">${pair.curiositySpark}%</div>
                <span class="bh-caps bh-caps--cjk bh-figure-label">脑洞共振度</span>
              </div>
              <div class="bh-figure-cell">
                <div class="bh-figure-num">${pair.emotionBalance}%</div>
                <span class="bh-caps bh-caps--cjk bh-figure-label">情绪互补值</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 3-Stage Relationship Breakdown on Bare Paper -->
        <div class="bh-section-head">
          <h3 class="bh-section-head__title">相处实况拆解</h3>
          <span class="bh-caps">3 SCENES</span>
        </div>
        <div class="bh-timeline">
          ${stages.map((st, idx) => `
            <div class="bh-timeline-row ${idx === 0 ? 'is-done' : ''}">
              <div class="bh-timeline-rail">
                <span class="bh-timeline-dot ${st.dot}">
                  ${idx === 0 ? ART.uiIcon('check', '#F0EAD8') : ''}
                </span>
                <span class="bh-timeline-line"></span>
              </div>
              <div class="bh-timeline-body">
                <div class="bh-timeline-head">
                  <span class="bh-timeline-title">${st.stage}</span>
                  <span class="bh-timeline-meta">${st.tag}</span>
                </div>
                <p class="bh-timeline-desc">${st.text}</p>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="bh-note-wrap">
          <div class="bh-note-card">
            <div class="bh-note-pencil">${ART.notePencil()}</div>
            <span class="bh-caps">CHEMISTRY NOTE · 给两只小猫的相处纸条</span>
            <p class="bh-note-text">${pair.advice}</p>
            ${ART.squiggle(76)}
          </div>
        </div>

        <div class="bh-result-actions">
          <button class="bh-capsule" data-action="open-match-poster">生成双猫默契海报</button>
          <button class="bh-text-link" data-action="random-match">
            <span>随机换一对小猫看看</span>
            ${ART.squiggle(102)}
          </button>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     View 5: 12-Cat Encyclopedia Shelf Grid
     ------------------------------------------------------------------------ */
  function renderCatsShelf() {
    const dCount = draftCount();
    const hasResult = Boolean(state.lastResult);
    const filtered = state.activeCategory === '全部'
      ? DATA.CATS
      : DATA.CATS.filter((c) => c.category === state.activeCategory);

    let heroHtml = '';
    if (hasResult) {
      const r = state.lastResult;
      heroHtml = `
        <div class="bh-hero-wrap">
          <button class="bh-hero-sticker bh-hero-sticker--clickable" data-action="open-my-result">
            <div class="bh-bookmark">${ART.bookmarkRibbon()}</div>
            ${renderPlate(r.cat, 'bh-plate--hero', false)}
            <div class="bh-hero-sticker__body">
              <div>
                <div class="bh-live-row">
                  <span class="bh-live-dot"></span>
                  <span class="bh-caps bh-caps--green bh-caps--cjk">你的已解锁猫格</span>
                </div>
                <div class="bh-hero-sticker__title">${r.cat.name} · ${r.cat.title}</div>
                <p class="bh-hero-sticker__aside">${r.cat.tagline}</p>
              </div>
              <div class="bh-thin-bar-wrap">
                <div class="bh-thin-bar-head">
                  <span class="bh-caps bh-caps--cjk">猫格匹配度</span>
                  <span class="bh-thin-bar-pct">${r.match}%</span>
                </div>
                <div class="bh-thin-bar-track">
                  <div class="bh-thin-bar-fill" style="width:${r.match}%"></div>
                </div>
              </div>
            </div>
          </button>
        </div>
      `;
    } else {
      const pct = Math.round((dCount / DATA.QUESTIONS.length) * 100);
      heroHtml = `
        <div class="bh-hero-wrap">
          <button class="bh-hero-sticker bh-hero-sticker--clickable" data-action="continue-quiz">
            <div class="bh-bookmark">${ART.bookmarkRibbon()}</div>
            <div class="bh-plate bh-plate--sage bh-plate--hero">
              <div class="bh-plate__frame"></div>
              <div class="bh-plate__serial">No. ??</div>
              <div class="bh-plate__art">${ART.doodle('yarn', 'plate')}</div>
            </div>
            <div class="bh-hero-sticker__body">
              <div>
                <div class="bh-live-row">
                  <span class="bh-live-dot"></span>
                  <span class="bh-caps bh-caps--green bh-caps--cjk">${dCount > 0 ? '测评进行中' : '等待解锁'}</span>
                </div>
                <div class="bh-hero-sticker__title">${dCount > 0 ? '继续你的猫格测试' : '测测你像哪只小猫'}</div>
                <p class="bh-hero-sticker__aside">完成 20 道生活场景选择题，生成专属猫格报告与海报。</p>
              </div>
              <div class="bh-thin-bar-wrap">
                <div class="bh-thin-bar-head">
                  <span class="bh-caps bh-caps--cjk">${dCount} / 20 题</span>
                  <span class="bh-thin-bar-pct">${pct}%</span>
                </div>
                <div class="bh-thin-bar-track">
                  <div class="bh-thin-bar-fill" style="width:${pct}%"></div>
                </div>
              </div>
            </div>
          </button>
        </div>
      `;
    }

    const tabsHtml = DATA.CATEGORIES.map((catName) => {
      const active = state.activeCategory === catName;
      const w = catName.length * 14 + 6;
      return `
        <button class="bh-text-tab ${active ? 'is-active' : ''}" data-action="filter-cat" data-cat="${catName}">
          <span>${catName}</span>
          ${active ? ART.squiggle(w) : '<span style="height:8px"></span>'}
        </button>
      `;
    }).join('');

    const gridHtml = filtered.map((cat) => `
      <button class="bh-shelf-item" data-action="inspect-cat" data-catid="${cat.id}">
        ${renderPlate(cat, 'bh-plate--grid', false)}
        <div class="bh-shelf-item__title">${cat.name}</div>
        <div class="bh-caps bh-caps--sm bh-caps--cjk bh-shelf-item__meta">${cat.title}</div>
      </button>
    `).join('');

    return `
      <section class="bh-fade-in">
        <header class="bh-header">
          <div class="bh-header-left">
            <div class="bh-avatar">${ART.headerAvatar()}</div>
            <div>
              <div class="bh-caps">MEWLOG · 12 ARCHETYPES</div>
              <h1 class="bh-header-title">猫格图鉴</h1>
            </div>
          </div>
          <button class="bh-round-key" data-action="continue-quiz" aria-label="开始或继续测试" title="开始或继续测试">
            ${ART.uiIcon('plus')}
          </button>
        </header>

        ${heroHtml}

        <nav class="bh-text-tabs" aria-label="猫格分类筛选">
          ${tabsHtml}
        </nav>

        <div class="bh-section-head">
          <h2 class="bh-section-head__title">${state.activeCategory === '全部' ? '全部收录' : state.activeCategory}</h2>
          <span class="bh-caps">${filtered.length} CATS · 4 AXES</span>
        </div>

        <div class="bh-shelf-grid">
          ${gridHtml}
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     4-Item Wavy Bottom Tab Bar (Matches Butter Hatch Reference Rhythm!)
     ------------------------------------------------------------------------ */
  function renderTabBar() {
    if (state.view === 'cover' || state.view === 'quiz' || state.view === 'revealing') return '';
    const activeTab =
      state.view === 'result' ? 'result' :
      state.view === 'match' ? 'match' :
      (state.view === 'cats' || state.view === 'catDetail') ? 'cats' : 'quiz';

    const items = [
      { id: 'quiz', label: '测试', icon: 'quiz' },
      { id: 'result', label: '结果', icon: 'result' },
      { id: 'match', label: '默契', icon: 'match' },
      { id: 'cats', label: '图鉴', icon: 'cats' }
    ];

    return `
      <nav class="bh-tabbar" aria-label="主导航">
        ${ART.tabBarWave()}
        <div class="bh-tabbar-items">
          ${items.map((it) => {
            const isAct = activeTab === it.id;
            return `
              <button class="bh-tab-btn ${isAct ? 'is-active' : ''}" data-action="tab" data-tab="${it.id}">
                <span class="bh-tab-icon">${ART.uiIcon(it.icon)}</span>
                <span class="bh-tab-btn__label">${it.label}</span>
                <span class="bh-tab-squiggle-slot">${isAct ? ART.squiggle(22) : ''}</span>
              </button>
            `;
          }).join('')}
        </div>
      </nav>
    `;
  }

  /* ------------------------------------------------------------------------
     Poster Modal with Butter Hatch Line-Input Nickname
     ------------------------------------------------------------------------ */
  function escapeAttr(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  function renderModal() {
    const slot = document.getElementById('bh-modal-slot');
    if (!slot) return;
    if (!state.posterOpen || !state.posterUrl) {
      slot.innerHTML = '';
      return;
    }
    slot.innerHTML = `
      <div class="bh-modal-backdrop" data-action="close-modal-backdrop">
        <div class="bh-modal-sheet">
          <div class="bh-modal-top">
            <span class="bh-caps bh-caps--ink">POSTER READY · 长按或点击保存</span>
            <button class="bh-round-key" data-action="close-modal" aria-label="关闭">
              ${ART.uiIcon('close')}
            </button>
          </div>

          <div class="bh-field">
            <label class="bh-caps bh-caps--cjk bh-field__label" for="bh-nick-input">手账署名（选填 · 实时印在海报抬头）</label>
            <div class="bh-field__row">
              <input id="bh-nick-input"
                     class="bh-field__input"
                     type="text"
                     maxlength="12"
                     placeholder="输入你的昵称，如：阿橘"
                     value="${escapeAttr(state.nickname)}" />
            </div>
          </div>

          <img id="bh-poster-img" class="bh-poster-preview" src="${state.posterUrl}" alt="猫格手账高清海报" />
          <p class="bh-modal-hint">手机端长按图片即可保存相册，电脑端可点击下方下载 PNG</p>
          <button class="bh-capsule" data-action="download-poster">保存高清海报（PNG）</button>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Main Render & Event Delegation
     ------------------------------------------------------------------------ */
  function render() {
    const app = document.getElementById('app');
    if (!app) return;

    let bodyHtml = '';
    if (state.view === 'cover') {
      bodyHtml = renderCover();
    } else if (state.view === 'quiz') {
      bodyHtml = renderQuiz();
    } else if (state.view === 'revealing') {
      bodyHtml = renderRevealing();
    } else if (state.view === 'result' && state.lastResult) {
      bodyHtml = renderCatReport(state.lastResult, true);
    } else if (state.view === 'match') {
      bodyHtml = renderMatchScreen();
    } else if (state.view === 'catDetail' && state.inspectCatId) {
      const cat = DATA.getCatById(state.inspectCatId);
      let topAxis = DATA.AXES[0];
      DATA.AXES.forEach((a) => {
        if (cat.profile[a.key] > cat.profile[topAxis.key]) topAxis = a;
      });
      bodyHtml = renderCatReport({
        cat,
        match: (state.sharedMeta && state.sharedMeta.match) || 95,
        scores: cat.profile,
        topAxis,
        runnerUp: null
      }, false);
    } else {
      state.view = 'cats';
      bodyHtml = renderCatsShelf();
    }

    app.innerHTML = `
      <main class="bh-main ${state.view === 'cover' || state.view === 'revealing' ? 'is-cover' : ''}">
        ${bodyHtml}
      </main>
      ${renderTabBar()}
    `;
  }

  function handleClick(e) {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;

    switch (action) {
      case 'cover-primary':
        if (draftCount() > 0 && draftCount() < DATA.QUESTIONS.length) {
          continueOrStartQuiz();
        } else {
          startNewQuiz();
        }
        break;
      case 'cover-secondary':
        if (state.lastResult) {
          state.view = 'result';
          render();
          scrollTop();
        } else {
          state.view = 'cats';
          render();
          scrollTop();
        }
        break;
      case 'start-quiz':
        startNewQuiz();
        break;
      case 'continue-quiz':
        continueOrStartQuiz();
        break;
      case 'go-cover':
        state.view = 'cover';
        render();
        scrollTop();
        break;
      case 'go-cats':
      case 'back-cats':
        clearHash();
        state.view = 'cats';
        render();
        scrollTop();
        break;
      case 'open-my-result':
        if (state.lastResult) {
          state.view = 'result';
          render();
          scrollTop();
        }
        break;
      case 'prev-q':
        prevQuestion();
        break;
      case 'next-q':
        nextQuestion();
        break;
      case 'pick-option':
        selectOption(Number(btn.dataset.qid), Number(btn.dataset.idx));
        break;
      case 'filter-cat':
        state.activeCategory = btn.dataset.cat;
        render();
        break;
      case 'inspect-cat':
        openCatDetail(btn.dataset.catid);
        break;
      case 'tab':
        switchTab(btn.dataset.tab);
        break;
      case 'open-match-pair':
        openMatchWith(btn.dataset.a, btn.dataset.b);
        break;
      case 'toggle-picker':
        state.pickingSlot = state.pickingSlot === btn.dataset.slot ? null : btn.dataset.slot;
        render();
        break;
      case 'close-picker':
        state.pickingSlot = null;
        render();
        break;
      case 'choose-match-cat':
        if (state.pickingSlot === 'A') state.matchCatA = btn.dataset.catid;
        else if (state.pickingSlot === 'B') state.matchCatB = btn.dataset.catid;
        state.pickingSlot = null;
        render();
        break;
      case 'swap-match': {
        const tmp = state.matchCatA;
        state.matchCatA = state.matchCatB;
        state.matchCatB = tmp;
        render();
        break;
      }
      case 'random-match': {
        const ids = DATA.CATS.map((c) => c.id);
        const a = ids[Math.floor(Math.random() * ids.length)];
        const b = ids[Math.floor(Math.random() * ids.length)];
        state.matchCatA = a;
        state.matchCatB = b;
        state.pickingSlot = null;
        render();
        scrollTop();
        break;
      }
      case 'share-cat': {
        const cat = DATA.getCatById(btn.dataset.catid);
        const m = btn.dataset.match ? Number(btn.dataset.match) : null;
        copyShareText(cat, m);
        break;
      }
      case 'open-poster':
        openSinglePoster(state.lastResult);
        break;
      case 'open-cat-poster': {
        const cat = DATA.getCatById(btn.dataset.catid);
        let topAxis = DATA.AXES[0];
        DATA.AXES.forEach((a) => {
          if (cat.profile[a.key] > cat.profile[topAxis.key]) topAxis = a;
        });
        openSinglePoster({ cat, match: 95, scores: cat.profile, topAxis });
        break;
      }
      case 'open-match-poster':
        openMatchPoster();
        break;
      case 'close-modal':
        closePosterModal();
        break;
      case 'close-modal-backdrop':
        if (e.target === btn) closePosterModal();
        break;
      case 'download-poster':
        downloadPoster();
        break;
      default:
        break;
    }
  }

  function handleInput(e) {
    if (e.target && e.target.id === 'bh-nick-input') {
      state.nickname = e.target.value.slice(0, 12);
      saveState();
      clearTimeout(nickDebounceTimer);
      nickDebounceTimer = setTimeout(() => {
        refreshPosterImage();
      }, 240);
    }
  }

  function handleKeydown(e) {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.key === 'Escape' && state.posterOpen) {
      closePosterModal();
      return;
    }
    if (state.view === 'quiz' && !state.isAdvancing) {
      const idx = ['1', '2', '3', '4'].indexOf(e.key);
      if (idx >= 0) {
        const q = DATA.QUESTIONS[state.draftQ];
        selectOption(q.id, idx);
      } else if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
        prevQuestion();
      } else if (e.key === 'ArrowRight') {
        nextQuestion();
      }
    }
  }

  window.addEventListener('hashchange', () => {
    applyHashRoute();
    render();
    scrollTop();
  });

  document.addEventListener('DOMContentLoaded', () => {
    loadState();
    render();
    document.body.addEventListener('click', handleClick);
    document.body.addEventListener('input', handleInput);
    document.addEventListener('keydown', handleKeydown);
  });
})();
