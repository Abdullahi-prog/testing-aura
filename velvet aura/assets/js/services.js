import { services } from './data.js';
import { initCommon, imgMarkup, bindMissingImages } from './home.js';

initCommon();
const categories = ['All', ...new Set(services.map((service) => service.category))];
let active = 'All';
const filters = document.getElementById('service-filters');
const grid = document.getElementById('services-grid');

function render() {
  filters.innerHTML = categories.map((category) => `<button class="filter-btn ${category === active ? 'active' : ''}" type="button" data-category="${category}">${category}</button>`).join('');
  const visible = active === 'All' ? services : services.filter((service) => service.category === active);
  grid.innerHTML = visible.map((service) => `<article class="service-card"><div class="card-img">${imgMarkup(service.image)}</div><div class="card-body"><p class="eyebrow">${service.category}</p><h3>${service.title}</h3><p>${service.description}</p><div class="meta"><span>${service.duration}</span><span>${service.price}</span></div><a class="btn" href="booking.html?service=${service.id}">Book This Service</a></div></article>`).join('');
  bindMissingImages(grid);
  filters.querySelectorAll('button').forEach((button) => button.addEventListener('click', () => { active = button.dataset.category; render(); }));
}
render();
