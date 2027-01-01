# Opens every folder and every article of the knowledge base in both languages and audits it, then writes, edits, finds and deletes an article
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8878','-d','site'],stdout=-3,stderr=-3);time.sleep(1);AU=open('tests/audit.js',encoding='utf8').read()
ok=lambda n,c:print('OK ' if c else 'BAD',n)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
 for L,W in(('he',393),('en',360),('he',1366)):
  g=b.new_context(viewport={'width':W,'height':860},reduced_motion='reduce').new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.add_init_script("window.TESTING=1;localStorage['kav.lang']='%s'"%L);g.goto('http://localhost:8878/');g.wait_for_timeout(1500);g.click('#ts');g.evaluate(AU)
  go=lambda h:(g.evaluate("h=>{location.hash=h}",h),g.wait_for_timeout(25))
  go('kb');g.wait_for_timeout(300);T=g.evaluate("[...new Set([...document.querySelectorAll('main a')].map(a=>a.getAttribute('href')).filter(h=>/^#kb-[fk]-/.test(h)))]");bad={};ids=set();subs=set(T)
  for f in list(T):go(f[1:]);subs|=set(g.evaluate("[...document.querySelectorAll('.kbs a,.kbsub a')].map(a=>a.getAttribute('href'))"))
  for f in subs:
   go(f[1:])
   while g.locator('[data-kn]').count():g.click('[data-kn]')
   ids|=set(g.evaluate("[...document.querySelectorAll('#kl a')].map(a=>a.getAttribute('href'))"))
   for x in g.evaluate('AUDIT()'):bad.setdefault(x,f)
  A=sorted(ids);A=A if W==393 else A[::4];empty=[]
  for h in A:
   go(h[1:])
   if g.evaluate("(document.querySelector('.kbb')?.innerText.trim().length||0)")<12:empty.append(h)
   for x in g.evaluate('AUDIT()'):bad.setdefault(x,h)
  B=[(x[:140],v) for x,v in bad.items() if 'SIDE SCROLL' not in x];print(L,W,'folders',len(subs),'articles',len(ids),'opened',len(A),'empty',empty[:5],'errors',set(er),'findings',len(B));[print('   ',x) for x in B[:14]]
  if W!=1366:
   go('kb-i-d_alert');g.click('.kbfav');g.fill('#kn','בדיקה <b>x</b>');g.click('#kns');g.click('[data-ck="0"]');ok('ticked','1' in g.inner_text('#ckn'))
   go('kb-new');g.fill('#et','מדפסת בקומה 4 <img src=x>');g.fill('#e0','הדפסה לא יוצאת, נורת נייר מהבהבת');g.fill('#e2','1. פותחים מגש\n2. מיישרים את הנייר');go('home');g.go_back();g.wait_for_timeout(300);ok('draft kept after back',g.input_value('#e0')!='');g.click('#ek');g.wait_for_timeout(400);ok('article shown',g.locator('.kbb ol li').count()==2 and g.locator('.kba img').count()==0)
   u=g.evaluate('location.hash');g.reload();g.wait_for_timeout(1500);ok('still there after reload',g.locator('.kbb ol li').count()==2);go('kb-f-my');g.wait_for_timeout(200);ok('my area',g.locator(f'main a[href="{u}"]').count()>0 and g.locator('main a[href="#kb-i-d_alert"]').count()==2)
   go('search');g.fill('#sq','המדפסת לא מדפיסה נורת נייר מהבהבת');g.wait_for_timeout(500);ok('found by a question',u[1:] in (g.get_attribute('.an8 .sr8 a','href') or ''))
   go(u[1:]);g.click('[data-del]');g.click('[data-del]');g.wait_for_timeout(300);ok('deleted',g.locator(f'main a[href="{u}"]').count()==0);print(set(er))
   go('kb-i-r_ports');g.fill('#rq','3389');ok('table filter',g.locator('.kbtb tbody tr:visible').count()==1)
 b.close()
srv.kill()
