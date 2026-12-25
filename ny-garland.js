/**
 * Новогодняя гирлянда для Once Human Wiki
 * Заснеженные еловые ветки + объёмные ёлочные шары + фигурные лампочки + интерактив
 */
(function () {
  'use strict';

  const BLINK_MODES = ['alternate', 'wave', 'twinkle', 'steady'];
  let currentModeIndex = 0;

  function injectStyles() {
    if (document.getElementById('nyGarlandStyles')) return;
    const style = document.createElement('style');
    style.id = 'nyGarlandStyles';
    style.textContent = `
      .header {
        padding-top: 94px !important;
        overflow: visible;
      }

      .ny-garland-wrap {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 112px;
        pointer-events: none;
        z-index: 60;
        overflow: hidden;
        user-select: none;
      }

      .ny-branches {
        position: absolute;
        top: -6px;
        left: 0;
        right: 0;
        height: 92px;
        background-image: url('images/ny-branches.webp');
        background-repeat: repeat-x;
        background-position: top center;
        background-size: auto 92px;
        filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.72));
        z-index: 2;
      }

      .ny-wire-svg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 80px;
        z-index: 4;
        overflow: visible;
      }

      .ny-ornaments-layer {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 112px;
        z-index: 3;
      }

      .ny-ornament {
        position: absolute;
        top: 0;
        transform-origin: top center;
        pointer-events: auto;
        cursor: pointer;
        filter: drop-shadow(0 5px 8px rgba(0, 0, 0, 0.65));
        animation: nySway var(--sway-dur, 4.5s) ease-in-out infinite alternate;
        animation-delay: var(--sway-delay, 0s);
        will-change: transform;
      }

      .ny-ornament:hover,
      .ny-ornament.ny-swinging {
        animation: nyHoverSwing 0.95s ease-in-out;
      }

      @keyframes nySway {
        0% { transform: rotate(calc(var(--sway-ang, 2.5deg) * -1)); }
        100% { transform: rotate(var(--sway-ang, 2.5deg)); }
      }

      @keyframes nyHoverSwing {
        0% { transform: rotate(0deg); }
        18% { transform: rotate(13deg); }
        42% { transform: rotate(-10deg); }
        66% { transform: rotate(6deg); }
        84% { transform: rotate(-3deg); }
        100% { transform: rotate(0deg); }
      }

      .ny-bulbs-layer {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 95px;
        z-index: 5;
      }

      .ny-bulb-wrap {
        position: absolute;
        transform-origin: top center;
        pointer-events: auto;
        cursor: pointer;
        will-change: opacity, filter;
      }

      /* Режим 1: В противофазе (по умолчанию) */
      .ny-garland-wrap[data-mode="alternate"] .ny-bulb-wrap {
        animation: nyBulbGlow 2.2s ease-in-out infinite alternate;
        animation-delay: var(--b-alt-delay, 0s);
      }

      /* Режим 2: Бегущая волна */
      .ny-garland-wrap[data-mode="wave"] .ny-bulb-wrap {
        animation: nyBulbGlow 1.6s ease-in-out infinite alternate;
        animation-delay: var(--b-wave-delay, 0s);
      }

      /* Режим 3: Мерцание */
      .ny-garland-wrap[data-mode="twinkle"] .ny-bulb-wrap {
        animation: nyBulbTwinkle var(--b-twinkle-dur, 1.4s) ease-in-out infinite alternate;
        animation-delay: var(--b-twinkle-delay, 0s);
      }

      /* Режим 4: Постоянное свечение */
      .ny-garland-wrap[data-mode="steady"] .ny-bulb-wrap {
        opacity: 1;
        filter: brightness(1.15) drop-shadow(0 0 10px var(--b-glow)) drop-shadow(0 0 18px var(--b-glow));
      }

      @keyframes nyBulbGlow {
        0% {
          opacity: 0.45;
          filter: brightness(0.75) drop-shadow(0 0 3px var(--b-glow));
        }
        100% {
          opacity: 1;
          filter: brightness(1.22) drop-shadow(0 0 11px var(--b-glow)) drop-shadow(0 0 20px var(--b-glow));
        }
      }

      @keyframes nyBulbTwinkle {
        0% { opacity: 0.3; filter: brightness(0.7) drop-shadow(0 0 2px var(--b-glow)); }
        60% { opacity: 1; filter: brightness(1.3) drop-shadow(0 0 13px var(--b-glow)) drop-shadow(0 0 24px var(--b-glow)); }
        100% { opacity: 0.65; filter: brightness(0.95) drop-shadow(0 0 7px var(--b-glow)); }
      }

      /* Снежинки по клику на шарик */
      .ny-click-snow {
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        color: #ffffff;
        font-size: 14px;
        text-shadow: 0 0 8px rgba(186, 230, 253, 0.9);
        animation: nySnowBurst 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }

      @keyframes nySnowBurst {
        0% {
          opacity: 1;
          transform: translate(0, 0) scale(0.6) rotate(0deg);
        }
        100% {
          opacity: 0;
          transform: translate(var(--sx, 0px), var(--sy, 60px)) scale(1.1) rotate(160deg);
        }
      }

      @media (max-width: 768px) {
        .header {
          padding-top: 66px !important;
        }
        .ny-garland-wrap {
          height: 82px;
        }
        .ny-branches {
          height: 62px;
          background-size: auto 62px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .ny-ornament,
        .ny-bulb-wrap {
          animation: none !important;
        }
        .ny-bulb-wrap {
          opacity: 1;
          filter: brightness(1.1) drop-shadow(0 0 9px var(--b-glow));
        }
      }
    `;
    document.head.appendChild(style);
  }

  function makeBaubleSVG(type, id, size) {
    const s = Math.round(size);
    const h = s + 14;
    if (type === 0) {
      return `<svg width="${s}" height="${h}" viewBox="0 0 44 58" aria-hidden="true">
        <defs>
          <linearGradient id="nyCap${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#8a6a1c"/><stop offset="50%" stop-color="#fce38a"/><stop offset="100%" stop-color="#8a6a1c"/></linearGradient>
          <radialGradient id="nyRed${id}" cx="35%" cy="30%" r="68%"><stop offset="0%" stop-color="#ff6b78"/><stop offset="45%" stop-color="#d61f33"/><stop offset="100%" stop-color="#630812"/></radialGradient>
        </defs>
        <line x1="22" y1="0" x2="22" y2="10" stroke="#d4af37" stroke-width="1.4" opacity="0.85"/>
        <rect x="17" y="9" width="10" height="6" rx="1.5" fill="url(#nyCap${id})" stroke="#8a6d1f" stroke-width="0.6"/>
        <circle cx="22" cy="35" r="20" fill="url(#nyRed${id})"/>
        <path d="M9 28 Q22 36 35 28" fill="none" stroke="#ffd875" stroke-width="1.2" opacity="0.55"/>
        <path d="M8 38 Q22 46 36 38" fill="none" stroke="#ffd875" stroke-width="1.2" opacity="0.45"/>
        <ellipse cx="15" cy="26" rx="5.5" ry="3.2" transform="rotate(-30 15 26)" fill="#ffffff" opacity="0.48"/>
      </svg>`;
    }
    if (type === 1) {
      return `<svg width="${s}" height="${h}" viewBox="0 0 44 58" aria-hidden="true">
        <defs>
          <clipPath id="nyClip${id}"><circle cx="22" cy="35" r="20"/></clipPath>
          <linearGradient id="nyCap${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#8a6a1c"/><stop offset="50%" stop-color="#fce38a"/><stop offset="100%" stop-color="#8a6a1c"/></linearGradient>
          <radialGradient id="nyShade${id}" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.32"/><stop offset="60%" stop-color="#000000" stop-opacity="0"/><stop offset="100%" stop-color="#000000" stop-opacity="0.55"/></radialGradient>
        </defs>
        <line x1="22" y1="0" x2="22" y2="10" stroke="#d4af37" stroke-width="1.4" opacity="0.85"/>
        <rect x="17" y="9" width="10" height="6" rx="1.5" fill="url(#nyCap${id})"/>
        <g clip-path="url(#nyClip${id})">
          <circle cx="22" cy="35" r="20" fill="#f8f1eb"/>
          <g stroke="#c9182b" stroke-width="5.5" transform="rotate(-28 22 35)">
            <line x1="0" y1="18" x2="48" y2="18"/>
            <line x1="0" y1="29" x2="48" y2="29"/>
            <line x1="0" y1="40" x2="48" y2="40"/>
            <line x1="0" y1="51" x2="48" y2="51"/>
          </g>
          <circle cx="22" cy="35" r="20" fill="url(#nyShade${id})"/>
        </g>
        <ellipse cx="15" cy="26" rx="5" ry="2.8" transform="rotate(-30 15 26)" fill="#ffffff" opacity="0.55"/>
      </svg>`;
    }
    if (type === 2) {
      return `<svg width="${s}" height="${h}" viewBox="0 0 44 58" aria-hidden="true">
        <defs>
          <linearGradient id="nyCap${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#8a6a1c"/><stop offset="50%" stop-color="#fce38a"/><stop offset="100%" stop-color="#8a6a1c"/></linearGradient>
          <radialGradient id="nyWhite${id}" cx="35%" cy="30%" r="68%"><stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#e8e2dc"/><stop offset="100%" stop-color="#9e928b"/></radialGradient>
        </defs>
        <line x1="22" y1="0" x2="22" y2="10" stroke="#d4af37" stroke-width="1.4" opacity="0.85"/>
        <rect x="17" y="9" width="10" height="6" rx="1.5" fill="url(#nyCap${id})"/>
        <circle cx="22" cy="35" r="20" fill="url(#nyWhite${id})"/>
        <g stroke="#c9182b" stroke-width="1.6" stroke-linecap="round" opacity="0.82">
          <line x1="22" y1="25" x2="22" y2="45"/>
          <line x1="13" y1="30" x2="31" y2="40"/>
          <line x1="31" y1="30" x2="13" y2="40"/>
          <circle cx="22" cy="35" r="3" fill="#c9182b"/>
        </g>
        <ellipse cx="15" cy="26" rx="5" ry="2.8" transform="rotate(-30 15 26)" fill="#ffffff" opacity="0.7"/>
      </svg>`;
    }
    return `<svg width="${s}" height="${h}" viewBox="0 0 44 58" aria-hidden="true">
      <defs>
        <linearGradient id="nyCap${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#705214"/><stop offset="50%" stop-color="#fff0a8"/><stop offset="100%" stop-color="#705214"/></linearGradient>
        <radialGradient id="nyGold${id}" cx="35%" cy="30%" r="68%"><stop offset="0%" stop-color="#fff2b2"/><stop offset="48%" stop-color="#d69c38"/><stop offset="100%" stop-color="#6b440c"/></radialGradient>
      </defs>
      <line x1="22" y1="0" x2="22" y2="10" stroke="#d4af37" stroke-width="1.4" opacity="0.85"/>
      <rect x="17" y="9" width="10" height="6" rx="1.5" fill="url(#nyCap${id})"/>
      <circle cx="22" cy="35" r="20" fill="url(#nyGold${id})"/>
      <circle cx="15" cy="37" r="1.6" fill="#fff5cc" opacity="0.7"/>
      <circle cx="22" cy="40" r="1.8" fill="#fff5cc" opacity="0.75"/>
      <circle cx="29" cy="37" r="1.6" fill="#fff5cc" opacity="0.7"/>
      <ellipse cx="15" cy="26" rx="5.5" ry="3" transform="rotate(-30 15 26)" fill="#ffffff" opacity="0.52"/>
    </svg>`;
  }

  function makeBulbSVG(shapeIdx, color, size) {
    const s = Math.round(size);
    const h = Math.round(size * 1.7);
    if (shapeIdx === 0) {
      return `<svg width="${s}" height="${h}" viewBox="0 0 18 30" aria-hidden="true">
        <rect x="6" y="0" width="6" height="7" rx="1" fill="#3a3f3a"/>
        <circle cx="9" cy="18" r="8" fill="${color}"/>
        <ellipse cx="6.5" cy="14.5" rx="2" ry="3" transform="rotate(-20 6.5 14.5)" fill="#fff" opacity="0.55"/>
      </svg>`;
    }
    if (shapeIdx === 1) {
      return `<svg width="${s}" height="${h}" viewBox="0 0 18 30" aria-hidden="true">
        <rect x="6" y="0" width="6" height="7" rx="1" fill="#3a3f3a"/>
        <path d="M9 7 C14 11 14 21 9 29 C4 21 4 11 9 7 Z" fill="${color}"/>
        <ellipse cx="7.5" cy="14" rx="1.3" ry="3.5" fill="#fff" opacity="0.55"/>
      </svg>`;
    }
    if (shapeIdx === 2) {
      return `<svg width="${s}" height="${h}" viewBox="0 0 18 30" aria-hidden="true">
        <rect x="6" y="0" width="6" height="6" rx="1" fill="#3a3f3a"/>
        <polygon points="5,6 13,6 16,14 13,26 5,26 2,14" fill="${color}" stroke="rgba(255,255,255,0.35)" stroke-width="0.8"/>
        <line x1="9" y1="6" x2="9" y2="26" stroke="rgba(255,255,255,0.28)" stroke-width="0.8"/>
      </svg>`;
    }
    return `<svg width="${s}" height="${h}" viewBox="0 0 18 30" aria-hidden="true">
      <rect x="6" y="0" width="6" height="7" rx="1" fill="#3a3f3a"/>
      <path d="M6 7 L12 7 L13 18 C13 24 11 28 9 28 C7 28 5 24 5 18 Z" fill="${color}"/>
      <ellipse cx="7.5" cy="15" rx="1.3" ry="4" fill="#fff" opacity="0.5"/>
    </svg>`;
  }

  function spawnSnowflakes(x, y) {
    const glyphs = ['❄', '❅', '❆', '✦'];
    for (let i = 0; i < 6; i++) {
      const el = document.createElement('span');
      el.className = 'ny-click-snow';
      el.textContent = glyphs[i % glyphs.length];
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      const dx = Math.round((Math.random() - 0.5) * 90);
      const dy = Math.round(35 + Math.random() * 65);
      el.style.setProperty('--sx', dx + 'px');
      el.style.setProperty('--sy', dy + 'px');
      el.style.fontSize = (11 + Math.round(Math.random() * 8)) + 'px';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1150);
    }
  }

  function initGarland() {
    const header = document.querySelector('.header');
    if (!header) return;

    injectStyles();

    let wrap = document.getElementById('nyGarlandWrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'ny-garland-wrap';
      wrap.id = 'nyGarlandWrap';
      wrap.setAttribute('data-mode', BLINK_MODES[currentModeIndex]);
      wrap.setAttribute('aria-hidden', 'true');
      header.prepend(wrap);
    }

    function renderGarland() {
      const W = Math.max(320, window.innerWidth);
      const isMobile = W <= 768;
      const scale = isMobile ? 0.68 : 1;

      const segWidth = isMobile ? 130 : 200;
      const segs = Math.max(2, Math.ceil(W / segWidth));
      const actualSegW = W / segs;
      const sagY = isMobile ? 34 : 50;
      const anchorY = isMobile ? 6 : 8;

      let wirePath = `M 0 ${anchorY}`;
      for (let i = 0; i < segs; i++) {
        const x1 = i * actualSegW;
        const x2 = (i + 1) * actualSegW;
        const cx = (x1 + x2) / 2;
        wirePath += ` Q ${cx} ${sagY}, ${x2} ${anchorY}`;
      }

      function getWireY(x) {
        const segIdx = Math.min(segs - 1, Math.floor(x / actualSegW));
        const t = (x - segIdx * actualSegW) / actualSegW;
        return (1 - t) * (1 - t) * anchorY + 2 * (1 - t) * t * sagY + t * t * anchorY;
      }

      // Ёлочные шары
      const ornStep = isMobile ? 64 : 88;
      const ornCount = Math.max(4, Math.floor(W / ornStep));
      const dropPattern = [30, 44, 24, 48, 34, 42, 26];
      let ornamentsHtml = '';

      for (let i = 0; i < ornCount; i++) {
        const x = Math.round((i + 0.5) * (W / ornCount) + ((i % 3) - 1) * 6);
        const drop = Math.round(dropPattern[i % dropPattern.length] * scale);
        const size = Math.round((34 + (i % 3) * 5) * scale);
        const swayDur = (3.8 + (i % 4) * 0.7).toFixed(1);
        const swayDelay = ((i % 5) * -0.8).toFixed(1);
        const swayAng = (1.8 + (i % 3) * 0.6).toFixed(1);
        ornamentsHtml += `<div class="ny-ornament" style="left:${x - size / 2}px; top:${drop - 12}px; --sway-dur:${swayDur}s; --sway-delay:${swayDelay}s; --sway-ang:${swayAng}deg;">${makeBaubleSVG(i % 4, i, size)}</div>`;
      }

      // Фигурные лампочки
      const bulbPalette = [
        { fill: '#ff3b4e', glow: 'rgba(255, 59, 78, 0.95)' },
        { fill: '#ffd166', glow: 'rgba(255, 209, 102, 0.95)' },
        { fill: '#22c55e', glow: 'rgba(34, 197, 94, 0.95)' },
        { fill: '#38bdf8', glow: 'rgba(56, 189, 248, 0.95)' }
      ];
      const bulbStep = isMobile ? 42 : 52;
      const bulbCount = Math.max(6, Math.floor(W / bulbStep));
      let bulbsHtml = '';

      for (let i = 0; i < bulbCount; i++) {
        const x = Math.round((i + 0.4) * (W / bulbCount));
        const y = Math.round(getWireY(x));
        const p = bulbPalette[i % bulbPalette.length];
        const bSize = Math.round(14 * scale);
        const altDelay = ((i % 2) * 1.1).toFixed(2);
        const waveDelay = (i * 0.14).toFixed(2);
        const twinkleDur = (0.9 + (i % 5) * 0.35).toFixed(2);
        const twinkleDelay = ((i % 7) * 0.25).toFixed(2);

        bulbsHtml += `<div class="ny-bulb-wrap" title="Кликните, чтобы сменить режим гирлянды" style="left:${x - bSize / 2}px; top:${y - 2}px; --b-glow:${p.glow}; --b-alt-delay:${altDelay}s; --b-wave-delay:${waveDelay}s; --b-twinkle-dur:${twinkleDur}s; --b-twinkle-delay:${twinkleDelay}s;">${makeBulbSVG(i % 4, p.fill, bSize)}</div>`;
      }

      wrap.innerHTML = `
        <div class="ny-branches"></div>
        <div class="ny-ornaments-layer">${ornamentsHtml}</div>
        <svg class="ny-wire-svg" viewBox="0 0 ${W} 80" preserveAspectRatio="none">
          <path d="${wirePath}" fill="none" stroke="#1f2520" stroke-width="2.2" />
        </svg>
        <div class="ny-bulbs-layer">${bulbsHtml}</div>
      `;
    }

    // Интерактив: клик по лампочке меняет режим мигания, клик по шарику — снежинки и раскачивание
    wrap.addEventListener('click', (e) => {
      const bulb = e.target.closest('.ny-bulb-wrap');
      if (bulb) {
        currentModeIndex = (currentModeIndex + 1) % BLINK_MODES.length;
        wrap.setAttribute('data-mode', BLINK_MODES[currentModeIndex]);
        return;
      }
      const orn = e.target.closest('.ny-ornament');
      if (orn) {
        orn.classList.remove('ny-swinging');
        void orn.offsetWidth;
        orn.classList.add('ny-swinging');
        spawnSnowflakes(e.clientX, e.clientY);
      }
    });

    renderGarland();

    let resizeTimer;
    let lastWidth = window.innerWidth;
    window.addEventListener('resize', () => {
      if (window.innerWidth === lastWidth) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        lastWidth = window.innerWidth;
        renderGarland();
      }, 150);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGarland);
  } else {
    initGarland();
  }
})();
