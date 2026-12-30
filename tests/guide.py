"""Offline regression tests for product photos, mixed sources and pen identification."""
from pathlib import Path
import os
import sys
from playwright.sync_api import sync_playwright

file = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parents[1]/'app/assets/index.html'
with sync_playwright() as w:
    browser = w.chromium.launch(executable_path=os.getenv('CHROMIUM') or None)
    p = browser.new_page(viewport={'width': 393, 'height': 852}, has_touch=True, is_mobile=True, offline=True)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('request', lambda r: errors.append(r.url) if r.url.startswith('http') else None)
    p.set_default_timeout(6000)
    # Local navigation reads the entire standalone photo library. Keep UI action timeouts short.
    p.set_default_navigation_timeout(90000)
    p.goto(file.resolve().as_uri())
    p.evaluate('document.fonts.ready')
    def tap(selector):
        p.locator(selector).first.tap()
    def query(text):
        p.fill('#query', text)
    def back():
        assert p.evaluate('window.matchBack()')
    def viewer(name):
        tap('.row button.zoom')
        img = p.locator('#viewer img')
        img.evaluate('el => el.decode()')
        assert name in img.get_attribute('alt')
        assert p.evaluate("document.querySelector('#shell').inert")
    def zoom():
        return int(p.locator('[data-view=reset]').inner_text()[:-1])
    def fits():
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert p.evaluate("""() => ['BOSTO','TCL','GAOMON'].every(brand=>
      ['pen','device'].every(type=>search(type,'',brand).length))""")
    assert p.evaluate("""() => [...byId.values()].every(x=>
       (x.photo!=null)===photoButton(x).includes('data-act="zoom"'))""")
    query('بوستو T١٠٦٠K')
    viewer('T1060K')
    assert zoom()==100
    p.touchscreen.tap(195,405)
    p.touchscreen.tap(195,405)
    assert zoom()==250
    tap('[data-view=reset]')
    assert zoom()==100
    cdp = p.context.new_cdp_session(p)
    def touch(kind, points):
        cdp.send('Input.dispatchTouchEvent', {'type':kind, 'touchPoints':[
            {'x':x, 'y':y, 'id':i} for i,(x,y) in enumerate(points)]})
    touch('touchStart', [(140,400),(240,400)])
    touch('touchMove', [(90,400),(290,400)])
    touch('touchEnd', [])
    assert 197 <= zoom() <= 203, zoom()
    before = p.locator('#viewer img').bounding_box()
    touch('touchStart', [(190,410)])
    touch('touchMove', [(240,410)])
    touch('touchEnd', [])
    assert p.locator('#viewer img').bounding_box()['x'] > before['x']+30
    tap('[data-view=rotate]')
    assert zoom()==100 and 'rotate(90deg)' in p.locator('#viewer img').get_attribute('style')
    back()
    assert p.input_value('#query')=='بوستو T١٠٦٠K'
    assert p.locator('#viewer').count()==0
    tap('.item')
    assert p.locator('article .name').first.inner_text()=='W11'
    back()
    query('BT16HD')
    names = p.locator('.row .name').all_inner_texts()
    assert 'BT-16HD (16K)' in names and 'BT-16HD (8192)' in names
    query('BT101C')
    tap('.item')
    assert p.locator('footer.retailer').count()==1
    assert p.locator('footer:not(.retailer)').count()>=1
    tap('[data-act=compare]')
    assert 'W10' in p.inner_text('.compareSides') and 'W11' in p.inner_text('.compareSides')
    back()
    back()
    query('GS1333')
    tap('.item')
    tap('[data-act=compare]')
    for slot in (0,1):
        control = p.locator('[data-slot="'+str(slot)+'"]')
        idx = control.locator('option:not(:disabled):not(:checked)').first.get_attribute('value')
        control.select_option(idx)
        assert p.locator('.side .name').nth(slot).get_attribute('data-id')==idx
    back()
    back()
    tap('[data-act=mode][data-id=pen]')
    query('بوستو W٠٩')
    viewer('W09')
    assert p.locator('#viewer img').evaluate('img=>img.naturalWidth')>=1400
    tap('[data-view=plus]')
    assert zoom()==150
    tap('[data-view=minus]')
    tap('[data-view=close]')
    assert p.input_value('#query')=='بوستو W٠٩'
    tap('[data-act=nav][data-id=identify]')
    p.select_option('#penBrand','Huion')
    tap('.flags [data-id=three]')
    tap('.flags [data-id=plain]')
    assert set(p.locator('.candidate .name').all_inner_texts())=={'PW600A','PW600L'}
    tap('[data-act=pick]')
    query('PW600L' if 'PW600A' in p.inner_text('.picked') else 'PW600A')
    tap('[data-act=pick]')
    for width in (320,360,393,480,768):
        p.set_viewport_size({'width':width,'height':740})
        fits()
    back()
    back()
    p.select_option('#penBrand','BOSTO')
    query('W09')
    tap('[data-act=pick]')
    query('W10')
    tap('[data-act=pick]')
    query('BT-16HD')
    assert '8192' in p.inner_text('#results') and '16K' in p.inner_text('#results')
    tap('.side .zoom')
    p.locator('#viewer img').evaluate('el=>el.decode()')
    fits()
    back()
    assert p.input_value('#query')=='BT-16HD'
    assert not errors, errors
    print('PASS. Manufacturer and retailer labels, revisions, filters, comparison, thumbnails, pinch, pan, double-tap, rotation and back.')
    browser.close()
