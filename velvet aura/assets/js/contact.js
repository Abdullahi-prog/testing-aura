import { brand, hours, faqs } from './data.js';
import { initCommon, renderFaqs, toast } from './home.js';

initCommon();
const cards = document.getElementById('contact-cards');
const form = document.getElementById('contact-form');

cards.innerHTML = `<article class="lux-card contact-card"><span class="icon">☎️</span><h3>Call the concierge</h3><p><a href="tel:${brand.phone.replace(/[^+\d]/g, '')}">${brand.phone}</a></p></article><article class="lux-card contact-card"><span class="icon">✉️</span><h3>Email</h3><p><a href="mailto:${brand.email}">${brand.email}</a></p></article><article class="lux-card contact-card"><span class="icon">💬</span><h3>WhatsApp</h3><p><a href="${brand.whatsapp}" target="_blank" rel="noopener">Start a conversation</a></p></article><article class="lux-card contact-card"><span class="icon">📍</span><h3>Visit</h3><p>${brand.address}</p></article>`;
document.getElementById('hours-card').innerHTML = `<span class="icon">🕯️</span><h2>Business Hours</h2><ul>${hours.map((hour) => `<li>${hour}</li>`).join('')}</ul>`;
form.innerHTML = `<div class="section-title"><p>Message Us</p><h2>Send a polished inquiry.</h2></div><div class="form-grid"><label>Name<input name="name" required placeholder="Your name"><span class="field-error" data-error="name"></span></label><label>Email<input name="email" type="email" required placeholder="name@example.com"><span class="field-error" data-error="email"></span></label><label class="full">Subject<input name="subject" placeholder="Booking, bridal, membership..."><span class="field-error" data-error="subject"></span></label><label class="full">Message<textarea name="message" required placeholder="How can our salon concierge help?"></textarea><span class="field-error" data-error="message"></span></label></div><div class="form-status" id="contact-status" hidden></div><button class="btn" type="submit">Send Message</button>`;
renderFaqs(document.getElementById('contact-faq'), faqs.slice(0, 3));
prefillContact();

async function prefillContact() {
  const auth = window.genmb && window.genmb.auth;
  if (!auth) return;
  try {
    await auth.ready();
    const user = auth.getUser();
    if (user) { form.elements.name.value = user.name || ''; form.elements.email.value = user.email || ''; }
  } catch (error) { toast(error.message || 'Could not prefill contact form.', 'error'); }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearErrors();
  const data = Object.fromEntries(new FormData(form).entries());
  const errors = validate(data);
  if (Object.keys(errors).length) { showErrors(errors); return; }
  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById('contact-status');
  try {
    button.disabled = true;
    status.hidden = false;
    status.textContent = 'Sending your message...';
    if (window.genmb && window.genmb.contactForm) {
      await window.genmb.contactForm.submit(data);
    } else {
      const saved = JSON.parse(localStorage.getItem('velvet-contact-messages') || '[]');
      saved.push({ ...data, createdAt: new Date().toISOString() });
      localStorage.setItem('velvet-contact-messages', JSON.stringify(saved));
    }
    form.reset();
    status.textContent = 'Message sent successfully.';
    toast('Message sent successfully.');
  } catch (error) {
    status.textContent = error.message || 'Message failed.';
    toast(error.message || 'Message failed.', 'error');
  } finally {
    button.disabled = false;
  }
});

function validate(data) { const errors = {}; if (!data.name) errors.name = 'Required'; if (!data.email || !String(data.email).includes('@')) errors.email = 'Valid email required'; if (!data.message) errors.message = 'Required'; return errors; }
function showErrors(errors) { Object.entries(errors).forEach(([key, message]) => { const node = form.querySelector(`[data-error="${key}"]`); if (node) node.textContent = message; }); toast('Please complete the contact form.', 'error'); }
function clearErrors() { form.querySelectorAll('.field-error').forEach((node) => { node.textContent = ''; }); }
