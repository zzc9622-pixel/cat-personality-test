/* ==========================================================================
   MewLog — Butter Hatch Pen-Line & Hatching SVG Illustrations
   Rules from DESIGN.md:
   - Ink #222322 (1.6-2px round caps/joins), or Butter #F8E098 on dark plates
   - Parallel -57deg hatch shading on shadow side only; NEVER grey or gradients
   - Subject fill on light plates: #F7F5EC; on dark plates: #554E43
   - Off-register Butter spot (#F8E098) shifted +3/+2 on paper/sticker doodles
   - Garnish: 8-point asterisks and loose clusters of ink dots
   - Zero emoji anywhere
   ========================================================================== */

window.MEWLOG_ART = (function () {
  const INK = '#222322';
  const BUTTER = '#F8E098';
  const SHEET = '#F7F5EC';
  const DARK_FILL = '#554E43';
  const PAPER = '#F0EAD8';

  let uidCounter = 0;
  function nextId(prefix) {
    uidCounter += 1;
    return prefix + '_' + uidCounter;
  }

  function hatchDef(id, strokeColor, gap) {
    const g = gap || 4.2;
    return `
      <defs>
        <pattern id="${id}" width="${g}" height="${g}" patternTransform="rotate(-57)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="${g}" stroke="${strokeColor}" stroke-width="0.95" stroke-linecap="round"/>
        </pattern>
      </defs>
    `;
  }

  function sparkle(x, y, r, color) {
    const c = color || INK;
    const d = r * 0.68;
    return `
      <g stroke="${c}" stroke-width="1.25" stroke-linecap="round">
        <line x1="${x}" y1="${y - r}" x2="${x}" y2="${y + r}"/>
        <line x1="${x - r}" y1="${y}" x2="${x + r}" y2="${y}"/>
        <line x1="${x - d}" y1="${y - d}" x2="${x + d}" y2="${y + d}"/>
        <line x1="${x + d}" y1="${y - d}" x2="${x - d}" y2="${y + d}"/>
      </g>
    `;
  }

  function dots(points, color) {
    const c = color || INK;
    return points
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r || 1.25}" fill="${c}"/>`)
      .join('');
  }

  /* ------------------------------------------------------------------------
     1. Cover Illustration (Echoes Reference Screen 1!)
     Full-bleed striped tablecloth, catnip jar, hatched yarn ball w/ butter
     spot, rising wavy warmth lines, and a solid-ink black cat poking it!
     ------------------------------------------------------------------------ */
  function coverScene() {
    const hid = nextId('hcov');
    const stripes = [];
    for (let x = 14; x < 430; x += 15) {
      stripes.push(`<line x1="${x}" y1="158" x2="${x - 4}" y2="232" stroke="${INK}" stroke-width="1.15" opacity="0.72"/>`);
    }
    return `
      <svg class="bh-cover-svg" viewBox="0 0 430 246" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${hatchDef(hid, INK, 4.4)}

        <!-- Table edge & horizontal wood grain -->
        <line x1="0" y1="142" x2="430" y2="142" stroke="${INK}" stroke-width="1.6"/>
        <line x1="0" y1="156" x2="430" y2="156" stroke="${INK}" stroke-width="1.6"/>

        <!-- Vertical tablecloth stripes with scalloped hem -->
        <g>${stripes.join('')}</g>
        <path d="M0 226 Q22 238 44 226 Q66 238 88 226 Q110 238 132 226 Q154 238 176 226 Q198 238 220 226 Q242 238 264 226 Q286 238 308 226 Q330 238 352 226 Q374 238 396 226 Q414 236 430 228"
              stroke="${INK}" stroke-width="1.7" stroke-linecap="round" fill="${PAPER}"/>
        <path d="M0 226 Q22 238 44 226 Q66 238 88 226 Q110 238 132 226 Q154 238 176 226 Q198 238 220 226 Q242 238 264 226 Q286 238 308 226 Q330 238 352 226 Q374 238 396 226 Q414 236 430 228 L430 246 L0 246 Z"
              fill="${PAPER}"/>

        <!-- Catnip jar & sprigs (left) -->
        <g>
          <path d="M30 112 C28 90 22 68 18 48" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M40 110 C42 86 50 62 56 44" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M35 112 C35 88 37 66 39 50" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>
          <!-- Small catnip leaves -->
          <ellipse cx="18" cy="58" rx="4.5" ry="2.4" transform="rotate(-35 18 58)" fill="${BUTTER}" stroke="${INK}" stroke-width="1.2"/>
          <ellipse cx="26" cy="74" rx="4.5" ry="2.4" transform="rotate(28 26 74)" fill="${SHEET}" stroke="${INK}" stroke-width="1.2"/>
          <ellipse cx="52" cy="56" rx="4.8" ry="2.4" transform="rotate(32 52 56)" fill="${BUTTER}" stroke="${INK}" stroke-width="1.2"/>
          <ellipse cx="44" cy="76" rx="4.5" ry="2.4" transform="rotate(-25 44 76)" fill="${SHEET}" stroke="${INK}" stroke-width="1.2"/>
          <!-- Jar body -->
          <rect x="19" y="109" width="34" height="44" rx="6" fill="${SHEET}" stroke="${INK}" stroke-width="1.7"/>
          <rect x="23" y="103" width="26" height="7" rx="2.5" fill="${SHEET}" stroke="${INK}" stroke-width="1.6"/>
          <path d="M38 110 L52 110 L52 152 L38 152 Z" fill="url(#${hid})" opacity="0.8"/>
          <rect x="19" y="109" width="34" height="44" rx="6" fill="none" stroke="${INK}" stroke-width="1.7"/>
        </g>

        <!-- Woven coaster / mat under yarn ball -->
        <path d="M78 150 L236 150 L248 164 L66 164 Z" fill="${SHEET}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
        <line x1="78" y1="157" x2="236" y2="157" stroke="${INK}" stroke-width="1.1"/>

        <!-- Center hero yarn ball with off-register Butter spot & hatch shading -->
        <g>
          <!-- Off-register butter spot (+4, +3) -->
          <ellipse cx="163" cy="116" rx="54" ry="44" fill="${BUTTER}"/>
          <!-- Main outline -->
          <ellipse cx="158" cy="113" rx="54" ry="43" fill="none" stroke="${INK}" stroke-width="1.9"/>
          <!-- Shadow hatch on lower-right crescent -->
          <path d="M188 78 C211 94 214 134 185 151 C160 160 130 154 116 140 C150 144 182 126 188 78 Z" fill="url(#${hid})"/>
          <!-- Yarn strand curves -->
          <path d="M114 96 C138 80 176 82 204 102" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M107 114 C135 98 175 102 208 121" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M122 142 C142 124 166 112 198 110" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M140 73 C128 96 126 124 138 151" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M168 72 C158 98 156 126 166 153" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
          <!-- Loose trailing yarn thread -->
          <path d="M112 144 C94 152 84 143 74 148 C65 152 62 146 56 148" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
        </g>

        <!-- Wavy delight lines & sparkles above yarn -->
        <path d="M134 55 C130 46 138 38 134 28" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M158 51 C154 41 163 32 158 21" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M182 56 C178 47 186 38 182 29" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>
        ${sparkle(102, 52, 5.5, INK)}
        ${sparkle(216, 48, 6, INK)}
        ${dots([[115, 42, 1.3], [122, 58, 1.1], [202, 42, 1.2], [228, 60, 1.3], [84, 72, 1.2]], INK)}

        <!-- Solid-ink curious black cat poking the yarn ball (right) -->
        <g>
          <!-- Sweeping curled tail -->
          <path d="M394 156 C414 142 422 110 412 88 C406 76 394 78 395 89 C396 102 406 118 392 142"
                stroke="${INK}" stroke-width="12" stroke-linecap="round" fill="none"/>
          <!-- Cat torso -->
          <path d="M312 162 C308 122 320 96 346 94 C376 92 396 118 396 162 Z" fill="${INK}"/>
          <!-- Cat head & pointed ears -->
          <path d="M314 96 L306 54 C305 49 310 47 314 51 L332 69 C342 66 356 66 366 69 L383 51 C387 47 392 49 391 54 L383 96 C381 116 367 125 349 125 C330 125 316 116 314 96 Z" fill="${INK}"/>
          <!-- Playful outstretched paw poking yarn ball -->
          <path d="M318 120 C286 116 254 114 226 118 C214 120 208 127 212 133 C216 139 228 137 240 134 C264 129 290 132 316 138 Z" fill="${INK}"/>
          <!-- Bright butter-yellow almond eyes -->
          <path d="M326 88 Q335 81 343 88 Q335 94 326 88 Z" fill="${BUTTER}"/>
          <path d="M354 88 Q363 81 371 88 Q363 94 354 88 Z" fill="${BUTTER}"/>
          <ellipse cx="334" cy="88" rx="1.8" ry="3.5" fill="${INK}"/>
          <ellipse cx="362" cy="88" rx="1.8" ry="3.5" fill="${INK}"/>
          <!-- Delicate butter nose & whiskers -->
          <polygon points="348,98 345,95 351,95" fill="${BUTTER}" opacity="0.85"/>
          <path d="M318 96 L296 93 M318 101 L298 103" stroke="${INK}" stroke-width="1.25" stroke-linecap="round"/>
          <path d="M379 96 L402 93 M379 101 L400 103" stroke="${INK}" stroke-width="1.25" stroke-linecap="round"/>
        </g>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     2. 12 Bespoke Hand-Drawn Cat Portraits (For 3:4 Picture Plates)
     isDark=true uses #F8E098 stroke and #554E43 fill on #38332C ground!
     isDark=false uses #222322 stroke and #F7F5EC fill on muted plate ground!
     ------------------------------------------------------------------------ */
  function catPortrait(catId, isDark) {
    const stroke = isDark ? BUTTER : INK;
    const fill = isDark ? DARK_FILL : SHEET;
    const accent = isDark ? BUTTER : INK;
    const hid = nextId('hcat');

    const bodyByCat = {
      // 01 布偶猫 — Fluffy cheeks, hatched ear tips & gentle mask
      ragdoll: `
        <path d="M32 98 C30 78 38 66 54 66 C70 66 78 78 76 98 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M38 72 C44 82 64 82 70 72" fill="none" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
        <!-- Fluffy head with wide cheeks -->
        <path d="M27 52 L24 25 L41 36 C48 33 60 33 67 36 L84 25 L81 52 C85 62 76 74 54 74 C32 74 23 62 27 52 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9" stroke-linejoin="round"/>
        <!-- Hatched Ragdoll ear tips & eye mask -->
        <path d="M24 25 L40 36 L27 48 Z" fill="url(#${hid})"/>
        <path d="M84 25 L68 36 L81 48 Z" fill="url(#${hid})"/>
        <ellipse cx="42" cy="52" rx="9" ry="7" fill="url(#${hid})"/>
        <ellipse cx="66" cy="52" rx="9" ry="7" fill="url(#${hid})"/>
        <circle cx="43" cy="52" r="2.8" fill="${accent}"/>
        <circle cx="65" cy="52" r="2.8" fill="${accent}"/>
        <path d="M51 59 L54 61.5 L57 59" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M54 61.5 C52 65 48 65 46 63 M54 61.5 C56 65 60 65 62 63" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
        <!-- Cheek fluff whiskers -->
        <path d="M22 57 L12 55 M23 62 L13 64 M86 57 L96 55 M85 62 L95 64" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>
        ${sparkle(90, 26, 4.2, stroke)}
      `,

      // 02 橘猫 — Plump round face, forehead M stripes, happy eyes, chubby curl
      orange: `
        <path d="M26 98 C22 76 34 62 54 62 C74 62 86 76 82 98 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9"/>
        <path d="M62 66 C78 72 84 85 81 98 L58 98 Z" fill="url(#${hid})"/>
        <path d="M25 53 L25 27 L41 37 C49 34 59 34 67 37 L83 27 L83 53 C86 67 74 76 54 76 C34 76 22 67 25 53 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9" stroke-linejoin="round"/>
        <!-- Tabby M on forehead -->
        <path d="M46 39 L50 45 L54 40 L58 45 L62 39" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Happy curved squint eyes -->
        <path d="M37 54 Q42 48 47 54" stroke="${stroke}" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M61 54 Q66 48 71 54" stroke="${stroke}" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M51 60 L54 62.5 L57 60" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M54 62.5 C51 66 48 66 46 64 M54 62.5 C57 66 60 66 62 64" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
        <!-- Cheek stripes -->
        <path d="M27 56 L35 58 M27 61 L35 62 M81 56 L73 58 M81 61 L73 62" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
        ${dots([[16, 36, 1.3], [92, 42, 1.3], [90, 48, 1.1]], stroke)}
      `,

      // 03 奶牛猫 — Tuxedo mask, bowtie, mischievous wide eyes (on dark plate!)
      tuxedo: `
        <path d="M30 98 C28 78 38 66 54 66 C70 66 80 78 78 98 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9"/>
        <!-- Little bow tie -->
        <path d="M45 76 L54 81 L45 86 Z M63 76 L54 81 L63 86 Z" fill="${stroke}" stroke="${stroke}" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M28 52 L25 22 L43 35 C50 33 58 33 65 35 L83 22 L80 52 C82 65 71 74 54 74 C37 74 26 65 28 52 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9" stroke-linejoin="round"/>
        <!-- Asymmetric tuxedo cow patches -->
        <path d="M25 22 L43 35 C47 45 45 55 29 58 Z" fill="url(#${hid})"/>
        <path d="M83 22 L65 35 C66 44 74 48 80 46 Z" fill="url(#${hid})"/>
        <!-- Wide mischievous eyes -->
        <circle cx="42" cy="52" r="5" fill="${isDark ? '#38332C' : SHEET}" stroke="${stroke}" stroke-width="1.6"/>
        <circle cx="66" cy="52" r="5" fill="${isDark ? '#38332C' : SHEET}" stroke="${stroke}" stroke-width="1.6"/>
        <circle cx="43.5" cy="51.5" r="2.2" fill="${stroke}"/>
        <circle cx="67.5" cy="51.5" r="2.2" fill="${stroke}"/>
        <path d="M51 60 L54 62 L57 60 M54 62 L54 65 M49 65 Q54 69 59 65" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>
        ${sparkle(18, 28, 4.5, stroke)}
      `,

      // 04 英短蓝猫 — Very round chubby jowls, short ears, calm dignified gaze
      british: `
        <path d="M28 98 C25 76 35 66 54 66 C73 66 83 76 80 98 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9"/>
        <path d="M60 68 C74 71 80 82 79 98 L60 98 Z" fill="url(#${hid})"/>
        <path d="M26 52 L28 31 C28 28 32 27 35 30 L43 36 C50 34 58 34 65 36 L73 30 C76 27 80 28 80 31 L82 52 C86 66 75 76 54 76 C33 76 22 66 26 52 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9" stroke-linejoin="round"/>
        <!-- Round dignified eyes -->
        <circle cx="42" cy="53" r="4.5" stroke="${stroke}" stroke-width="1.7" fill="none"/>
        <circle cx="66" cy="53" r="4.5" stroke="${stroke}" stroke-width="1.7" fill="none"/>
        <circle cx="42" cy="53" r="1.9" fill="${accent}"/>
        <circle cx="66" cy="53" r="1.9" fill="${accent}"/>
        <!-- Calm flat little mouth -->
        <path d="M51 60 L54 62.5 L57 60" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M48 65 Q54 67 60 65" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M21 59 L12 59 M22 64 L14 66 M87 59 L96 59 M86 64 L94 66" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>
      `,

      // 05 暹罗猫 — Sleek wedge face, large pointed ears, dark mask, chatty mouth
      siamese: `
        <path d="M37 98 C37 80 43 68 54 68 C65 68 71 80 71 98 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
        <!-- Sleek wedge head with tall ears -->
        <path d="M31 50 L20 20 L44 35 C50 33 58 33 64 35 L88 20 L77 50 C75 63 66 74 54 74 C42 74 33 63 31 50 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9" stroke-linejoin="round"/>
        <!-- Hatched Siamese ears & center mask -->
        <path d="M20 20 L42 35 L31 48 Z" fill="url(#${hid})"/>
        <path d="M88 20 L66 35 L77 48 Z" fill="url(#${hid})"/>
        <ellipse cx="54" cy="56" rx="16" ry="11" fill="url(#${hid})"/>
        <!-- Almond expressive eyes -->
        <path d="M38 51 Q43 47 48 51 Q43 55 38 51 Z" fill="${accent}"/>
        <path d="M60 51 Q65 47 70 51 Q65 55 60 51 Z" fill="${accent}"/>
        <!-- Open chatty little meow mouth -->
        <ellipse cx="54" cy="64" rx="3.2" ry="3.8" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
        <!-- Speech sparkle -->
        <path d="M86 58 Q92 54 94 49" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
        ${sparkle(92, 42, 4, stroke)}
      `,

      // 06 三花猫 — Three distinct patches (solid, hatch, cream), proud poised gaze
      calico: `
        <path d="M31 98 C30 78 39 66 54 66 C69 66 78 78 77 98 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>
        <path d="M29 52 L25 23 L43 35 C50 33 58 33 65 35 L83 23 L79 52 C81 65 70 74 54 74 C38 74 27 65 29 52 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9" stroke-linejoin="round"/>
        <!-- Patch 1: Solid ink right ear & temple -->
        <path d="M83 23 L66 35 C68 45 73 50 79 51 Z" fill="${accent}"/>
        <!-- Patch 2: Hatched left cheek & ear -->
        <path d="M25 23 L43 35 C42 46 36 53 29 56 Z" fill="url(#${hid})"/>
        <!-- Patch 3: Small hatched spot on chin/shoulder -->
        <path d="M31 82 C42 79 48 86 46 98 L31 98 Z" fill="url(#${hid})"/>
        <!-- Proud almond eyes -->
        <path d="M37 52 Q43 48 48 53" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="43" cy="53" r="2.2" fill="${accent}"/>
        <path d="M60 53 Q65 48 71 52" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="65" cy="53" r="2.2" fill="${accent}"/>
        <path d="M51 60 L54 62 L57 60 M50 65 Q54 63 58 65" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>
        ${sparkle(18, 68, 4, stroke)}
      `,

      // 07 狸花猫 — Sharp alert ears, crisp tabby stripes, focused gaze
      dragonli: `
        <path d="M31 98 C30 78 40 66 54 66 C68 66 78 78 77 98 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9"/>
        <path d="M40 76 L54 80 L68 76 M37 86 L54 90 L71 86" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M29 50 L24 21 L43 34 C50 32 58 32 65 34 L84 21 L79 50 C80 64 70 73 54 73 C38 73 28 64 29 50 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9" stroke-linejoin="round"/>
        <!-- Crisp tabby forehead & side stripes -->
        <path d="M54 34 L54 45 M46 35 L48 44 M62 35 L60 44" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M29 50 L37 51 M29 56 L36 56 M79 50 L71 51 M79 56 L72 56" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>
        <!-- Keen watchful eyes -->
        <path d="M37 51 Q43 47 48 52 Q43 56 37 51 Z" fill="none" stroke="${stroke}" stroke-width="1.6"/>
        <ellipse cx="43" cy="51.5" rx="1.6" ry="2.8" fill="${accent}"/>
        <path d="M60 52 Q65 47 71 51 Q65 56 60 52 Z" fill="none" stroke="${stroke}" stroke-width="1.6"/>
        <ellipse cx="65" cy="51.5" rx="1.6" ry="2.8" fill="${accent}"/>
        <path d="M51 59 L54 61.5 L57 59 M54 61.5 L54 65 M49 66 L59 66" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>
      `,

      // 08 玄猫 — Sleek nocturnal silhouette with glowing butter almond eyes & moon (on dark plate!)
      black: `
        <!-- Curled tail rising behind -->
        <path d="M74 96 C90 88 92 66 84 56" stroke="${stroke}" stroke-width="3.2" stroke-linecap="round" fill="none"/>
        <path d="M33 98 C32 76 41 64 54 64 C67 64 76 76 75 98 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9"/>
        <path d="M30 52 L25 22 L43 36 C50 34 58 34 65 36 L83 22 L78 52 C79 65 69 73 54 73 C39 73 29 65 30 52 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9" stroke-linejoin="round"/>
        <!-- Glowing almond eyes -->
        <path d="M36 52 Q42 46 48 52 Q42 57 36 52 Z" fill="${stroke}"/>
        <path d="M60 52 Q66 46 72 52 Q66 57 60 52 Z" fill="${stroke}"/>
        <ellipse cx="42" cy="52" rx="1.5" ry="3.2" fill="${isDark ? '#38332C' : SHEET}"/>
        <ellipse cx="66" cy="52" rx="1.5" ry="3.2" fill="${isDark ? '#38332C' : SHEET}"/>
        <path d="M52 60 L54 62 L56 60" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M27 57 L14 55 M27 62 L15 64 M81 57 L94 55 M81 62 L93 64" stroke="${stroke}" stroke-width="1.25" stroke-linecap="round"/>
        <!-- Tiny crescent moon garnish -->
        <path d="M20 26 A6 6 0 1 0 27 33 A4.5 4.5 0 1 1 20 26 Z" fill="${stroke}"/>
        ${sparkle(89, 28, 3.8, stroke)}
      `,

      // 09 美短虎斑 — Classic tabby cheek swirls, bright happy eyes, collar bell
      american: `
        <path d="M30 98 C28 78 38 66 54 66 C70 66 80 78 78 98 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9"/>
        <!-- Collar & little bell -->
        <path d="M37 73 Q54 81 71 73" stroke="${stroke}" stroke-width="2.1" stroke-linecap="round"/>
        <circle cx="54" cy="82" r="4.5" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>
        <line x1="51" y1="83" x2="57" y2="83" stroke="${stroke}" stroke-width="1.2"/>
        <path d="M27 52 L26 25 L42 36 C49 34 59 34 66 36 L82 25 L81 52 C84 65 73 74 54 74 C35 74 24 65 27 52 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9" stroke-linejoin="round"/>
        <!-- Classic swirl markings -->
        <path d="M47 39 L51 44 L54 40 L57 44 L61 39" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M29 58 C33 56 35 61 32 63 M79 58 C75 56 73 61 76 63" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
        <circle cx="42" cy="52" r="3.4" fill="${accent}"/>
        <circle cx="66" cy="52" r="3.4" fill="${accent}"/>
        <circle cx="43.2" cy="50.8" r="1" fill="${fill}"/>
        <circle cx="67.2" cy="50.8" r="1" fill="${fill}"/>
        <path d="M51 59 L54 61.5 L57 59 M54 61.5 C51 65 48 65 46 63 M54 61.5 C57 65 60 65 62 63" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>
        ${sparkle(91, 30, 4, stroke)}
      `,

      // 10 缅因猫 — Lynx ear tufts, lush hatched lion-like mane ruff, noble eyes
      maine: `
        <!-- Lush mane ruff -->
        <path d="M24 98 C20 82 24 68 35 64 L32 72 L42 70 L46 78 L54 73 L62 78 L66 70 L76 72 L73 64 C84 68 88 82 84 98 Z" fill="url(#${hid})" stroke="${stroke}" stroke-width="1.7" stroke-linejoin="round"/>
        <path d="M29 52 L24 22 L43 35 C50 33 58 33 65 35 L84 22 L79 52 C80 65 70 74 54 74 C38 74 28 65 29 52 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9" stroke-linejoin="round"/>
        <!-- Lynx ear tufts! -->
        <path d="M24 22 L21 14 M26 22 L28 15 M84 22 L87 14 M82 22 L80 15" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round"/>
        <!-- Gentle noble eyes -->
        <ellipse cx="42" cy="51" rx="4.2" ry="3.4" stroke="${stroke}" stroke-width="1.6" fill="none"/>
        <ellipse cx="66" cy="51" rx="4.2" ry="3.4" stroke="${stroke}" stroke-width="1.6" fill="none"/>
        <circle cx="42" cy="51" r="1.9" fill="${accent}"/>
        <circle cx="66" cy="51" r="1.9" fill="${accent}"/>
        <!-- Square noble muzzle -->
        <path d="M47 61 C47 57 61 57 61 61 C61 67 47 67 47 61 Z" fill="none" stroke="${stroke}" stroke-width="1.4"/>
        <path d="M51 60 L54 62.5 L57 60" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round"/>
      `,

      // 11 无毛猫 — Huge bat-like ears, cute forehead wrinkles, cozy striped collar
      sphynx: `
        <!-- Cozy turtleneck sweater -->
        <path d="M35 98 C35 80 42 70 54 70 C66 70 73 80 73 98 Z" fill="url(#${hid})" stroke="${stroke}" stroke-width="1.8"/>
        <path d="M41 72 L67 72 M39 78 L69 78" stroke="${stroke}" stroke-width="1.5"/>
        <!-- Huge iconic ears + sculpted head -->
        <path d="M34 50 C20 44 12 31 15 20 C24 20 35 28 43 36 C50 34 58 34 65 36 C73 28 84 20 93 20 C96 31 88 44 74 50 C73 63 65 73 54 73 C43 73 35 63 34 50 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9" stroke-linejoin="round"/>
        <!-- Inner ear lines -->
        <path d="M21 26 C26 30 31 35 34 42 M87 26 C82 30 77 35 74 42" stroke="${stroke}" stroke-width="1.3" stroke-linecap="round"/>
        <!-- Forehead wrinkle lines -->
        <path d="M46 40 Q54 38 62 40 M48 44 Q54 42.5 60 44" stroke="${stroke}" stroke-width="1.2" stroke-linecap="round"/>
        <!-- Big soulful lemon eyes -->
        <ellipse cx="43" cy="54" rx="5.5" ry="4.5" stroke="${stroke}" stroke-width="1.6" fill="none"/>
        <ellipse cx="65" cy="54" rx="5.5" ry="4.5" stroke="${stroke}" stroke-width="1.6" fill="none"/>
        <circle cx="43" cy="54" r="2.3" fill="${accent}"/>
        <circle cx="65" cy="54" r="2.3" fill="${accent}"/>
        <path d="M51 62 L54 64 L57 62 M50 67 Q54 69.5 58 67" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
        ${sparkle(54, 18, 4, stroke)}
      `,

      // 12 矮脚猫 — Compact round head + adorable tiny stubby front paws peeking!
      munchkin: `
        <!-- Compact sitting body with short stubby paws -->
        <path d="M31 96 C29 78 38 67 54 67 C70 67 79 78 77 96 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9"/>
        <path d="M62 72 C74 75 78 84 76 96 L62 96 Z" fill="url(#${hid})"/>
        <!-- Cute tiny front paws -->
        <ellipse cx="43" cy="94" rx="6.5" ry="4.5" fill="${fill}" stroke="${stroke}" stroke-width="1.7"/>
        <ellipse cx="65" cy="94" rx="6.5" ry="4.5" fill="${fill}" stroke="${stroke}" stroke-width="1.7"/>
        <line x1="41" y1="95" x2="41" y2="98" stroke="${stroke}" stroke-width="1.2"/>
        <line x1="45" y1="95" x2="45" y2="98" stroke="${stroke}" stroke-width="1.2"/>
        <line x1="63" y1="95" x2="63" y2="98" stroke="${stroke}" stroke-width="1.2"/>
        <line x1="67" y1="95" x2="67" y2="98" stroke="${stroke}" stroke-width="1.2"/>
        <!-- Round sweet head -->
        <path d="M29 52 L27 28 L43 38 C50 36 58 36 65 38 L81 28 L79 52 C82 64 71 72 54 72 C37 72 26 64 29 52 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.9" stroke-linejoin="round"/>
        <circle cx="43" cy="53" r="3.6" fill="${accent}"/>
        <circle cx="65" cy="53" r="3.6" fill="${accent}"/>
        <circle cx="44.2" cy="51.8" r="1.1" fill="${fill}"/>
        <circle cx="66.2" cy="51.8" r="1.1" fill="${fill}"/>
        <path d="M51 59 L54 61.5 L57 59 M54 61.5 C51 64.5 48 64.5 46 63 M54 61.5 C57 64.5 60 64.5 62 63" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>
        ${dots([[17, 44, 1.3], [91, 44, 1.3], [88, 38, 1.1]], stroke)}
      `
    };

    const bodyContent = bodyByCat[catId] || bodyByCat.ragdoll;
    return `
      <svg viewBox="0 0 108 106" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${hatchDef(hid, stroke, 3.8)}
        <!-- Subtle 1px offset double-stroke wobble per DESIGN.md Drawing Rules -->
        <g transform="translate(0.9, 0.7)" opacity="0.28">${bodyContent}</g>
        <g>${bodyContent}</g>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     3. Pen-Line Doodles with Off-Register Butter Spot (#F8E098)
     Used on Sheet header sides, Quiz chapter plate, and Tilted Sketch Sticker!
     ------------------------------------------------------------------------ */
  function doodle(key, mode) {
    // mode === 'plate': draws in ink over #F7F5EC (no butter fill)
    // default ('paper'): off-register butter spot + ink line + hatch + sparkle
    const isPlate = mode === 'plate';
    const fillSpot = isPlate ? SHEET : BUTTER;
    const shiftX = isPlate ? 0 : 3;
    const shiftY = isPlate ? 0 : 2.2;
    const hid = nextId('hdood');

    const shapes = {
      sunbeam: `
        <circle cx="${44 + shiftX}" cy="${36 + shiftY}" r="14" fill="${fillSpot}"/>
        <circle cx="44" cy="36" r="14" fill="${isPlate ? SHEET : 'none'}" stroke="${INK}" stroke-width="1.8"/>
        <path d="M44 12 L44 17 M44 55 L44 60 M20 36 L25 36 M63 36 L68 36 M27 19 L31 23 M57 49 L61 53 M61 19 L57 23 M31 49 L27 53" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
        ${sparkle(75, 18, 4.5, INK)}
        ${dots([[16, 22, 1.2], [72, 54, 1.3]], INK)}
      `,
      teacup: `
        <path d="M${22 + shiftX} ${26 + shiftY} H${62 + shiftX} V${45 + shiftY} C${62 + shiftX} ${56 + shiftY} ${53 + shiftX} ${61 + shiftY} ${42 + shiftX} ${61 + shiftY} C${31 + shiftX} ${61 + shiftY} ${22 + shiftX} ${56 + shiftY} ${22 + shiftX} ${45 + shiftY} Z" fill="${fillSpot}"/>
        <path d="M22 26 H62 V45 C62 56 53 61 42 61 C31 61 22 56 22 45 Z" fill="${isPlate ? SHEET : 'none'}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M46 27 H61 V45 C61 54 54 59 46 60 Z" fill="url(#${hid})"/>
        <path d="M62 32 C72 32 72 48 62 48" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M35 19 C33 14 37 11 35 7 M47 19 C45 14 49 11 47 7" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>
        ${dots([[14, 48, 1.2], [75, 24, 1.2]], INK)}
      `,
      box: `
        <polygon points="${20 + shiftX},${28 + shiftY} ${68 + shiftX},${28 + shiftY} ${68 + shiftX},${58 + shiftY} ${20 + shiftX},${58 + shiftY}" fill="${fillSpot}"/>
        <rect x="20" y="28" width="48" height="30" rx="2" fill="${isPlate ? SHEET : 'none'}" stroke="${INK}" stroke-width="1.8"/>
        <path d="M20 28 L12 18 L40 18 L44 28 M68 28 L76 18 L48 18 L44 28" fill="${isPlate ? SHEET : 'none'}" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
        <path d="M48 29 H67 V57 H48 Z" fill="url(#${hid})"/>
        <!-- Little cat ears peeking out of the box! -->
        <path d="M36 28 L37 16 L43 24 L49 24 L55 16 L56 28" fill="${SHEET}" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
        ${sparkle(77, 46, 4, INK)}
      `,
      plant: `
        <path d="M${30 + shiftX} ${40 + shiftY} H${58 + shiftX} L${54 + shiftX} ${62 + shiftY} H${34 + shiftX} Z" fill="${fillSpot}"/>
        <path d="M30 40 H58 L54 62 H34 Z" fill="${isPlate ? SHEET : 'none'}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M46 41 H57 L53.5 61 H46 Z" fill="url(#${hid})"/>
        <path d="M44 40 C44 28 32 22 24 22 C24 31 32 37 44 40 Z" fill="${SHEET}" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
        <path d="M44 40 C44 24 54 15 64 14 C64 25 56 35 44 40 Z" fill="${fillSpot}" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
        ${sparkle(22, 14, 4, INK)}
      `,
      bell: `
        <circle cx="${44 + shiftX}" cy="${40 + shiftY}" r="18" fill="${fillSpot}"/>
        <circle cx="44" cy="40" r="18" fill="${isPlate ? SHEET : 'none'}" stroke="${INK}" stroke-width="1.8"/>
        <path d="M50 23 A18 18 0 0 1 52 56 L46 56 Z" fill="url(#${hid})"/>
        <path d="M39 22 C39 16 49 16 49 22" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="27" y1="42" x2="61" y2="42" stroke="${INK}" stroke-width="1.6"/>
        <circle cx="44" cy="48" r="2.8" fill="${INK}"/>
        <line x1="44" y1="48" x2="44" y2="57" stroke="${INK}" stroke-width="1.7"/>
        ${sparkle(72, 24, 4.5, INK)}
      `,
      paw: `
        <ellipse cx="${44 + shiftX}" cy="${45 + shiftY}" rx="15" ry="12" fill="${fillSpot}"/>
        <ellipse cx="44" cy="45" rx="15" ry="12" fill="${isPlate ? SHEET : 'none'}" stroke="${INK}" stroke-width="1.8"/>
        <ellipse cx="26" cy="29" rx="5.5" ry="7" transform="rotate(-18 26 29)" fill="${fillSpot}" stroke="${INK}" stroke-width="1.7"/>
        <ellipse cx="38" cy="21" rx="5.5" ry="7.5" transform="rotate(-6 38 21)" fill="${fillSpot}" stroke="${INK}" stroke-width="1.7"/>
        <ellipse cx="51" cy="21" rx="5.5" ry="7.5" transform="rotate(6 51 21)" fill="${fillSpot}" stroke="${INK}" stroke-width="1.7"/>
        <ellipse cx="63" cy="29" rx="5.5" ry="7" transform="rotate(18 63 29)" fill="${fillSpot}" stroke="${INK}" stroke-width="1.7"/>
        ${dots([[16, 48, 1.3], [74, 48, 1.3], [76, 41, 1.1]], INK)}
      `,
      fish: `
        <path d="M${18 + shiftX} ${37 + shiftY} C${28 + shiftX} ${21 + shiftY} ${54 + shiftX} ${21 + shiftY} ${64 + shiftX} ${37 + shiftY} C${54 + shiftX} ${53 + shiftY} ${28 + shiftX} ${53 + shiftY} ${18 + shiftX} ${37 + shiftY} Z" fill="${fillSpot}"/>
        <path d="M18 37 C28 21 54 21 64 37 C54 53 28 53 18 37 Z" fill="${isPlate ? SHEET : 'none'}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M63 37 L76 26 L73 37 L76 48 Z" fill="${fillSpot}" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
        <path d="M40 25 C46 31 46 43 40 49" stroke="${INK}" stroke-width="1.5"/>
        <path d="M44 26 H58 V48 H44 Z" fill="url(#${hid})" opacity="0.7"/>
        <circle cx="30" cy="35" r="2.2" fill="${INK}"/>
        ${sparkle(16, 20, 4, INK)}
      `,
      yarn: `
        <circle cx="${44 + shiftX}" cy="${37 + shiftY}" r="19" fill="${fillSpot}"/>
        <circle cx="44" cy="37" r="19" fill="${isPlate ? SHEET : 'none'}" stroke="${INK}" stroke-width="1.8"/>
        <path d="M27 31 C38 24 52 26 61 36 M26 42 C38 35 52 38 60 47 M39 19 C35 32 36 45 42 55" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M58 50 C68 56 74 49 82 54" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
        ${sparkle(18, 22, 4.2, INK)}
      `,
      moon: `
        <path d="M${52 + shiftX} ${16 + shiftY} A21 21 0 1 0 ${62 + shiftX} ${52 + shiftY} A16 16 0 1 1 ${52 + shiftX} ${16 + shiftY} Z" fill="${fillSpot}"/>
        <path d="M52 16 A21 21 0 1 0 62 52 A16 16 0 1 1 52 16 Z" fill="${isPlate ? SHEET : 'none'}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        ${sparkle(65, 24, 5, INK)}
        ${dots([[72, 36, 1.3], [58, 36, 1.1], [20, 20, 1.2]], INK)}
      `,
      crown: `
        <path d="M${20 + shiftX} ${50 + shiftY} L${17 + shiftX} ${25 + shiftY} L${33 + shiftX} ${36 + shiftY} L${44 + shiftX} ${19 + shiftY} L${55 + shiftX} ${36 + shiftY} L${71 + shiftX} ${25 + shiftY} L${68 + shiftX} ${50 + shiftY} Z" fill="${fillSpot}"/>
        <path d="M20 50 L17 25 L33 36 L44 19 L55 36 L71 25 L68 50 Z" fill="${isPlate ? SHEET : 'none'}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        <line x1="20" y1="56" x2="68" y2="56" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
        ${sparkle(76, 18, 4, INK)}
      `,
      leaf: `
        <path d="M${22 + shiftX} ${54 + shiftY} C${22 + shiftX} ${26 + shiftY} ${48 + shiftX} ${16 + shiftY} ${68 + shiftX} ${18 + shiftY} C${66 + shiftX} ${42 + shiftY} ${50 + shiftX} ${56 + shiftY} ${22 + shiftX} ${54 + shiftY} Z" fill="${fillSpot}"/>
        <path d="M22 54 C22 26 48 16 68 18 C66 42 50 56 22 54 Z" fill="${isPlate ? SHEET : 'none'}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M16 59 L62 23 M36 44 L36 32 M47 35 L58 35" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
        ${dots([[74, 42, 1.3], [22, 22, 1.2]], INK)}
      `,
      ball: `
        <circle cx="${44 + shiftX}" cy="${37 + shiftY}" r="18" fill="${fillSpot}"/>
        <circle cx="44" cy="37" r="18" fill="${isPlate ? SHEET : 'none'}" stroke="${INK}" stroke-width="1.8"/>
        <path d="M29 27 C40 34 48 41 59 47 M32 51 C40 40 48 32 56 23" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
        ${sparkle(72, 22, 4.5, INK)}
      `,
      blanket: `
        <rect x="${18 + shiftX}" y="${22 + shiftY}" width="52" height="32" rx="6" fill="${fillSpot}"/>
        <rect x="18" y="22" width="52" height="32" rx="6" fill="${isPlate ? SHEET : 'none'}" stroke="${INK}" stroke-width="1.8"/>
        <path d="M18 33 H70 M18 44 H70 M34 22 V54 M54 22 V54" stroke="${INK}" stroke-width="1.2" opacity="0.75"/>
        <path d="M24 54 L24 60 M36 54 L36 60 M52 54 L52 60 M64 54 L64 60" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
        ${sparkle(76, 18, 4, INK)}
      `,
      star: `
        <path d="M${44 + shiftX} ${15 + shiftY} L${50 + shiftX} ${31 + shiftY} L${67 + shiftX} ${33 + shiftY} L${54 + shiftX} ${44 + shiftY} L${58 + shiftX} ${60 + shiftY} L${44 + shiftX} ${51 + shiftY} L${30 + shiftX} ${60 + shiftY} L${34 + shiftX} ${44 + shiftY} L${21 + shiftX} ${33 + shiftY} L${38 + shiftX} ${31 + shiftY} Z" fill="${fillSpot}"/>
        <path d="M44 15 L50 31 L67 33 L54 44 L58 60 L44 51 L30 60 L34 44 L21 33 L38 31 Z" fill="${isPlate ? SHEET : 'none'}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        ${dots([[17, 22, 1.3], [73, 52, 1.3], [70, 20, 1.2]], INK)}
      `,
      ribbon: `
        <path d="M${44 + shiftX} ${37 + shiftY} C${28 + shiftX} ${22 + shiftY} ${16 + shiftX} ${27 + shiftY} ${19 + shiftX} ${39 + shiftY} C${22 + shiftX} ${48 + shiftY} ${34 + shiftX} ${44 + shiftY} ${44 + shiftX} ${37 + shiftY} Z" fill="${fillSpot}"/>
        <path d="M${44 + shiftX} ${37 + shiftY} C${60 + shiftX} ${22 + shiftY} ${72 + shiftX} ${27 + shiftY} ${69 + shiftX} ${39 + shiftY} C${66 + shiftX} ${48 + shiftY} ${54 + shiftX} ${44 + shiftY} ${44 + shiftX} ${37 + shiftY} Z" fill="${fillSpot}"/>
        <path d="M44 37 C28 22 16 27 19 39 C22 48 34 44 44 37 Z M44 37 C60 22 72 27 69 39 C66 48 54 44 44 37 Z" fill="${isPlate ? SHEET : 'none'}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        <circle cx="44" cy="37" r="4.5" fill="${SHEET}" stroke="${INK}" stroke-width="1.7"/>
        <path d="M41 41 L33 58 M47 41 L55 58" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
        ${sparkle(74, 20, 4, INK)}
      `
    };

    return `
      <svg viewBox="0 0 88 70" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        ${hatchDef(hid, INK, 4)}
        ${shapes[key] || shapes.paw}
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     4. Signature Butter Hatch Atoms
     ------------------------------------------------------------------------ */

  // 40pt Header Avatar: line-drawn cat face over off-register butter disc
  function headerAvatar() {
    return `
      <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="24" cy="23.5" r="17.5" fill="${BUTTER}"/>
        <circle cx="21" cy="21" r="18" stroke="${INK}" stroke-width="1.5"/>
        <path d="M12 22 L11 12 L18 16.5 C20 15.8 22 15.8 24 16.5 L31 12 L30 22 C31 28 27 32 21 32 C15 32 11 28 12 22 Z" fill="${SHEET}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>
        <circle cx="17.5" cy="22.5" r="1.4" fill="${INK}"/>
        <circle cx="24.5" cy="22.5" r="1.4" fill="${INK}"/>
        <path d="M19.5 26.2 L21 27.4 L22.5 26.2" stroke="${INK}" stroke-width="1.3" stroke-linecap="round"/>
      </svg>
    `;
  }

  // 20x38 Bookmark Ribbon with V-notch & off-register butter fill
  function bookmarkRibbon() {
    return `
      <svg viewBox="0 0 26 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M5 4 H24 V41 L14.5 33 L5 41 Z" fill="${BUTTER}"/>
        <path d="M3 2 H22 V39 L12.5 31 L3 39 Z" fill="none" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
      </svg>
    `;
  }

  // Sine Squiggle Underline (amplitude ~2px, wavelength 9px)
  function squiggle(width) {
    const w = width || 54;
    const step = 9;
    let d = 'M 1 4';
    for (let x = 1; x < w - 2; x += step) {
      const mid = x + step / 2;
      const end = Math.min(x + step, w - 1);
      d += ` Q ${x + step * 0.25} 1, ${mid} 4 Q ${x + step * 0.75} 7, ${end} 4`;
    }
    return `
      <svg class="bh-squiggle-svg" width="${w}" height="8" viewBox="0 0 ${w} 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="${d}" stroke="${INK}" stroke-width="1.5" stroke-linecap="round" fill="none"/>
      </svg>
    `;
  }

  // Slow shallow wavy ink rule for the top of the bottom Tab Bar
  function tabBarWave() {
    return `
      <svg class="bh-tabbar-wave" viewBox="0 0 440 8" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M0 4 Q55 1.2 110 4 T220 4 T330 4 T440 4" stroke="${INK}" stroke-width="1.45" fill="none"/>
      </svg>
    `;
  }

  // Pen-drawn Pencil hanging off the top-right corner of Note Card
  function notePencil() {
    return `
      <svg viewBox="0 0 76 82" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="rotate(34 38 41)">
          <!-- Off-register butter body -->
          <rect x="33" y="16" width="13" height="44" rx="1.5" fill="${BUTTER}"/>
          <!-- Ink outline -->
          <rect x="30" y="14" width="13" height="44" rx="1.5" fill="none" stroke="${INK}" stroke-width="1.7"/>
          <!-- Eraser top -->
          <path d="M30 14 V9 C30 6.5 32 5 36.5 5 C41 5 43 6.5 43 9 V14" fill="${SHEET}" stroke="${INK}" stroke-width="1.7"/>
          <line x1="30" y1="18" x2="43" y2="18" stroke="${INK}" stroke-width="1.4"/>
          <line x1="35" y1="18" x2="35" y2="58" stroke="${INK}" stroke-width="1.1"/>
          <line x1="39" y1="18" x2="39" y2="58" stroke="${INK}" stroke-width="1.1"/>
          <!-- Tip -->
          <path d="M30 58 L36.5 73 L43 58 Z" fill="${SHEET}" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
          <path d="M34.3 67.5 L36.5 73 L38.7 67.5 Z" fill="${INK}"/>
        </g>
      </svg>
    `;
  }

  // Bottle-Green Half-Circle Gauge SVG (124x62 arc, 7px round stroke)
  function halfGauge(percent) {
    const p = Math.max(5, Math.min(100, percent || 80));
    const r = 52;
    const cx = 64;
    const cy = 60;
    const arcLen = Math.PI * r; // ~163.36
    const filled = (p / 100) * arcLen;
    return `
      <svg class="bh-gauge-svg" viewBox="0 0 128 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}"
              stroke="#D9D2BD" stroke-width="7.5" stroke-linecap="round" fill="none"/>
        <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}"
              stroke="#218871" stroke-width="7.5" stroke-linecap="round" fill="none"
              stroke-dasharray="${filled.toFixed(1)} ${arcLen.toFixed(1)}"/>
      </svg>
    `;
  }

  // Clean 1.6px Ink Line UI Icons (ZERO emoji!)
  function uiIcon(name, color) {
    const c = color || 'currentColor';
    const map = {
      back: `<path d="M13.5 5.5 L7.5 11.5 L13.5 17.5" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,
      plus: `<path d="M11.5 5.5 V17.5 M5.5 11.5 H17.5" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/>`,
      restart: `<path d="M6.5 11.5 A5.5 5.5 0 1 1 8.5 15.8 M6.5 7.5 V11.5 H10.5" stroke="${c}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`,
      share: `<path d="M11.5 14.5 V5.5 M8 8.8 L11.5 5.3 L15 8.8 M6.5 12.5 V16.5 C6.5 17.3 7.2 18 8 18 H15 C15.8 18 16.5 17.3 16.5 16.5 V12.5" stroke="${c}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`,
      more: `<circle cx="6.5" cy="11.5" r="1.4" fill="${c}"/><circle cx="11.5" cy="11.5" r="1.4" fill="${c}"/><circle cx="16.5" cy="11.5" r="1.4" fill="${c}"/>`,
      close: `<path d="M6.5 6.5 L16.5 16.5 M16.5 6.5 L6.5 16.5" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/>`,
      check: `<path d="M6 12 L9.8 15.8 L17 7.8" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
      quiz: `<rect x="5" y="4.5" width="13" height="14.5" rx="2.5" stroke="${c}" stroke-width="1.6"/><path d="M8.5 9 H14.5 M8.5 12.5 H13 M8.5 16 H11.5" stroke="${c}" stroke-width="1.5" stroke-linecap="round"/>`,
      result: `<path d="M6 9.5 L5.2 4.8 L9.5 7.2 C10.8 6.8 12.2 6.8 13.5 7.2 L17.8 4.8 L17 9.5 C17.6 14 15.2 17.5 11.5 17.5 C7.8 17.5 5.4 14 6 9.5 Z" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="9.6" cy="11.6" r="1" fill="${c}"/><circle cx="13.4" cy="11.6" r="1" fill="${c}"/>`,
      cats: `<rect x="4.5" y="4.5" width="5.5" height="6.8" rx="1.3" stroke="${c}" stroke-width="1.5"/><rect x="13" y="4.5" width="5.5" height="6.8" rx="1.3" stroke="${c}" stroke-width="1.5"/><rect x="4.5" y="13.2" width="5.5" height="5.3" rx="1.3" stroke="${c}" stroke-width="1.5"/><rect x="13" y="13.2" width="5.5" height="5.3" rx="1.3" stroke="${c}" stroke-width="1.5"/>`,
      match: `<path d="M11.5 18 C7 14.8 4.8 12.2 4.8 9.2 C4.8 7 6.5 5.4 8.6 5.4 C9.9 5.4 10.9 6.1 11.5 7.2 C12.1 6.1 13.1 5.4 14.4 5.4 C16.5 5.4 18.2 7 18.2 9.2 C18.2 12.2 16 14.8 11.5 18 Z" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>`,
      swap: `<path d="M5.5 8.5 H17.5 M14.5 5.5 L17.5 8.5 L14.5 11.5 M17.5 14.5 H5.5 M8.5 11.5 L5.5 14.5 L8.5 17.5" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`,
      pawSolid: `<ellipse cx="11.5" cy="14" rx="4.2" ry="3.3" fill="${c}"/><circle cx="7" cy="9.8" r="1.7" fill="${c}"/><circle cx="10" cy="7.6" r="1.7" fill="${c}"/><circle cx="13.2" cy="7.6" r="1.7" fill="${c}"/><circle cx="16" cy="9.8" r="1.7" fill="${c}"/>`,
      clock: `<circle cx="11.5" cy="11.5" r="7" stroke="${c}" stroke-width="1.7"/><path d="M11.5 8 V11.8 L14 13.5" stroke="${c}" stroke-width="1.7" stroke-linecap="round"/>`,
      spark: `<path d="M11.5 4.5 V18.5 M4.5 11.5 H18.5 M6.8 6.8 L16.2 16.2 M16.2 6.8 L6.8 16.2" stroke="${c}" stroke-width="1.5" stroke-linecap="round"/>`,
      download: `<path d="M11.5 5 V14.5 M8 11.2 L11.5 14.8 L15 11.2 M5.5 17.5 H17.5" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`
    };
    return `<svg viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${map[name] || ''}</svg>`;
  }

  return {
    coverScene,
    catPortrait,
    doodle,
    headerAvatar,
    bookmarkRibbon,
    squiggle,
    tabBarWave,
    notePencil,
    halfGauge,
    uiIcon
  };
})();
