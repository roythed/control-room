# The site as visitors get it: default language, download page with parts, daily check, feedback screen
import http.server,threading,json,hashlib,os,shutil,functools,re,sys
from playwright.sync_api import sync_playwright
W='/tmp/web41';shutil.rmtree(W,True);shutil.copytree('site',W+'/control-room');D=W+'/control-room/downloads/';os.makedirs(D,exist_ok=True)
blob=os.urandom(300000);open(D+'w.01','wb').write(blob[:200000]);open(D+'w.02','wb').write(blob[200000:]);open(D+'a.apk','wb').write(b'x'*99)
import subprocess;V={'version':json.loads(subprocess.check_output(['node','-e',"global.self={};require(process.cwd()+'/site/version.js');console.log(JSON.stringify(self.APP.version))"]))}
json.dump({'version':V['version'],'files':{'windows':{'name':'W.zip','size':300000,'sha256':hashlib.sha256(blob).hexdigest(),'parts':['w.01','w.02']},'android':{'name':'a.apk','size':99,'sha256':'','parts':['a.apk']}}},open(D+'files.json','w'))
json.dump({'version':V['version'],'date':'x','notes':[],'notesEn':[],'form':'11111,22222'},open(D+'version.json','w'))
class H(http.server.SimpleHTTPRequestHandler):
  def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',8141),functools.partial(H,directory=W));threading.Thread(target=s.serve_forever,daemon=True).start();U='http://127.0.0.1:8141/control-room/'
app=open('site/app.js',encoding='utf8').read();f9="https://docs.google.com/forms/d/e/1FAIpQLSabc_-9/viewform?usp=pp_url&entry.123="
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for loc,want in(('he-IL','he'),('en-US','en'),('fr-FR','en'),('ru-RU','en')):
    c=b.new_context(locale=loc);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(U);g.wait_for_timeout(1500);l=g.evaluate("[LANG,document.documentElement.lang,document.documentElement.dir,document.title,document.querySelector('link[rel=manifest]').getAttribute('href')]");print(loc,'OK' if l[0]==want else 'FAIL',l,er);c.close()
  for lang in('he','en'):
    c=b.new_context(locale='he-IL' if lang=='he' else 'en-US',viewport={'width':390,'height':844},accept_downloads=True,service_workers='block');g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:er.append(m.text) if m.type=='error' else None)
    g.add_init_script("localStorage['kav.agreed']='3';localStorage['kav.guest']=JSON.stringify({tour:1})")
    g.goto(U+'#get');g.wait_for_selector('[data-get]');g.wait_for_timeout(400);g.screenshot(path=f'/tmp/get_{lang}.png',full_page=True)
    with g.expect_download() as d:g.click('[data-get=windows]')
    print('download',d.value.suggested_filename,open(d.value.path(),'rb').read()==blob)
    g.evaluate("location.hash='settings'");g.wait_for_timeout(500);g.screenshot(path=f'/tmp/set_{lang}.png',full_page=True);print('feedback entry',g.locator('a[href="#feedback"],[data-go9=feedback]').count())
    g.evaluate("location.hash='feedback'");g.wait_for_selector('#ff');g.wait_for_timeout(1200);g.fill('#ft','בדיקה <b>&x=1');g.screenshot(path=f'/tmp/fb_{lang}.png',full_page=True)
    g.evaluate("window.open=u=>{window.OU=u}");g.click('#ff .btn');o=g.evaluate('OU');import urllib.parse as up;q=up.parse_qs(up.urlparse(o).query);print('feedback',list(q),q)
    w=g.evaluate("document.documentElement.scrollWidth>innerWidth");print(lang,'wide',w,'errors',er);c.close()
  # an installed copy: the daily check, its switch, and the feedback link
  for net in('on','off'):
    c=b.new_context(locale='en-US');g=c.new_page();seen=[];er=[];g.on('pageerror',lambda e:er.append(str(e)))
    g.add_init_script("localStorage['kav.agreed']='3';localStorage['kav.net']='%s';localStorage['kav.guest']=JSON.stringify({tour:1})"%net)
    def ans(r,q):seen.append([q.url,{k:v for k,v in q.headers.items() if k in('referer','cookie','authorization')}]);r.fulfill(json={'version':99,'date':'x','notes':['n'],'notesEn':['n'],'form':'11111,22222'},headers={'access-control-allow-origin':'*'})
    g.route('https://roythed.github.io/**',ans);g.goto('file://'+os.path.abspath('site/index.html'));g.wait_for_timeout(6000)
    print('daily',net,seen,g.evaluate("[document.querySelector('#toast').textContent,localStorage['kav.form']]"),er);c.close()
  b.close()
