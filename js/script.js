// Apply saved light-mode color theme immediately to avoid flash
(function () {
  try {
    var saved = localStorage.getItem('haritha-theme');
    if (saved && saved !== 'default') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch (e) {}
})();

// Mobile Navigation Toggle & Interactive UI Behavior
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  var header = document.querySelector('.site-header');
  var navInner = document.querySelector('.nav-inner');

  // Inject Multi-Theme Color Switcher in Header
  if (navInner) {
    var switcher = document.createElement('div');
    switcher.className = 'theme-switcher';
    switcher.setAttribute('aria-label', 'Color theme selector');
    switcher.innerHTML =
      '<span class="theme-switcher-label">Theme</span>' +
      '<button type="button" class="theme-dot" data-set-theme="default" title="Indigo Editorial" aria-label="Indigo theme"></button>' +
      '<button type="button" class="theme-dot" data-set-theme="emerald" title="Emerald Mint" aria-label="Emerald theme"></button>' +
      '<button type="button" class="theme-dot" data-set-theme="ocean" title="Oceanic Sky" aria-label="Ocean theme"></button>' +
      '<button type="button" class="theme-dot" data-set-theme="rose" title="Rosewood Coral" aria-label="Rose theme"></button>';

    if (toggle && toggle.parentNode === navInner) {
      var rightWrap = document.createElement('div');
      rightWrap.className = 'nav-right';
      navInner.insertBefore(rightWrap, toggle);
      rightWrap.appendChild(switcher);
      rightWrap.appendChild(toggle);
    } else {
      navInner.appendChild(switcher);
    }

    var currentTheme = document.documentElement.getAttribute('data-theme') || 'default';
    var dots = switcher.querySelectorAll('.theme-dot');
    dots.forEach(function (dot) {
      if (dot.getAttribute('data-set-theme') === currentTheme) {
        dot.classList.add('active');
      }
      dot.addEventListener('click', function () {
        var theme = dot.getAttribute('data-set-theme');
        if (theme === 'default') {
          document.documentElement.removeAttribute('data-theme');
        } else {
          document.documentElement.setAttribute('data-theme', theme);
        }
        try { localStorage.setItem('haritha-theme', theme); } catch (e) {}
        dots.forEach(function (d) { d.classList.remove('active'); });
        dot.classList.add('active');
      });
    });
  }

  // Toggle mobile navigation drawer
  if (toggle && nav) {
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      nav.classList.toggle('open');
      toggle.textContent = nav.classList.contains('open') ? 'CLOSE ✕' : 'MENU ☰';
    });

    // Close mobile nav when clicking anywhere outside the drawer
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !nav.contains(e.target) && e.target !== toggle) {
        nav.classList.remove('open');
        toggle.textContent = 'MENU ☰';
      }
    });
  }

  // Scroll effect on Header (Add shadow when scrolled)
  window.addEventListener('scroll', function () {
    if (!header) return;
    if (window.scrollY > 20) {
      header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.06)';
      header.style.padding = '2px 0';
    } else {
      header.style.boxShadow = 'none';
      header.style.padding = '0';
    }
  });

  // Mark active navigation link
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });

  // Contact Form Submission (Pre-fills and opens mail client)
  var form = document.querySelector('.cform');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.querySelector('#name').value.trim();
      var email = form.querySelector('#email').value.trim();
      var msg = form.querySelector('#message').value.trim();

      if (!name || !email || !msg) {
        alert('Please fill out all fields.');
        return;
      }

      var subject = encodeURIComponent('Portfolio Inquiry from ' + name);
      var body = encodeURIComponent(msg + '\n\n— ' + name + ' (' + email + ')');
      
      // Flash button state as feedback
      var btn = form.querySelector('button[type="submit"]');
      var originalText = btn.textContent;
      btn.textContent = 'Opening Mail Client...';
      btn.style.opacity = '0.7';

      setTimeout(function() {
        window.location.href = 'mailto:harithaanbu34@gmail.com?subject=' + subject + '&body=' + body;
        btn.textContent = originalText;
        btn.style.opacity = '1';
      }, 500);
    });
  }

  // Interactive Category Filters (Projects & Certificates)
  document.querySelectorAll('[data-filter-bar]').forEach(function (bar) {
    var groupName = bar.getAttribute('data-filter-bar');
    var targetGrid = document.querySelector('[data-filter-grid="' + groupName + '"]');
    var countBadge = document.querySelector('[data-filter-count="' + groupName + '"]');
    if (!targetGrid) return;

    var items = Array.prototype.slice.call(targetGrid.querySelectorAll('[data-category]'));
    var buttons = Array.prototype.slice.call(bar.querySelectorAll('.filter-btn'));

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        buttons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        var visibleCount = 0;
        items.forEach(function (item) {
          var cats = (item.getAttribute('data-category') || '').split(/\s+/);
          var show = filter === 'all' || cats.indexOf(filter) !== -1;
          item.style.display = show ? '' : 'none';
          if (show) visibleCount++;
        });

        if (countBadge) {
          countBadge.textContent = visibleCount + ' SHOWN';
        }
      });
    });
  });

  // Certificate Lightbox Modal
  var certCards = Array.prototype.slice.call(document.querySelectorAll('.cert-card[data-cert-src]'));
  if (certCards.length > 0) {
    var backdrop = document.createElement('div');
    backdrop.className = 'lightbox-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.innerHTML =
      '<div class="lightbox-modal">' +
        '<div class="lightbox-header">' +
          '<h3 id="lb-title">Certificate</h3>' +
          '<div class="lightbox-controls">' +
            '<button type="button" class="lightbox-nav-btn" id="lb-prev" aria-label="Previous certificate">&larr; Prev</button>' +
            '<button type="button" class="lightbox-nav-btn" id="lb-next" aria-label="Next certificate">Next &rarr;</button>' +
            '<button type="button" class="lightbox-close" id="lb-close" aria-label="Close modal">Close &times;</button>' +
          '</div>' +
        '</div>' +
        '<div class="lightbox-img-wrap">' +
          '<img id="lb-img" src="" alt="Certificate Preview">' +
        '</div>' +
        '<div class="lightbox-footer">' +
          '<div id="lb-meta"></div>' +
          '<div id="lb-actions"></div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(backdrop);

    var lbTitle = backdrop.querySelector('#lb-title');
    var lbImg = backdrop.querySelector('#lb-img');
    var lbMeta = backdrop.querySelector('#lb-meta');
    var lbActions = backdrop.querySelector('#lb-actions');
    var lbPrev = backdrop.querySelector('#lb-prev');
    var lbNext = backdrop.querySelector('#lb-next');
    var lbClose = backdrop.querySelector('#lb-close');
    var currentIndex = 0;

    function getVisibleCards() {
      return certCards.filter(function (c) { return c.style.display !== 'none'; });
    }

    function openLightbox(index, list) {
      var cards = list || getVisibleCards();
      if (!cards.length) return;
      currentIndex = (index + cards.length) % cards.length;
      var card = cards[currentIndex];
      lbTitle.textContent = card.getAttribute('data-cert-title') || 'Certificate';
      lbImg.src = card.getAttribute('data-cert-src');
      lbImg.alt = lbTitle.textContent;

      var issuer = card.getAttribute('data-cert-issuer') || '';
      var date = card.getAttribute('data-cert-date') || '';
      var cred = card.getAttribute('data-cert-id') || '';
      var verifyUrl = card.getAttribute('data-cert-verify') || '';

      lbMeta.innerHTML = '<strong>' + issuer + '</strong>' + (date ? ' &middot; ' + date : '') +
        (cred ? ' <span class="meta-pill">ID: ' + cred + '</span>' : '');

      lbActions.innerHTML = verifyUrl
        ? '<a class="btn-sm" href="' + verifyUrl + '" target="_blank" rel="noopener">Verify Credential ↗</a>'
        : '<span class="muted" style="font-size:12px;">Click outside or press Esc to close</span>';

      backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      backdrop.classList.remove('open');
      document.body.style.overflow = '';
    }

    certCards.forEach(function (card) {
      card.addEventListener('click', function () {
        var visible = getVisibleCards();
        var idx = visible.indexOf(card);
        openLightbox(idx === -1 ? 0 : idx, visible);
      });
    });

    lbPrev.addEventListener('click', function () {
      var visible = getVisibleCards();
      openLightbox(currentIndex - 1, visible);
    });
    lbNext.addEventListener('click', function () {
      var visible = getVisibleCards();
      openLightbox(currentIndex + 1, visible);
    });
    lbClose.addEventListener('click', closeLightbox);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (!backdrop.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lbPrev.click();
      if (e.key === 'ArrowRight') lbNext.click();
    });
  }

  // Subtle Scroll Reveal Animation
  var revealTargets = document.querySelectorAll('.proj-card, .mini-card, .cert-card, .skill-group, .titem, .article-card');
  if ('IntersectionObserver' in window && revealTargets.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealTargets.forEach(function (el) {
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  // Hero Role Rotator
  var roleText = document.getElementById('role-rotator-text');
  if (roleText) {
    var roles = [
      'AI & Data Science Engineer',
      'Machine Learning & Deep Learning Builder',
      'Tableau & Data Analytics Specialist',
      'GenAI & RAG Pipeline Developer'
    ];
    var rIdx = 0;
    setInterval(function () {
      var pill = roleText.parentElement;
      pill.style.opacity = '0';
      pill.style.transform = 'translateY(-4px)';
      setTimeout(function () {
        rIdx = (rIdx + 1) % roles.length;
        roleText.textContent = roles[rIdx];
        pill.style.opacity = '1';
        pill.style.transform = 'translateY(0)';
      }, 240);
    }, 3000);
  }

  // Interactive Skill Search (about.html)
  var skillInput = document.getElementById('skill-search');
  if (skillInput) {
    var skillTags = Array.prototype.slice.call(document.querySelectorAll('.skill-grid .tag'));
    var skillGroups = Array.prototype.slice.call(document.querySelectorAll('.skill-grid .skill-group'));
    skillInput.addEventListener('input', function () {
      var q = skillInput.value.trim().toLowerCase();
      skillTags.forEach(function (tag) {
        tag.classList.remove('dimmed', 'matched');
        if (!q) return;
        if (tag.textContent.toLowerCase().indexOf(q) !== -1) {
          tag.classList.add('matched');
        } else {
          tag.classList.add('dimmed');
        }
      });
      skillGroups.forEach(function (grp) {
        if (!q) {
          grp.style.display = '';
          return;
        }
        var hasMatch = grp.querySelector('.tag.matched');
        grp.style.display = hasMatch ? '' : 'none';
      });
    });
  }

  // Copy-to-Clipboard with Toast (contact.html)
  var copyBtns = Array.prototype.slice.call(document.querySelectorAll('[data-copy]'));
  if (copyBtns.length) {
    var toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
    var toastTimer = null;

    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toast.classList.remove('show');
      }, 2000);
    }

    copyBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-copy');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).then(function () {
            showToast('Copied: ' + val);
          });
        } else {
          showToast(val);
        }
      });
    });
  }

  // Floating Back-to-Top Button
  var topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'back-to-top';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.innerHTML = '&uarr;';
  document.body.appendChild(topBtn);

  window.addEventListener('scroll', function () {
    if (window.scrollY > 360) {
      topBtn.classList.add('show');
    } else {
      topBtn.classList.remove('show');
    }
  });
  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
