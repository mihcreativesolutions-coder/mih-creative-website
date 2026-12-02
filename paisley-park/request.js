/*
 * Paisley Park — content request form
 *
 * Where submissions go:
 *  - FORM_ENDPOINT: paste a Formspree (or similar) endpoint URL here to have
 *    requests delivered straight to an inbox with no email client needed,
 *    e.g. "https://formspree.io/f/abcdwxyz".
 *  - If FORM_ENDPOINT is empty, submitting opens the person's email app with
 *    a pre-filled message to REQUEST_EMAIL.
 */
const FORM_ENDPOINT = '';
const REQUEST_EMAIL = 'erik@mihcreativesolutions.com';

const form = document.getElementById('request-form');
const statusEl = document.getElementById('form-status');
const success = document.getElementById('success');
const dateInput = document.getElementById('date');

// Don't allow picking a date in the past.
const today = new Date();
const todayStr = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = todayStr;

function setError(field, on) {
  field.closest('.field').classList.toggle('has-error', on);
  field.setAttribute('aria-invalid', on ? 'true' : 'false');
}

function validate() {
  let firstBad = null;
  form.querySelectorAll('[required]').forEach((el) => {
    let bad = !el.value.trim();
    if (el === dateInput && !bad) bad = el.value < todayStr;
    setError(el, bad);
    if (bad && !firstBad) firstBad = el;
  });
  if (firstBad) firstBad.focus();
  return !firstBad;
}

form.addEventListener('input', (e) => {
  if (e.target.closest('.field.has-error') && e.target.value.trim()) setError(e.target, false);
});

function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' });
}

function showSuccess() {
  form.hidden = true;
  success.hidden = false;
  success.querySelector('h2').focus?.();
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusEl.textContent = '';
  if (!validate()) return;

  const data = Object.fromEntries(new FormData(form));
  data.dateFormatted = formatDate(data.date);

  if (FORM_ENDPOINT) {
    const btn = form.querySelector('.submit');
    btn.disabled = true;
    btn.textContent = 'Sending…';
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Content request — ${data.department}: ${data.request}`,
          Name: data.name,
          Department: data.department,
          Request: data.request,
          Details: data.details || '—',
          'Needed by': data.dateFormatted,
        }),
      });
      if (!res.ok) throw new Error(res.status);
      showSuccess();
    } catch (err) {
      statusEl.textContent = "Something went wrong sending your request. Please try again.";
    } finally {
      btn.disabled = false;
      btn.textContent = 'Submit request';
    }
    return;
  }

  const subject = `Content request — ${data.department}: ${data.request}`;
  const body = [
    `Name: ${data.name}`,
    `Department: ${data.department}`,
    `Request: ${data.request}`,
    `Needed by: ${data.dateFormatted}`,
    '',
    'Details:',
    data.details || '—',
  ].join('\n');
  window.location.href = `mailto:${REQUEST_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  statusEl.textContent = 'Your email app should open with the request filled in — just hit send.';
});

document.getElementById('new-request').addEventListener('click', () => {
  form.reset();
  success.hidden = true;
  form.hidden = false;
  document.getElementById('name').focus();
});
