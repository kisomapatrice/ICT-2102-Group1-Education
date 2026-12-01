(() => {
  'use strict';
  if (document.documentElement.dataset.bfAppReady === 'true') return;
  document.documentElement.dataset.bfAppReady = 'true';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  // Responsive, accessible navigation.
  const menuButton = $('.menu-toggle');
  const nav = $('.main-nav');
  const closeMenu = () => {
    if (!menuButton || !nav) return;
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
    document.body.classList.remove('menu-open');
  };
  const openMenu = () => {
    if (!menuButton || !nav) return;
    nav.classList.add('is-open');
    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', 'Close navigation menu');
    document.body.classList.add('menu-open');
  };
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => nav.classList.contains('is-open') ? closeMenu() : openMenu());
    $$('.main-nav a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', event => {
      if (nav.classList.contains('is-open') && !nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 1100) closeMenu(); });
  }

  // Sticky header and back-to-top button.
  const header = $('.site-header');
  const backTop = $('.back-top');
  const updateScrollUi = () => {
    const y = window.scrollY || 0;
    header?.classList.toggle('is-scrolled', y > 8);
    backTop?.classList.toggle('is-visible', y > 450);
  };
  window.addEventListener('scroll', updateScrollUi, { passive: true });
  updateScrollUi();
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Reveal effects are disabled for reduced-motion users and gracefully fall back.
  const revealItems = $$('.reveal');
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.08 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('is-visible'));

  // Accessible learning-pathway tabs.
  $$('[data-tab-group]').forEach(group => {
    const buttons = $$('[data-tab]', group);
    const panels = $$('[data-tab-panel]', group);
    buttons.forEach(button => button.addEventListener('click', () => {
      const target = button.dataset.tab;
      buttons.forEach(item => {
        const active = item === button;
        item.setAttribute('aria-selected', String(active));
        item.classList.toggle('is-active', active);
        item.tabIndex = active ? 0 : -1;
      });
      panels.forEach(panel => {
        const active = panel.dataset.tabPanel === target;
        panel.classList.toggle('is-active', active);
        panel.hidden = !active;
      });
    }));
    panels.forEach(panel => { panel.hidden = !panel.classList.contains('is-active'); });
  });

  // Enquiry forms prepare a WhatsApp draft; sending remains the visitor's choice.
  $$('form[data-whatsapp-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const number = (form.dataset.whatsappNumber || '256782365230').replace(/[^0-9]/g, '');
    const title = form.dataset.messageTitle || 'Website enquiry';
    const lines = ['Hello Bright Future Secondary School,', '', `${title}:`];
    new FormData(form).forEach((value, key) => {
      if (String(value).trim()) lines.push(`${key.replace(/[_-]/g, ' ')}: ${String(value).trim()}`);
    });
    const url = `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
    const feedback = $('[data-form-feedback]', form);
    if (feedback) {
      feedback.replaceChildren(document.createTextNode('Your message draft is ready. Review it in WhatsApp and press Send. '));
      const link = document.createElement('a');
      link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      link.textContent = 'Open WhatsApp';
      feedback.append(link);
    }
    const popup = window.open(url, '_blank', 'noopener,noreferrer');
    if (popup) popup.opener = null;
  }));

  // Accessible image lightbox with Escape support supplied by the dialog element.
  const lightbox = $('.lightbox');
  if (lightbox) {
    const image = $('img', lightbox);
    const title = $('[data-lightbox-title]', lightbox);
    const close = () => {
      if (typeof lightbox.close === 'function' && lightbox.open) lightbox.close();
      else lightbox.removeAttribute('open');
    };
    $$('[data-lightbox]').forEach(card => card.addEventListener('click', () => {
      const thumb = $('img', card);
      if (!thumb) return;
      image.src = card.dataset.full || thumb.currentSrc || thumb.src;
      image.alt = thumb.alt || 'Bright Future school photograph';
      if (title) title.textContent = card.dataset.caption || thumb.alt || 'School gallery';
      if (typeof lightbox.showModal === 'function') lightbox.showModal();
      else lightbox.setAttribute('open', '');
    }));
    $('.lightbox-close', lightbox)?.addEventListener('click', close);
    lightbox.addEventListener('click', event => { if (event.target === lightbox) close(); });
    lightbox.addEventListener('close', () => { image.removeAttribute('src'); });
  }

  // Learning-area explorer: these are subject descriptions, not official fees.
  const courses = [
    { id: 'ict', name: 'ICT & Digital Skills', category: 'Technology', description: 'Build confidence using computers, digital tools, information skills and responsible technology.' },
    { id: 'science', name: 'Science', category: 'Sciences', description: 'Explore scientific ideas through observation, investigation and practical questions about the world.' },
    { id: 'business', name: 'Business Studies', category: 'Business', description: 'Develop enterprise awareness, financial literacy, communication and problem-solving skills.' },
    { id: 'languages', name: 'Languages & Communication', category: 'Languages', description: 'Strengthen reading, writing, speaking, listening and effective communication.' }
  ];
  const courseList = $('#courseList');
  const courseSelect = $('#courseSelect');
  const details = $('#courseDetails');
  const registrationCourse = $('#registrationCourse');
  const amountOne = $('#courseFee');
  const amountTwo = $('#registrationFee');
  const totalFee = $('#totalFee');
  const calculatorMessage = $('#calculatorMessage');
  const money = value => new Intl.NumberFormat('en-UG', { style: 'currency', currency: 'UGX', maximumFractionDigits: 0 }).format(value);
  const updateTotal = () => {
    if (!totalFee) return;
    const a = Math.max(0, Number(amountOne?.value || 0));
    const b = Math.max(0, Number(amountTwo?.value || 0));
    totalFee.textContent = money(a + b);
    if (calculatorMessage) calculatorMessage.textContent = 'Calculated from the two amounts you entered. Confirm any actual charges with the school.';
  };
  const updateCourse = id => {
    const course = courses.find(item => item.id === id);
    if (!details) return;
    details.replaceChildren();
    if (!course) { details.textContent = 'Choose a learning area to read about it.'; return; }
    const heading = document.createElement('strong'); heading.textContent = course.name;
    const paragraph = document.createElement('p'); paragraph.textContent = course.description;
    const tag = document.createElement('span'); tag.textContent = course.category;
    details.append(heading, paragraph, tag);
  };
  if (courseList && !courseList.dataset.rendered) {
    courseList.dataset.rendered = 'true';
    courseList.replaceChildren();
    courses.forEach(course => {
      const card = document.createElement('article'); card.className = 'course-card';
      const tag = document.createElement('span'); tag.className = 'course-tag'; tag.textContent = course.category;
      const heading = document.createElement('h3'); heading.textContent = course.name;
      const paragraph = document.createElement('p'); paragraph.textContent = course.description;
      const button = document.createElement('button'); button.type = 'button'; button.className = 'button button-outline course-choose'; button.dataset.course = course.id; button.textContent = 'View learning area';
      card.append(tag, heading, paragraph, button); courseList.append(card);
    });
  }
  if (courseSelect) {
    courses.forEach(course => {
      if (![...courseSelect.options].some(option => option.value === course.id)) {
        const option = document.createElement('option'); option.value = course.id; option.textContent = course.name; courseSelect.append(option);
      }
    });
  }
  courseList?.addEventListener('click', event => {
    const button = event.target.closest('[data-course]');
    if (!button) return;
    if (courseSelect) courseSelect.value = button.dataset.course;
    if (registrationCourse) registrationCourse.value = button.dataset.course;
    updateCourse(button.dataset.course);
    courseSelect?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  courseSelect?.addEventListener('change', () => {
    if (registrationCourse) registrationCourse.value = courseSelect.value;
    updateCourse(courseSelect.value);
  });
  registrationCourse?.addEventListener('change', () => {
    if (courseSelect) courseSelect.value = registrationCourse.value;
    updateCourse(registrationCourse.value);
  });
  amountOne?.addEventListener('input', updateTotal);
  amountTwo?.addEventListener('input', updateTotal);
  updateTotal();

  // Local-only registration demonstration: validates but never stores or transmits data.
  const registrationForm = $('#studentRegistrationForm');
  registrationForm?.addEventListener('submit', event => {
    event.preventDefault();
    const name = $('#studentName')?.value.trim() || '';
    const email = $('#studentEmail')?.value.trim() || '';
    const age = Number($('#studentAge')?.value || 0);
    const selected = registrationCourse?.value || courseSelect?.value || '';
    const feedback = $('#registrationMessage');
    const errors = [];
    if (name.length < 3) errors.push('Enter the learner’s full name (at least 3 characters).');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Enter a valid email address.');
    if (!Number.isInteger(age) || age < 10 || age > 25) errors.push('Enter an age between 10 and 25.');
    if (!selected) errors.push('Select a learning area.');
    if (feedback) {
      feedback.className = `form-message ${errors.length ? 'error' : 'success'}`;
      feedback.textContent = errors.length ? errors.join(' ') : `Thank you, ${name}. The demonstration form passed validation. No personal information has been sent or stored.`;
      feedback.setAttribute('role', 'status');
    }
    if (!errors.length) registrationForm.reset();
  });

  // Live message length feedback and consistent filled-field styling.
  const messageField = $('#contact-message');
  const counter = $('#messageCounter');
  messageField?.addEventListener('input', () => { if (counter) counter.textContent = `${messageField.value.length} characters`; });
  $$('form input, form select, form textarea').forEach(field => {
    field.addEventListener('change', () => field.classList.toggle('has-value', Boolean(field.value)));
  });
  $$('[data-current-year]').forEach(node => { node.textContent = new Date().getFullYear(); });
})();
