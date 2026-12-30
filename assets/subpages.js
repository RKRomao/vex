/* ==========================================================================
   VAXIEL — PÁGINAS AUXILIARES // ARSENAL & FOCA GUERREIRA
   Palco de média, insígnias de patente, lightbox, revelação e navegação
   ========================================================================== */
(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const pad2 = n => String(n).padStart(2, '0');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DIR = 'assets/img/';

  /* ----------------------------------------------------------------------
     REVEAL ON SCROLL
     ---------------------------------------------------------------------- */
  const revealEls = [...document.querySelectorAll('[data-reveal]')];
  if (revealEls.length) {
    if ('IntersectionObserver' in window && !reducedMotion) {
      const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
      revealEls.forEach(el => io.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('is-in'));
    }
  }

  /* ----------------------------------------------------------------------
     NAVEGAÇÃO (MENU MÓVEL + INDICADOR DE SCROLL)
     ---------------------------------------------------------------------- */
  const burger = $('subBurger');
  const subMenu = $('subMenu');
  function setMenu(open) {
    if (!burger || !subMenu) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    subMenu.classList.toggle('is-open', open);
    subMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
  }
  burger?.addEventListener('click', () => setMenu(!subMenu?.classList.contains('is-open')));
  subMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  const subnav = document.querySelector('.subnav');
  const syncNav = () => subnav?.classList.toggle('is-scrolled', window.scrollY > 20);
  window.addEventListener('scroll', syncNav, { passive: true });
  syncNav();

  /* ----------------------------------------------------------------------
     LIGHTBOX
     ---------------------------------------------------------------------- */
  const lightbox = $('lightbox');
  const lbMedia = $('lightboxMedia');
  const lbCaption = $('lightboxCaption');
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lbMedia) lbMedia.innerHTML = '';
    document.body.classList.remove('menu-open');
  }
  function openLightbox(item) {
    if (!lightbox || !lbMedia) return;
    lbMedia.innerHTML = '';
    const node = buildMediaNode(item, true);
    lbMedia.appendChild(node);
    if (lbCaption) lbCaption.textContent = `${item.tag || 'ARQUIVO'} // ${item.caption || ''}`;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
  }
  $('lightboxClose')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  /* ----------------------------------------------------------------------
     CONSTRUÇÃO DE MÉDIA + SLOTS PENDENTES
     ---------------------------------------------------------------------- */
  function placeholderNode(filename, note) {
    const el = document.createElement('div');
    el.className = 'asset-slot';
    el.innerHTML = `
      <span class="asset-slot__frame" aria-hidden="true"><svg class="ic"><use href="#i-frame"/></svg></span>
      <span class="asset-slot__label">${note || 'SLOT RESERVADO // ADICIONAR EM assets/img/'}</span>
      <span class="asset-slot__name">${filename ? 'assets/img/' + filename : 'FICHEIRO POR DEFINIR'}</span>`;
    return el;
  }

  function buildMediaNode(item, large = false) {
    if (item.pending || !item.src) {
      return placeholderNode(item.filename, item.note);
    }
    const src = item.src.startsWith('http') || item.src.includes('/') ? item.src : DIR + item.src;
    if (item.type === 'video') {
      const v = document.createElement('video');
      v.className = 'stage__media' + (item.cover ? ' stage__media--cover' : '') + (large ? ' lightbox__media' : '');
      v.src = src;
      if (item.poster) v.poster = item.poster.startsWith('assets/img/') ? item.poster : DIR + item.poster;
      v.controls = true;
      v.loop = true;
      v.muted = true;
      v.playsInline = true;
      v.preload = 'metadata';
      if (large || item.autoplay) v.autoplay = true;
      v.setAttribute('aria-label', item.caption || item.tag || 'Sequência animada');
      return v;
    }
    const img = document.createElement('img');
    img.className = 'stage__media' + (item.cover ? ' stage__media--cover' : '') + (large ? ' lightbox__media' : '');
    img.src = src;
    img.alt = item.tag + (item.caption ? ' — ' + item.caption : '');
    img.loading = large ? 'eager' : 'lazy';
    img.addEventListener('error', () => {
      img.replaceWith(placeholderNode(item.filename || src.replace(DIR, ''), 'FICHEIRO NÃO ENCONTRADO // ADICIONAR EM assets/img/'));
    });
    return img;
  }

  function initStage(config) {
    const root = $(config.root);
    if (!root) return;
    const items = config.items;
    const mediaSlot = root.querySelector('[data-stage-media]');
    const tagEl = root.querySelector('[data-stage-tag]');
    const kindEl = root.querySelector('[data-stage-kind]');
    const captionEl = root.querySelector('[data-stage-caption]');
    const currentEl = root.querySelector('[data-stage-current]');
    const totalEl = root.querySelector('[data-stage-total]');
    const thumbsEl = root.querySelector('[data-stage-thumbs]');
    const prevBtn = root.querySelector('[data-stage-prev]');
    const nextBtn = root.querySelector('[data-stage-next]');
    const expandBtn = root.querySelector('[data-stage-expand]');
    if (!mediaSlot || !items.length) return;

    if (totalEl) totalEl.textContent = pad2(items.length);
    let idx = 0;

    function render(i) {
      idx = (i + items.length) % items.length;
      const item = items[idx];
      mediaSlot.querySelectorAll('video').forEach(v => v.pause());
      mediaSlot.innerHTML = '';
      mediaSlot.appendChild(buildMediaNode(item));
      if (tagEl) tagEl.textContent = item.tag || '';
      if (kindEl) kindEl.textContent = item.kind || '';
      if (captionEl) captionEl.textContent = item.caption || '';
      if (currentEl) currentEl.textContent = pad2(idx + 1);
      if (thumbsEl) {
        [...thumbsEl.children].forEach((b, k) => {
          b.classList.toggle('is-active', k === idx);
          b.setAttribute('aria-pressed', String(k === idx));
        });
      }
    }

    if (thumbsEl) {
      items.forEach((item, k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'stage__thumb' + (item.pending ? ' stage__thumb--pending' : '') + (item.type === 'video' ? ' stage__thumb--video' : '');
        b.setAttribute('aria-label', `Ver item ${pad2(k + 1)}: ${item.tag}`);
        b.setAttribute('aria-pressed', 'false');
        const num = document.createElement('span');
        num.className = 'stage__thumb-num mono';
        num.textContent = pad2(k + 1);
        b.appendChild(num);
        if (item.pending || !item.src) {
          const ic = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          ic.setAttribute('class', 'ic');
          const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
          use.setAttribute('href', '#i-frame');
          ic.appendChild(use);
          b.appendChild(ic);
        } else if (item.type === 'video') {
          const v = document.createElement('video');
          v.src = item.src.startsWith('assets/img/') ? item.src : DIR + item.src;
          if (item.poster) v.poster = item.poster.startsWith('assets/img/') ? item.poster : DIR + item.poster;
          v.muted = true;
          v.preload = 'metadata';
          b.appendChild(v);
        } else {
          const im = document.createElement('img');
          im.src = item.src.startsWith('/') || item.src.includes('/') ? item.src : DIR + item.src;
          im.alt = '';
          im.loading = 'lazy';
          im.addEventListener('error', () => { im.style.opacity = '0'; });
          b.appendChild(im);
        }
        b.addEventListener('click', () => render(k));
        thumbsEl.appendChild(b);
      });
    }

    prevBtn?.addEventListener('click', () => render(idx - 1));
    nextBtn?.addEventListener('click', () => render(idx + 1));
    expandBtn?.addEventListener('click', () => openLightbox(items[idx]));

    root.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') render(idx - 1);
      if (e.key === 'ArrowRight') render(idx + 1);
    });
    render(0);
  }

  /* ----------------------------------------------------------------------
     INSÍGNIAS DE PATENTE (SVG)
     ---------------------------------------------------------------------- */
  function badgeSVG(variant, id) {
    const styles = {
      steel:   { a: '#C7CCD4', b: '#6E7682', edge: '#E5E9EF', ink: '#16171B', glow: '#9AA3B0' },
      bronze:  { a: '#D59A68', b: '#8B4D2B', edge: '#F0C299', ink: '#1A110C', glow: '#B37345' },
      crimson: { a: '#D42B36', b: '#6C0F16', edge: '#FF8A92', ink: '#FFF4F4', glow: '#B01E28' },
      silver:  { a: '#E8E9EE', b: '#8B8D9A', edge: '#FFFFFF', ink: '#16171B', glow: '#C7C9D4' },
      gold:    { a: '#E9C06B', b: '#9A6A24', edge: '#FFE6A8', ink: '#1B1408', glow: '#D4A54E' },
      ice:     { a: '#9BE0FF', b: '#2D7FA8', edge: '#E0F6FF', ink: '#08141C', glow: '#7CD4FF' }
    };
    const s = styles[variant] || styles.steel;
    const gid = `bg-${id}-${variant}`;
    const shield = 'M50 5 L91 18 V49 C91 72 74 88 50 96 C26 88 9 72 9 49 V18 Z';
    const inner = 'M50 12 L84 23 V49 C84 68 70 81 50 88 C30 81 16 68 16 49 V23 Z';

    const motifs = {
      chevron1: `<path d="M32 52 L50 66 L68 52" fill="none" stroke="${s.ink}" stroke-width="5" stroke-linecap="square"/><circle cx="50" cy="34" r="4.5" fill="${s.ink}"/>`,
      chevron2: `<path d="M30 46 L50 60 L70 46 M30 58 L50 72 L70 58" fill="none" stroke="${s.ink}" stroke-width="4.5" stroke-linecap="square"/><circle cx="50" cy="30" r="4" fill="${s.ink}"/>`,
      chevron3: `<path d="M30 42 L50 55 L70 42 M30 53 L50 66 L70 53 M30 64 L50 77 L70 64" fill="none" stroke="${s.ink}" stroke-width="4" stroke-linecap="square"/><circle cx="50" cy="27" r="3.5" fill="${s.ink}"/>`,
      reticle:  `<circle cx="50" cy="48" r="16" fill="none" stroke="${s.ink}" stroke-width="3"/><path d="M50 24v12M50 60v12M26 48h12M62 48h12" stroke="${s.ink}" stroke-width="3"/><circle cx="50" cy="48" r="3.5" fill="${s.ink}"/>`,
      wings:    `<path d="M22 46 L44 40 L50 48 L56 40 L78 46 L65 56 L50 52 L35 56 Z" fill="${s.ink}"/><path d="M50 28 l3.5 8 8.5 1 -6.2 5.8 1.7 8.4 -7.5-4.3 -7.5 4.3 1.7-8.4 -6.2-5.8 8.5-1 Z" fill="${s.ink}"/><path d="M40 68 h20 M44 75 h12" stroke="${s.ink}" stroke-width="3"/>`,
      crown:    `<path d="M30 62 L26 40 L39 50 L50 32 L61 50 L74 40 L70 62 Z" fill="${s.ink}"/><rect x="30" y="66" width="40" height="5" fill="${s.ink}"/><circle cx="50" cy="27" r="3.5" fill="${s.ink}"/>`,
      supply:   `<path d="M50 24 v46 M32 40 h36 M34 30 l32 32 M66 30 L34 62" stroke="${s.ink}" stroke-width="4" fill="none"/><circle cx="50" cy="47" r="8" fill="${s.edge}" stroke="${s.ink}" stroke-width="2.5"/>`,
      raid:     `<path d="M50 20 L56 38 L76 38 L60 50 L66 68 L50 57 L34 68 L40 50 L24 38 L44 38 Z" fill="${s.ink}"/><path d="M30 74 h40" stroke="${s.ink}" stroke-width="3"/>`
    };
    const motif = motifs[variant] || motifs.chevron1;

    return `<svg viewBox="0 0 100 100" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${s.a}"/><stop offset="1" stop-color="${s.b}"/>
        </linearGradient>
      </defs>
      <path d="${shield}" fill="url(#${gid})" stroke="${s.edge}" stroke-width="2.5"/>
      <path d="${inner}" fill="none" stroke="${s.ink}" stroke-opacity=".45" stroke-width="1.5"/>
      ${motif}
      <circle cx="50" cy="5" r="2.5" fill="${s.edge}"/>
    </svg>`;
  }

  function initBadges() {
    const grid = $('badgeGrid');
    const detail = $('badgeDetail');
    if (!grid || !detail) return;
    const RANKS = [
      {
        id: 'recruta', variant: 'steel', tier: 'PATENTE 01', name: 'RECRUTA',
        code: 'SPOTTER // NÍVEL DE ACESSO 01',
        desc: 'Entidade local que estabeleceu contacto com a transmissão. Ainda a aprender a distinguir um relatório de missão de um vídeo de gatinhos, mas já na linha de visão.',
        criteria: 'Seguir o canal e manter o sinal aberto nas infiltrações.'
      },
      {
        id: 'vigia', variant: 'bronze', tier: 'PATENTE 02', name: 'VIGIA DE CAMPO',
        code: 'SUBSCRITOR // NÍVEL DE ACESSO 02',
        desc: 'Observador destacado com acesso às interceções do terminal. Reporta anomalias culturais do chat e participa nas análises de inteligência sem quebrar a formação.',
        criteria: 'Subscrição de nível 01 no canal da Ordem.'
      },
      {
        id: 'oficial', variant: 'crimson', tier: 'PATENTE 03', name: 'OFICIAL DE INTELIGÊNCIA',
        code: 'SUBSCRITOR // NÍVEL DE ACESSO 03',
        desc: 'Operador de confiança do Quartel-General. Envia vídeos suspeitos, memes e receitas bizarras para análise militar ao sábado, com número de processo e arquivo.',
        criteria: 'Subscrição de nível 02 + participação ativa no Quartel-General.'
      },
      {
        id: 'comandante', variant: 'silver', tier: 'PATENTE 04', name: 'COMANDANTE DA LINHA',
        code: 'SUBSCRITOR // NÍVEL DE ACESSO 04',
        desc: 'Patente reservada aos que sustentam o esforço de guerra e a aquisição de munição mágica. A sua assinatura aparece desencriptada no HUD durante as operações.',
        criteria: 'Subscrição de nível 03 + financiamento de suprimentos arcanos.'
      },
      {
        id: 'capitao', variant: 'gold', tier: 'PATENTE 05', name: 'CAPITÃO DO CÓDICE',
        code: 'COMANDO // MODERAÇÃO DE CAMPO',
        desc: 'Autoridade máxima da linha de visão depois da Bibliotecária. Mantém a disciplina do Quartel-General, verifica os relatórios e garante que nenhum cognitohazard atravesse a contenção.',
        criteria: 'Nomeação pela Ordem do Códice Escarlate.'
      }
    ];

    function show(rank) {
      detail.innerHTML = `
        <div class="badge-detail__head mono"><span>FICHA DE INSÍGNIA</span><span>${rank.tier}</span></div>
        <div class="badge-detail__pin">${badgeSVG(rank.variant, 'detail')}</div>
        <h3>${rank.name}</h3>
        <p class="badge-detail__code">${rank.code}</p>
        <p>${rank.desc}</p>
        <div class="badge-detail__criteria"><span>CRITÉRIO DE CONCESSÃO</span><b>${rank.criteria}</b></div>`;
      [...grid.children].forEach((b, k) => {
        const on = RANKS[k].id === rank.id;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
    }

    RANKS.forEach((rank, k) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'badge-card';
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = `
        <span class="badge-card__tier">${rank.tier}</span>
        <span class="badge-pin">${badgeSVG(rank.variant, 'card' + k)}</span>
        <span class="badge-card__name">${rank.name}</span>
        <span class="badge-card__sub">${rank.code.split('//')[0].trim()}</span>`;
      b.addEventListener('click', () => show(rank));
      grid.appendChild(b);
    });

    const events = $('eventBadges');
    if (events) {
      const EVENTS = [
        { variant: 'silver', tier: 'EVENTO // SUBSCRITOR', name: 'NOVO SPOTTER NA LINHA DE VISÃO', code: 'Ferrolho de sniper · cápsula dourada · nome no fumo' },
        { variant: 'crimson', tier: 'EVENTO // DONATION', name: 'SUPRIMENTOS ARCANOS', code: 'Grimório flutua · feixe vermelho · «Munição recebida»' },
        { variant: 'gold', tier: 'EVENTO // RAID', name: 'REFORÇOS DIMENSIONAIS', code: 'Alerta geral · fenda no espaço-tempo · tropas aliadas' }
      ];
      EVENTS.forEach((ev, k) => {
        const card = document.createElement('div');
        card.className = 'badge-card';
        card.innerHTML = `
          <span class="badge-card__tier">${ev.tier}</span>
          <span class="badge-pin">${badgeSVG(ev.variant, 'ev' + k)}</span>
          <span class="badge-card__name">${ev.name}</span>
          <span class="badge-card__sub">${ev.code}</span>`;
        events.appendChild(card);
      });
    }

    show(RANKS[0]);
  }

  /* ----------------------------------------------------------------------
     INICIALIZAÇÃO POR PÁGINA
     ---------------------------------------------------------------------- */
  const page = document.body.dataset.page;

  if (page === 'arsenal') {
    initStage({
      root: 'armoryStage',
      items: [
        {
          src: 'assets/img/armor01.jpeg', type: 'image', cover: false,
          tag: 'PRANCHA 01 // ARMEIRO', kind: 'IMAGEM FIXA',
          caption: 'Registo visual do armeiro da Ordem · primeira prancha do arquivo',
          filename: 'armor01.jpeg'
        },
        {
          src: 'assets/img/armory03.mp4', type: 'video', poster: 'assets/img/armor01.jpeg', autoplay: true,
          tag: 'SEQUÊNCIA ANIMADA // ARMEIRO', kind: 'VÍDEO 16:9',
          caption: 'Versão animada da primeira prancha · circulação interna da Ordem',
          filename: 'armory03.mp4'
        },
        {
          src: 'assets/img/armor02.jpeg', type: 'image', cover: false,
          tag: 'PRANCHA 02 // ARMEIRO', kind: 'IMAGEM FIXA',
          caption: 'Segunda prancha do arquivo de armamentos · especificações visuais',
          filename: 'armor02.jpeg'
        }
      ]
    });
    initBadges();
  }

  if (page === 'foca') {
    initStage({
      root: 'focaStage',
      items: [
        {
          src: 'assets/img/foquinha.jpeg', type: 'image', cover: false,
          tag: 'RETRATO OFICIAL // FS-01', kind: 'FOCA GUERREIRA',
          caption: 'Retrato de arquivo da mascote oficial da Ordem do Códice Escarlate',
          filename: 'foquinha.jpeg'
        },
        {
          src: 'assets/img/foca_02.jpeg', type: 'image', cover: false,
          tag: 'PRANCHA 02 // EM OPERAÇÃO', kind: 'FOCA GUERREIRA',
          caption: 'Registo adicional da Foca Guerreira em campo',
          filename: 'foca_02.jpeg'
        },
        {
          src: 'assets/img/foca_03.jpeg', type: 'image', cover: false,
          tag: 'PRANCHA 03 // REFERÊNCIA', kind: 'FOCA GUERREIRA',
          caption: 'Terceiro registo visual da Foca Guerreira',
          filename: 'foca_03.jpeg'
        },
        {
          src: 'assets/img/foquinha-marcha.mp4', type: 'video', cover: true,
          poster: 'assets/img/foquinha.jpeg', autoplay: true,
          tag: 'SEQUÊNCIA ANIMADA', kind: 'FOCA GUERREIRA',
          caption: 'Animação da Foquinha em marcha',
          filename: 'foquinha-marcha.mp4'
        }
      ]
    });
  }
})();
