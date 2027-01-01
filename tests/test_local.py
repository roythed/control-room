# Real folder on disk, opened as a file. The folder picker is replaced by a bridge to that folder.
import os,shutil,zipfile,json,base64,subprocess,glob
from playwright.sync_api import sync_playwright
shutil.rmtree('/tmp/L',True);os.makedirs('/tmp/L')
for n in 'ABC':zipfile.ZipFile('Control Room - Browser.zip').extractall('/tmp/L/'+n)

def solve(g):
  # answers from the question object, which the page exposes only when TESTING is set
  q=g.evaluate("(()=>{const q=document.querySelector('#qh').q;return {t:q.t,a:q.a,y:q.y||'',op:q.op,open:!!q.open,p:q.p,b:q.b,it:q.it,s:q.s,q:q.q}})()");None
  if q['t']=='match':
    for l in range(len(q['p'])):g.click(f'[data-l="{l}"]');g.click(f'[data-r="{l}"]')
    g.click('#mck')
  elif q['t']=='bucket':
    for x in q['it']:g.click(f'.bk [data-k="{q["b"].index(x[1])}"]')
  elif q['t']=='spot':g.click(f'.ln2 button >> nth={q["a"]}')
  elif q['t']=='topo':g.click(f'.nd[data-i="{q["a"]}"]')
  elif q['t']=='graph':g.click(f'circle.dot >> nth={q["a"]}')
  elif q['t']=='prio':
    for x in q['s']:
      i=[g.evaluate("t=>{const d=document.createElement('div');return 0}",0)];n=x[0]
      for o in g.locator('.opt').all():
        if o.inner_text().replace('\u2068','').strip()==n.strip():o.click();break
  elif q['open']:g.click('#skip')
  else:g.click(f'.opt >> nth={q["op"].index(q["a"])}')
def fin(g,ch):
  g.evaluate("h=>{location.hash='learn-'+h+'-check'}",ch);g.wait_for_timeout(120)
  while g.locator('.qb').count():solve(g);g.click('#nx')
def notour(g):
  g.wait_for_timeout(700)
  if g.locator('#ts').count():g.click('#ts')
F=lambda n:f'/tmp/L/{n}/Control Room'
BR='''(root)=>{const N=(m)=>{const e=new Error(m);e.name='NotFoundError';return e};
const file=p=>({getFile:async()=>({text:async()=>{const t=await window.fsRead(p);if(t===null)throw N('x');return t}}),createWritable:async()=>{let b='';return{write:async d=>{b=typeof d==='string'?btoa(unescape(encodeURIComponent(d))):btoa(Array.from(d,c=>String.fromCharCode(c)).join(''))},close:async()=>window.fsWrite(p,b)}}});
const dir=p=>({queryPermission:async()=>'granted',requestPermission:async()=>'granted',getDirectoryHandle:async(n,o)=>{if(!(o&&o.create)&&!(await window.fsHas(p+'/'+n)))throw N('d');return dir(p+'/'+n)},getFileHandle:async(n,o)=>{if(!(o&&o.create)&&!(await window.fsHas(p+'/'+n)))throw N('f');return file(p+'/'+n)}});
window.showDirectoryPicker=async()=>dir(root)}'''
def rd(p):
  return open(p,encoding='utf8').read() if os.path.exists(p) else None
def wr(p,b):
  os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'wb').write(base64.b64decode(b))
def dev(b,n):
  c=b.new_context(viewport={'width':1100,'height':800});g=c.new_page();er=[];g.add_init_script('window.TESTING=1');g.er=er
  g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' else None)
  g.expose_function('fsRead',rd);g.expose_function('fsWrite',wr);g.expose_function('fsHas',os.path.exists)
  g.add_init_script('('+BR+')('+json.dumps(F(n))+')');op(g,n);return c,g
def op(g,n):g.goto('file://'+F(n)+'/index.html');g.wait_for_selector('h1',timeout=8000);notour(g)
def go(g,h):g.evaluate("h=>{location.hash=h}",h);g.wait_for_timeout(120)
def login(g,u,p):
  go(g,'home');go(g,'account');g.fill('#us',u);g.fill('#pw',p);g.click('form .btn');g.wait_for_timeout(1500)
