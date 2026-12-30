/* ==========================================================================
   VAXIEL — A BIBLIOTECÁRIA TÁTICA // CÓDICE ESCARLATE
   Interatividade 2026 — preloader, rail, galeria, lore, HUD, cronograma, ops
   ========================================================================== */
(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DIR = 'assets/img/';
  const pad2 = n => String(n).padStart(2, '0');
  const $ = id => document.getElementById(id);

  /* ----------------------------------------------------------------------
     DADOS
     ---------------------------------------------------------------------- */
  const GALLERY = [
    {
      src: 'assets/img/vax_principal.jpg',
      label: 'Vaxiel — ilustração principal',
      kind: 'ILUSTRAÇÃO PRINCIPAL',
      caption: 'Corpo inteiro de frente · cabelo em rabo de cavalo alto · grimório fechado',
      bio: 'Corpo inteiro de frente: cabelo castanho em rabo de cavalo alto, olhos azul-acinzentados e o grimório fechado. Numa dimensão paralela onde o misticismo gótico colidiu com o avanço militar tático, Vaxiel era uma das melhores Executoras de Anomalias da Ordem do Códice Escarlate.'
    },
    {
      src: DIR + 'ilustracao_vax_costas.jpg',
      label: 'Vaxiel — vista de costas / 3/4',
      kind: 'VISTA DE COSTAS / 3/4',
      caption: 'Sobretudo aberto em abas · arnês de correias e fivelas prateadas',
      bio: 'Vista de costas/3/4 em fundo preto puro, olhos vermelhos/âmbar. O sobretudo estruturado preto divide-se em abas sobre o arnês de correias vermelhas: cada fivela prateada é um ponto de ancoragem da gaiola de Faraday mágica.'
    },
    {
      src: DIR + 'ilustracao_vax01.jpg',
      label: 'Vaxiel — estudo 01 (postura de campo)',
      kind: 'ESTUDO 01 — POSTURA',
      caption: 'Postura de campo · Grimório Balístico e rifle de precisão',
      bio: 'Estudo de postura e silhueta. O rifle de precisão acompanha o Grimório Balístico: as balas são calibradas por cálculo arcano antes de deixarem a câmara.'
    },
    {
      src: DIR + 'ilustracao_vax02.jpg',
      label: 'Vaxiel — estudo 02 (olhar frio / gravata)',
      kind: 'ESTUDO 02 — OLHAR FRIO',
      caption: 'Olhar frio e gravata · disciplina operacional',
      bio: 'Corpo inteiro em fundo preto puro; olhos vermelhos/âmbar, olhar frio e gravata. A disciplina operacional impede que a anomalia leia o seu pulso.'
    },
    {
      src: DIR + 'ilustracao_vax03.jpg',
      label: 'Vaxiel — estudo 03 (grimório aberto)',
      kind: 'ESTUDO 03 — GRIMÓRIO ABERTO',
      caption: 'Grimório aberto · cálculo de trajetórias impossíveis',
      bio: 'Corpo inteiro em fundo preto puro; olhos vermelhos/âmbar, grimório aberto. As trajetórias impossíveis são calculadas nas páginas do tomo antes do disparo.'
    },
    {
      src: DIR + 'ilustracao_vax04.jpg',
      label: 'Vaxiel — estudo 04 (botas com atacadores)',
      kind: 'ESTUDO 04 — BOTAS ALTAS',
      caption: 'Botas over-the-knee · atacadores vermelhos · solas de transmutação',
      bio: 'Corpo inteiro em fundo preto puro; olhos vermelhos/âmbar, botas altas com atacadores vermelhos. As solas vermelhas desenham círculos de transmutação no chão.'
    },
    {
      src: DIR + 'ilustracao_vax05.jpg',
      label: 'Vaxiel — estudo 05 (estado de alerta)',
      kind: 'ESTUDO 05 — ALERTA',
      caption: 'Bibliotecária em estado de alerta · grimório como visor tático',
      bio: 'A Bibliotecária em estado de alerta. «Canais de mana estabilizados. Integridade do arnês a 90%.»'
    },
    {
      src: DIR + 'ilustracao_vax06.jpg',
      label: 'Vaxiel — estudo 06 (mangas gótico-vitorianas)',
      kind: 'ESTUDO 06 — MANGAS GÓTICO-VITORIANAS',
      caption: 'Mangas brancas abaloadas · classificar, conter, arquivar',
      bio: 'Corpo inteiro em fundo preto puro; olhos vermelhos/âmbar, mangas brancas abaloadas estilo gótico-vitoriano. Perante o caos, aplica o protocolo: classificar, conter, arquivar.'
    },
    {
      src: DIR + 'ilustracao_vax07.jpg',
      label: 'Vaxiel — estudo 07 (paleta clara)',
      kind: 'ESTUDO 07 — PALETA CLARA',
      caption: 'Fundo claro · calibração de contraste da paleta escarlate',
      bio: 'Estudo em fundo claro, usado para calibrar contrastes da paleta #A82830 / #292A2E / #FFFFFF / #B37345.',
      light: true
    },
    {
      src: DIR + 'ilustracao_vax08.jpg',
      label: 'Vaxiel — miniatura de referência',
      kind: 'MINIATURA / REFERÊNCIA',
      caption: 'Redução de referência para miniaturas e ícones de canal',
      bio: 'Redução de referência para miniaturas e ícones de canal.'
    },
    {
      src: DIR + 'discroction-angel.jpg',
      label: 'Vaxiel — segunda forma (rutura do arnês)',
      kind: 'SEGUNDA FORMA — RUTURA',
      caption: 'Asas de fogo com limites pretos · raios laranja e azul-branco sobre ruínas',
      bio: 'Cena cinematográfica 16:9 da segunda forma: quando ela quebra algum arnês da «gaiola de Faraday», asas de fogo com limites pretos e libertação de energia em raios laranja e azul-branco sobre ruínas. Mais brilho, mais sério, mais arcano, mais desumano.',
      landscape: true
    }
  ];

  const LORE = [
    {
      code: 'FICHEIRO // 01-ORIGEM',
      title: 'A ORDEM DO CÓDICE ESCARLATE',
      body: `<p>Numa dimensão paralela onde o misticismo gótico colidiu com o avanço militar tático, existe uma sociedade secreta conhecida como a <b>Ordem do Códice Escarlate</b>. Vaxiel era uma das suas melhores «Executoras de Anomalias»: caçava abominações mágicas e apagava registos de feitiçaria proibida.</p>
             <p>O pequeno livro antigo que ela carrega não é um diário comum — é o <b>Grimório Balístico</b>. Este tomo liga-se diretamente ao seu rifle de precisão de alta potência, permitindo-lhe calcular trajetórias impossíveis e imbuir as balas com feitiços de aniquilação e selamento.</p>
             <p>O estandarte da facção proclama: <b>The Obsidian Wing / Potestas Absoluta / Ordo Perfectus</b>.</p>`
    },
    {
      code: 'FICHEIRO // 02-DESIGN',
      title: 'O SEGREDO DO DESIGN: GOTHIC-TECH',
      body: `<p>O visual de Vaxiel funde o rigor de um uniforme tático com a estética gótica e bruxesca: <b>casaco estruturado preto</b> com forro vermelho escuro e costuras que contornam a silhueta, <b>camisa branca de colarinho alto com jabot</b>, <b>minissaia preta plissada</b>, <b>luvas curtas</b> e <b>botas over-the-knee</b> de saltos agulha e solas vermelhas que desenham círculos de transmutação no chão.</p>
             <p>O elemento central é o <b>sistema de arnês e correias vermelhas</b> sobre o tronco e as coxas em «X», interligado por fivelas prateadas, argolas em «O» e em «D». Funciona como uma <b>gaiola de Faraday mágica</b>: sem estes limitadores de couro e metal, a energia dos seus próprios feitiços rasgaria o seu corpo.</p>`
    },
    {
      code: 'FICHEIRO // 03-FUGA',
      title: 'A FUGA E A SEGUNDA FORMA',
      body: `<p>Um dia, Vaxiel fugiu da Ordem e atravessou para a nossa dimensão — a <b>Terra</b>. O seu primeiro contacto: «Canais de mana estabilizados. Integridade do arnês a 90%. Identificação de dimensão: Terra. Confirmar receção de sinal, entidades locais.»</p>
             <p>Quando um arnês cede, a contenção quebra: <b>asas de fogo de limites pretos</b>, olhos luminosos azuis/brancos e <b>raios de energia laranja e azul-branco</b> sobre ruínas. A segunda forma é mais brilhante, mais séria, mais arcana e mais desumana — características de índole mitológica que a Ordem considerava impossíveis de controlar.</p>`
    },
    {
      code: 'FICHEIRO // 04-FACHADA',
      title: 'A FACHADA: DA EXECUTORA AO STREAMER',
      body: `<p>Para sobreviver e financiar o regresso, Vaxiel transmite informalmente e trata o ecrã como um <b>relatório de missão</b>: o chat é um terminal de interceções de rádio, os donativos são «fundos de financiamento para o esforço de guerra e aquisição de munição mágica» e os subscritores são «Spotters» recrutados para a linha de visão.</p>
             <p><b>«Os donativos e subscrições não são para comprar videojogos, mas sim fundos de financiamento para o esforço de guerra e aquisição de munição mágica.»</b></p>`
    }
  ];

  const SCHEDULE = [
    { code: 'D+01', day: 'SEGUNDA', kind: 'BACKOFFICE', sub: 'Planeamento & edição', theme: 'Planeamento de missões, edição de clipes e manutenção do arquivo.', dur: '0 HORAS', badge: 'OFFLINE', live: false },
    { code: 'D+02', day: 'TERÇA', kind: 'INFILTRAÇÃO // LIVE', sub: 'Jogos casuais', theme: 'Jogos casuais: treino de subsistência e leitura de anomalias locais.', dur: '3–4 HORAS', badge: 'LIVE', live: true },
    { code: 'D+03', day: 'QUARTA', kind: 'BACKOFFICE', sub: 'Conteúdo curto', theme: 'Produção de conteúdo curto para recrutar novos Spotters.', dur: '0 HORAS', badge: 'OFFLINE', live: false },
    { code: 'D+04', day: 'QUINTA', kind: 'INFILTRAÇÃO // LIVE', sub: 'Cultura terráquea', theme: 'Análise de cultura terráquea: memes como cognitohazards e vídeos de gatos.', dur: '3–4 HORAS', badge: 'LIVE', live: true },
    { code: 'D+05', day: 'SEXTA', kind: 'BACKOFFICE', sub: 'Investigação profunda', theme: 'Missões de investigação profunda e preparação do Quartel-General.', dur: '0 HORAS', badge: 'OFFLINE', live: false },
    { code: 'D+06', day: 'SÁBADO', kind: 'INFILTRAÇÃO // LIVE', sub: 'Quartel-General', theme: 'Protocolo do Quartel-General: a comunidade envia vídeos de gatinhos e receitas bizarras para análise militar.', dur: '3–4 HORAS', badge: 'LIVE', live: true },
    { code: 'D+07', day: 'DOMINGO', kind: 'RACIONAMENTO', sub: 'Descanso operacional', theme: 'Racionamento de mana absoluto — descanso operacional.', dur: '0 HORAS', badge: 'REST', live: false, rest: true }
  ];

  const OPS = [
    {
      kicker: '[ STREAM 1 // JOGOS CASUAIS ]',
      title: 'TREINO DE SUBSISTÊNCIA',
      lead: 'Vaxiel aborda jogos leves como se fossem simuladores de campo: cada mecânica é um protocolo, cada falha é um dado de inteligência.',
      points: [
        '<b>Um gato a derrubar um copo →</b> «Teste de física local. Vetor de invasão confirmado.»',
        '<b>Mecânicas de cozinha / gestão →</b> «Racionamento de recursos. A logística decide a campanha.»',
        '<b>Qualquer coisa fofa →</b> classificada com frieza militar, sem nunca quebrar a personagem'
      ],
      chat: [
        ['SPOTTER_01', 'Vaxiel, é só um gato a derrubar um copo!'],
        ['VAXIEL', 'Negativo. Teste de física local. Vetor de invasão confirmado.']
      ],
      signoff: '«Registado. A Bibliotecária prossegue com a recolha de dados.»',
      img: 'ilustracao_vax01.jpg'
    },
    {
      kicker: '[ STREAM 2 // ANÁLISE DE CULTURA ]',
      title: 'O ALGORITMO É UMA DIVINDADE HOSTIL',
      lead: 'Memes, tendências e bizarrices da Internet são tratados como artefactos de uma civilização desconhecida que tenta influenciar a sua percepção.',
      points: [
        '<b>Memes →</b> «Cognitohazards de baixa intensidade. Não fixar o olhar.»',
        '<b>Teorias conspirativas →</b> analisadas com seriedade documental, até ao último detalhe',
        '<b>Comentários do chat →</b> interceções de rádio a serem desencriptadas em tempo real'
      ],
      chat: [
        ['SPOTTER_04', 'Adivinha o que o algoritmo recomendou hoje...'],
        ['VAXIEL', 'A divindade hostil voltou a tentar o recrutamento. Bloqueio aplicado.']
      ],
      signoff: '«Mantenham a disciplina. O algoritmo está a observar.»',
      img: 'ilustracao_vax05.jpg'
    },
    {
      kicker: '[ STREAM 3 // QUARTEL-GENERAL ]',
      title: 'PROTOCOLO DE ANÁLISE COMUNITÁRIA',
      lead: 'Ao sábado, os Spotters enviam vídeos de gatinhos e receitas bizarras para o servidor de Discord «Quartel-General» ou «Arquivo do Códice».',
      points: [
        '<b>Entrada de inteligência →</b> cada envio recebe um número de processo e é arquivado',
        '<b>Leitura em voz alta →</b> total seriedade militar sobre o mais absurdo dos materiais',
        '<b>Recompensa →</b> o nome do Spotter aparece «desencriptado» no HUD'
      ],
      chat: [
        ['SPOTTER_12', 'Enviei a receita de bolo de cenoura com 9 ovos.'],
        ['VAXIEL', 'Recebido. Integridade estrutural do artefacto: improvável. A abrir investigação.']
      ],
      signoff: '«Arquivo atualizado. Spotters, mantêm a linha de visão.»',
      img: 'ilustracao_vax03.jpg'
    },
    {
      kicker: '[ EVENTOS // ALERTAS DE STREAM ]',
      title: 'STINGERS & TRANSMISSÕES',
      lead: 'Cada interação tem o seu próprio sinal tático-arcano, integrado na moldura metálica e no terminal de desencriptação do ecrã.',
      points: [
        '<b>Novo subscritor →</b> «Novo Spotter na Linha de Visão»: ferrolho de sniper, cápsula dourada estilhaçando vidro, nome no fumo',
        '<b>Donation / Superchat →</b> «Entrega de Suprimentos Arcanos»: grimório flutua, feixe vermelho, «Munição recebida. Carregando»',
        '<b>Raid →</b> «Reforços Dimensionais Detetados»: alerta geral vermelho, fenda no espaço-tempo, «Comandante Aliado» + tropas'
      ],
      chat: [
        ['SISTEMA', 'REFORÇOS DIMENSIONAIS DETETADOS // NÍVEL: CÓDICE'],
        ['VAXIEL', 'Reforços confirmados. Abram o grimório. Carregando munição.']
      ],
      signoff: '«Pico de mana detetado no setor leste. Alvo neutralizado.»',
      img: 'discroction-angel.jpg'
    }
  ];

  /* ----------------------------------------------------------------------
     PRELOADER
     ---------------------------------------------------------------------- */
  const loader = $('loader');
  const loaderBar = $('loaderBar');
  const loaderPct = $('loaderPct');
  const loaderStatus = $('loaderStatus');
  const phases = [
    'A DESCODIFICAR FREQUÊNCIA...',
    'A ESTABILIZAR CANAIS DE MANA...',
    'A VERIFICAR INTEGRIDADE DO ARNÊS...',
    'IDENTIFICAÇÃO DE DIMENSÃO: TERRA',
    'SINAL ESTABELECIDO'
  ];
  let preloadDone = false;

  function finishPreload() {
    if (preloadDone) return;
    preloadDone = true;
    if (loader) {
      loader.classList.add('is-done');
      setTimeout(() => loader.setAttribute('aria-hidden', 'true'), 800);
    }
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    updateActive();
  }

  if (loader) {
    let pct = 0;
    const tick = setInterval(() => {
      pct = Math.min(100, pct + Math.floor(Math.random() * 11) + 7);
      if (loaderBar) loaderBar.style.width = pct + '%';
      if (loaderPct) loaderPct.textContent = pad2(pct);
      if (loaderStatus) loaderStatus.textContent = phases[Math.min(phases.length - 1, Math.floor(pct / 20))];
      if (pct >= 100) {
        clearInterval(tick);
        setTimeout(finishPreload, reducedMotion ? 80 : 420);
      }
    }, reducedMotion ? 25 : 100);
    // salvaguarda caso algum erro interrompa o intervalo
    setTimeout(finishPreload, 6000);
  } else {
    finishPreload();
  }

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
     RELÓGIO DE INFILTRAÇÃO
     ---------------------------------------------------------------------- */
  const start = Date.now();
  function updateClock() {
    const s = Math.max(0, Math.floor((Date.now() - start) / 1000));
    const text = `${pad2(Math.floor(s / 3600))}:${pad2(Math.floor(s / 60) % 60)}:${pad2(s % 60)}`;
    const a = $('infiltrationClock');
    const b = $('overlayClock');
    if (a) a.textContent = text;
    if (b) b.textContent = text;
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ----------------------------------------------------------------------
     PARALLAX DO HERO
     ---------------------------------------------------------------------- */
  const heroArtImg = document.querySelector('#heroArt img');
  if (heroArtImg && !reducedMotion) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight * 1.25) {
          heroArtImg.style.transform = `translate3d(0, ${(y * 0.065).toFixed(1)}px, 0)`;
        }
        ticking = false;
      });
    }, { passive: true });
  }

  /* ----------------------------------------------------------------------
     RAIL / SCROLLSPY / MENU MOBILE
     ---------------------------------------------------------------------- */
  const railItems = [...document.querySelectorAll('.rail__item')];
  const mobileLinks = [...document.querySelectorAll('.m-menu__link')];
  const sections = [...document.querySelectorAll('main section[data-section]')];
  const railMarker = $('railMarker');
  const railNav = document.querySelector('.rail__nav');

  function setActive(id) {
    railItems.forEach(a => a.classList.toggle('is-active', a.dataset.section === id));
    mobileLinks.forEach(a => a.classList.toggle('is-active', a.dataset.section === id));
    const active = railItems.find(a => a.dataset.section === id);
    if (active && railMarker && railNav) {
      const top = active.getBoundingClientRect().top - railNav.getBoundingClientRect().top;
      railMarker.style.transform = `translateY(${top}px)`;
    }
  }

  function updateActive() {
    if (!sections.length) return;
    const line = window.innerHeight * 0.34;
    let current = sections[0].dataset.section;
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= line) current = sec.dataset.section;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1].dataset.section;
    }
    setActive(current);
  }

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => { updateActive(); scrollTicking = false; });
  }, { passive: true });
  window.addEventListener('resize', updateActive, { passive: true });
  window.addEventListener('load', () => { updateActive(); setTimeout(updateActive, 300); });
  railItems.forEach(a => a.addEventListener('click', () => setActive(a.dataset.section)));
  updateActive();

  /* menu mobile */
  const burger = $('burger');
  const mobileMenu = $('mobileMenu');
  function setMenu(open) {
    if (!burger || !mobileMenu) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
  }
  burger?.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('is-open')));
  mobileMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ----------------------------------------------------------------------
     OPERADORA — TABS, GALERIA, TURNAROUND, EQUIPAMENTO
     ---------------------------------------------------------------------- */
  const opTabs = [...document.querySelectorAll('.op-tab')];
  const opPanels = [...document.querySelectorAll('.op-panel')];
  opTabs.forEach(tab => tab.addEventListener('click', () => {
    const key = tab.dataset.opTab;
    opTabs.forEach(t => {
      const on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    opPanels.forEach(p => {
      const on = p.dataset.opPanel === key;
      p.hidden = !on;
      p.classList.toggle('is-active', on);
    });
  }));

  const opStage = $('opStage');
  const opImage = $('opImage');
  const opTag = $('opTag');
  const opKind = $('opKind');
  const opCaption = $('opCaption');
  const opCurrent = $('opCurrent');
  const opTotal = $('opTotal');
  const opBio = $('opBio');
  const opProgress = $('opProgress');
  const opThumbs = $('opThumbs');
  const dossierFoot = document.querySelector('.dossier__foot span:first-child');
  let opIndex = 0;
  let opTimer = null;

  if (opTotal) opTotal.textContent = pad2(GALLERY.length);
  if (opThumbs) {
    GALLERY.forEach((item, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.title = item.label;
      b.setAttribute('aria-label', `${pad2(i + 1)} — ${item.label}`);
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = '';
      img.loading = i > 2 ? 'lazy' : 'eager';
      img.decoding = 'async';
      b.appendChild(img);
      b.addEventListener('click', () => showOp(i));
      opThumbs.appendChild(b);
    });
  }

  function showOp(i) {
    opIndex = (i + GALLERY.length) % GALLERY.length;
    const o = GALLERY[opIndex];
    if (!opStage || !opImage) return;
    opStage.classList.add('is-switching');
    clearTimeout(opTimer);
    opTimer = setTimeout(() => {
      opImage.src = o.src;
      opImage.alt = o.label;
      if (opTag) opTag.textContent = `GALERIA // ${pad2(opIndex + 1)}`;
      if (opKind) opKind.textContent = o.kind;
      if (opCaption) opCaption.textContent = o.caption;
      if (opBio) opBio.textContent = o.bio;
      if (opCurrent) opCurrent.textContent = pad2(opIndex + 1);
      if (opProgress) opProgress.style.width = ((opIndex + 1) / GALLERY.length * 100) + '%';
      if (dossierFoot) dossierFoot.textContent = `ARQUIVO // ${pad2(opIndex + 1)} / ${pad2(GALLERY.length)}`;
      opStage.classList.toggle('is-landscape', !!o.landscape);
      opStage.classList.toggle('is-light', !!o.light);
      if (opThumbs) {
        const btns = [...opThumbs.children];
        btns.forEach((b, k) => {
          b.classList.toggle('is-active', k === opIndex);
          if (k === opIndex) b.setAttribute('aria-current', 'true');
          else b.removeAttribute('aria-current');
        });
        const activeBtn = btns[opIndex];
        if (activeBtn) {
          const target = activeBtn.offsetLeft - (opThumbs.clientWidth - activeBtn.offsetWidth) / 2;
          opThumbs.scrollTo({ left: Math.max(0, target), behavior: reducedMotion ? 'auto' : 'smooth' });
        }
      }
      requestAnimationFrame(() => opStage.classList.remove('is-switching'));
    }, reducedMotion ? 0 : 150);
  }
  if (opStage && opImage) {
    showOp(0);
    $('opPrev')?.addEventListener('click', () => showOp(opIndex - 1));
    $('opNext')?.addEventListener('click', () => showOp(opIndex + 1));
  }

  /* ----------------------------------------------------------------------
     LORE — FICHEIROS
     ---------------------------------------------------------------------- */
  const loreTabs = [...document.querySelectorAll('.lore__tab')];
  const loreCode = $('loreCode');
  const loreTitle = $('loreTitle');
  const loreBody = $('loreBody');
  const loreIndex = $('loreIndex');
  let loreIdx = 0;

  function replay(el) {
    if (!el || reducedMotion) return;
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
  }

  function showLore(i) {
    loreIdx = (i + LORE.length) % LORE.length;
    const l = LORE[loreIdx];
    if (loreCode) loreCode.textContent = l.code;
    if (loreTitle) loreTitle.textContent = l.title;
    if (loreBody) loreBody.innerHTML = l.body;
    if (loreIndex) loreIndex.textContent = `${pad2(loreIdx + 1)} / ${pad2(LORE.length)}`;
    loreTabs.forEach((b, k) => {
      b.classList.toggle('is-active', k === loreIdx);
      b.setAttribute('aria-selected', String(k === loreIdx));
    });
    replay(loreTitle);
    replay(loreBody);
  }
  loreTabs.forEach((b, k) => b.addEventListener('click', () => showLore(k)));
  $('lorePrev')?.addEventListener('click', () => showLore(loreIdx - 1));
  $('loreNext')?.addEventListener('click', () => showLore(loreIdx + 1));
  showLore(0);

  /* ----------------------------------------------------------------------
     OVERLAY HUD — CHAT DESENCRIPTADO + EVENTO RECENTE
     ---------------------------------------------------------------------- */
  const overlayChat = $('overlayChat');
  const overlayEventTitle = $('overlayEventTitle');
  const overlayEventText = $('overlayEventText');
  const CHAT_LINES = [
    ['SPOTTER_01', 'Vaxiel, é só um gato a derrubar um copo!'],
    ['VAXIEL', 'Negativo. Teste de física local.'],
    ['SPOTTER_07', 'Enviei um meme ao Quartel-General'],
    ['VAXIEL', 'Cognitohazard registado. Arquivado.'],
    ['SISTEMA', 'Novo Spotter na linha de visão'],
    ['VAXIEL', 'Munição de inteligência recebida.']
  ];
  const EVENTS = [
    ['NOVO SPOTTER NA LINHA DE VISÃO', 'SPOTTER_01 entrou no canal // Ferrolho de sniper confirmado'],
    ['ENTREGA DE SUPRIMENTOS ARCANOS', 'Donation recebida // «Munição recebida. Carregando»'],
    ['REFORÇOS DIMENSIONAIS DETETADOS', 'RAID // «Comandante Aliado» + tropas no setor leste']
  ];
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@/\\';

  function appendChatLine(pair, instant = false) {
    if (!overlayChat) return;
    const [who, text] = pair;
    const line = document.createElement('div');
    const tag = document.createElement('span');
    tag.textContent = `> ${who}: `;
    const body = document.createElement('span');
    body.textContent = (reducedMotion || instant) ? text : '';
    line.append(tag, body);
    overlayChat.appendChild(line);
    while (overlayChat.children.length > 3) overlayChat.removeChild(overlayChat.firstElementChild);
    if (reducedMotion || instant) return;
    let frame = 0;
    const len = text.length;
    const timer = setInterval(() => {
      frame++;
      const settled = Math.floor(frame * 1.55);
      body.textContent = text.split('').map((ch, idx) =>
        idx < settled || ch === ' ' ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      ).join('');
      if (settled >= len) {
        clearInterval(timer);
        body.textContent = text;
      }
    }, 34);
  }

  if (overlayChat) {
    appendChatLine(CHAT_LINES[0], reducedMotion);
    appendChatLine(CHAT_LINES[1], reducedMotion);
    let c = 2;
    setInterval(() => {
      appendChatLine(CHAT_LINES[c % CHAT_LINES.length]);
      c++;
    }, reducedMotion ? 6500 : 5200);
    let e = 0;
    setInterval(() => {
      e++;
      const [title, text] = EVENTS[e % EVENTS.length];
      if (overlayEventTitle) overlayEventTitle.textContent = title;
      if (overlayEventText) overlayEventText.textContent = text;
    }, reducedMotion ? 8000 : 7600);
  }

  /* ----------------------------------------------------------------------
     CRONOGRAMA
     ---------------------------------------------------------------------- */
  const scheduleList = $('scheduleList');
  const scheduleRows = [];
  if (scheduleList) {
    SCHEDULE.forEach((r, i) => {
      const el = document.createElement('div');
      el.className = 'sched' + (r.live ? ' is-live' : '') + (r.rest ? ' is-rest' : '');
      el.dataset.day = String(i);
      el.innerHTML = `
        <div class="sched__day">
          <span class="mono">${r.code} // ${r.live ? 'INFILTRAÇÃO' : r.rest ? 'DESCANSO' : 'BACKOFFICE'}</span>
          <b>${r.day}</b>
        </div>
        <div class="sched__kind">
          <span class="mono"><i></i>${r.kind}</span>
          <b>${r.sub}</b>
        </div>
        <div class="sched__theme">${r.theme}</div>
        <div class="sched__dur mono">
          <span class="sched__next" hidden>PRÓXIMA LIVE</span>
          <span class="sched__badge">${r.badge}</span>
          <span>${r.dur}</span>
        </div>`;
      scheduleList.appendChild(el);
      scheduleRows.push(el);
    });
  }

  /* ----------------------------------------------------------------------
     CRONOGRAMA INTELIGENTE — dia atual, próxima infiltração e contagem
     Calendário nominal: terças, quintas e sábados às 21:00 (hora de Lisboa).
     Para alterar o horário, basta mudar LIVE_HOUR / LIVE_DURATION_MIN.
     ---------------------------------------------------------------------- */
  const calLive = $('calLive');
  if (calLive) {
    const TZ = 'Europe/Lisbon';
    const LIVE_HOUR = 21;
    const LIVE_MINUTE = 0;
    const LIVE_DURATION_MIN = 210; // janela nominal de 3h30
    const LIVE_DAYS = { 2: 'JOGOS CASUAIS', 4: 'CULTURA TERRÁQUEA', 6: 'QUARTEL-GENERAL' };
    const DAY_NAMES = ['DOMINGO', 'SEGUNDA', 'TERÇA', 'QUARTA', 'QUINTA', 'SEXTA', 'SÁBADO'];
    const DAY_NAMES_LONG = ['DOMINGO', 'SEGUNDA-FEIRA', 'TERÇA-FEIRA', 'QUARTA-FEIRA', 'QUINTA-FEIRA', 'SEXTA-FEIRA', 'SÁBADO'];
    const MONTHS = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

    const tzFmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
    });
    const lisbonParts = (date = new Date()) => {
      const out = {};
      tzFmt.formatToParts(date).forEach(part => {
        if (part.type !== 'literal') out[part.type] = parseInt(part.value, 10);
      });
      return out;
    };
    // converte uma hora de parede de Lisboa para timestamp UTC (lida com DST)
    const lisbonToUtc = (y, m, d, h, min) => {
      const target = Date.UTC(y, m - 1, d, h, min, 0);
      let guess = target;
      for (let i = 0; i < 2; i++) {
        const p = lisbonParts(new Date(guess));
        guess += target - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
      }
      return guess;
    };
    const calEls = {
      tag: $('calLiveTag'), day: $('calLiveDay'), date: $('calLiveDate'), meta: $('calLiveMeta'),
      label: $('calLiveLabel'), today: $('calToday'),
      d: $('calDays'), h: $('calHours'), m: $('calMins'), s: $('calSecs')
    };
    let lastTodayKey = '';
    let lastNextKey = '';

    const findWindow = now => {
      const p = lisbonParts(new Date(now));
      for (let offset = 0; offset <= 8; offset++) {
        const cal = new Date(Date.UTC(p.year, p.month - 1, p.day + offset));
        const dow = cal.getUTCDay();
        if (!(dow in LIVE_DAYS)) continue;
        const y = cal.getUTCFullYear(), m = cal.getUTCMonth() + 1, d = cal.getUTCDate();
        const start = lisbonToUtc(y, m, d, LIVE_HOUR, LIVE_MINUTE);
        const end = start + LIVE_DURATION_MIN * 60000;
        if (now < end) {
          return { start, end, dow, y, m, d, liveNow: now >= start, offset };
        }
      }
      return null;
    };

    const paintRows = (todayDow, nextDow, liveNow) => {
      const todayKey = `${todayDow}-${nextDow}-${liveNow}`;
      if (todayKey !== lastNextKey) {
        lastNextKey = todayKey;
        scheduleRows.forEach((row, idx) => {
          const isToday = idx === (todayDow + 6) % 7;
          const isNext = idx === (nextDow + 6) % 7;
          row.classList.toggle('is-today', isToday);
          row.classList.toggle('is-next', isNext);
          let todayBadge = row.querySelector('.sched__today');
          if (isToday && !todayBadge) {
            todayBadge = document.createElement('span');
            todayBadge.className = 'sched__today';
            todayBadge.textContent = 'HOJE';
            row.querySelector('.sched__day').appendChild(todayBadge);
          } else if (!isToday && todayBadge) {
            todayBadge.remove();
          }
          const nextBadge = row.querySelector('.sched__next');
          if (nextBadge) {
            nextBadge.hidden = !isNext;
            nextBadge.textContent = liveNow ? 'JANELA ABERTA' : 'PRÓXIMA LIVE';
          }
        });
      }
    };

    const renderSmartSchedule = () => {
      const now = Date.now();
      const p = lisbonParts(new Date(now));
      const todayDow = new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay();
      const todayKey = `${p.year}-${p.month}-${p.day}`;
      if (todayKey !== lastTodayKey) {
        lastTodayKey = todayKey;
        if (calEls.today) calEls.today.textContent = `${DAY_NAMES_LONG[todayDow]} · ${p.day} ${MONTHS[p.month - 1]}`;
      }

      const win = findWindow(now);
      if (!win) return;

      paintRows(todayDow, win.dow, win.liveNow);
      calLive.classList.toggle('is-livewindow', win.liveNow);

      if (win.liveNow) {
        if (calEls.tag) calEls.tag.textContent = 'JANELA DE TRANSMISSÃO ABERTA';
        if (calEls.day) calEls.day.textContent = DAY_NAMES[win.dow];
        if (calEls.date) calEls.date.textContent = `HOJE // ${pad2(LIVE_HOUR)}:00–${pad2(Math.floor((LIVE_HOUR * 60 + LIVE_MINUTE + LIVE_DURATION_MIN) / 60) % 24)}:${pad2((LIVE_MINUTE + LIVE_DURATION_MIN) % 60)} (LISBOA)`;
        if (calEls.meta) calEls.meta.textContent = `TRANSMISSÃO NOMINAL // ${LIVE_DAYS[win.dow]} · 3–4 HORAS`;
        if (calEls.label) calEls.label.textContent = 'TERMINA EM';
      } else {
        const prefix = win.offset === 0 ? 'HOJE · ' : win.offset === 1 ? 'AMANHÃ · ' : '';
        if (calEls.tag) calEls.tag.textContent = 'PRÓXIMA INFILTRAÇÃO';
        if (calEls.day) calEls.day.textContent = DAY_NAMES[win.dow];
        if (calEls.date) calEls.date.textContent = `${prefix}${win.d} ${MONTHS[win.m - 1]} // ${pad2(LIVE_HOUR)}:${pad2(LIVE_MINUTE)} (LISBOA)`;
        if (calEls.meta) calEls.meta.textContent = `INFILTRAÇÃO // ${LIVE_DAYS[win.dow]} · 3–4 HORAS`;
        if (calEls.label) calEls.label.textContent = 'INÍCIO EM';
      }

      const target = win.liveNow ? win.end : win.start;
      let secs = Math.max(0, Math.floor((target - now) / 1000));
      const dd = Math.floor(secs / 86400); secs %= 86400;
      const hh = Math.floor(secs / 3600); secs %= 3600;
      const mm = Math.floor(secs / 60); secs %= 60;
      if (calEls.d) calEls.d.textContent = pad2(dd);
      if (calEls.h) calEls.h.textContent = pad2(hh);
      if (calEls.m) calEls.m.textContent = pad2(mm);
      if (calEls.s) calEls.s.textContent = pad2(secs);
    };

    renderSmartSchedule();
    setInterval(renderSmartSchedule, 1000);
  }

  /* ----------------------------------------------------------------------
     OPERAÇÕES
     ---------------------------------------------------------------------- */
  const opsTabsEl = $('opsTabs');
  const opsKicker = $('opsKicker');
  const opsTitle = $('opsTitle');
  const opsLead = $('opsLead');
  const opsPoints = $('opsPoints');
  const opsChat = $('opsChat');
  const opsSignoff = $('opsSignoff');
  const opsImg = $('opsImg');
  const opsCurrent = $('opsCurrent');
  const opsBigIndex = $('opsBigIndex');
  let opsIdx = 0;
  let opsTimer = null;

  if (opsTabsEl) {
    OPS.forEach((o, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ops-tab';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', 'false');
      b.innerHTML = `<span>${pad2(i + 1)} // OPERAÇÃO</span><b>${o.title}</b>`;
      b.addEventListener('click', () => showOps(i));
      opsTabsEl.appendChild(b);
    });
  }

  function showOps(i, immediate = false) {
    opsIdx = (i + OPS.length) % OPS.length;
    const o = OPS[opsIdx];
    if (opsKicker) opsKicker.textContent = o.kicker;
    if (opsTitle) opsTitle.textContent = o.title;
    if (opsLead) opsLead.textContent = o.lead;
    if (opsPoints) opsPoints.innerHTML = o.points.map(p => `<li>${p}</li>`).join('');
    if (opsChat) opsChat.innerHTML = o.chat.map(([who, text]) => `<p><span class="who">&gt; ${who}:</span> ${text}</p>`).join('');
    if (opsSignoff) opsSignoff.textContent = o.signoff;
    if (opsCurrent) opsCurrent.textContent = pad2(opsIdx + 1);
    if (opsBigIndex) opsBigIndex.textContent = pad2(opsIdx + 1);
    if (opsTabsEl) {
      [...opsTabsEl.children].forEach((b, k) => {
        const on = k === opsIdx;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
    }
    if (opsImg) {
      clearTimeout(opsTimer);
      const swap = () => {
        opsImg.src = DIR + o.img;
        opsImg.alt = o.title;
        requestAnimationFrame(() => opsImg.classList.remove('is-switching'));
      };
      if (immediate || reducedMotion) {
        swap();
      } else {
        opsImg.classList.add('is-switching');
        opsTimer = setTimeout(swap, 150);
      }
    }
    replay(opsTitle);
    replay(opsLead);
  }
  if (opsTabsEl) {
    showOps(0, true);
    $('opsPrev')?.addEventListener('click', () => showOps(opsIdx - 1));
    $('opsNext')?.addEventListener('click', () => showOps(opsIdx + 1));
  }

  /* ----------------------------------------------------------------------
     MODO GAIOLA DE FARADAY / SEGUNDA FORMA
     ---------------------------------------------------------------------- */
  const faradayToggle = $('faradayToggle');
  const faradaySection = $('faradaySection');
  const faradayState = $('faradayState');
  const faradayText = $('faradayText');
  const faradayMeterFill = $('faradayMeterFill');
  const heroHarness = $('heroHarness');
  const footerHarness = $('footerHarness');
  const heroSignal = $('heroSignal');
  const CONTAINED_TEXT = 'O arnês de correias vermelhas e fivelas prateadas limita a energia dos feitiços de Vaxiel. Sem estas contenções, o seu próprio poder rasgaria o corpo — e a sua segunda forma manifesta-se com <b>asas de fogo de limites pretos</b> e libertação de energia em <b>raios destrutivos</b>, mais brilho, mais seriedade, mais arcano, mais desumano.';
  const UNLEASHED_TEXT = 'ARNÊS ROMPIDO: <b>asas de fogo com limites pretos</b>, olhos luminosos azuis/brancos e <b>raios de energia laranja e azul-branco</b> sobre ruínas. A energia dos próprios feitiços de Vaxiel já não é contida pela gaiola de Faraday mágica.';
  let unleashed = false;
  let glitchTimer = null;

  faradayToggle?.addEventListener('click', () => {
    unleashed = !unleashed;
    document.body.dataset.mode = unleashed ? 'unleashed' : 'contained';
    faradaySection?.classList.toggle('is-broken', unleashed);
    faradayToggle.setAttribute('aria-pressed', String(unleashed));
    const label = faradayToggle.querySelector('span');
    if (label) label.textContent = unleashed ? 'RECOMPOR ARNÊS // CONTENÇÃO' : 'ROMPER ARNÊS // SIMULAÇÃO';
    if (faradayState) faradayState.textContent = unleashed ? '4% // RUPTURA CRÍTICA' : '90% // CONTIDO';
    if (faradayText) faradayText.innerHTML = unleashed ? UNLEASHED_TEXT : CONTAINED_TEXT;
    if (faradayMeterFill) faradayMeterFill.style.width = unleashed ? '4%' : '90%';
    if (heroHarness) heroHarness.textContent = unleashed ? '4%' : '90%';
    if (footerHarness) footerHarness.textContent = unleashed ? '4% // RUPTURA' : '90% // CONTIDO';
    if (heroSignal) {
      const textNode = [...heroSignal.childNodes].reverse().find(n => n.nodeType === 3);
      if (textNode) textNode.textContent = unleashed ? ' SOBRECARGA' : ' SINAL ESTÁVEL';
    }
    if (!reducedMotion) {
      document.body.classList.remove('is-glitching');
      void document.body.offsetWidth;
      document.body.classList.add('is-glitching');
      clearTimeout(glitchTimer);
      glitchTimer = setTimeout(() => document.body.classList.remove('is-glitching'), 380);
    }
  });

  /* ----------------------------------------------------------------------
     PRÉ-CARREGAMENTO DAS IMAGENS DA GALERIA / OPS
     ---------------------------------------------------------------------- */
  window.addEventListener('load', () => {
    setTimeout(() => {
      [...GALLERY.map(g => g.src), ...OPS.map(o => DIR + o.img)].forEach(src => {
        const im = new Image();
        im.src = src;
      });
    }, 1400);
  });
})();
