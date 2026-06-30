import { brand, heroImages, services, about, team, transformations, products, instagram, testimonials, blogPosts, plans, faqs, stats } from './data.js';

/* ======================================================
   Shared vanilla utilities for navigation, images, toast,
   footer, theme, auth button, and newsletter.
====================================================== */
export const $ = (selector, scope = document) => scope.querySelector(selector);
export const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

export function imgMarkup(image, className = '') {
  return `<img class="${className}" src="${image.src}" alt="${image.alt}" loading="lazy" data-local-image="${image.src}">`;
}

export function bindMissingImages(scope = document) {
  $$('img[data-local-image]', scope).forEach((img) => {
    img.addEventListener('error', () => {
      const holder = document.createElement('div');
      holder.className = 'missing-image';
      holder.textContent = 'Add local image: ' + img.getAttribute('data-local-image');
      img.replaceWith(holder);
    }, { once: true });
  });
}

export function toast(message, type = 'success') {
  const region = $('[data-toasts]');
  if (!region) return;
  const node = document.createElement('div');
  node.className = `toast ${type}`;
  node.textContent = message;
  region.appendChild(node);
  window.setTimeout(() => node.remove(), 4200);
}

export function initCommon() {
  const header = $('[data-header]');
  const menu = $('[data-menu]');
  const toggle = $('[data-menu-toggle]');
  const theme = $('[data-theme-toggle]');
  const authButton = $('[data-auth-button]');

  const applyScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 16);
  applyScroll();
  window.addEventListener('scroll', applyScroll, { passive: true });

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '×' : '☰';
    });
    $$('.nav-menu a').forEach((link) => link.addEventListener('click', () => menu.classList.remove('open')));
  }

  if (theme) {
    const updateThemeToggle = () => {
      const isDark = document.body.classList.contains('dark');
      theme.innerHTML = `<span class="theme-icon" aria-hidden="true">${isDark ? '☀' : '☾'}</span>`;
      theme.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    };
    const saved = localStorage.getItem('velvet-theme');
    if (saved === 'dark') document.body.classList.add('dark');
    updateThemeToggle();
    theme.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      localStorage.setItem('velvet-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
      updateThemeToggle();
    });
  }

  if (authButton) initAuthButton(authButton);
  renderFooter();
  initNewsletterForms();
}

async function initAuthButton(button) {
  const auth = window.genmb && window.genmb.auth;
  if (!auth) {
    button.disabled = true;
    button.textContent = 'Client login';
    return;
  }
  try {
    button.disabled = true;
    button.textContent = 'Loading...';
    await auth.ready();
    const update = (user) => {
      button.disabled = false;
      button.textContent = user ? 'Sign out' : 'Sign in';
      button.dataset.signedIn = user ? 'true' : 'false';
    };
    update(auth.getUser());
    auth.onAuthStateChange(update);
    button.addEventListener('click', async () => {
      try {
        button.disabled = true;
        if (button.dataset.signedIn === 'true') {
          await auth.signOut();
          toast('Signed out successfully.');
        } else {
          const user = await auth.signIn();
          if (user) toast(`Welcome, ${user.name || 'beautiful client'}!`);
        }
      } catch (error) {
        toast(error.message || 'Authentication failed.', 'error');
      } finally {
        button.disabled = false;
      }
    });
  } catch (error) {
    button.disabled = false;
    button.textContent = 'Sign in';
    toast(error.message || 'Could not prepare sign in.', 'error');
  }
}

