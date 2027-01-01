# Search: relevance, marks, jump to the match, keyboard, mobile and desktop
import subprocess,time,sys
from playwright.sync_api import sync_playwright
L=sys.argv[1] if len(sys.argv)>1 else 'he'
srv=subprocess.Popen(['python3','-m','http.server','8811','-d','site'],stdout=-3,stderr=-3);time.sleep(1)
Q={'he':['מתג','switch','בקר','הצפנה','פורט 443','אין אינטרנט','ipconfig','flushdns','vlan','כתובת mac','SolarWinds','kerbros','דיוג','phishing','מה זה dhcp','דיסק מלא','nmap','הרשאות','זמזום'],
   'en':['switch','מתג','encryption','port 443','no internet','ipconfig','vlan','mac address','kerbros','phishing','disk full','permissions','what is dhcp','zzzz']}[L]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
 for vw,vh in ((360,740),(1280,800)):
  c=b.new_context(viewport={'width':vw,'height':vh},has_touch=vw<500);g=c.new_page();g.on('pageerror',lambda e:E.append(str(e)));g.add_init_script(f"window.TESTING=1;try{{localStorage['kav.lang']='{L}'}}catch{{}}")
  g.goto('http://localhost:8811/');g.wait_for_timeout(1200);g.click('#ts');g.click('#nav a[href="#search"]');g.wait_for_timeout(400);g.screenshot(path=f'/tmp/se-{L}-{vw}-0.png')
  for q in Q:
   t=time.time();g.fill('#sq',q);g.wait_for_timeout(160)
   r=g.evaluate("[document.querySelector('#sc').textContent,[...document.querySelectorAll('.sr9')].slice(0,4).map(a=>a.querySelector('.sr9k').textContent.slice(0,14)+'|'+a.querySelector('b').textContent.slice(0,40)),document.documentElement.scrollWidth>innerWidth+1,document.querySelectorAll('#sr mark').length]")
   if vw>500:print(q,'->',r)
   elif r[2]:print('SIDE',q)
  # every result of three searches lands on a marked, visible match
  bad=0;n=0
  for q in Q[:4]+[Q[6]]:
   g.evaluate("location.hash='search'");g.wait_for_timeout(60);g.fill('#sq',q);g.wait_for_timeout(150);k=min(12,g.locator('.sr9').count())
   for i in range(k):
    a=g.locator('.sr9').nth(i);h=a.get_attribute('href');a.click();g.wait_for_timeout(170)
    if g.locator('dialog.pfd').count():g.click('#px');continue
    if h=='#search':continue
    n+=1;v=g.evaluate("(()=>{const m=document.querySelector('.now9');if(!m)return [0,document.querySelectorAll('mark').length];const r=m.getBoundingClientRect();return [r.height>0&&r.top>=0&&r.bottom<innerHeight,1]})()")
    if not v[0]:bad+=1;print('NOT SHOWN',vw,q,h,v)
    if i==1:g.screenshot(path=f'/tmp/se-{L}-{vw}-land.png')
    g.evaluate("location.hash='search'");g.wait_for_timeout(120)
  print(vw,'landed',n,'bad',bad)
  g.fill('#sq',Q[0]);g.wait_for_timeout(200);g.screenshot(path=f'/tmp/se-{L}-{vw}-1.png')
  g.evaluate("location.hash='home'");g.wait_for_timeout(150);g.keyboard.press('/');g.wait_for_timeout(200);print('slash',g.evaluate("[location.hash,document.activeElement.id]"))
 print('errors',E[:4]);b.close()
srv.kill()
