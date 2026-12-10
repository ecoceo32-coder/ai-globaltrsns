import json, sys
from playwright.sync_api import sync_playwright

URL = "file:///workspace/work/ai-globaltrans/index.html"
OUT = "work/ai-globaltrans/shots"

report = {}

with sync_playwright() as p:
    b = p.chromium.launch()

    def check(w, h, tag, full=True):
        page = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=2)
        errs = []
        page.on("console", lambda m: errs.append(f"{m.type}: {m.text}") if m.type == "error" else None)
        page.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
        page.goto(URL, wait_until="load")
        page.wait_for_timeout(700)
        # reveal all
        page.evaluate("document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'))")
        page.wait_for_timeout(300)
        r = page.evaluate("""() => {
          const de = document.documentElement;
          const wide = [];
          document.querySelectorAll('body *').forEach(el => {
            const b = el.getBoundingClientRect();
            if (b.width > 0 && (b.right > window.innerWidth + 1.5 || b.left < -1.5)) {
              wide.push({tag: el.tagName, cls: el.className && String(el.className).slice(0,40),
                         left: Math.round(b.left), right: Math.round(b.right), w: Math.round(b.width)});
            }
          });
          const logo = document.querySelector('.brand img');
          return {
            scrollWidth: de.scrollWidth, innerWidth: window.innerWidth,
            bodyScroll: document.body.scrollWidth,
            overflow: wide.slice(0, 12), overflowCount: wide.length,
            logoLoaded: logo ? logo.complete && logo.naturalWidth : null,
            logoNatural: logo ? logo.naturalWidth : null,
            headerH: Math.round(document.querySelector('.site-header').getBoundingClientRect().height),
            h1: getComputedStyle(document.querySelector('h1')).fontFamily,
            h1Size: getComputedStyle(document.querySelector('h1')).fontSize,
            docHeight: de.scrollHeight,
            detailsHeight: Math.round(document.querySelector('.lang-all').getBoundingClientRect().height),
          };
        }""")
        page.screenshot(path=f"{OUT}/{tag}_top.png")
        # language switching
        caps = {}
        for key in ["en", "ko", "th"]:
            page.click(f'.lang-buttons button[data-lang="{key}"]')
            page.wait_for_timeout(320)
            caps[key] = page.eval_on_selector("#demo-caption-text", "e => e.textContent.trim()")
            caps[key + "_pressed"] = page.eval_on_selector(f'.lang-buttons button[data-lang="{key}"]', "e => e.getAttribute('aria-pressed')")
        # details open
        page.click(".lang-all > summary")
        page.wait_for_timeout(350)
        lang = page.evaluate("""() => {
          const d = document.querySelector('.lang-all');
          const lis = d.querySelectorAll('.lang-grid li');
          const grid = d.querySelector('.lang-grid');
          return {open: d.open, count: lis.length, boxH: Math.round(grid.getBoundingClientRect().height),
                  scrollH: grid.scrollHeight};
        }""")
        # scroll through page for full-page screenshot
        page.evaluate("window.scrollTo(0,0)")
        page.wait_for_timeout(200)
        if full:
            page.screenshot(path=f"{OUT}/{tag}_full.png", full_page=True)
        # anchor jump
        page.evaluate("window.scrollTo(0,0)")
        page.click('a[href="#languages"]', force=True) if False else None
        r["caps"] = caps
        r["lang"] = lang
        r["consoleErrors"] = errs
        r["viewport"] = f"{w}x{h}"
        page.close()
        return r

    report["desktop"] = check(1440, 900, "desktop")
    report["mobile"] = check(390, 844, "mobile")
    report["tablet"] = check(820, 1000, "tablet")

    # mobile menu behaviour
    page = b.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2)
    page.goto(URL, wait_until="load")
    page.click("#menu-toggle")
    page.wait_for_timeout(350)
    report["mobile_menu"] = page.evaluate("""() => {
      const h = document.getElementById('site-header');
      const nav = document.getElementById('primary-nav');
      const cs = getComputedStyle(nav);
      const cta = nav.querySelector('.nav-cta');
      const r = cta.getBoundingClientRect();
      return {open: h.classList.contains('is-open'), display: cs.display, flexDir: cs.flexDirection,
              navH: Math.round(nav.getBoundingClientRect().height),
              ctaDisplay: getComputedStyle(cta).display, ctaH: Math.round(r.height),
              expanded: document.getElementById('menu-toggle').getAttribute('aria-expanded')};
    }""")
    page.screenshot(path=f"{OUT}/mobile_menu.png")
    page.click('#primary-nav a[href="#features"]')
    page.wait_for_timeout(500)
    report["mobile_menu_after_click"] = page.evaluate("() => ({open: document.getElementById('site-header').classList.contains('is-open'), y: Math.round(window.scrollY), featuresTop: Math.round(document.getElementById('features').getBoundingClientRect().top)})")
    page.close()
    b.close()

print(json.dumps(report, ensure_ascii=False, indent=1))