export function renderFooter() {
  const footer = $('#site-footer');
  if (!footer) return;
  footer.innerHTML = `<div class="container footer-grid">
    <div><h3>${brand.name}</h3><p>${brand.tagline}</p><p>${brand.address}<br>${brand.phone}<br>${brand.email}</p></div>
    <div><h3>Quick Links</h3><ul><li><a href="index.html">Home</a></li><li><a href="about.html">About</a></li><li><a href="services.html">Services</a></li><li><a href="gallery.html">Gallery</a></li></ul></div>
    <div><h3>Services</h3><ul>${services.slice(0, 5).map((service) => `<li><a href="booking.html?service=${service.id}">${service.title}</a></li>`).join('')}</ul></div>
    <div><h3>Business Hours</h3><ul><li>Mon–Fri: 9 AM–8 PM</li><li>Saturday: 9 AM–6 PM</li><li>Sunday: Bridal only</li></ul></div>
  </div><div class="container footer-bottom"><span>© 2026 ${brand.name}. All rights reserved.</span><a href="${brand.whatsapp}" target="_blank" rel="noopener">By ${brand.developer}</a></div>`;
}

export function initNewsletterForms() {
  $$('[data-newsletter-form]').forEach((form) => {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const button = form.querySelector('button');
      const email = input.value.trim();
      if (!email.includes('@')) return toast('Please enter a valid email address.', 'error');
      try {
        button.disabled = true;
        if (window.genmb && window.genmb.kv) {
          await window.genmb.kv.set(`newsletter:${email}`, { email, createdAt: new Date().toISOString() });
        } else {
          const saved = JSON.parse(localStorage.getItem('velvet-newsletter') || '[]');
          saved.push({ email, createdAt: new Date().toISOString() });
          localStorage.setItem('velvet-newsletter', JSON.stringify(saved));
        }
        form.reset();
        toast('You are subscribed to Velvet Aura notes.');
      } catch (error) {
        toast(error.message || 'Subscription failed.', 'error');
      } finally {
        button.disabled = false;
      }
    });
  });
}

function initHome() {
  initCommon();
  $('#hero-media').innerHTML = `<figure>${imgMarkup(heroImages[0])}</figure>`;
  $('#stats-grid').innerHTML = stats.map((item) => `<article class="stat-card"><strong data-count="${item.value}">0</strong><span>${item.label}</span></article>`).join('');
  $('#featured-services').innerHTML = services.slice(0, 4).map(serviceCard).join('');
  $('#about-preview').innerHTML = `<div class="portrait">${imgMarkup(about.image)}</div><div><p class="eyebrow">About Velvet Aura</p><h2>Beauty care designed like a private atelier.</h2><p>${about.story}</p><ul class="icon-list">${about.highlights.map((h) => `<li>${h}</li>`).join('')}</ul><a class="btn btn-secondary" href="about.html">Read More</a></div>`;
  $('#why-grid').innerHTML = [ ['💎','Professional Staff','Experienced specialists trained in premium salon rituals.'], ['🌸','Premium Products','High-performance formulas selected for healthy shine.'], ['✨','Affordable Luxury','Elevated service with clear pricing and no pressure.'], ['🕯️','Relaxing Atmosphere','Soft lighting, calm music, and attentive concierge care.'] ].map(([icon,title,text]) => `<article class="lux-card card-body"><span class="icon">${icon}</span><h3>${title}</h3><p>${text}</p></article>`).join('');
  $('#team-grid').innerHTML = team.map(memberCard).join('');
  renderComparison();
  $('#trending-grid').innerHTML = instagram.slice(0, 6).map(imageTile).join('');
  $('#products-grid').innerHTML = products.map(productCard).join('');
  renderTestimonial(0);
  $('#instagram-grid').innerHTML = instagram.map(imageTile).join('');
  $('#blog-grid').innerHTML = blogPosts.map(blogCard).join('');
  $('#plans-grid').innerHTML = plans.map(planCard).join('');
  renderFaqs($('#faq-list'), faqs);
  bindMissingImages();
  initCounters();
  initParallax();
}

