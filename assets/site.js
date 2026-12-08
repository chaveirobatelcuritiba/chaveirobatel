(() => {
  'use strict';

  const WHATSAPP = 'https://wa.me/5541989017944';
  const PHONE = '+5541991071767';
  const waMessage = text => WHATSAPP + '?text=' + encodeURIComponent(text);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- ticker: duplicate the set for a seamless loop ---------- */
  const track = document.querySelector('[data-ticker]');
  if (track) {
    const set = track.querySelector('.ticker-set');
    if (set) {
      const clone = set.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    }
  }

  /* ---------- sticky header state ---------- */
  const top = document.querySelector('.top');
  const onScroll = () => {
    if (top) top.classList.toggle('is-stuck', window.scrollY > 12);
  };
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('menu');
  if (burger && menu) {
    const close = () => {
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Abrir menu');
      menu.classList.remove('open');
    };
    burger.addEventListener('click', () => {
      const open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      burger.setAttribute('aria-label', open ? 'Abrir menu' : 'Fechar menu');
      menu.classList.toggle('open', !open);
    });
    menu.addEventListener('click', event => {
      if (event.target.closest('a')) close();
    });
    addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.classList.contains('open')) {
        close();
        burger.focus();
      }
    });
    addEventListener('resize', () => {
      if (innerWidth > 760) close();
    });
  }

  /* ---------- services ---------- */
  const services = [
    ['carro', 'Automotivo', 'Abertura de carros', 'A chave ficou dentro do carro? Informe o modelo do veículo e onde você está para solicitar atendimento.', 'Chaveiro abrindo a porta do motorista', 'abertura de carro'],
    ['porta', 'Residencial e comercial', 'Abertura de portas', 'Porta trancada ou chave perdida? Informe o tipo de porta e o local para pedir atendimento.', 'Chaveiro abrindo uma porta residencial de madeira', 'abertura de porta'],
    ['digital', 'Instalação', 'Fechaduras digitais', 'Vai instalar uma fechadura com senha, biometria ou cartão? Envie o modelo da fechadura e uma foto da porta para consultar a instalação.', 'Chaveiro instalando uma fechadura digital', 'instalação de fechadura digital'],
    ['cofre', 'Cofres', 'Abertura de cofres mecânicos', 'Se você perdeu acesso ao seu cofre, informe a marca, o modelo e o que aconteceu para solicitar uma avaliação.', 'Chaveiro abrindo um cofre mecânico com disco de combinação', 'abertura de cofre mecânico'],
    ['conserto', 'Manutenção', 'Conserto de fechaduras', 'Chave emperrando ou fechadura com folga? Conte o que está acontecendo para que a equipe avalie o reparo.', 'Chaveiro consertando uma fechadura na bancada', 'conserto de fechadura']
  ];

  const tabs = [...document.querySelectorAll('.tabs [data-index]')];
  const feature = document.getElementById('servico-atual');
  const image = document.getElementById('service-image');
  const counter = document.getElementById('service-index');
  let current = 0;

  function showService(index) {
    current = (index + services.length) % services.length;
    const [file, category, title, description, alt, request] = services[current];
    tabs.forEach((tab, position) => tab.setAttribute('aria-pressed', String(position === current)));
    if (image) {
      image.src = 'assets/img/' + file + '.webp';
      image.alt = alt;
    }
    const set = (id, value) => {
      const node = document.getElementById(id);
      if (node) node.textContent = value;
    };
    set('service-category', category);
    set('service-title', title);
    set('service-description', description);
    set('service-index', String(current + 1).padStart(2, '0'));
    const link = document.getElementById('service-contact');
    if (link) link.href = waMessage('Olá! Preciso de ' + request + '.');
    if (feature && !reduceMotion && feature.animate) {
      feature.animate(
        [{ opacity: .5, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 280, easing: 'cubic-bezier(.22,.61,.36,1)' }
      );
    }
  }

  tabs.forEach((tab, index) => tab.addEventListener('click', () => showService(index)));
  const prev = document.getElementById('previous');
  const next = document.getElementById('next');
  if (prev) prev.addEventListener('click', () => showService(current - 1));
  if (next) next.addEventListener('click', () => showService(current + 1));
  showService(0);

  /* ---------- quote form -> WhatsApp ---------- */
  const form = document.getElementById('request');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const job = document.getElementById('job');
      const district = document.getElementById('district');
      const service = job && job.value ? job.value : 'um serviço';
      const place = district ? district.value.trim() : '';
      const where = place ? ' Estou em ' + place + '.' : '';
      location.href = waMessage('Olá! Gostaria de um orçamento para: ' + service + '.' + where);
    });
  }

  /* ---------- reveal on scroll ---------- */
  const revealTargets = document.querySelectorAll(
    '.head, .tabs, .feature, .upgrade, .extras, .steps .step, .bairros li, .trust-item, .history-grid > *, .contact > *, .cta-band-in, .foot-grid > *'
  );
  if (reduceMotion) {
    revealTargets.forEach(node => node.classList.add('in'));
  } else {
    revealTargets.forEach(node => node.classList.add('reveal'));
    let queued = false;
    const check = () => {
      queued = false;
      const limit = innerHeight * 0.94;
      revealTargets.forEach(node => {
        if (node.classList.contains('in')) return;
        if (node.getBoundingClientRect().top < limit) node.classList.add('in');
      });
    };
    const request = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(check);
    };
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    check();
  }

  /* ---------- scrollspy ---------- */
  const links = [...document.querySelectorAll('.menu a[href^="#"]')];
  const sections = links
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  const hero = document.getElementById('inicio');
  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const active = entry.target.id !== 'inicio' && links.some(l => l.getAttribute('href') === '#' + entry.target.id);
        links.forEach(link => {
          const on = active && link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active', on);
          if (on) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(section => spy.observe(section));
    if (hero) spy.observe(hero);
  }

  /* ---------- hero parallax ---------- */
  const glow = document.querySelector('.hero-glow');
  const art = document.querySelector('.hero-art');
  if (glow && art && !reduceMotion) {
    let ticking = false;
    addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const offset = Math.min(window.scrollY, 600);
        glow.style.transform = 'translate3d(0,' + offset * 0.12 + 'px,0) rotate(16deg)';
        art.style.transform = 'translate3d(0,' + offset * 0.05 + 'px,0)';
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- footer year ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = '1969–' + new Date().getFullYear();
})();
