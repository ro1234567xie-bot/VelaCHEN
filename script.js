(function () {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
      });
    });
  }

  const indexLinks = Array.from(document.querySelectorAll('.section-index a'));
  const sections = indexLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if (sections.length) {
    let ticking = false;

    function updateActive() {
      const marker = window.scrollY + 150;
      let current = sections[0];

      sections.forEach(function (section) {
        if (section.offsetTop <= marker) current = section;
      });

      indexLinks.forEach(function (link) {
        const active = link.getAttribute('href') === '#' + current.id;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });

      document.querySelectorAll('.site-header nav a').forEach(function (link) {
        link.classList.toggle('is-active', link.getAttribute('href') === '#' + current.id);
      });

      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(updateActive);
        ticking = true;
      }
    }, { passive: true });

    updateActive();
  }

  const copyButton = document.querySelector('.copy-button');
  if (copyButton) {
    copyButton.addEventListener('click', async function () {
      const email = copyButton.dataset.email;
      const original = 'Copy email';
      try {
        await navigator.clipboard.writeText(email);
        copyButton.textContent = 'Copied to clipboard';
      } catch (error) {
        copyButton.textContent = 'Please copy the address above';
      }
      window.setTimeout(function () { copyButton.textContent = original; }, 2200);
    });
  }
})();