function serviceCard(service) { return `<article class="service-card"><div class="card-img">${imgMarkup(service.image)}</div><div class="card-body"><p class="eyebrow">${service.category}</p><h3>${service.title}</h3><p>${service.description}</p><div class="meta"><span>${service.duration}</span><span>${service.price}</span></div><a class="btn btn-secondary" href="booking.html?service=${service.id}">Book</a></div></article>`; }
function memberCard(member) { return `<article class="team-card"><div class="card-img">${imgMarkup(member.image)}</div><div class="card-body"><h3>${member.name}</h3><p class="eyebrow">${member.role}</p><p>${member.bio}</p><div class="button-row"><a class="btn btn-secondary" href="contact.html">♡</a><a class="btn btn-secondary" href="gallery.html">◎</a></div></div></article>`; }
function productCard(product) { return `<article class="product-card"><div class="card-img">${imgMarkup(product.image)}</div><div class="card-body"><h3>${product.name}</h3><p>${product.description}</p><div class="meta"><span>${product.price}</span><span>Salon pick</span></div></div></article>`; }
function blogCard(post) { return `<article class="blog-card"><div class="card-img">${imgMarkup(post.image)}</div><div class="card-body"><h3>${post.title}</h3><p>${post.excerpt}</p><a class="btn btn-secondary" href="contact.html">Read More</a></div></article>`; }
function planCard(plan) { return `<article class="plan-card card-body" ${plan.featured ? 'style="outline:3px solid var(--primary)"' : ''}><p class="eyebrow">${plan.featured ? 'Most Loved' : 'Membership'}</p><h3>${plan.name}</h3><h2>${plan.price}</h2><ul class="icon-list">${plan.features.map((f) => `<li>${f}</li>`).join('')}</ul><a class="btn" href="booking.html?plan=${plan.name}">Choose Plan</a></article>`; }
function imageTile(item) { return `<figure class="image-tile">${imgMarkup(item.image)}<figcaption class="overlay">♡ ${item.label || item.title}</figcaption></figure>`; }

export function renderFaqs(node, items) {
  if (!node) return;
  node.innerHTML = items.map((faq, index) => `<div class="faq-item"><button type="button" aria-expanded="false">${faq.q}<span>+</span></button><div class="faq-answer"><p>${faq.a}</p></div></div>`).join('');
  $$('.faq-item button', node).forEach((button) => button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const open = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
    button.querySelector('span').textContent = open ? '−' : '+';
  }));
}

function renderComparison() {
  const item = transformations[0];
  $('#comparison-card').innerHTML = `<div class="compare-wrap"><div class="compare-before">${imgMarkup(item.before)}</div><div class="compare-after" data-after>${imgMarkup(item.after)}</div><span class="compare-label before">Before</span><span class="compare-label after">After</span><input class="compare-range" type="range" min="0" max="100" value="50" aria-label="Reveal after image"></div>`;
  const range = $('.compare-range');
  const after = $('[data-after]');
  range.addEventListener('input', () => { after.style.clipPath = `inset(0 0 0 ${range.value}%)`; });
}

function renderTestimonial(index) {
  const t = testimonials[index % testimonials.length];
  $('#testimonial-card').innerHTML = `${imgMarkup(t.image)}<p class="stars">${'★'.repeat(t.rating)}</p><h2>“${t.quote}”</h2><p><strong>${t.name}</strong> — ${t.role}</p>`;
  bindMissingImages($('#testimonial-card'));
  window.setTimeout(() => renderTestimonial(index + 1), 5200);
}

function initCounters() {
  const counters = $$('[data-count]');
  counters.forEach((counter) => {
    const target = Number(counter.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 80));
    const timer = window.setInterval(() => {
      current += step;
      if (current >= target) { current = target; window.clearInterval(timer); }
      counter.textContent = current.toLocaleString();
    }, 24);
  });
}

function initParallax() {
  const area = $('[data-parallax-area]');
  if (!area) return;
  area.addEventListener('mousemove', (event) => {
    const x = (event.clientX / window.innerWidth) - .5;
    const y = (event.clientY / window.innerHeight) - .5;
    $$('[data-parallax]', area).forEach((shape) => {
      const strength = Number(shape.dataset.parallax || 8);
      shape.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    });
  });
}

if (document.body.dataset.page === 'home') initHome();