DONE="[...document.querySelectorAll('.stops a.done')].length"
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c,g=dev(b,'A')
  fin(g,'pc');go(g,'account');print('choose:',g.inner_text('h1'));g.screenshot(path='/tmp/ch.png')
  g.click('[data-go=new]');g.fill('#us','רועי');g.fill('#pw','study-hard-26');g.fill('#p2','nope-nope-nope');g.click('form .btn');g.wait_for_timeout(200);print('mismatch:',g.inner_text('#err'))
  g.fill('#p2','study-hard-26');g.click('form .btn');g.wait_for_timeout(1500);print('in:',g.inner_text('h1'),g.inner_text('.band p'),'|',g.inner_text('#lst'))
  g.click('#cn');g.wait_for_timeout(700);print('folder:',g.inner_text('#lst'));g.screenshot(path='/tmp/loc.png')
  fin(g,'net');g.wait_for_timeout(1300);raw=rd(F('A')+'/data/progress.css');import re as R;dc=base64.b64decode(R.search('"(.*)"',raw)[1]).decode();print('readable?','"done"' in dc or '"cards"' in dc,len(raw))
  op(g,'A');print('reopen asks login:',g.inner_text('.note')[:40])
  login(g,'רועי','bad-password');print('bad:',g.inner_text('#err'));login(g,'רועי','study-hard-26');go(g,'path');print('after login done',g.evaluate(DONE))
  # move to computer B
  shutil.rmtree(F('B')+'/data');shutil.copytree(F('A')+'/data',F('B')+'/data');c2,g2=dev(b,'B');go(g2,'account');print('B screen:',g2.inner_text('h1'),g2.input_value('#us'));g2.screenshot(path='/tmp/b.png')
  login(g2,'רועי','study-hard-26');go(g2,'path');print('B done',g2.evaluate(DONE));go(g2,'account');g2.click('#cn');g2.wait_for_timeout(500);fin(g2,'osi');g2.wait_for_timeout(1200)
  # A meanwhile progressed too; bring B's data back -> merge
  fin(g,'subnet');g.wait_for_timeout(1200);shutil.copy(F('B')+'/data/progress.css',F('A')+'/data/progress.css');op(g,'A');login(g,'רועי','study-hard-26');go(g,'path');print('merged on A',g.evaluate(DONE))
  # change password, stay signed in
  go(g,'account');g.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)");g.fill('#p1','study-hard-26');g.fill('#cp #p2','another-pass-27');g.click('#pc');g.wait_for_timeout(400);print('needs folder:',g.inner_text('#pe'));g.click('#cn');g.wait_for_timeout(700);g.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)");g.fill('#p1','study-hard-26');g.fill('#cp #p2','another-pass-27');g.click('#pc');g.wait_for_timeout(3500);op(g,'A');login(g,'רועי','study-hard-26');print('old pw:',g.inner_text('#err') if g.locator('#err').count() else 'IN');go(g,'path');go(g,'account')
  g.fill('#us','רועי');g.fill('#pw','another-pass-27');g.check('#st');g.click('form .btn');g.wait_for_timeout(1500);op(g,'A');go(g,'path');print('stay signed in',g.evaluate(DONE),g.evaluate('Local.state'))
  # update: fake version 4 with a visible change
  pk=json.load(open('Control Room - Update.json',encoding='utf8'));import hashlib
  def setf(n,s):pk['files'][n]={'sha256':hashlib.sha256(s.encode()).hexdigest(),'data':base64.b64encode(s.encode()).decode()}
  go(g,'update');g.set_input_files('#uf','Control Room - Update.json');g.wait_for_timeout(500);print('same version:',g.inner_text('#up'))
  s=base64.b64decode(pk['files']['version.js']['data']).decode().replace('version: 41','version: 42');setf('version.js',s);pk['version']=42;pk['notes']=['בדיקה'];json.dump(pk,open('/tmp/uf.json','w'));import sys;sys.path.insert(0,'tests_data');from sign import resign;resign(pk);json.dump(pk,open('/tmp/u4.json','w'));g.set_input_files('#uf','/tmp/uf.json');g.wait_for_timeout(500);print('changed but not re-signed:',g.inner_text('#up'),'offers install',g.locator('#go').count())
  bad=json.loads(json.dumps(pk));bad['files']['app.js']['data']=base64.b64encode(b'alert(1)').decode();json.dump(bad,open('/tmp/ub.json','w'));bad2=json.loads(json.dumps(pk));bad2['files']['../x.js']=bad2['files']['app.js'];json.dump(bad2,open('/tmp/uc.json','w'))
  g.set_input_files('#uf','/tmp/ub.json');g.wait_for_timeout(400);print('tampered:',g.inner_text('#up'));g.set_input_files('#uf','/tmp/uc.json');g.wait_for_timeout(400);print('path:',g.inner_text('#up'))
  open(F('A')+'/config.js','a').write('//mine\n');before=rd(F('A')+'/data/progress.css');g.set_input_files('#uf','/tmp/u4.json');g.wait_for_timeout(500);g.screenshot(path='/tmp/up.png');g.click('#cn') if g.locator('#cn').count() else None;g.click('#go');g.wait_for_timeout(3500)
  print('after update version',g.evaluate('APP.version'),'config kept','//mine' in rd(F('A')+'/config.js'),'done',(go(g,'path'),g.evaluate(DONE))[1])
  print('errors',g.er,g2.er)
  # single file: export/import path
  g3=b.new_context(accept_downloads=True).new_page();g3.er=[];g3.on('pageerror',lambda e:g3.er.append(str(e)));g3.goto('file://'+os.path.abspath('Control Room - Preview.html'));g3.wait_for_selector('h1');g3.evaluate("window.TESTING=1;document.querySelector('dialog.eula9')?.remove()");notour(g3);go(g3,'account');g3.click('[data-go=file]');g3.set_input_files('#fi',F('A')+'/data/progress.css');g3.fill('#us','רועי');g3.fill('#pw','another-pass-27');g3.click('form .btn');g3.wait_for_timeout(1500);go(g3,'path');print('single-file import done',g3.evaluate(DONE),g3.er)
  b.close()
