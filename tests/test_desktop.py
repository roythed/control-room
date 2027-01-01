# Drives the packaged desktop program itself (Linux build, same main.js as Windows and Mac)
import subprocess,time,os,shutil,json
from playwright.sync_api import sync_playwright
src=open('test_local.py',encoding='utf8').read();ns={};exec(src[:src.index("with sync_playwright")],ns);go,fin=ns['go'],ns['fin']
H='/tmp/dkhome';shutil.rmtree(H,True);os.makedirs(H);D="[...document.querySelectorAll('.stops a.done')].length"
def start(home):
  subprocess.run(['pkill','-f','out/Control Room-linux']);time.sleep(1.5)
  pr=subprocess.Popen(['xvfb-run','-a','/tmp/out/Control Room-linux-x64/Control Room','--no-sandbox','--remote-debugging-port=9333','--user-data-dir=/tmp/ud'+os.path.basename(home)],env={**os.environ,'HB_HOME':home},stdout=open('/tmp/dk.log','w'),stderr=subprocess.STDOUT)
  for _ in range(60):
    try:b=p.chromium.connect_over_cdp('http://127.0.0.1:9333');break
    except Exception:time.sleep(.5)
  g=b.contexts[0].pages[0];g.er=[];g.on('pageerror',lambda e:g.er.append(str(e)));g.on('console',lambda m:g.er.append(m.text) if m.type=='error' else None);g.wait_for_selector('h1',state='attached',timeout=30000);g.evaluate('window.TESTING=1');g.wait_for_timeout(400);g.evaluate("(()=>{const d=document.querySelector('dialog.eula9');if(d){d.querySelectorAll('input[type=checkbox]').forEach(x=>{if(!x.checked)x.click()});[...d.querySelectorAll('button')].filter(x=>!x.disabled&&/מסכים|אישור|כניסה|ממשיכים|המשך/.test(x.textContent)).pop()?.click()}})()");g.wait_for_timeout(400);print('agreement accepted',not g.evaluate("!!document.querySelector('dialog.eula9')"));return pr,b,g
def stop(pr,b):
  b.close();subprocess.run(['pkill','-f','out/Control Room-linux']);pr.wait();time.sleep(1)
with sync_playwright() as p:
  shutil.rmtree('/tmp/uddkhome',True);shutil.rmtree('/tmp/uddk2',True)
  pr,b,g=start(H);ns['notour'](g);print(g.url,g.title(),g.evaluate("[isSecureContext,NATIVE.kind,typeof require,typeof process]"))
  g.screenshot(path='/tmp/dk1.png');fin(g,'pc');go(g,'account');print(g.inner_text('h1'),[x.inner_text().split('\n')[0] for x in g.locator('.tile').all()])
  g.click('[data-go=new]');g.fill('#us','רועי');g.fill('#pw','lamp river stone');g.fill('#p2','lamp river stone');g.click('form .btn');g.wait_for_timeout(2500);print(g.inner_text('#lst'));g.screenshot(path='/tmp/dk2.png')
  print('files',[os.path.relpath(os.path.join(a,f),H) for a,_,fs in os.walk(H) for f in fs])
  for x in ['../x','data/../x','/etc/passwd','data/other.css']:print(x,g.evaluate("p=>NATIVE.read(p).then(()=>'READ',e=>'blocked')",x),end='; ')
  print();print('outside nav',g.evaluate("fetch('https://example.com').then(()=>'open',()=>'blocked')"))
  fin(g,'net');g.wait_for_timeout(1500)
  # update from inside the app
  import base64,hashlib
  pk=json.load(open('Control Room - Update.json',encoding='utf8'));s=base64.b64decode(pk['files']['version.js']['data']).decode().replace('version: 40','version: 41').encode();pk['files']['version.js']={'sha256':hashlib.sha256(s).hexdigest(),'data':base64.b64encode(s).decode()};pk['version']=41;import sys;sys.path.insert(0,'tests_data');from sign import resign;resign(pk);json.dump(pk,open('/tmp/u7.json','w'))
  go(g,'update');g.set_input_files('#uf','/tmp/u7.json');g.wait_for_selector('#go');g.click('#go');g.wait_for_timeout(5000);print('updated to',g.evaluate('APP.version'));go(g,'account');g.fill('#us','רועי');g.fill('#pw','lamp river stone');g.click('form .btn');g.wait_for_timeout(2000);go(g,'path');print('done',g.evaluate(D),g.er);stop(pr,b)
  # data folder carried to a clean install on another computer
  os.makedirs('/tmp/dk2',exist_ok=True);shutil.rmtree('/tmp/dk2');shutil.copytree(H+'/data','/tmp/dk2/data');pr,b,g=start('/tmp/dk2');ns['notour'](g);go(g,'account');print('second computer:',g.inner_text('h1'),'version',g.evaluate('APP.version'));g.fill('#us','רועי');g.fill('#pw','lamp river stone');g.click('form .btn');g.wait_for_timeout(2000);go(g,'path');print('done',g.evaluate(D))
  # server settings entered in the app
  go(g,'account');g.click('#o');g.wait_for_timeout(500);g.click('#all');g.click('[data-go=server]');g.fill('#su','https://demo-ref.supabase.co');g.fill('#sk','sb_secret_abcdefghijklmnopqrstu');g.click('form .btn');g.wait_for_timeout(200);print(g.inner_text('#err'));g.fill('#sk','sb_publishable_abcdefghijklmnopqrstu');g.click('form .btn');g.wait_for_timeout(2500);g.evaluate("location.hash='account'");print('server on',g.evaluate('Account.on'),g.er[:2]);stop(pr,b)
