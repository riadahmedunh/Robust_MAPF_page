// Tab switching
function initTabs() {
  document.querySelectorAll('.tab-bar').forEach(bar => {
    bar.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const group = btn.closest('section, .tab-section');
        const target = btn.dataset.tab;
        bar.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        group.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
        const pane = group.querySelector('#' + target);
        if (pane) pane.classList.add('active');
      });
    });
    // Activate first tab by default
    const first = bar.querySelector('.tab-btn');
    if (first) first.click();
  });
}

// Copy citation
function initCopy() {
  const btn = document.querySelector('.copy-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const text = document.querySelector('pre.bibtex').innerText;
    navigator.clipboard.writeText(text).then(() => {
      btn.textContent = 'Copied!';
      setTimeout(() => btn.textContent = 'Copy BibTeX', 2000);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initCopy();
});
