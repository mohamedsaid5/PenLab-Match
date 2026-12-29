"""Build an offline, self-contained Android asset or single-file web edition."""
import shutil, base64, json, pathlib, re, sys, urllib.parse
root=pathlib.Path(__file__).resolve().parents[1]
web=root/'web'
output=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else root/'app/assets/index.html'
embedded=len(sys.argv)>1
catalog=json.loads((web/'catalog.json').read_text(encoding='utf-8'))
def uri(path,mime):
    return 'data:'+mime+';base64,'+base64.b64encode(path.read_bytes()).decode('ascii')
def compact(obj):
    return json.dumps(obj,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
guide=json.loads((web/'guide.json').read_text(encoding='utf-8'))
pictures={}
seen=set()
devices=set()
pens=set()
for entry in catalog:
    brand,device,pen=entry['brand'],entry['device'],entry['pen']
    assert brand and device and pen
    assert (brand,device,pen) not in seen,(brand,device,pen)
    seen.add((brand,device,pen))
    devices.add((brand,device))
    pens.add((brand,pen))
    link=urllib.parse.urlparse(entry['source'])
    assert link.scheme=='https' and link.hostname and not link.username
    assert bool(entry['note'])==bool(entry['noteEn'])
    for which in ('photo','penPhoto'):
        if entry.get(which) is None:
            continue
        key=str(entry[which])
        assert key.isdecimal()
        if key not in pictures:
            rel='images/'+key+'.jpg'
            assert (web/rel).is_file()
            pictures[key]=uri(web/rel,'image/jpeg') if embedded else rel
for exclusion in guide['negative']:
    b,model,pen=exclusion['brand'],exclusion['device'],exclusion['pen']
    assert (b,model,pen) not in seen and (b,model) in devices and (b,pen) in pens
    assert exclusion['source'].startswith('https://')
for view in guide['photos']:
    assert (view['brand'],view['pen']) in pens and view['source'].startswith('https://')
    key=str(view['id'])
    assert key.isdecimal()
    rel='images/'+key+'.jpg'
    assert (web/rel).is_file()
    pictures[key]=uri(web/rel,'image/jpeg') if embedded else rel
if not embedded:
    (output.parent/'images').mkdir(exist_ok=True,parents=True)
    for previous in (output.parent/'images').glob('*.jpg'):
        if previous.stem.isdecimal() and previous.stem not in pictures:
            previous.unlink()
    for rel in pictures.values():
        shutil.copyfile(web/rel,output.parent/rel)
css=(web/'style.css').read_text(encoding='utf-8')
css=re.sub(r'url\(fonts/([\w.-]+)\.(otf|ttf)\)',lambda m:'url('+uri(web/m[0][4:-1],'font/'+m[2])+')',css)
html=(web/'index.html').read_text(encoding='utf-8')
assert all((c['brand'],c['pen']) in pens and c['source'].startswith('https://') and c['ar'] and c['en'] for c in guide['cues'])
assert all((brand,pen) in pens for brand,pairs in guide['pairs'].items() for pair in pairs for pen in pair)
licenses='\n'.join(p.read_text() for p in sorted((root/'notices').glob('*.txt')))
js='\n'.join((web/name).read_text(encoding='utf-8') for name in ('app.js','viewer.js','identify.js','discover.js','compare.js'))
embedded_data='const LICENSES='+compact(licenses)+', GUIDE='+compact(guide)+', DB='+compact(catalog)+', IMAGES='+compact(pictures)+';'
html=html.replace('/*STYLES*/',css).replace('/*DATA*/',embedded_data).replace('/*APP*/',js+'\nrender();')
output.parent.mkdir(exist_ok=True,parents=True)
output.write_text(html,encoding='utf-8')
print(f'{len(devices)} devices, {len(pens)} pens, {len(seen)} pairs, {len(pictures)} pictures, {output.stat().st_size:,} bytes')
