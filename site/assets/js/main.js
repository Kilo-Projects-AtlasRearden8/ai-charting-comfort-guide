// AI Charting Comfort Guide - site behavior (Asdale Dynamics, LLC)
(() => {
  'use strict';

  const navLinks = document.querySelectorAll('.nav-list a');
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  const cards = document.querySelectorAll('.prompt-card pre code');
  cards.forEach((codeEl) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'copy-wrapper';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    btn.addEventListener('click', () => {
      const text = codeEl.textContent;
      navigator.clipboard.writeText(text).then(() => {
        const previous = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = previous; }, 1500);
      });
    });
    codeEl.parentNode.insertBefore(btn, codeEl);
    wrapper.appendChild(btn);
    wrapper.appendChild(codeEl);
    codeEl.parentNode.appendChild(wrapper);
  });
})();
