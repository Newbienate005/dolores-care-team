// Shared (team) site. Every request goes to Dolores on WhatsApp; nothing is stored or sent to a server.
{
  const WHATSAPP = '254117218868';
  const wa = text => 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text);
  const field = id => document.getElementById(id);

  const year = field('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // WhatsApp-style buttons scroll to the form (Nathan's ask, Dec 22). data-pick fills the caregiver choice.
  document.querySelectorAll('[data-pick]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const who = field('f-who');
      if (a.dataset.pick && who) who.value = a.dataset.pick;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      field('contact').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      field('f-name').focus({ preventScroll: true });
      if (history.replaceState) history.replaceState(null, '', '#contact');
    });
  });

  const form = field('callForm');
  const sent = field('sent');
  const waLink = field('waLink');

  function setError(id, msg) {
    field('f-' + id).setAttribute('aria-invalid', msg ? 'true' : 'false');
    field('e-' + id).textContent = msg;
  }

  function check(id) {
    const val = field('f-' + id).value.trim();
    if (id === 'name') setError('name', val ? '' : 'Please add your name.');
    if (id === 'phone') {
      const digits = val.replace(/\D/g, '');
      setError('phone', digits.length >= 9 ? '' : 'Please add a phone number Dolores can call or WhatsApp.');
    }
    return field('f-' + id).getAttribute('aria-invalid') !== 'true';
  }

  ['name', 'phone'].forEach(id => {
    const input = field('f-' + id);
    input.addEventListener('blur', () => { if (input.value) check(id); });
    input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') check(id); });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const okName = check('name');
    const okPhone = check('phone');
    if (!okName) { field('f-name').focus(); return; }
    if (!okPhone) { field('f-phone').focus(); return; }

    const v = id => field('f-' + id).value.trim();
    const lines = [
      'Hello Dolores, I found your website and would like to talk about care.',
      'Name: ' + v('name'),
      'Phone: ' + v('phone'),
    ];
    if (v('area')) lines.push('Area: ' + v('area'));
    if (v('start')) lines.push('Care to start: ' + v('start'));
    lines.push('Help needed: ' + v('help'));
    lines.push('Caregiver: ' + v('who'));
    lines.push(field('f-share').checked
      ? 'If you are booked, you may share my details with a caregiver on your site.'
      : 'Please do not share my details with anyone else.');

    waLink.href = wa(lines.join('\n'));
    sent.hidden = false;
    waLink.focus();
  });

  form.addEventListener('input', () => { sent.hidden = true; });
}
