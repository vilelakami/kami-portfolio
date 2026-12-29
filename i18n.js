(() => {
  const $ = (s) => document.querySelectorAll(s);

  const label = (el, text) => {
    const node = [...el.childNodes].reverse().find(n => n.nodeType === 3 && n.textContent.trim());
    if (node) node.textContent = text; else el.append(text);
  };

  const textos = [
    ['nav a', ['Home','About','Certificates','Projects','Contacts'], ['Início','Sobre','Certificados','Projetos','Contato']],
    ['#home h1', ['Hi, I’m Kami'], ['Oi, eu sou a Kami']],
    ['#home h2', ['Fullstack Developer'], ['Desenvolvedora Fullstack']],
    ['#home p:not(.social)', ['I build web applications from front to back, turning ideas into clean, responsive and useful products. I work with React, Next.js, TypeScript, Laravel and SQL.'],
      ['Crio aplicações web de ponta a ponta, transformando ideias em produtos limpos, responsivos e úteis. Trabalho com React, Next.js, TypeScript, Laravel e SQL.']],
    ['#home .btn', ['Download CV','Hire Me'], ['Baixar CV','Contrate-me']],
    ['#about h3', ['About me'], ['Sobre mim']],
    ['#about .title', ['Get to <em>know</em> me!'], ['Venha me <em>conhecer</em>!']],
    ['#about p', ['My name is Kami Victoria, and I am a technology student with experience in creating visual solutions for the web, data management, and interactivity. I am passionate about technology and love developing my skills through personal projects. I am always committed to excellence and constantly seeking new learning opportunities.'],
      ['Meu nome é Kami Victoria e sou estudante de tecnologia, com experiência na criação de soluções visuais para a web, gestão de dados e interatividade. Sou apaixonada por tecnologia e adoro desenvolver minhas habilidades em projetos pessoais. Busco sempre a excelência e novas oportunidades de aprendizado.']],
    ['#about .btn', ['Let’s talk →'], ['Vamos conversar →']],
    ['#certificates .title', ['CERTIFICATIONS <span>&amp; Badges</span>'], ['CERTIFICADOS <span>&amp; Formação</span>']],
    ['.cert b', ['Computer Science','Internet Systems Technology','IT-Integrated High School'], ['Ciência da Computação','Tecnologia em Sistemas para Internet','E.M. Integrado à T.I.']],
    ['.cert time', ['Feb 2024 – Aug 2025','Aug 2025 – Present','Jan 2021 – Dec 2023'], ['Fev 2024 – Ago 2025','Ago 2025 – Atual','Jan 2021 – Dez 2023']],
    ['#projects .title', ['My <em>CREATIVE</em> projects'], ['Meus projetos <em>CRIATIVOS</em>']],
    ['.item > span', ['Corporate','Corporate','Personal'], ['Corporativo','Corporativo','Pessoal']],
    ['.code, #m-code', ['view code','view code'], ['ver código','ver código']],
    ['#m-rights', ['All rights reserved to Nextpoint Soluções.'], ['Direitos reservados à Nextpoint Soluções.']],
    ['#contacts .title', ['Let’s talk?'], ['Vamos conversar?']]
  ];

  const projetos = {
    en: [
      'School administration system to schedule visits, manage guardians and contacts, and track the status of each request, with a calendar and exportable reports. Built with Next.js, React, TypeScript, Prisma, PostgreSQL and Tailwind CSS.',
      'Survey management platform to create, publish and analyze questionnaires, with a real-time analytics dashboard, access roles and CSV export. Built with React, Vite, Tailwind CSS and Recharts, with JWT authentication and Docker.',
      'E-commerce with product catalog, cart, addresses, orders, Mercado Pago payments and an admin panel. Third-semester integrative project, built with Laravel, PHP, Blade, Tailwind CSS, Vite and MySQL.'
    ],
    pt: [...$('.item')].map(item => item.dataset.text) // usa o português que já está no HTML
  };
  const tipos = { en: ['Corporate','Corporate','Personal'], pt: ['Corporativo','Corporativo','Pessoal'] };

  const botao = document.createElement('button');
  botao.type = 'button';
  botao.style.cssText = 'border:1px solid currentColor;border-radius:999px;background:none;color:inherit;font:inherit;padding:2px 12px;cursor:pointer';
  document.querySelector('nav').append(botao);

  function aplicar(lang) {
    const i = lang === 'en' ? 1 : 2;
    textos.forEach(linha => $(linha[0]).forEach((el, n) => {
      const valor = linha[i][n];
      if (valor === undefined) return;
      if (valor.includes('<')) el.innerHTML = valor; else label(el, valor);
    }));
    $('.item').forEach((item, n) => {
      item.dataset.text = projetos[lang][n];
      item.dataset.type = tipos[lang][n];
    });
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    botao.textContent = lang === 'en' ? 'PT' : 'EN';
    botao.setAttribute('aria-label', lang === 'en' ? 'Mudar para português' : 'Switch to English');
    try { localStorage.setItem('lang', lang); } catch {}
  }

  let atual = 'en';
  try { atual = localStorage.getItem('lang') || 'en'; } catch {}
  botao.addEventListener('click', () => { atual = atual === 'en' ? 'pt' : 'en'; aplicar(atual); });
  aplicar(atual);
})();
