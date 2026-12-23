(() => {
  'use strict';

  /* --------------------------------------------------------------------------
     1. Parametric Seed Definitions (Radial Dot-Matrix + Stepped-Diamond Weave)
     -------------------------------------------------------------------------- */
  const SEEDS = [
    {
      code: 'KM-2026',
      arms: 28,
      rings: 11,
      twist: 0.09,
      diamonds: [110, 186, 268],
      rotation: 0,
      strokePrimary: '#1E4032',
      strokeSecondary: '#3B6F56',
      strokeAccent: '#B82438',
      strokeWarm: '#B28329',
      warmOnDark: '#E2BA6A',
      latticeStep: 72
    },
    {
      code: 'PLS-2020',
      arms: 22,
      rings: 12,
      twist: 0.14,
      diamonds: [96, 174, 256],
      rotation: 18,
      strokePrimary: '#174645',
      strokeSecondary: '#2F7570',
      strokeAccent: '#B82438',
      strokeWarm: '#BA5A3A',
      warmOnDark: '#E8AE7F',
      latticeStep: 60
    },
    {
      code: 'GOV-2025',
      arms: 32,
      rings: 10,
      twist: -0.08,
      diamonds: [122, 198, 282],
      rotation: 30,
      strokePrimary: '#2D4724',
      strokeSecondary: '#54753E',
      strokeAccent: '#B82438',
      strokeWarm: '#A87C22',
      warmOnDark: '#DFC06C',
      latticeStep: 84
    },
    {
      code: 'OS-2018',
      arms: 24,
      rings: 13,
      twist: 0.12,
      diamonds: [104, 182, 264],
      rotation: 45,
      strokePrimary: '#1C3E45',
      strokeSecondary: '#366F75',
      strokeAccent: '#B82438',
      strokeWarm: '#AE7F27',
      warmOnDark: '#D8C27C',
      latticeStep: 66
    }
  ];

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
    return node;
  }

  function steppedDiamondPoints(cx, cy, r, stepRatio) {
    const s = r * stepRatio;
    const pts = [
      [cx, cy - r],
      [cx + s, cy - r + s],
      [cx + s, cy - s],
      [cx + r - s, cy - s],
      [cx + r, cy],
      [cx + r - s, cy + s],
      [cx + s, cy + s],
      [cx + s, cy + r - s],
      [cx, cy + r],
      [cx - s, cy + r - s],
      [cx - s, cy + s],
      [cx - r + s, cy + s],
      [cx - r, cy],
      [cx - r + s, cy - s],
      [cx - s, cy - s],
      [cx - s, cy - r + s]
    ];
    return pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  }

  function renderBrandMark(seed) {
    const svg = document.getElementById('brand-mark');
    if (!svg) return;
    svg.innerHTML = '';

    const g = el('g', { transform: `rotate(${seed.rotation / 2} 18 18)` });
    g.appendChild(
      el('polygon', {
        points: '18,2 34,18 18,34 2,18',
        fill: 'none',
        stroke: seed.strokePrimary,
        'stroke-width': '2'
      })
    );
    g.appendChild(
      el('polygon', {
        points: steppedDiamondPoints(18, 18, 11.5, 0.34),
        fill: seed.strokeSecondary,
        'fill-opacity': '0.28',
        stroke: seed.strokePrimary,
        'stroke-width': '1.2'
      })
    );
    g.appendChild(
      el('polygon', {
        points: '18,12.5 23.5,18 18,23.5 12.5,18',
        fill: seed.strokeAccent
      })
    );
    svg.appendChild(g);
  }

  /* Dense algorithmic radial dot-matrix + stepped-diamond coordinate weave framing the portrait */
  function renderHeroField(seed) {
    const svg = document.getElementById('seed-canvas');
    if (!svg) return;
    svg.innerHTML = '';

    const cx = 560;
    const cy = 265;
    const g = el('g');

    // Algorithmic spiral dot-matrix radiating out from the portrait center
    for (let ring = 0; ring < seed.rings; ring += 1) {
      const r = 92 + ring * 30;
      const dotR = (1.35 + (seed.rings - ring) * 0.08).toFixed(2);
      const baseOpacity = Math.max(0.14, 0.52 - ring * 0.032);
      for (let arm = 0; arm < seed.arms; arm += 1) {
        const angle = (Math.PI * 2 * arm) / seed.arms + ring * seed.twist + (seed.rotation * Math.PI) / 180;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        if (x < 40 || x > 870 || y < 10 || y > 690) continue;

        let color = seed.strokeSecondary;
        if ((arm + ring) % 7 === 0) color = seed.strokeAccent;
        else if ((arm + ring) % 4 === 0) color = seed.strokeWarm;
        else if (ring % 2 === 0) color = seed.strokePrimary;

        g.appendChild(
          el('circle', {
            cx: x.toFixed(1),
            cy: y.toFixed(1),
            r: dotR,
            fill: color,
            'fill-opacity': baseOpacity.toFixed(2)
          })
        );
      }
    }

    // Stepped-diamond shawl echoes layered cleanly around the radial matrix
    const dg = el('g', { transform: `rotate(${seed.rotation / 3} ${cx} ${cy})` });
    seed.diamonds.forEach((r, idx) => {
      dg.appendChild(
        el('polygon', {
          points: steppedDiamondPoints(cx, cy, r, 0.28 + idx * 0.025),
          fill: 'none',
          stroke: idx === 1 ? seed.strokeAccent : seed.strokePrimary,
          'stroke-opacity': idx === 1 ? '0.42' : '0.24',
          'stroke-width': idx === 1 ? '1.5' : '1.15',
          'stroke-dasharray': idx === 1 ? '4 6' : '2 6'
        })
      );
    });
    g.appendChild(dg);

    svg.appendChild(g);
  }

  /* Proportional stepped-diamond + dot lattice divider (never stretched sine wave) */
  function renderDivider(seed) {
    const svg = document.getElementById('seed-divider');
    if (!svg) return;
    svg.innerHTML = '';

    const pineDeep =
      getComputedStyle(document.documentElement).getPropertyValue('--pine-deep').trim() || '#13281F';

    // Top half anchored to the pine section, stepping down cleanly into mineral ground
    svg.appendChild(el('rect', { x: 0, y: 0, width: 1440, height: 22, fill: pineDeep }));
    svg.appendChild(
      el('line', {
        x1: 0,
        y1: 28,
        x2: 1440,
        y2: 28,
        stroke: seed.strokeSecondary,
        'stroke-opacity': '0.32',
        'stroke-width': '1',
        'stroke-dasharray': '3 6'
      })
    );

    const step = seed.latticeStep;
    for (let x = step / 2; x < 1440; x += step) {
      const idx = Math.round(x / step);
      const isHighlight = idx % 3 === 0;
      svg.appendChild(
        el('polygon', {
          points: steppedDiamondPoints(x, 28, isHighlight ? 15 : 10, 0.34),
          fill: isHighlight ? seed.strokeAccent : pineDeep,
          'fill-opacity': isHighlight ? '0.88' : '0.92',
          stroke: seed.warmOnDark,
          'stroke-opacity': isHighlight ? '0.85' : '0.35',
          'stroke-width': '1'
        })
      );
    }
  }

  /* Seed-responsive corner dot-weave echoes inside GitHub repo cards */
  function renderRepoWeaves(seed) {
    document.querySelectorAll('[data-repo-weave]').forEach((svg) => {
      const variant = Number(svg.getAttribute('data-repo-weave')) || 0;
      svg.innerHTML = '';
      const cx = 148;
      const cy = 148;
      const offset = variant * 14;

      for (let ring = 0; ring < 6; ring += 1) {
        const r = 34 + ring * 21;
        const count = 16 + ring * 2;
        for (let i = 0; i < count; i += 1) {
          const angle = (Math.PI * 2 * i) / count + ring * seed.twist + ((seed.rotation + offset) * Math.PI) / 180;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;
          if (x < 4 || x > 176 || y < 4 || y > 176) continue;
          const isWarm = (i + ring + variant) % 5 === 0;
          svg.appendChild(
            el('circle', {
              cx: x.toFixed(1),
              cy: y.toFixed(1),
              r: isWarm ? '1.8' : '1.2',
              fill: isWarm ? seed.warmOnDark : '#C2D4C9',
              'fill-opacity': isWarm ? '0.68' : '0.32'
            })
          );
        }
      }

      svg.appendChild(
        el('polygon', {
          points: steppedDiamondPoints(cx, cy, 58 + variant * 10, 0.32),
          fill: 'none',
          stroke: seed.warmOnDark,
          'stroke-opacity': '0.32',
          'stroke-width': '1'
        })
      );
    });
  }

  /* --------------------------------------------------------------------------
     2. Bilingual Dictionary (EN / PT-BR)
     -------------------------------------------------------------------------- */
  const I18N = {
    en: {
      pageTitle: 'Andrea Balle, PhD — Knowledge Management, Operations & Open-Source Tools',
      skip: 'Skip to main content',
      'nav.github': 'GitHub',
      'nav.research': 'Research',
      'nav.experience': 'Track Record',
      'nav.connect': 'Connect',
      'hero.title': '<span class="hero-line">Knowledge flows.</span><span class="hero-line hero-title-accent">Systems scale.</span>',
      'hero.lead':
        'PhD in Management and BSc in Computer Science turning empirical knowledge-management research into open-source instruments, product governance, and public-sector strategy.',
      'hero.credentials':
        'Postdoc Researcher at PUCRS · Strategic Advisor at SPGG-RS · Educational Director at Momoi Labs',
      'hero.ctaGithub': 'Explore GitHub',
      'hero.ctaResearch': 'Publications & Lattes',
      'hero.location': 'Porto Alegre, Brazil · Dual PhD (PUCRS & ISEG Lisbon)',
      'hero.strixShort': 'Multi-model academic peer-review simulation',
      'hero.leverShort': 'PLS-SEM strategy simulator for SMEs',
      'lens.all': 'Overview',
      'lens.code': 'Research to Code',
      'lens.research': 'Scholarship & DOIs',
      'lens.operations': 'Governance & Product',
      'lens.statusAll': 'Seed {seed} · full trajectory synchronized',
      'lens.statusCode': 'Seed {seed} · tuned to GitHub open-source instruments',
      'lens.statusResearch': 'Seed {seed} · tuned to peer-reviewed publications',
      'lens.statusOperations': 'Seed {seed} · tuned to public governance & teaching',
      'github.title': 'Open-Source Instruments on GitHub',
      'github.intro':
        'Tools built directly from research methodology and organizational theory, published openly to test ideas in working code.',
      'github.strixStack': 'Python · Multi-Model Workflow',
      'github.leverStack': 'TypeScript · PLS-SEM',
      'github.strixDesc':
        'A realistic academic peer-review simulation skill for researchers to expose methodological flaws, structural gaps, and scope mismatches before submitting a manuscript to a real journal or special issue. Runs editorial desk-reject screening, independent multi-model reviewers, decision letters, and multi-round rebuttal cycles in any language.',
      'github.strixTag': 'Research × AI Engineering',
      'github.leverDesc':
        'A manager-facing interactive simulator translating the empirical PLS-SEM structural equation model from Oliveira et al. (2020) into live strategic scenarios. Demonstrates how knowledge sharing, intellectual capital, and absorptive capacity interact to drive innovation and organizational performance in small and medium enterprises.',
      'github.leverTag': 'J. Intellectual Capital (2020) · Live Code',
      'github.viewRepo': 'Inspect repository',
      'github.moreNote':
        'Also exploring public-sector media monitoring, electoral data analysis, and educational tooling across GitHub, Labs, and Momoi Labs.',
      'github.allRepos': 'View all repositories on GitHub',
      'research.title': 'Selected Peer-Reviewed Research',
      'research.intro':
        'International journal publications investigating knowledge sharing, absorptive capacity, intellectual capital, science parks, and free/open-source software communities.',
      'research.paper1Note': 'Empirical PLS-SEM foundation behind Knowledge Lever Simulator',
      'research.paper2Note': 'Organizational learning & capability dynamics',
      'research.paper3Note': 'Innovation ecosystems & cross-company mechanisms',
      'research.paper4Note': 'Free/Open-Source Software (FOSS) governance & communities of practice',
      'research.paper5Note': 'Inter-firm collaboration & knowledge flows',
      'exp.title': 'Governance, Product & Academic Track Record',
      'exp.intro':
        'Over a decade translating complex systems: from global performance engineering and carbon-accounting certification to state reconstruction pipelines and graduate teaching.',
      'exp.colWork': 'Leadership, Operations & Teaching',
      'exp.colEdu': 'Academic Credentials',
      'exp.colCerts': 'Certifications & Languages',
      'exp.present': 'Present',
      'exp.current': 'Current',
      'exp.spggRole': 'Strategic Project & Operations Advisor · SPGG-RS',
      'exp.spggDesc':
        "Technical Advisory Team (ASTEC) for FUNRIGS, Rio Grande do Sul's R$ 14.5B State Reconstruction Fund. Mixed-methods strategic research, project portfolio validation, governance pipelines, and cross-secretariat capacity building.",
      'exp.momoiRole': 'Educational Director (Volunteer) · Momoi Labs',
      'exp.momoiDesc':
        'Product discovery, data analysis, and hands-on coding for independent educational tools and open learning experiments.',
      'exp.fastRole': 'Product Insights, Discovery & Governance · FAST Soluções Tecnológicas',
      'exp.fastDesc':
        'Led end-to-end product discovery and technical requirements for an enterprise CO₂ Inventory Tool that passed Verra Certification with zero requested modifications on first submission.',
      'exp.unifbvRole': 'Graduate Professor, Researcher & Lab Director · UniFBV Wyden',
      'exp.unifbvDesc':
        "Faculty in the Master's Program in Business Management and IT/Administration departments; also led tech-vertical product portfolio & operations research across 4 university centers (Wyden Educacional, 2022–2023).",
      'exp.earlyRole': 'Engineering, Agile Delivery & Open-Source Foundations',
      'exp.earlyDesc':
        'International Project Manager between PUCRS and ISEG Lisbon (2017–2019); Scrum Master & Quality Strategy at Grupo RBS (2014–2015); Performance Engineering Lead Analyst at Dell (2011–2014, 4× On The Spot Award); Mozilla Firefox contributor listed on the San Francisco Mozilla Monument.',
      'edu.postdoc': 'Postdoctoral Researcher',
      'edu.phd': 'Dual PhD in Management (Highest Honors)',
      'edu.phdSchool': 'PUCRS & ISEG, University of Lisbon · Voto de Louvor e Mérito',
      'edu.msc': 'MSc in IT Administration & Management',
      'edu.bsc': 'BSc in Computer Science',
      'edu.hr': "Associate's Degree in Human Resources Management",
      'edu.hrSchool': 'Centro Universitário União das Américas (Uniamérica)',
      'exp.certsText':
        'Certified Scrum Master (Scrum Alliance) · Google Data Analytics Professional Certificate · ICT Governance for Digital Government.',
      'langs.pt': 'Portuguese',
      'langs.en': 'English',
      'langs.es': 'Spanish',
      'langs.fr': 'French',
      'langs.native': 'Native',
      'langs.bilingual': 'Bilingual',
      'langs.pro': 'Professional',
      'langs.working': 'Working',
      'connect.title': "Let's Connect",
      'connect.intro':
        'Open to conversations on research collaborations, knowledge-management systems, strategic operations, and open-source tools.',
      'connect.profiles': 'Code & Academic Profiles',
      'connect.ecosystem': 'Labs & Personal Home',
      'connect.homeNote': 'Personal & teaching',
      'connect.labsNote': 'Open experiments',
      'connect.momoiNote': 'Educational lab'
    },
    pt: {
      pageTitle: 'Andrea Balle, Dra. — Gestão do Conhecimento, Operações e Ferramentas Open Source',
      skip: 'Pular para o conteúdo principal',
      'nav.github': 'GitHub',
      'nav.research': 'Pesquisa',
      'nav.experience': 'Trajetória',
      'nav.connect': 'Contato',
      'hero.title': '<span class="hero-line">Conhecimento flui.</span><span class="hero-line hero-title-accent">Sistemas escalam.</span>',
      'hero.lead':
        'Doutora em Administração e Bacharela em Ciência da Computação traduzindo pesquisa empírica em Gestão do Conhecimento para ferramentas open source, governança de produto e estratégia pública.',
      'hero.credentials':
        'Pós-doutoranda na PUCRS · Assessora Estratégica na SPGG-RS · Diretora Educacional na Momoi Labs',
      'hero.ctaGithub': 'Explorar GitHub',
      'hero.ctaResearch': 'Publicações e Lattes',
      'hero.location': 'Porto Alegre, RS · Duplo Doutorado (PUCRS & ISEG Lisboa)',
      'hero.strixShort': 'Simulação multi-modelo de revisão por pares acadêmica',
      'hero.leverShort': 'Simulador gerencial PLS-SEM para PMEs',
      'lens.all': 'Visão Geral',
      'lens.code': 'Pesquisa em Código',
      'lens.research': 'Artigos e DOIs',
      'lens.operations': 'Governança e Produto',
      'lens.statusAll': 'Semente {seed} · trajetória completa sincronizada',
      'lens.statusCode': 'Semente {seed} · sintonia com instrumentos no GitHub',
      'lens.statusResearch': 'Semente {seed} · sintonia com publicações e DOIs',
      'lens.statusOperations': 'Semente {seed} · sintonia com governança e docência',
      'github.title': 'Instrumentos Open Source no GitHub',
      'github.intro':
        'Ferramentas construídas diretamente a partir de metodologia científica e teoria organizacional, publicadas em código aberto para testar ideias na prática.',
      'github.strixStack': 'Python · Fluxo Multi-Modelo',
      'github.leverStack': 'TypeScript · PLS-SEM',
      'github.strixDesc':
        'Skill realista de simulação de revisão por pares acadêmica para identificar falhas metodológicas, lacunas estruturais e desvios de escopo antes da submissão a periódicos. Executa triagem editorial (desk reject), revisores independentes em múltiplos modelos, carta de decisão e rodadas de carta-resposta em qualquer idioma.',
      'github.strixTag': 'Pesquisa × Engenharia de IA',
      'github.leverDesc':
        'Simulador gerencial interativo que traduz o modelo estrutural empírico PLS-SEM de Oliveira et al. (2020) em cenários estratégicos ao vivo. Demonstra como compartilhamento de conhecimento, capital intelectual e capacidade absortiva impulsionam inovação e desempenho em pequenas e médias empresas.',
      'github.leverTag': 'J. Intellectual Capital (2020) · Código Vivo',
      'github.viewRepo': 'Ver repositório',
      'github.moreNote':
        'Também desenvolvendo monitoramento de mídia no setor público, análise de dados eleitorais e ferramentas educacionais no GitHub, Labs e Momoi Labs.',
      'github.allRepos': 'Ver todos os repositórios no GitHub',
      'research.title': 'Produção Científica Selecionada',
      'research.intro':
        'Artigos publicados em periódicos internacionais revisados por pares sobre compartilhamento de conhecimento, capacidade absortiva, capital intelectual, parques tecnológicos e comunidades de software livre.',
      'research.paper1Note': 'Base empírica PLS-SEM que originou o Knowledge Lever Simulator',
      'research.paper2Note': 'Aprendizagem organizacional e dinâmica de capacidades',
      'research.paper3Note': 'Ecossistemas de inovação e mecanismos interorganizacionais',
      'research.paper4Note': 'Governança e comunidades de prática em Software Livre (FOSS)',
      'research.paper5Note': 'Colaboração entre empresas e fluxos de conhecimento',
      'exp.title': 'Trajetória em Governança, Produto e Academia',
      'exp.intro':
        'Mais de uma década traduzindo sistemas complexos: da engenharia de performance global e certificação de inventário de carbono à governança de reconstrução estadual e docência de pós-graduação.',
      'exp.colWork': 'Liderança, Operações e Docência',
      'exp.colEdu': 'Formação Acadêmica',
      'exp.colCerts': 'Certificações e Idiomas',
      'exp.present': 'Atual',
      'exp.current': 'Atual',
      'exp.spggRole': 'Assessora Estratégica de Projetos e Operações · SPGG-RS',
      'exp.spggDesc':
        'Assessoria Técnica (ASTEC) do FUNRIGS, fundo estadual de reconstrução do Rio Grande do Sul (R$ 14,5 bilhões). Pesquisa estratégica de métodos mistos, validação de portfólio, governança de repasses e capacitação entre secretarias.',
      'exp.momoiRole': 'Diretora Educacional (Voluntária) · Momoi Labs',
      'exp.momoiDesc':
        'Product discovery, análise de dados e programação prática para ferramentas educacionais independentes e experimentos abertos de aprendizagem.',
      'exp.fastRole': 'Product Insights, Discovery & Governance · FAST Soluções Tecnológicas',
      'exp.fastDesc':
        'Liderou discovery e requisitos técnicos de uma ferramenta corporativa de Inventário de CO₂ aprovada na Certificação Verra com zero solicitações de modificação na primeira submissão.',
      'exp.unifbvRole': 'Professora de Pós-Graduação, Pesquisadora e Diretora de Lab · UniFBV Wyden',
      'exp.unifbvDesc':
        'Docente no Mestrado em Gestão Empresarial e graduações de TI e Administração; também liderou portfólio de produtos e pesquisa operacional em tecnologia para 4 centros universitários (Wyden Educacional, 2022–2023).',
      'exp.earlyRole': 'Engenharia, Agilidade e Open Source',
      'exp.earlyDesc':
        'Gestora de Projetos Internacionais entre PUCRS e ISEG Lisboa (2017–2019); Scrum Master e Estratégia de Qualidade no Grupo RBS (2014–2015); Analista Líder de Engenharia de Performance na Dell (2011–2014, 4× On The Spot Award); contribuidora do Mozilla Firefox com nome no Monumento da Mozilla em São Francisco.',
      'edu.postdoc': 'Pós-Doutorado',
      'edu.phd': 'Duplo Doutorado em Administração / Gestão (Voto de Louvor e Mérito)',
      'edu.phdSchool': 'PUCRS & ISEG, Universidade de Lisboa',
      'edu.msc': 'Mestrado em Administração e Gestão de TI',
      'edu.bsc': 'Bacharelado em Ciência da Computação',
      'edu.hr': 'Tecnólogo em Gestão de Recursos Humanos',
      'edu.hrSchool': 'Centro Universitário União das Américas (Uniamérica)',
      'exp.certsText':
        'Certified Scrum Master (Scrum Alliance) · Google Data Analytics Professional Certificate · Governança de TIC para o Governo Digital.',
      'langs.pt': 'Português',
      'langs.en': 'Inglês',
      'langs.es': 'Espanhol',
      'langs.fr': 'Francês',
      'langs.native': 'Nativo',
      'langs.bilingual': 'Bilíngue',
      'langs.pro': 'Profissional',
      'langs.working': 'Intermediário',
      'connect.title': 'Vamos Conversar',
      'connect.intro':
        'Aberta a conversas sobre colaborações de pesquisa, sistemas de gestão do conhecimento, operações estratégicas e projetos open source.',
      'connect.profiles': 'Perfis Técnicos e Acadêmicos',
      'connect.ecosystem': 'Labs e Página Pessoal',
      'connect.homeNote': 'Pessoal e docência',
      'connect.labsNote': 'Experimentos abertos',
      'connect.momoiNote': 'Lab educacional'
    }
  };

  /* --------------------------------------------------------------------------
     3. State Management (Seed, Lens, Language)
     -------------------------------------------------------------------------- */
  let currentSeed = 0;
  let currentLang = 'en';
  let currentLens = 'all';

  function updateLensStatusText() {
    const statusEl = document.getElementById('lens-status-text');
    if (!statusEl) return;
    const map = {
      all: 'lens.statusAll',
      code: 'lens.statusCode',
      research: 'lens.statusResearch',
      operations: 'lens.statusOperations'
    };
    const key = map[currentLens] || 'lens.statusAll';
    const template = I18N[currentLang][key] || '';
    statusEl.textContent = template.replace('{seed}', SEEDS[currentSeed].code);
  }

  function applySeed(index) {
    currentSeed = ((index % SEEDS.length) + SEEDS.length) % SEEDS.length;
    const seed = SEEDS[currentSeed];
    document.documentElement.setAttribute('data-seed', String(currentSeed));

    const codeEl = document.getElementById('seed-code');
    const footerEl = document.getElementById('footer-seed');
    if (codeEl) codeEl.textContent = seed.code;
    if (footerEl) footerEl.textContent = `SEED · ${seed.code}`;

    renderBrandMark(seed);
    renderHeroField(seed);
    renderRepoWeaves(seed);
    requestAnimationFrame(() => renderDivider(seed));
    updateLensStatusText();
  }

  function applyLens(lens, seedIndex) {
    currentLens = lens;
    document.documentElement.setAttribute('data-lens', lens);

    document.querySelectorAll('[data-lens-set]').forEach((btn) => {
      const active = btn.getAttribute('data-lens-set') === lens;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (typeof seedIndex === 'number' && !Number.isNaN(seedIndex)) {
      applySeed(seedIndex);
    } else {
      updateLensStatusText();
    }
  }

  function applyLang(lang, persist = true) {
    currentLang = lang === 'pt' ? 'pt' : 'en';
    const dict = I18N[currentLang];

    document.documentElement.lang = currentLang === 'pt' ? 'pt-BR' : 'en';
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        node.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((node) => {
      const key = node.getAttribute('data-i18n-html');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        node.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-lang-set]').forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang-set') === currentLang;
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    updateLensStatusText();

    if (persist) {
      try {
        window.localStorage.setItem('ab_lang', currentLang);
      } catch (_) {
        // Ignore storage errors in restricted browser contexts
      }
    }
  }

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'pt' || paramLang === 'en') return paramLang;

    try {
      const saved = window.localStorage.getItem('ab_lang');
      if (saved === 'pt' || saved === 'en') return saved;
    } catch (_) {
      // Ignore storage errors
    }

    const navLang = (navigator.language || '').toLowerCase();
    if (navLang.startsWith('pt')) return 'pt';
    return 'en';
  }

  /* --------------------------------------------------------------------------
     4. Bind Controls & Boot
     -------------------------------------------------------------------------- */
  function init() {
    const seedTrigger = document.getElementById('seed-trigger');
    if (seedTrigger) {
      seedTrigger.addEventListener('click', () => {
        applySeed(currentSeed + 1);
      });
    }

    document.querySelectorAll('[data-lang-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLang(btn.getAttribute('data-lang-set'), true);
      });
    });

    document.querySelectorAll('[data-lens-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lens = btn.getAttribute('data-lens-set');
        const seedIdx = Number(btn.getAttribute('data-seed-index'));
        applyLens(lens, seedIdx);
        if (lens === 'code') {
          document.getElementById('github')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (lens === 'research') {
          document.getElementById('research')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (lens === 'operations') {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    applySeed(0);
    applyLang(resolveInitialLang(), false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
