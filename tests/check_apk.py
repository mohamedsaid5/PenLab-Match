"""Exercise the signed APK's actual assets under their in-app origin without a network."""
import os,sys,zipfile,json
from pathlib import Path
from playwright.sync_api import sync_playwright

apk=zipfile.ZipFile(sys.argv[1])
assert apk.testzip() is None
files=set(apk.namelist())
assert 'classes.dex' in files and 'AndroidManifest.xml' in files
assert not any(n.endswith(('.keystore','.jks','.p12','.pass')) for n in files)
source=Path(__file__).resolve().parents[1]
for n in files:
    if n.startswith('assets/'):
        assert (source/'app'/n).read_bytes()==apk.read(n)
origin='https://appassets.androidplatform.net/'
seen=set()
failed=[]
def respond(route):
    url=route.request.url
    n='assets/'+url[len(origin):]
    if not url.startswith(origin) or n not in files:
        failed.append(url)
        return route.abort()
    seen.add(n)
    route.fulfill(status=200,content_type='image/jpeg' if n.endswith('.jpg') else 'text/html;charset=utf-8',body=apk.read(n))
with sync_playwright() as w:
    b=w.chromium.launch(executable_path=os.getenv('CHROMIUM') or None)
    page=b.new_page(has_touch=True,is_mobile=True,viewport={'width':412,'height':883})
    page.route('**/*',respond)
    page.on('pageerror',lambda e:failed.append(str(e)))
    page.on('console',lambda e:failed.append(e.text[:100]) if e.type=='error' else None)
    page.goto(origin+'index.html')
    page.set_default_timeout(8000)
    page.evaluate('document.fonts.ready')
    assert page.locator('html').get_attribute('lang')=='ar'
    assert page.evaluate('document.documentElement.scrollWidth===innerWidth')
    page.locator('#query').fill('XP PEN Artist Pro 19')
    page.locator('.item').first.tap()
    assert '19' in page.locator('h1').last.inner_text()
    page.locator('img').first.evaluate('el=>el.decode()')
    assert page.locator('article').count()>=2
    page.locator('article .item').first.tap()
    page.locator('.profile .zoom').tap()
    page.locator('#viewer img').evaluate('el=>el.decode()')
    for _ in range(3):
        assert page.evaluate('window.matchBack()')
    assert page.locator('#query').input_value()=='XP PEN Artist Pro 19'
    assert page.evaluate('window.matchBack()')
    assert not page.evaluate('window.matchBack()')
    assert not failed,failed
    print('PASS. APK assets match the project. In-app origin tested with local interception.',len(seen),'resources loaded.')
    b.close()
