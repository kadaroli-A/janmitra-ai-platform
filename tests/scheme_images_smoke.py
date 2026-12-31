"""Test image registration and fallback using same-origin synthetic fixture assets."""

import os
from wizard_helpers import submit_wizard, optional_step, set_basic_on_optional
import struct
import zlib
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

BASE = os.getenv("JANMITRA_TEST_URL", "http://127.0.0.1:5500/")
CHROMIUM = os.getenv("JANMITRA_TEST_CHROMIUM")
REGISTRY = b"""const SCHEME_IMAGES = {
  "pudhumai-penn": { file: "assets/scheme-images/test-banner.png", source: "https://test.gov.in/programme", credit: "Fixture agency" },
  "magalir-urimai": { file: "assets/scheme-images/missing-banner.png", source: "https://test.gov.in/missing", credit: "Fixture agency" },
  "vetri-laptop": { source: "https://elcotlaptop.tn.gov.in/home", credit: "ELCOT" },
  "pm-kisan": { file: "https://test.gov.in/remote.png", source: "https://test.gov.in/programme", credit: "Fixture agency" }
};"""

def png_banner():
    def chunk(kind, data):
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))
    width, height = 480, 120
    pixels = (b"\x00" + b"\x28\x51\xa1" * width) * height
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", width, height, 8, 2, 0, 0, 0)) +
            chunk(b"IDAT", zlib.compress(pixels)) + chunk(b"IEND", b""))

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=CHROMIUM, args=["--no-sandbox", "--disable-gpu"])
    context = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1, is_mobile=True, has_touch=True)
    page = context.new_page()
    page.set_default_timeout(12000)
    errors = []
    attempted_media = []
    page.on("pageerror", lambda error: errors.append(str(error)))

    def route_request(route):
        url = route.request.url
        name = urlsplit(url).path.rsplit("/", 1)[-1]
        if url.startswith(BASE) and name == "scheme-images.js":
            route.fulfill(body=REGISTRY, content_type="application/javascript")
        elif url.startswith(BASE) and name == "test-banner.png":
            route.fulfill(body=png_banner(), content_type="image/png")
        elif url.startswith(BASE) and name == "missing-banner.png":
            route.fulfill(status=404, content_type="text/plain", body="fixture absent")
        elif url.startswith(BASE):
            route.continue_()
        else:
            if route.request.resource_type == "image":
                attempted_media.append(url)
            route.abort()

    context.route("**/*", route_request)
    page.goto(BASE, wait_until="domcontentloaded")
    page.locator("#lang-card-ta").tap()
    page.locator("#home-official-scheme > details > summary").tap()
    catalog = page.locator("#local-scheme-catalog")
    search = catalog.get_by_role("searchbox")
    search.fill("Pudhumai Penn")
    figure = catalog.locator("figure.scheme-official-figure.is-loaded")
    figure.wait_for(state="visible")
    image = figure.locator("img")
    assert image.evaluate("node => node.naturalWidth") == 480
    assert image.evaluate("node => getComputedStyle(node).objectFit") == "contain"
    assert image.get_attribute("alt")
    assert figure.get_by_role("link").count() == 0
    source=figure.locator("xpath=ancestor::article").locator("a.scheme-website-link")
    assert source.get_attribute("href") == "https://tnsocialwelfare.tn.gov.in/en/node/6675"
    assert catalog.locator(".scheme-image-credits a[href='https://test.gov.in/programme']").count() >= 1
    assert source.get_attribute("rel") == "noopener noreferrer"

    search.fill("Magalir Urimai")
    broken = catalog.locator("figure.scheme-official-figure")
    broken.wait_for(state="detached")
    assert catalog.locator(".catalog-card").count() == 1
    search.fill("PM-KISAN")
    assert catalog.locator(".catalog-card").count() > 0
    assert catalog.locator("figure").count() == 0

    search.fill("Vetri Laptop")
    assert catalog.locator(".scheme-website-link").get_attribute("href") == "https://elcotlaptop.tn.gov.in/home"
    assert catalog.locator("figure").count() == 0
    assert catalog.locator(".scheme-thumb").count() == 0

    page.locator("#home-official-scheme > details > summary").tap()
    page.locator("#start-btn").click()
    page.locator("#manual-mode-btn").click()
    page.locator("#input-name").fill("மாதிரி")
    page.locator("#input-age").fill("21")
    page.locator("#input-gender").select_option("female")
    page.locator("#input-occupation").select_option("student")
    page.locator("#input-state").select_option("Tamil Nadu")
    submit_wizard(page)
    results = page.locator("#eligible-cards-page4")
    results.locator(".scheme-website-link").first.wait_for(state="visible")
    results.locator("img.scheme-official-image[src$='test-banner.png']").scroll_into_view_if_needed()
    results.locator("figure.scheme-official-figure.is-loaded").wait_for(state="visible")
    # The real official image is directly after its title and before the eligibility status.
    assert results.locator("figure.scheme-official-figure.is-loaded").evaluate("f => f.previousElementSibling.matches('.scheme-card-name') && (f.nextElementSibling.matches('.scheme-website-link') ? f.nextElementSibling.nextElementSibling.matches('.scheme-result-status') : f.nextElementSibling.matches('.scheme-result-status'))")
    # The error fixture may sit outside the lazy-loading viewport. It must be
    # invisible before loading and detached after the actual failed request.
    missing = results.locator("figure.scheme-official-figure").filter(has=page.locator("img[src$='missing-banner.png']"))
    if missing.count():
        assert not missing.is_visible()
        results.locator("article").filter(has=page.locator('[data-plan-scheme="magalir-urimai"]')).scroll_into_view_if_needed()
        missing.wait_for(state="detached")
    assert results.locator("figure.scheme-official-figure").count() == 1
    assert results.locator(".scheme-thumb").count() == 0
    assert "https://test.gov.in/remote.png" not in attempted_media
    assert not errors, errors
    print("PASS: actual banner, official credit and link-only fallback; unavailable/remote media never replaces text")
    browser.close()
