"""Build the Pages edition, keeping the Android and offline editions unchanged."""
from pathlib import Path
from tempfile import TemporaryDirectory
import shutil,sys,subprocess,re

root=Path(__file__).resolve().parents[1]
dest=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else root/'_site'
if dest.exists() and any(dest.iterdir()):
    raise SystemExit('Choose an empty output directory')
with TemporaryDirectory() as tmp:
    tmp=Path(tmp)
    for name in ('web','notices','tools'):
        shutil.copytree(root/name,tmp/name)
    subprocess.run([sys.executable,str(tmp/'tools'/'assemble.py')],check=True)
    web=tmp/'web'
    app=tmp/'app/assets'
    index=(app/'index.html').read_text(encoding='utf-8')
    css=(web/'style.css').read_text(encoding='utf-8').replace('@font-face{','@font-face{font-display:swap;')
    index=re.sub(r'<style>.*?</style>',lambda _: '<style>'+css+'</style>',index,count=1,flags=re.S)
    index=index.replace('font-src data:',"font-src 'self' data:")
    index=index.replace('<title>PenLab Match</title>','<title>PenLab Match · توافق الأقلام وأجهزة الرسم</title>\n<meta name="description" content="ابحث عن قلم متوافق مع تابلت الرسم أو قارن الأقلام بالصور. Find compatible pens, identify a stylus and compare models.">')
    assert 'data:font/' not in index and 'fonts/Inter-Regular.otf' in index
    dest.mkdir(parents=True,exist_ok=True)
    (dest/'index.html').write_text(index,encoding='utf-8')
    (dest/'.nojekyll').touch()
    shutil.copytree(web/'fonts',dest/'fonts')
    shutil.copytree(app/'images',dest/'images')
