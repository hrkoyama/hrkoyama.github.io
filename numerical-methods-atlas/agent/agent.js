document.addEventListener('click', async event => {
  const button = event.target.closest('[data-copy-bootstrap]');
  if (!button) return;
  const section = button.closest('[data-bootstrap-card]');
  const text = section?.querySelector('textarea')?.value;
  const status = section?.querySelector('[role="status"]');
  if (!text || !status) return;
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = button.dataset.success;
  } catch {
    section.querySelector('textarea').select();
    status.textContent = button.dataset.fallback;
  }
});
