"""Offline integration tests for the 1.2.1 checker, wizard, comparison and gallery."""
import json,os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
file=Path(sys.argv[1]) if len(sys.argv)>1 else root/'app/assets/index.html'
db=json.loads((root/'web/catalog.json').read_text())
guide=json.loads((root/'web/guide.json').read_text())
assert len(guide['cues'])==len({(x['brand'],x['pen']) for x in db})
assert len(set((c['brand'],c['pen']) for c in guide['cues']))==len(guide['cues'])
assert all('penPhoto' in r and r['penPhotoSource'].startswith('https://') for r in db)
with sync_playwright() as w:
    b=w.chromium.launch(executable_path=os.getenv('CHROMIUM') or None)
    p=b.new_page(viewport={'width':393,'height':852},has_touch=True,is_mobile=True,offline=True)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') else None)
    p.set_default_timeout(6500)
    # Local navigation reads the entire standalone photo library. Keep UI action timeouts short.
    p.set_default_navigation_timeout(90000)
    p.goto(file.resolve().as_uri())
    p.evaluate('document.fonts.ready')
    def a(act,key=None):
        selector='[data-act="'+act+'"]'+('[data-id="'+key+'"]' if key else '')
        p.locator(selector).first.tap()
        assert not errors,errors
    def q(x):
        p.fill('#query',x)
    def back(n=1):
        for i in range(n):
            assert p.evaluate('window.matchBack()')
    def fits():
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
    def home():
        p.reload()
        p.evaluate('document.fonts.ready')
    assert p.evaluate("""()=>directory.device.every(d=>directory.pen.every(p=>{
        const r=d.links.find(l=>l.item===p);
        const no=GUIDE.negative.some(r=>r.brand===d.brand&&r.brand===p.brand&&r.device===d.name&&r.pen===p.name);
        return verdict(d,p).kind===(r?r.ref.seller?'seller':'listed':no?'no':'unknown');
    }))""")
    def lookup(device,pen,expect):
        a('verify')
        q(device);a('choose')
        q(pen);a('choose')
        assert p.locator('.verdict.'+expect).count()==1,(device,pen,p.inner_text('#main'))
        assert p.locator('.verdict a').count()==(0 if expect=='unknown' else 1)
        a('fresh');back()
        assert p.evaluate("state.view==='find'")
    lookup('T١٠٦٠K','W11','listed')
    lookup('BT101C','W10','seller')
    lookup('T1060K','PH2','unknown')
    lookup('MNP1095','PD04','no')
    lookup('TW610','M5','no')
    lookup('MDP1221','PD51A','listed')
    lookup('PD1161 V2','AP51','listed')
    a('wizard');a('maker','Huion');a('answer','three');a('answer','plain');a('finish')
    assert set(i.strip() for i in p.locator('.candidate .name').all_text_contents()[:2])=={'PW600A','PW600L'}
    a('topTwo');a('addPen');q('PW600S');a('pick')
    a('addPen');q('PW600');a('pick')
    assert len(set(p.locator('.side .name').all_text_contents()))==4
    assert not p.locator('[data-act=addPen]').count()
    a('syncZoom')
    assert p.locator('.syncInner img').count()==4
    p.locator('[data-cmd=plus]').tap()
    assert p.locator('[data-cmd=reset]').inner_text()=='150%'
    assert p.evaluate("Array.from(document.querySelectorAll('.syncInner')).every(i=>i.style.transform.includes('scale(1.5)'))")
    back()
    a('dropPen')
    assert p.locator('.side').count()==3
    a('swap');q('PW550S');a('pick')
    assert 'PW550S' in p.inner_text('.compareSides')
    home()
    a('wizard');a('maker','BOSTO')
    for i in range(5):a('skip')
    p.fill('#length','١٥٨');p.fill('#weight','-3');a('measure')
    assert p.locator('#length').count()
    p.fill('#weight','');a('measure')
    assert set(v.strip() for v in p.locator('.candidate .name').all_text_contents())=={'W09','W10'}
    a('topTwo')
    assert p.locator('.diff').count()
    a('syncZoom')
    assert p.locator('.marker').count()==2
    p.locator('[data-cmd=point]').tap()
    assert p.locator('.marker:visible').count()==0
    back(2);a('restart');back()
    a('mode','pen');q('PH2');a('open')
    a('angle');p.locator('#viewer img').evaluate('e=>e.decode()')
    back();a('compare');a('syncZoom')
    assert p.locator('.marker').count()==2
    back()
    assert p.locator('.side').count()==2
    home()
    q('PD1620');a('open')
    p.locator('.profile .zoom').tap()
    assert p.locator('#viewer img').evaluate('async i=>{await i.decode();return i.naturalWidth}')>=1400
    back(2)
    a('mode','pen')
    for model in ('Pro Pen 3D','PW600S','X3 Pro Roller','X3 Elite Plus','P01D'):
        q(model);a('open');a('compare');a('syncZoom')
        assert p.locator('.marker:visible').count()==2,model
        assert p.locator('.syncFrame img').evaluate_all("""async imgs=>{
            await Promise.all(imgs.map(i=>i.decode()));
            return imgs.every(i=>Math.max(i.naturalWidth,i.naturalHeight)>=1000);
        }"""),model
        back(3)
    for model in ('Hi-uni Digital','U-Pencil 311A'):
        q(model);a('open')
        p.locator('[data-act=angle]').last.tap()
        assert p.locator('#viewer img').evaluate('async i=>{await i.decode();return i.naturalWidth}')>=1500
        back(2)
    for lang in ('ar','en'):
        home()
        if lang=='en':a('settings');a('language');a('theme');back()
        for width,height in [(320,630),(393,852),(768,1024),(844,390)]:
            p.set_viewport_size(dict(width=width,height=height))
            fits();a('wizard');fits();a('maker','XPPen');fits()
            a('answer','two');fits();a('finish');fits();a('topTwo');fits()
            a('syncZoom');fits();back(6)
            a('verify');fits();q('MDP1221');a('choose');fits()
            q('PD51A');a('choose');fits()
            a('fresh');back()
    assert not errors,errors
    print('PASS. All tablet/pen decisions, four verdicts, multi-step identification, gallery, synchronized zoom, four-pen comparison, Arabic and English layouts.')
    b.close()
