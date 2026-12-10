/* 글로벌번역 AI통역서비스 */
(function () {
  'use strict';

  /* ---- 자막 표시 예시 언어 전환 ---- */
  var CAPTIONS = {
    en: { lang: 'en', text: 'Welcome, everyone. Thank you for being here today.' },
    ko: { lang: 'ko', text: '오늘 이 자리에 오신 여러분을 환영합니다.' },
    th: { lang: 'th', text: 'ยินดีต้อนรับทุกท่าน ขอบคุณที่มาร่วมงานในวันนี้' }
  };

  var caption = document.querySelector('.demo-caption');
  var captionText = document.getElementById('demo-caption-text');
  var langButtons = Array.prototype.slice.call(document.querySelectorAll('.lang-buttons button'));

  if (caption && captionText && langButtons.length) {
    langButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-lang');
        var next = CAPTIONS[key];
        if (!next || btn.getAttribute('aria-pressed') === 'true') { return; }

        langButtons.forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });

        caption.classList.add('is-swapping');
        window.setTimeout(function () {
          captionText.textContent = next.text;
          caption.setAttribute('lang', next.lang);
          caption.classList.remove('is-swapping');
        }, 170);
      });
    });
  }

  /* ---- 모바일 메뉴 ---- */
  var header = document.getElementById('site-header');
  var toggle = document.getElementById('menu-toggle');
  var nav = document.getElementById('primary-nav');

  function closeMenu() {
    if (!header) { return; }
    header.classList.remove('is-open');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '메뉴 열기');
    }
  }

  if (header && toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });
    nav.addEventListener('click', function (e) {
      if (e.target && e.target.tagName === 'A') { closeMenu(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeMenu(); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 940) { closeMenu(); }
    });
  }

  /* ---- 스크롤 등장 ---- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (revealItems.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealItems.forEach(function (el) { io.observe(el); });
    } else {
      revealItems.forEach(function (el) { el.classList.add('in'); });
    }
  }

  /* ---- 언어 아코디언: 열릴 때 목록 위치 정리 ---- */
  var allLang = document.querySelector('.lang-all');
  if (allLang) {
    allLang.addEventListener('toggle', function () {
      if (allLang.open) {
        var grid = allLang.querySelector('.lang-grid');
        if (grid) { grid.scrollTop = 0; }
      }
    });
  }
})();
