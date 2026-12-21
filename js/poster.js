/* ==========================================================================
   MewLog — Butter Hatch Shareable Result & Match Poster Generator (Canvas 2D)
   - Explicit SVG width/height injection for iOS Safari & WeChat WebView safety
   - Supports optional user nickname ("手账署名") & dynamic host footer stamp
   - Exports both Single-Cat Result Poster and Dual-Cat Chemistry Poster
   ========================================================================== */

window.MEWLOG_POSTER = (function () {
  const COLORS = {
    paper: '#F0EAD8',
    sheet: '#F7F5EC',
    sticker: '#FDFCF7',
    ink: '#222322',
    warmInk: '#38332C',
    secondary: '#696457',
    faint: '#ABA38C',
    hairline: '#D9D2BD',
    butter: '#F8E098',
    green: '#218871',
    plates: {
      sage: '#97A59A',
      clay: '#D3A48C',
      dusk: '#9DAAB4',
      plum: '#B7A0AB',
      straw: '#E9D08A',
      olive: '#AEAA82',
      dark: '#38332C'
    }
  };

  const FONT_SERIF = 'Georgia, "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", serif';
  const FONT_SANS = '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';

  function roundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    const chars = Array.from(text || '');
    const lines = [];
    let current = '';
    for (let i = 0; i < chars.length; i++) {
      const test = current + chars[i];
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = chars[i];
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawSquiggle(ctx, x, y, width, color) {
    ctx.save();
    ctx.strokeStyle = color || COLORS.ink;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    const step = 16;
    ctx.moveTo(x, y);
    for (let dx = 0; dx < width; dx += step) {
      const mid = Math.min(dx + step / 2, width);
      const end = Math.min(dx + step, width);
      ctx.quadraticCurveTo(x + dx + step * 0.25, y - 4, x + mid, y);
      ctx.quadraticCurveTo(x + dx + step * 0.75, y + 4, x + end, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  // Inject explicit width & height onto root <svg> so iOS Safari / WeChat drawImage never blanks!
  function loadSvgAsImage(svgMarkup, width, height) {
    return new Promise((resolve) => {
      const clean = svgMarkup.trim().replace(
        /<svg\b([^>]*)>/i,
        (_, attrs) => {
          const stripped = attrs
            .replace(/\swidth="[^"]*"/gi, '')
            .replace(/\sheight="[^"]*"/gi, '');
          return `<svg${stripped} width="${width}" height="${height}">`;
        }
      );
      const img = new Image();
      const encoded = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(clean);
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = encoded;
    });
  }

  function getFooterStamp() {
    try {
      if (window.location && /^https?:$/i.test(window.location.protocol) && window.location.host) {
        return `MewLog 猫格测试 · ${window.location.host} · 仅供娱乐参考`;
      }
    } catch (e) {}
    return 'MewLog 猫格性格测试 · 20 题测出你的本命小猫 · 仅供娱乐参考';
  }

  function drawPicturePlate(ctx, cat, catImg, x, y, w, h, tiltDeg, withBookmark) {
    const isDark = cat.plateColor === 'dark';
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate((tiltDeg * Math.PI) / 180);
    ctx.translate(-w / 2, -h / 2);

    ctx.shadowColor = 'rgba(56, 51, 44, 0.22)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = COLORS.plates[cat.plateColor] || COLORS.plates.sage;
    roundRect(ctx, 0, 0, w, h, 18);
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(34, 35, 34, 0.16)';
    ctx.lineWidth = 1.5;
    roundRect(ctx, 0, 0, w, h, 18);
    ctx.stroke();

    ctx.strokeStyle = isDark ? 'rgba(248, 224, 152, 0.55)' : 'rgba(34, 35, 34, 0.55)';
    ctx.lineWidth = 1.8;
    roundRect(ctx, 12, 12, w - 24, h - 24, 8);
    ctx.stroke();

    ctx.fillStyle = isDark ? 'rgba(248, 224, 152, 0.88)' : 'rgba(34, 35, 34, 0.78)';
    ctx.font = 'italic 20px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(cat.serial, w / 2, 42);
    ctx.textAlign = 'left';

    if (catImg) {
      const artW = Math.round(w * 0.82);
      const artH = Math.round(artW * 0.98);
      ctx.drawImage(catImg, Math.round((w - artW) / 2), h - artH - Math.round(h * 0.09), artW, artH);
    }

    if (withBookmark) {
      const rx = w - 54;
      const ry = -16;
      ctx.fillStyle = COLORS.butter;
      ctx.beginPath();
      ctx.moveTo(rx + 4, ry + 4);
      ctx.lineTo(rx + 40, ry + 4);
      ctx.lineTo(rx + 40, ry + 72);
      ctx.lineTo(rx + 22, ry + 57);
      ctx.lineTo(rx + 4, ry + 72);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = COLORS.ink;
      ctx.lineWidth = 3;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + 36, ry);
      ctx.lineTo(rx + 36, ry + 68);
      ctx.lineTo(rx + 18, ry + 53);
      ctx.lineTo(rx, ry + 68);
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawNoteCard(ctx, cx, cy, nw, nh, label, text, pencilImg) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-1.3 * Math.PI / 180);

    ctx.shadowColor = 'rgba(56, 51, 44, 0.16)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = COLORS.sticker;
    roundRect(ctx, -nw / 2, -nh / 2, nw, nh, 24);
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(34, 35, 34, 0.08)';
    ctx.lineWidth = 1.5;
    roundRect(ctx, -nw / 2, -nh / 2, nw, nh, 24);
    ctx.stroke();

    ctx.fillStyle = COLORS.secondary;
    ctx.font = '600 16px ' + FONT_SANS;
    ctx.fillText(label, -nw / 2 + 28, -nh / 2 + 34);

    ctx.fillStyle = COLORS.ink;
    ctx.font = '700 22px ' + FONT_SERIF;
    const lines = wrapLines(ctx, text, nw - 94);
    lines.slice(0, 3).forEach((line, idx) => {
      ctx.fillText(line, -nw / 2 + 28, -nh / 2 + 72 + idx * 32);
    });

    drawSquiggle(ctx, -nw / 2 + 28, nh / 2 - 20, 122, COLORS.ink);

    if (pencilImg) {
      ctx.drawImage(pencilImg, nw / 2 - 86, -nh / 2 - 36, 108, 116);
    }
    ctx.restore();
  }

  /* ------------------------------------------------------------------------
     1. Single-Cat Result Poster (780 x 1240)
     ------------------------------------------------------------------------ */
  async function generatePosterDataUrl(result, options) {
    const opts = options || {};
    const nickname = (opts.nickname || '').trim().slice(0, 12);
    const { cat, match, scores, topAxis } = result;
    const isDark = cat.plateColor === 'dark';

    const W = 780;
    const H = 1240;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const [catImg, fishImg, pawImg, pencilImg] = await Promise.all([
      loadSvgAsImage(window.MEWLOG_ART.catPortrait(cat.id, isDark), 220, 216),
      loadSvgAsImage(window.MEWLOG_ART.doodle('fish'), 112, 90),
      loadSvgAsImage(window.MEWLOG_ART.doodle('paw'), 112, 90),
      loadSvgAsImage(window.MEWLOG_ART.notePencil(), 110, 118)
    ]);

    // 1. Flat butter-cream paper
    ctx.fillStyle = COLORS.paper;
    ctx.fillRect(0, 0, W, H);

    // 2. Top journal masthead
    ctx.fillStyle = COLORS.ink;
    ctx.font = '700 26px ' + FONT_SERIF;
    ctx.fillText(nickname ? `MewLog · ${nickname}的猫格手账` : 'MewLog · 猫格手账', 44, 62);

    ctx.fillStyle = COLORS.secondary;
    ctx.font = '600 17px ' + FONT_SANS;
    ctx.textAlign = 'right';
    ctx.fillText(cat.serial.toUpperCase() + '  ·  20 题性格测评', W - 44, 60);
    ctx.textAlign = 'left';

    ctx.strokeStyle = COLORS.hairline;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(44, 86);
    ctx.lineTo(W - 44, 86);
    ctx.stroke();

    // 3. Tilted 3:4 Picture Plate + Safe Non-Clipping Title Block
    drawPicturePlate(ctx, cat, catImg, 54, 120, 244, 322, -3, true);

    const infoX = 336;
    const infoMaxW = W - infoX - 44;

    ctx.fillStyle = COLORS.secondary;
    ctx.font = '600 17px ' + FONT_SANS;
    ctx.fillText((nickname ? `${nickname} 的本命猫格` : '你的本命猫格') + ' · ' + cat.category, infoX, 148);

    ctx.fillStyle = COLORS.ink;
    ctx.font = '700 52px ' + FONT_SERIF;
    ctx.fillText(cat.name, infoX, 212);

    ctx.fillStyle = COLORS.warmInk;
    ctx.font = '700 24px ' + FONT_SERIF;
    ctx.fillText(cat.title, infoX, 250);

    ctx.fillStyle = COLORS.secondary;
    ctx.font = 'italic 19px Georgia, serif';
    ctx.fillText(cat.enName + '  ·  ' + cat.badgeTitle, infoX, 280);

    ctx.fillStyle = COLORS.secondary;
    ctx.font = '400 22px ' + FONT_SERIF;
    const tagLines = wrapLines(ctx, cat.tagline, infoMaxW);
    tagLines.slice(0, 3).forEach((line, idx) => {
      ctx.fillText(line, infoX, 322 + idx * 32);
    });

    // Bottle Green Status Pill
    const pillY = 414;
    ctx.fillStyle = COLORS.green;
    roundRect(ctx, infoX, pillY, 214, 46, 23);
    ctx.fill();
    ctx.fillStyle = COLORS.sticker;
    ctx.font = '700 21px ' + FONT_SANS;
    ctx.textAlign = 'center';
    ctx.fillText('猫格匹配度 ' + match + '%', infoX + 107, pillY + 30);
    ctx.textAlign = 'left';

    // 4. Figure Strip
    const stripY = 496;
    ctx.strokeStyle = COLORS.hairline;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(44, stripY);
    ctx.lineTo(W - 44, stripY);
    ctx.moveTo(44, stripY + 108);
    ctx.lineTo(W - 44, stripY + 108);
    ctx.stroke();

    const bestMatch = window.MEWLOG_DATA.getCatById(cat.bestMatchId);
    const stripItems = [
      { val: scores[topAxis.key] + '%', label: topAxis.label + '（最高轴）' },
      { val: cat.rarity, label: '全网稀有度' },
      { val: bestMatch.name, label: '最佳贴贴搭子' }
    ];
    const colW = (W - 88) / 3;
    stripItems.forEach((item, i) => {
      const cx = 44 + colW * i + colW / 2;
      if (i > 0) {
        ctx.strokeStyle = COLORS.hairline;
        ctx.beginPath();
        ctx.moveTo(44 + colW * i, stripY + 24);
        ctx.lineTo(44 + colW * i, stripY + 84);
        ctx.stroke();
      }
      ctx.textAlign = 'center';
      ctx.fillStyle = COLORS.ink;
      ctx.font = '700 34px ' + FONT_SERIF;
      ctx.fillText(item.val, cx, stripY + 52);
      ctx.fillStyle = COLORS.secondary;
      ctx.font = '600 16px ' + FONT_SANS;
      ctx.fillText(item.label, cx, stripY + 84);
    });
    ctx.textAlign = 'left';

    // 5. Sheet Panel with Flanking Doodles + Pen-Drawn 4-Axis Bar Chart
    const sheetX = 36;
    const sheetY = 634;
    const sheetW = W - 72;
    const sheetH = 312;
    ctx.fillStyle = COLORS.sheet;
    roundRect(ctx, sheetX, sheetY, sheetW, sheetH, 32);
    ctx.fill();
    ctx.strokeStyle = COLORS.hairline;
    ctx.lineWidth = 2;
    roundRect(ctx, sheetX, sheetY, sheetW, sheetH, 32);
    ctx.stroke();

    if (fishImg) ctx.drawImage(fishImg, sheetX + 32, sheetY + 12, 92, 74);
    if (pawImg) {
      ctx.save();
      ctx.translate(sheetX + sheetW - 78, sheetY + 48);
      ctx.rotate(-16 * Math.PI / 180);
      ctx.drawImage(pawImg, -46, -37, 92, 74);
      ctx.restore();
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = COLORS.ink;
    ctx.font = '700 32px ' + FONT_SERIF;
    ctx.fillText('四维性格图谱', W / 2, sheetY + 54);
    ctx.textAlign = 'left';

    ctx.strokeStyle = COLORS.hairline;
    ctx.beginPath();
    ctx.moveTo(sheetX + 26, sheetY + 84);
    ctx.lineTo(sheetX + sheetW - 26, sheetY + 84);
    ctx.stroke();

    const baselineY = sheetY + 242;
    const maxBarH = 110;
    ctx.strokeStyle = COLORS.hairline;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sheetX + 44, baselineY);
    ctx.lineTo(sheetX + sheetW - 44, baselineY);
    ctx.stroke();

    const axes = window.MEWLOG_DATA.AXES;
    const barStep = (sheetW - 120) / 4;
    axes.forEach((axis, i) => {
      const val = scores[axis.key];
      const barH = Math.max(14, Math.round((val / 100) * maxBarH));
      const bx = sheetX + 60 + i * barStep + barStep / 2;
      const isTop = axis.key === topAxis.key;

      if (isTop) {
        ctx.fillStyle = COLORS.butter;
        roundRect(ctx, bx - 4, baselineY - barH + 4, 18, barH, 9);
        ctx.fill();
      }

      ctx.fillStyle = COLORS.ink;
      roundRect(ctx, bx - 9, baselineY - barH, 18, barH, 9);
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.fillStyle = COLORS.ink;
      ctx.font = '700 22px ' + FONT_SERIF;
      ctx.fillText(val + '%', bx, baselineY - barH - 12);

      ctx.fillStyle = COLORS.ink;
      ctx.font = '600 18px ' + FONT_SANS;
      ctx.fillText(axis.label, bx, baselineY + 30);

      ctx.fillStyle = COLORS.secondary;
      ctx.font = '500 15px ' + FONT_SANS;
      ctx.fillText(val >= 50 ? axis.highLabel : axis.lowLabel, bx, baselineY + 54);
    });
    ctx.textAlign = 'left';

    // 6. Tilted Note Card with Hanging Pencil
    drawNoteCard(
      ctx,
      W / 2,
      1066,
      674,
      174,
      'NOTE TO THIS CAT · 给这只小猫的纸条',
      cat.noteToSelf,
      pencilImg
    );

    // 7. Quiet paper footer
    ctx.textAlign = 'center';
    ctx.fillStyle = COLORS.faint;
    ctx.font = '500 16px ' + FONT_SANS;
    ctx.fillText(getFooterStamp(), W / 2, H - 28);
    ctx.textAlign = 'left';

    try {
      return canvas.toDataURL('image/png');
    } catch (e) {
      return null;
    }
  }

  /* ------------------------------------------------------------------------
     2. Dual-Cat Chemistry Poster (780 x 1160)
     ------------------------------------------------------------------------ */
  async function generateMatchPosterDataUrl(pair, options) {
    const opts = options || {};
    const nickname = (opts.nickname || '').trim().slice(0, 12);
    const { catA, catB } = pair;

    const W = 780;
    const H = 1160;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const [imgA, imgB, pencilImg] = await Promise.all([
      loadSvgAsImage(window.MEWLOG_ART.catPortrait(catA.id, catA.plateColor === 'dark'), 200, 196),
      loadSvgAsImage(window.MEWLOG_ART.catPortrait(catB.id, catB.plateColor === 'dark'), 200, 196),
      loadSvgAsImage(window.MEWLOG_ART.notePencil(), 110, 118)
    ]);

    ctx.fillStyle = COLORS.paper;
    ctx.fillRect(0, 0, W, H);

    // Top masthead
    ctx.fillStyle = COLORS.ink;
    ctx.font = '700 26px ' + FONT_SERIF;
    ctx.fillText(nickname ? `MewLog · ${nickname}的双猫默契报告` : 'MewLog · 双猫默契报告', 44, 62);

    ctx.fillStyle = COLORS.secondary;
    ctx.font = '600 17px ' + FONT_SANS;
    ctx.textAlign = 'right';
    ctx.fillText(`${catA.serial} × ${catB.serial}`.toUpperCase(), W - 44, 60);
    ctx.textAlign = 'left';

    ctx.strokeStyle = COLORS.hairline;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(44, 86);
    ctx.lineTo(W - 44, 86);
    ctx.stroke();

    // Two Tilted Plates + Center Chemistry Badge
    drawPicturePlate(ctx, catA, imgA, 74, 124, 210, 276, -3.5, false);
    drawPicturePlate(ctx, catB, imgB, W - 74 - 210, 124, 210, 276, 3.5, false);

    // Center Score Pill & Gauge Arc
    ctx.textAlign = 'center';
    ctx.fillStyle = COLORS.green;
    roundRect(ctx, W / 2 - 76, 174, 152, 42, 21);
    ctx.fill();
    ctx.fillStyle = COLORS.sticker;
    ctx.font = '700 19px ' + FONT_SANS;
    ctx.fillText(pair.pairTag, W / 2, 201);

    ctx.fillStyle = COLORS.ink;
    ctx.font = '700 62px ' + FONT_SERIF;
    ctx.fillText(pair.overall + '%', W / 2, 286);

    ctx.fillStyle = COLORS.secondary;
    ctx.font = '600 17px ' + FONT_SANS;
    ctx.fillText('双猫默契指数', W / 2, 318);

    // Names under plates
    ctx.fillStyle = COLORS.ink;
    ctx.font = '700 28px ' + FONT_SERIF;
    ctx.fillText(catA.name, 179, 438);
    ctx.fillText(catB.name, W - 179, 438);

    ctx.fillStyle = COLORS.warmInk;
    ctx.font = '700 32px ' + FONT_SERIF;
    ctx.fillText(pair.pairTitle, W / 2, 488);
    ctx.textAlign = 'left';

    // 3-Column Figure Strip
    const stripY = 516;
    ctx.strokeStyle = COLORS.hairline;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(44, stripY);
    ctx.lineTo(W - 44, stripY);
    ctx.moveTo(44, stripY + 104);
    ctx.lineTo(W - 44, stripY + 104);
    ctx.stroke();

    const cols = [
      { val: pair.syncAffection + '%', label: '贴贴同步率' },
      { val: pair.curiositySpark + '%', label: '脑洞共振度' },
      { val: pair.emotionBalance + '%', label: '情绪互补值' }
    ];
    const colW = (W - 88) / 3;
    cols.forEach((item, i) => {
      const cx = 44 + colW * i + colW / 2;
      if (i > 0) {
        ctx.strokeStyle = COLORS.hairline;
        ctx.beginPath();
        ctx.moveTo(44 + colW * i, stripY + 22);
        ctx.lineTo(44 + colW * i, stripY + 82);
        ctx.stroke();
      }
      ctx.textAlign = 'center';
      ctx.fillStyle = COLORS.ink;
      ctx.font = '700 34px ' + FONT_SERIF;
      ctx.fillText(item.val, cx, stripY + 50);
      ctx.fillStyle = COLORS.secondary;
      ctx.font = '600 16px ' + FONT_SANS;
      ctx.fillText(item.label, cx, stripY + 82);
    });
    ctx.textAlign = 'left';

    // Sheet holding sweetMoment & squabbleScene
    const sheetX = 36;
    const sheetY = 648;
    const sheetW = W - 72;
    const sheetH = 230;
    ctx.fillStyle = COLORS.sheet;
    roundRect(ctx, sheetX, sheetY, sheetW, sheetH, 28);
    ctx.fill();
    ctx.strokeStyle = COLORS.hairline;
    ctx.lineWidth = 2;
    roundRect(ctx, sheetX, sheetY, sheetW, sheetH, 28);
    ctx.stroke();

    ctx.fillStyle = COLORS.ink;
    ctx.font = '700 22px ' + FONT_SERIF;
    ctx.fillText('日常高甜瞬间', sheetX + 28, sheetY + 44);
    ctx.fillStyle = COLORS.secondary;
    ctx.font = '400 20px ' + FONT_SERIF;
    wrapLines(ctx, pair.sweetMoment, sheetW - 56).slice(0, 2).forEach((l, i) => {
      ctx.fillText(l, sheetX + 28, sheetY + 78 + i * 28);
    });

    ctx.strokeStyle = COLORS.hairline;
    ctx.beginPath();
    ctx.moveTo(sheetX + 28, sheetY + 124);
    ctx.lineTo(sheetX + sheetW - 28, sheetY + 124);
    ctx.stroke();

    ctx.fillStyle = COLORS.ink;
    ctx.font = '700 22px ' + FONT_SERIF;
    ctx.fillText('斗嘴名场面', sheetX + 28, sheetY + 160);
    ctx.fillStyle = COLORS.secondary;
    ctx.font = '400 20px ' + FONT_SERIF;
    wrapLines(ctx, pair.squabbleScene, sheetW - 56).slice(0, 2).forEach((l, i) => {
      ctx.fillText(l, sheetX + 28, sheetY + 194 + i * 28);
    });

    // Tilted Note Card with Hanging Pencil
    drawNoteCard(
      ctx,
      W / 2,
      992,
      674,
      166,
      'CHEMISTRY NOTE · 给你们两只猫的纸条',
      pair.advice,
      pencilImg
    );

    ctx.textAlign = 'center';
    ctx.fillStyle = COLORS.faint;
    ctx.font = '500 16px ' + FONT_SANS;
    ctx.fillText(getFooterStamp(), W / 2, H - 26);
    ctx.textAlign = 'left';

    try {
      return canvas.toDataURL('image/png');
    } catch (e) {
      return null;
    }
  }

  return {
    generatePosterDataUrl,
    generateMatchPosterDataUrl
  };
})();
