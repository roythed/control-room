# Attacks on the app itself: injected markup everywhere text is stored, broken addresses, slow patterns, forged files, plain text left behind, and calls to the outside
import subprocess,time,json,base64,hashlib
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8879','-d','site'],stdout=-3,stderr=-3);time.sleep(1);U='http://localhost:8879/'
X='"><img src=x onerror=window.__x=1><svg onload=window.__x=2><script>window.__x=3</script>\'`${window.__x=4}'
ok=lambda n,c,d='':print('OK ' if c else 'BAD',n,d)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
 for L in('he','en'):
  c=b.new_context();g=c.new_page();er=[];net=set();csp=[];g.on('pageerror',lambda e:er.append((e.stack or str(e))[:330]));g.on('request',lambda r:net.add(r.url.split('/')[2] if '//' in r.url else r.url[:20]));g.on('console',lambda m:csp.append(m.text[:140]) if 'Content Security' in m.text else 0)
  now=int(time.time()*1000);ev={'done':{'pc':now,'__proto__':5,X:1},'cards':{X:[1,2,3]},'exams':{},'tour':1,'log':[[now,X]],'me':{'n':X,'img':'javascript:alert(1)'},'next':{'at':now,'ch':X,'note':X},'hist':[[now,X,50]],'kb':{'fav':{X:1,'d_alert':1},'note':{'d_alert':[now,X]},'doc':{'abc':{'k':'free','t':X,'f':X,'b':[X],'l':[X],'s':1,'at':now},'def':{'k':'kcs','t':X,'f':'noc-inc','b':[X,X,'1. '+X,'- `'+X+'`'],'l':[X,'a'],'at':now},'constructor':{'k':'free','t':'t','f':'noc-inc','b':['x'],'l':[],'at':now}},'seen':[[X,now]]}}
  g.add_init_script("window.TESTING=1;if(!localStorage['kav.guest']){localStorage['kav.lang']='%s';localStorage['kav.guest']=%s}"%(L,json.dumps(json.dumps(ev))));g.goto(U);g.wait_for_timeout(1600)
  if g.locator('#ts').count():g.click('#ts')
  go=lambda h:(g.evaluate("h=>{location.hash=h}",h),g.wait_for_timeout(120))
  R=['home','profile','shift','crew','trophies','exam','kb','kb-f-my','kb-f-noc-inc','kb-i-u_def','kb-i-u_abc','kb-edit-def','kb-i-d_alert','kb-l-'+X.replace('%',''),'search','account','settings']
  dirty=[]
  for h in R:
   go(h);n=g.evaluate("document.querySelectorAll('img[src=x],[onerror],[onload],main script').length");
   if n or g.evaluate('window.__x!==undefined'):dirty.append(h)
  go('search')
  for q in (X,X+' '+X+'?','a'*9000,'- '*4000,'-a.'*3000,'א'*9000):
   t=time.time();g.fill('#sq',q);g.wait_for_timeout(200);d=time.time()-t
   if d>2.5:print('SLOW search',round(d,1),q[:12])
  if g.evaluate("document.querySelectorAll('img[src=x]').length||window.__x"):dirty.append('query')
  ok(L+' no injected markup ran or was added',not dirty,dirty)
  n0=len(er)
  for h in ['%','%E0%A4%A','__proto__','constructor','learn-constructor','learn-__proto__-1','learn-pc-999','learn-pc--1','kb-f-constructor','kb-f-__proto__','kb-k-constructor','kb-i-constructor','kb-i-%','kb-edit-__proto__','lab-constructor','inv-x','talk-__proto__','case-zz','exam-zz-9','exam-base-99','order-','sim-constructor','flow-__proto__','art-','system-constructor','shell-zz','practice-__proto__','practice-ch-constructor','ops-constructor','ops-__proto__','practice-zz']:
   go(h)
   if not g.evaluate("document.querySelector('main').innerText.trim().length"):print('EMPTY',h)
   if len(er)>n0:print('ERROR',h,er[-1]);n0=len(er)
  ok(L+' polluted prototype',not g.evaluate("({}).k||({}).t||({}).done"))
  go('kb-new');g.fill('#et','t');
  for q in ('a-'*3990,'1.'*3990,'`'*7900,'-- '*2600,'a '*3990):
   g.fill('#e0',q);t=time.time();g.click('#ek');g.wait_for_timeout(100);g.wait_for_selector('.kba,#ek');d=time.time()-t
   if d>2:print('SLOW article',round(d,1),q[:8])
   go('kb-new');g.fill('#et','t')
  ok(L+' network only to itself',net<={'localhost:8879','data:image/svg+xml;base','data:'} or all('localhost' in x or x.startswith('data:') for x in net),net);print('  csp reports',set(csp),'errors',set(er))
  c.close()
 # forged update files
 g=b.new_page();g.goto(U);g.wait_for_timeout(1500);pk=json.load(open('Control Room - Update.json',encoding='utf8'));rd=lambda o:g.evaluate("async t=>{try{const r=await Update.read(t);return 'read '+r.version}catch(e){return 'refused'}}",o if isinstance(o,str) else json.dumps(o))
 f=lambda s:{'sha256':hashlib.sha256(s).hexdigest(),'data':base64.b64encode(s).decode()}
 ok('real update',rd(pk).startswith('read'))
 for n in ('../x.js','data/progress.css','config.js','a/../../x','/etc/x','C:\\x.js','a//b','.w'):
  k=dict(pk,files={**pk['files'],n:f(b'x')});ok('update with '+n,rd(k)=='refused')
 k=json.loads(json.dumps(pk));k['files']['app.js']['data']=f(b'evil')['data'];ok('changed file',rd(k)=='refused');ok('garbage',rd('{')=='refused' and rd('null')=='refused' and rd({'app':'x'})=='refused')
 # profile: nothing readable stays outside the encrypted file, and any change to it is noticed
 r=g.evaluate("""async()=>{const S='SECRETWORD77';await Local.create('roy','lamp river stone',{done:{},kb:{doc:{a:{t:S}}}},false);await Local.save({done:{},kb:{doc:{a:{t:S}}}});await new Promise(r=>setTimeout(r,900));const all=JSON.stringify(localStorage);const v=JSON.parse(localStorage['kav.vaults'])[0];return[all.includes(S),v.rounds,Object.keys(v)]}""");ok('nothing readable in storage',not r[0],r[1:])
 r=g.evaluate("""async()=>{const v=JSON.parse(localStorage['kav.vaults'])[0],un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),e=s=>new TextEncoder().encode(s);const k=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:un(v.salt),iterations:v.rounds},await crypto.subtle.importKey('raw',e('lamp river stone'),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['decrypt']);const t=async w=>{try{await crypto.subtle.decrypt({name:'AES-GCM',iv:un(w.iv),additionalData:e(JSON.stringify([2,w.id,w.user,w.salt,w.rounds,w.k?1:0]))},k,un(w.ct));return 1}catch{return 0}};const f=atob(v.ct);return[await t(v),await t({...v,user:'eve'}),await t({...v,id:'z'}),await t({...v,ct:btoa(String.fromCharCode(f.charCodeAt(0)^1)+f.slice(1))})]}""");ok('changed profile file is refused',r==[1,0,0,0],r)
 b.close()
srv.kill()
