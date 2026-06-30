import { services, team } from './data.js';
import { initCommon, toast } from './home.js';

initCommon();
const form = document.getElementById('booking-form');
const modal = document.getElementById('success-modal');
const params = new URLSearchParams(window.location.search);
const selectedService = params.get('service') || services[0].id;

form.innerHTML = `<div class="section-title"><p>Appointment Request</p><h2>Tell us what to prepare.</h2></div><div class="form-grid">
  ${field('name', 'Full name', 'text', 'Your name')}
  ${field('phone', 'Phone', 'tel', '+1 555 000 0000')}
  ${field('email', 'Email', 'email', 'name@example.com')}
  <label>Service<select name="service" required>${services.map((service) => `<option value="${service.id}" ${service.id === selectedService ? 'selected' : ''}>${service.title} · ${service.price}</option>`).join('')}</select><span class="field-error" data-error="service"></span></label>
  <label>Specialist<select name="specialist"><option value="Any specialist">Any specialist</option>${team.map((member) => `<option value="${member.name}">${member.name} · ${member.role}</option>`).join('')}</select><span class="field-error" data-error="specialist"></span></label>
  ${field('date', 'Preferred date', 'date', '')}
  ${field('time', 'Preferred time', 'time', '')}
  <label class="full">Notes<textarea name="notes" placeholder="Tell us about your hair, skin, event, or inspiration."></textarea><span class="field-error" data-error="notes"></span></label>
</div><div class="form-status" id="booking-status" hidden></div><button class="btn" type="submit">Send Booking Request</button>`;

prefillFromAuth();

function field(name, label, type, placeholder) {
  return `<label>${label}<input name="${name}" type="${type}" placeholder="${placeholder}" required><span class="field-error" data-error="${name}"></span></label>`;
}

async function prefillFromAuth() {
  const auth = window.genmb && window.genmb.auth;
  if (!auth) return;
  try {
    await auth.ready();
    const user = auth.getUser();
    if (user) {
      form.elements.name.value = user.name || '';
      form.elements.email.value = user.email || '';
    }
  } catch (error) {
    toast(error.message || 'Could not prefill booking details.', 'error');
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearErrors();
  const data = Object.fromEntries(new FormData(form).entries());
  const errors = validate(data);
  if (Object.keys(errors).length) { showErrors(errors); return; }
  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById('booking-status');
  try {
    button.disabled = true;
    status.hidden = false;
    status.textContent = 'Saving your appointment request...';
    const request = { id: crypto.randomUUID(), ...data, createdAt: new Date().toISOString() };
    if (window.genmb && window.genmb.kv) {
      await window.genmb.kv.set(`booking:${request.id}`, request);
    } else {
      const saved = JSON.parse(localStorage.getItem('velvet-bookings') || '[]');
      saved.push(request);
      localStorage.setItem('velvet-bookings', JSON.stringify(saved));
    }
    form.reset();
    status.textContent = 'Request saved successfully.';
    showModal(request);
    toast('Booking request saved.');
  } catch (error) {
    status.textContent = error.message || 'Booking failed.';
    toast(error.message || 'Booking failed.', 'error');
  } finally {
    button.disabled = false;
  }
});

function validate(data) {
  const errors = {};
  ['name', 'phone', 'email', 'service', 'date', 'time'].forEach((key) => { if (!String(data[key] || '').trim()) errors[key] = 'Required'; });
  if (data.email && !String(data.email).includes('@')) errors.email = 'Enter a valid email.';
  return errors;
}
function showErrors(errors) { Object.entries(errors).forEach(([key, message]) => { const node = form.querySelector(`[data-error="${key}"]`); if (node) node.textContent = message; }); toast('Please complete the required booking fields.', 'error'); }
function clearErrors() { form.querySelectorAll('.field-error').forEach((node) => { node.textContent = ''; }); }
function showModal(request) {
  const service = services.find((item) => item.id === request.service);
  modal.innerHTML = `<div class="modal-card"><p class="eyebrow">Request received</p><h2>${service ? service.title : 'Appointment'}</h2><p>Thank you, ${request.name}. Our concierge will confirm ${request.date} at ${request.time} by email or phone.</p><button class="btn" type="button" data-close-modal>Close</button></div>`;
  modal.hidden = false;
  modal.querySelector('[data-close-modal]').addEventListener('click', () => { modal.hidden = true; });
}
modal.addEventListener('click', (event) => { if (event.target === modal) modal.hidden = true; });
