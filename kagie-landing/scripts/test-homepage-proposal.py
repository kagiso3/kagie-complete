from playwright.sync_api import sync_playwright
from pathlib import Path
from urllib.parse import urlparse, parse_qs
import json
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from tempfile import TemporaryDirectory

# Run after the landing static export has been built; no production network calls.
# Requires Python Playwright and a Chromium binary (or Playwright's installed browser).
landing = Path(__file__).resolve().parents[1]
out = landing / "out"
assert (out / "index.html").is_file(), "Build the landing page first"
temp = TemporaryDirectory(prefix="kagie-homepage-")
evidence = Path(os.environ.get("KAGIE_HOMEPAGE_EVIDENCE", temp.name)).resolve()
evidence.mkdir(parents=True, exist_ok=True)
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(out)))
Thread(target=server.serve_forever, daemon=True).start()
base_url = f"http://127.0.0.1:{server.server_port}/"
results = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get("KAGIE_BROWSER_EXECUTABLE") or None)
    for width, height in [(320, 700), (390, 844), (768, 1024), (1024, 768), (1440, 900), (1920, 1032)]:
        page = browser.new_page(viewport={"width":width,"height":height}, device_scale_factor=1, is_mobile=width < 500, has_touch=width < 500)
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.goto(base_url, wait_until="networkidle")
        assert page.locator("h1").count() == 1
        assert page.locator(".kh-service-card").count() == 8
        assert page.locator(".kh-header-signup").is_visible()
        assert page.locator(".kh-login").is_visible()
        view = page.evaluate("""() => ({width:innerWidth, docWidth:document.documentElement.scrollWidth, height:document.documentElement.scrollHeight, heroBottom:Math.round(document.querySelector('.kh-hero').getBoundingClientRect().bottom), serviceTop:Math.round(document.querySelector('.kh-service-card').getBoundingClientRect().top), serviceBottom:Math.round(document.querySelector('.kh-service-card').getBoundingClientRect().bottom), images:[...document.querySelectorAll('.kh-home img')].map(i=>({src:i.getAttribute('src'), loaded:i.complete && i.naturalWidth>0}))})""")
        assert view["docWidth"] <= width, view
        assert view["serviceTop"] < height, view
        assert all(i["loaded"] for i in view["images"])
        assert page.locator(".kh-header-signup").get_attribute("href") == "/signup.html?next=forms.html%3Fstep%3Dtype%26fresh%3D1"
        assert page.locator(".kh-login").get_attribute("href") == "/login.html?app=1&next=Dashboard.html"
        assert page.locator(".kh-google-notice a").get_attribute("href") == "/privacy.html"
        for card in page.locator(".kh-service-card").all():
            url = urlparse(card.get_attribute("href"))
            assert url.path in ["/login.html","/signup.html"]
            assert "next" in parse_qs(url.query)
            assert card.bounding_box()["height"] >= 44
        if width in (390,1440):
            page.screenshot(path=str(evidence / ("Kagie-homepage-mobile.png" if width == 390 else "Kagie-homepage-desktop.png")))
            page.screenshot(path=str(evidence / ("Kagie-homepage-mobile-full.png" if width == 390 else "Kagie-homepage-desktop-full.png")), full_page=True)
        if width <= 960:
            menu = page.locator(".kh-mobile-menu summary")
            assert menu.is_visible()
            menu.click()
            assert page.locator(".kh-mobile-menu nav").is_visible()
            menu.click()
            assert not page.locator(".kh-mobile-menu nav").is_visible()
        # FAQ is operable with a pointer and keyboard (native details).
        faq = page.locator(".kh-faq-list summary").first
        faq.click()
        assert page.locator(".kh-faq-list details").first.get_attribute("open") is not None
        faq.press("Enter")
        assert page.locator(".kh-faq-list details").first.get_attribute("open") is None
        assert not errors, errors
        results.append({"viewport":f"{width}x{height}","status":"PASS",**view})
        page.close()
    # Rendered navigation and content are available without client JavaScript.
    nojs = browser.new_page(viewport={"width":390,"height":844}, java_script_enabled=False)
    nojs.goto(base_url)
    assert nojs.locator(".kh-service-card").count() == 8
    nojs.locator(".kh-mobile-menu summary").click()
    assert nojs.locator(".kh-mobile-menu nav").is_visible()
    nojs.locator(".kh-faq-list summary").first.click()
    assert nojs.locator(".kh-faq-list details").first.get_attribute("open") is not None
    results.append({"test":"Mobile menu and FAQ with JavaScript disabled","status":"PASS"})
    nojs.close()
    # The existing PageEffects email callback must retain its query and hash.
    callback = browser.new_page()
    callback.route("**/login.html?**", lambda route: route.fulfill(status=200,body="Isolated callback test destination"))
    callback.goto(base_url + "?code=isolated-test-code-12345#type=signup")
    callback.wait_for_url("**/login.html?code=isolated-test-code-12345#type=signup")
    results.append({"test":"Synthetic email-confirmation callback preserved","status":"PASS"})
    browser.close()
server.shutdown()
server.server_close()
(evidence/"results.json").write_text(json.dumps(results,indent=2))
print(json.dumps(results,indent=2))
