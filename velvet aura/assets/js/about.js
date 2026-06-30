import { about, team, timeline } from './data.js';
import { initCommon, imgMarkup, bindMissingImages } from './home.js';

initCommon();
document.getElementById('about-story').textContent = about.story;
document.getElementById('about-main').innerHTML = `<div class="portrait">${imgMarkup(about.image)}</div><div><p class="eyebrow">Mission & Vision</p><h2>We make luxury beauty feel personal.</h2><p>${about.story}</p><ul class="icon-list">${about.highlights.map((item) => `<li>${item}</li>`).join('')}</ul><div class="split-grid"><article class="lux-card card-body"><span class="icon">🌹</span><h3>Mission</h3><p>To create calm, confidence-building beauty experiences with expert technique and high-touch care.</p></article><article class="lux-card card-body"><span class="icon">✨</span><h3>Vision</h3><p>To be the salon clients recommend when they want to feel seen, polished, and unforgettable.</p></article></div></div>`;
document.getElementById('timeline-list').innerHTML = timeline.map((item) => `<article class="timeline-item"><strong>${item.year}</strong><h3>${item.title}</h3><p>${item.text}</p></article>`).join('');
document.getElementById('team-grid').innerHTML = team.map((member) => `<article class="team-card"><div class="card-img">${imgMarkup(member.image)}</div><div class="card-body"><h3>${member.name}</h3><p class="eyebrow">${member.role}</p><p>${member.bio}</p><a class="btn btn-secondary" href="booking.html">Book with ${member.name.split(' ')[0]}</a></div></article>`).join('');
bindMissingImages();
