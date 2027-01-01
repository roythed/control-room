# Same pages as inside the APK, served from its virtual address, with the Java bridge replaced by an equivalent one
import zipfile,re,base64,os,mimetypes
from playwright.sync_api import sync_playwright
src=open('test_local.py',encoding='utf8').read();ns={};exec(src[:src.index("with sync_playwright")],ns);go,fin=ns['go'],ns['fin']
z=zipfile.ZipFile('/tmp/hb.apk');site={n[12:]:z.read(n) for n in z.namelist() if n.startswith('assets/site/')};disk={f'site/{k}'[5:]:open('site/'+k,'rb').read()==v for k,v in site.items()}
print('files in apk',len(site),'identical',all(disk.values()),'missing',[f for d,_,fs in os.walk('site') for f in fs if os.path.relpath(os.path.join(d,f),'site') not in site])
store={};O='https://heder-bakara.invalid/';OK=lambda p:re.fullmatch(r'[\w-][\w.-]*(/[\w-][\w.-]*)?',p)
def serve(r):
  p=r.request.url[len(O):].split('#')[0] or 'index.html';b=store.get(p) if not p.startswith('data/') else None;b=b or site.get(p)
  r.fulfill(status=200 if b else 404,body=b or b'',content_type={'js':'text/javascript','css':'text/css','html':'text/html','png':'image/png','woff2':'font/woff2'}.get(p.split('.')[-1],'application/json'))
def write(p,b):
  if not OK(p) or (p.startswith('data/') and not re.fullmatch(r'data/progress\.(css|js)',p)):return False
  store[p]=base64.b64decode(b);return True
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True);g=c.new_page();er=[];saved=[]
  g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' else None);c.route(O+'**',serve)
  g.expose_function('_w',write);g.expose_function('_s',lambda n,t:saved.append((n,len(t))))
  g.add_init_script("window.TESTING=1;{const m=JSON.parse(sessionStorage._m||'{}');window.HB={read:p=>m[p],write:(p,b)=>{m[p]=new TextDecoder().decode(Uint8Array.from(atob(b),c=>c.charCodeAt(0)));if(p.startsWith('data/'))sessionStorage._m=JSON.stringify(m);window._w(p,b);return true},save:(n,t)=>{window._s(n,t)}}}")
  g.goto(O+'index.html');g.wait_for_selector('h1');ns['notour'](g);fin(g,'pc');go(g,'account');print([x.inner_text().replace('\n',': ') for x in g.locator('.tile').all()][0])
  g.click('[data-go=new]');g.fill('#us','רועי');g.fill('#pw','lamp river stone');g.fill('#p2','lamp river stone');g.click('form .btn');g.wait_for_timeout(2200);print(g.inner_text('#lst'),list(store));g.screenshot(path='/tmp/an1.png')
  g.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)");g.click('#ex');g.wait_for_timeout(300);print('export',saved)
  go(g,'update');g.set_input_files('#uf','/tmp/u7.json');g.wait_for_selector('#go');g.screenshot(path='/tmp/an2.png');g.click('#go');g.wait_for_timeout(3500);print('updated',g.evaluate('APP.version'),len(store));go(g,'account');g.fill('#us','רועי');g.fill('#pw','lamp river stone');g.click('form .btn');g.wait_for_timeout(2000);go(g,'path');print('done',g.evaluate(ns['DONE']),'sw',g.evaluate('navigator.serviceWorker.getRegistrations().then(r=>r.length)'),er)
