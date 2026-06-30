import { gallery, galleryCategories } from './data.js';
import { initCommon, imgMarkup, bindMissingImages } from './home.js';

initCommon();
const filters = document.getElementById('gallery-filters');
const grid = document.getElementById('gallery-grid');
const lightbox = document.getElementById('lightbox');
let active = 'All';
let current = 0;
const categories = ['All', ...galleryCategories];

function visibleItems() { return active === 'All' ? gallery : gallery.filter((item) => item.category === active); }
function render() {
  filters.innerHTML = categories.map((category) => `<button class="filter-btn ${category === active ? 'active' : ''}" type="button" data-category="${category}">${category}</button>`).join('');
  grid.innerHTML = visibleItems().map((item, index) => `<button class="gallery-card" type="button" data-index="${index}">${imgMarkup(item.image)}<span class="overlay">${item.category} · ${item.title}</span></button>`).join('');
  bindMissingImages(grid);
  filters.querySelectorAll('button').forEach((button) => button.addEventListener('click', () => { active = button.dataset.category; render(); }));
  grid.querySelectorAll('.gallery-card').forEach((button) => button.addEventListener('click', () => openLightbox(Number(button.dataset.index))));
}
function openLightbox(index) { current = index; drawLightbox(); lightbox.hidden = false; document.body.style.overflow = 'hidden'; }
function closeLightbox() { lightbox.hidden = true; document.body.style.overflow = ''; }
function move(step) { const items = visibleItems(); current = (current + step + items.length) % items.length; drawLightbox(); }
function drawLightbox() {
  const item = visibleItems()[current];
  lightbox.innerHTML = `<div class="lightbox-inner" role="dialog" aria-modal="true" aria-label="Gallery image"><button class="close-lightbox" type="button" data-close>×</button><div class="lightbox-media">${imgMarkup(item.image)}</div><div class="lightbox-actions"><button class="btn btn-secondary" type="button" data-prev>Previous</button><strong>${item.title}</strong><button class="btn" type="button" data-next>Next</button></div></div>`;
  bindMissingImages(lightbox);
  lightbox.querySelector('[data-close]').addEventListener('click', closeLightbox);
  lightbox.querySelector('[data-prev]').addEventListener('click', () => move(-1));
  lightbox.querySelector('[data-next]').addEventListener('click', () => move(1));
}
document.addEventListener('keydown', (event) => { if (lightbox.hidden) return; if (event.key === 'Escape') closeLightbox(); if (event.key === 'ArrowRight') move(1); if (event.key === 'ArrowLeft') move(-1); });
lightbox.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
render();
