"""Offline WebView UI tests. Requires Python Playwright with Chromium installed."""
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[1]
file=Path(sys.argv[1]) if len(sys.argv)>1 else root/'app/assets/index.html'
with sync_playwright() as w:
    b=w.chromium.launch(executable_path=os.getenv('CHROMIUM') or None)
    p=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,offline=True)
    errors=[]
    p.on('pageerror',lambda x:errors.append(str(x)))
    p.on('console',lambda x:errors.append(x.text[:250]) if x.type=='error' else None)
    p.on('request',lambda r:errors.append(r.url) if r.url.startswith('http') else None)
    p.set_default_timeout(8500)
    # Local navigation reads the entire standalone photo library. Keep UI action timeouts short.
    p.set_default_navigation_timeout(90000)
    p.goto(file.resolve().as_uri())
    p.evaluate("document.fonts.ready")
    assert not errors,errors
    def click(sel):
        p.locator(sel).first.tap()
    def text(sel):
        return p.locator(sel).first.inner_text()
    def query(q):
        p.locator('#query').fill(q)
    def act(name):
        click('[data-act="'+name+'"]')
    def back():
        assert p.evaluate("window.matchBack()")
    assert p.evaluate(r"""()=>{
       const count=[...byId.values()].reduce((n,x)=>n+x.links.length,0);
       return count===DB.length*2 && [...byId.values()].every(x=>
         x.links.length>0 && search(x.type,x.name,x.brand).some(i=>i.id===x.id) &&
         (!x.code||search(x.type,x.code,x.brand).some(i=>i.id===x.id)) &&
         x.links.every(l=>l.item.brand===x.brand && l.item.type!==x.type &&
           l.item.links.some(y=>y.item===x && y.ref===l.ref) &&
           /^https:\/\//.test(l.ref.source)));
    }"""
    ),'Unreachable or asymmetric entry'
    print(p.evaluate("[directory.device.length,directory.pen.length,DB.length,Object.keys(IMAGES).length]"),flush=True)
    assert p.evaluate("""async()=>{
      const list=Object.values(IMAGES);
      for(let i=0;i<list.length;i+=8) {
        await Promise.all(list.slice(i,i+8).map(src=>new Promise((res,rej)=>{
          const img=new Image();img.onload=res;img.onerror=()=>rej('broken photo');img.src=src;
        })));
      }
      return true;
    }""")
    for phrase,expected in [('MD180UH','Artist Pro 19 (Gen 2)'),('G960S','Star G960S'),('G960S+','Star G960S Plus'),('كامفاس ١٣','Kamvas 13'),('CTL-472','One by Wacom Small'),('TW٦١٠','Turing Smart M'),('CD121FH','Artist 12 3rd'),('MNP1095','Magic Note Pad'),('GS1333','Kamvas 13 (Gen 3)')]:
        query(phrase)
        assert text('.name')==expected,(phrase,text('.name'))
    click('.item')
    assert len(p.locator('article').all())==4
    assert 'PW600A' in text('#results')
    assert p.locator('footer a').first.get_attribute('href').startswith('https://')
    act('zoom')
    assert p.locator('#viewer').count()==1
    back()
    assert p.locator('#viewer').count()==0
    act('save')
    back()
    assert p.locator('#query').input_value()=='GS1333'
    query('G960S+')
    click('.item')
    assert text('.name')=='PH2'
    click('.item')
    assert 'Star G960S Plus' in text('#results')
    back()
    back()
    query('X3 Pro Slim')
    act('alternate')
    assert text('.name')=='X3 Pro Slim'
    click('.item')
    query('MD180UH')
    assert text('.name')=='Artist Pro 19 (Gen 2)'
    click('.item')
    assert set(p.locator('.name').all_text_contents())=={'X3 Pro Slim','X3 Pro Roller'}
    back()
    back()
    query('P05')
    click('[data-act=brand][data-id=VEIKK]')
    assert text('.name')=='P05'
    assert text('.brand')=='VEIKK'
    act('sort') if p.locator('[data-act=sort]').count() else None
    query('NoModel-930953845')
    assert p.locator('.empty').count()
    act('reset')
    act('sort')
    act('more')
    assert p.locator('.row').count()>24
    click('[data-act=nav][data-id=saved]')
    assert text('.name')=='Kamvas 13 (Gen 3)'
    click('[data-act=nav][data-id=recent]')
    assert text('.name')=='Artist Pro 19 (Gen 2)'
    act('settings')
    act('language')
    act('theme')
    assert p.locator('.credit').get_attribute('href')=='https://github.com/mohamedsaid5'
    p.reload()
    assert p.locator('html.light[lang=en]').count()==1
    click('[data-act=nav][data-id=saved]')
    assert text('.name')=='Kamvas 13 (Gen 3)'
    act('save')
    assert p.locator('.empty').count()
    click('[data-act=nav][data-id=recent]')
    act('erase')
    act('confirmErase')
    assert p.locator('.empty').count()
    act('find')
    for lang in ['en','ar']:
        if lang=='ar':
            act('settings')
            act('language')
            act('theme')
            back()
        for width,height in [(320,630),(360,740),(412,860),(768,1024),(844,390)]:
            p.set_viewport_size(dict(width=width,height=height))
            for sel in ['[data-act=mode][data-id=device]','.item','.item','[data-act=back]','[data-act=back]','[data-act=mode][data-id=pen]']:
                click(sel)
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(lang,width,height,sel)
    assert not errors,errors
    b.close()
    print('PASS. Offline images, search, bidirectionality, notes, links, bookmarks, history, persistence, themes and responsive UI.')
