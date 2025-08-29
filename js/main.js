// Main JS: menu, smooth scroll, scrollspy, form validation, modal, back-to-top
(function(){
  const $ = (sel, ctx=document) => ctx.querySelector(sel);
  const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

  // ====== Header / Menu ======
  const btnMenu = $('#menu-toggle');
  const nav = $('#site-nav');
  const navLinks = $$('.nav__link');

  function toggleMenu(force){
    const open = typeof force === 'boolean' ? force : !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    btnMenu.classList.toggle('is-open', open);
    btnMenu.setAttribute('aria-expanded', String(open));
    btnMenu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  btnMenu?.addEventListener('click', () => toggleMenu());

  // Fecha o menu ao clicar em um link (mobile)
  nav?.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    if (nav.classList.contains('is-open')) toggleMenu(false);
  });

  // ====== Smooth Scroll ======
  $$('.nav__link, .btn[href^="#"], a[href^="#m-"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      const el = $(href);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, '', href);
    });
  });

  // ====== Scroll Spy ======
  const sections = ['#hero','#sobre-geral','#integrantes','#m-ava','#m-joao','#m-maria','#contato']
    .map(id => $(id)).filter(Boolean);
  const linkMap = new Map(navLinks.map(link => [link.getAttribute('href'), link]));
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const id = '#' + entry.target.id;
        navLinks.forEach(l => l.classList.remove('is-active'));
        linkMap.get(id)?.classList.add('is-active');
      }
    });
  }, { threshold: 0.5 });
  sections.forEach(sec => io.observe(sec));

  // ====== Form Validation (Contato Geral) ======
  const form = $('#contact-form');
  const errorName = $('#error-name');
  const errorEmail = $('#error-email');
  const errorMessage = $('#error-message');
  const success = $('#form-success');

  function isValidEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  function validate(){
    let ok = true;
    const name = $('#name').value.trim();
    const email = $('#email').value.trim().toLowerCase();
    const message = $('#message').value.trim();

    if(!name || name.split(' ').length < 2){
      errorName.textContent = 'Informe seu nome completo.';
      ok = false;
    }else{ errorName.textContent = ''; }

    if(!email || !isValidEmail(email)){
      errorEmail.textContent = 'Informe um e-mail válido.';
      ok = false;
    }else{ errorEmail.textContent = ''; }

    if(!message || message.length < 5){
      errorMessage.textContent = 'Mensagem muito curta (mínimo 5 caracteres).';
      ok = false;
    }else{ errorMessage.textContent = ''; }

    return ok;
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if(!validate()) return;
    setTimeout(()=>{
      success.hidden = false;
      form.reset();
      setTimeout(()=>{ success.hidden = true; }, 3000);
    }, 400);
  });

  // ====== Modal Lightbox (per member) ======
  const modal = $('#modal');
  const modalImg = $('#modal-img');
  const modalTitle = $('#modal-title');
  const modalDesc = $('#modal-desc');
  const modalLink = $('#modal-link');
  const modalClose = $('#modal-close');

  const projectData = {
    'ava-1': {
      src: './assets/img/ava-project.jpg',
      title: 'UI Kit Acessível — Ava',
      desc: 'Biblioteca de componentes com foco em WCAG e performance.',
      link: '#'
    },
    'joao-1': {
      src: './assets/img/joao-project.jpg',
      title: 'API Hotel — João',
      desc: 'API REST com autenticação JWT, migrations e observabilidade.',
      link: '#'
    },
    'maria-1': {
      src: './assets/img/maria-project.jpg',
      title: 'ObservaStack — Maria',
      desc: 'Stack de observabilidade com métricas, logs e alertas.',
      link: '#'
    },
  };

  function openModal(id){
    const data = projectData[id];
    if(!data) return;
    modalImg.src = data.src;
    modalImg.alt = 'Imagem de ' + data.title;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalLink.href = data.link;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }
  function closeModal(){
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    modalImg.src = '';
  }
  $$('.project [data-open-modal]').forEach(btn => {
    btn.addEventListener('click', (e)=>{
      e.preventDefault();
      const id = btn.getAttribute('data-open-modal');
      openModal(id);
    });
  });
  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e)=>{
    if(e.target.matches('[data-close-modal]')) closeModal();
  });
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  // ====== Back to top ======
  const toTop = $('#back-to-top');
  window.addEventListener('scroll', ()=>{
    const scrolled = window.scrollY || document.documentElement.scrollTop;
    toTop.classList.toggle('is-visible', scrolled > 500);
  });
  toTop?.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

  // Footer year
  $('#year').textContent = new Date().getFullYear();
})();
