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
  /* ---- 상담 신청 폼 ---- */
  var consultForm = document.getElementById('consult-form');
  if (consultForm) {
    // 이 사이트(글로벌번역 AI통역서비스) 전용 Formspree 폼: 계정 ecoceo32+aiglobal@gmail.com / 폼 '글로벌번역 AI통역서비스 상담'
    var FS_ENDPOINT = 'https://formspree.io/f/xdezapnl';
    var MAIL_TO = 'info@globaltrans.co.kr';
    var noteEl = document.getElementById('consult-note');
    var doneEl = document.getElementById('consult-done');
    var submitBtn = document.getElementById('consult-submit');
    var noteDefault = noteEl ? noteEl.textContent : '';
    var sendLabel = submitBtn ? submitBtn.textContent : '';
    var busy = false;

    function setNote(text, isError) {
      if (!noteEl) { return; }
      noteEl.textContent = text;
      noteEl.classList.toggle('is-error', !!isError);
    }

    function fields() {
      var pairs = [];
      Array.prototype.forEach.call(consultForm.elements, function (el) {
        if (!el.name || el.name.charAt(0) === '_') { return; }
        pairs.push([el.name, (el.value || '').trim()]);
      });
      return pairs;
    }

    function mailtoHref(pairs) {
      var body = pairs.filter(function (p) { return p[1]; })
        .map(function (p) { return p[0] + ': ' + p[1]; }).join('\n');
      return 'mailto:' + MAIL_TO + '?subject=' + encodeURIComponent('[글로벌번역 AI통역서비스] 상담 신청') +
        '&body=' + encodeURIComponent(body);
    }

    function showDone() {
      if (doneEl) { doneEl.hidden = false; }
      consultForm.hidden = true;
    }

    function setBusy(on) {
      busy = !!on;
      if (!submitBtn) { return; }
      submitBtn.disabled = !!on;
      submitBtn.textContent = on ? '보내는 중…' : sendLabel;
    }

    consultForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) { return; }
      if (!consultForm.checkValidity()) {
        consultForm.reportValidity();
        setNote('필수 항목을 확인해 주세요.', true);
        return;
      }

      var pairs = fields();

      // 폼 ID가 아직 연결되지 않은 경우: 메일 보내기로 내용을 전달
      if (!FS_ENDPOINT) {
        window.location.href = mailtoHref(pairs);
        setNote('메일 앱이 열리면 내용을 확인하고 보내 주세요. 연결이 어려우면 info@globaltrans.co.kr로 알려 주세요.', true);
        return;
      }

      setBusy(true);
      setNote('상담 신청을 보내는 중입니다. 창을 닫지 말아 주세요.', false);

      var body = new URLSearchParams();
      pairs.forEach(function (p) { body.append(p[0], p[1]); });
      body.append('_subject', '[글로벌번역 AI통역서비스] 상담 신청');

      var controller = (typeof AbortController === 'function') ? new AbortController() : null;
      var timer = controller ? window.setTimeout(function () { controller.abort(); }, 25000) : null;

      fetch(FS_ENDPOINT, {
        method: 'POST',
        mode: 'cors',
        credentials: 'omit',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          'Accept': 'application/json'
        },
        body: body.toString(),
        signal: controller ? controller.signal : undefined
      }).then(function (res) {
        if (timer) { window.clearTimeout(timer); }
        return res.text().then(function (text) {
          var data = null;
          try { data = JSON.parse(text); } catch (err) { data = null; }
          if (res.ok && (!data || data.ok === true || String(data.success) === 'true')) { return true; }
          throw new Error('submit_failed');
        });
      }).then(function () {
        setBusy(false);
        showDone();
        if (doneEl && doneEl.scrollIntoView) {
          doneEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }).catch(function () {
        if (timer) { window.clearTimeout(timer); }
        setBusy(false);
        setNote('전송이 확인되지 않았습니다. 다시 한 번 눌러 주세요. 계속 안 되면 info@globaltrans.co.kr로 알려 주세요.', true);
      });
    });

    consultForm.addEventListener('input', function () {
      if (!busy && noteEl && noteEl.classList.contains('is-error')) {
        setNote(noteDefault, false);
      }
    });
  }
})();
