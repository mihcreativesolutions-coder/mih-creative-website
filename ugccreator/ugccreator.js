const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('is-visible'));
}

const form = document.getElementById('ugcContactForm');
const status = document.getElementById('ugcFormStatus');

if (form && status) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;

    status.hidden = false;
    status.className = 'uc-form-status';
    status.textContent = 'Sending...';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        status.textContent = "Thanks — I'll be in touch within 1-2 business days.";
        status.classList.add('is-success');
        form.reset();
      } else {
        status.textContent = 'Something went wrong. Please email erik@mihcreativesolutions.com directly.';
        status.classList.add('is-error');
      }
    } catch (err) {
      status.textContent = 'Something went wrong. Please email erik@mihcreativesolutions.com directly.';
      status.classList.add('is-error');
    } finally {
      submitBtn.disabled = false;
    }
  });
}
