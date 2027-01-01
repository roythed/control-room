# Terms, end-of-chapter rule, explanations with pointers, and the Android back button logic
import subprocess,time
from playwright.sync_api import sync_playwright
src=open('test_shift.py',encoding='utf8').read();ns={};exec(src[src.index('def solve'):src.index('def term')],ns);solve=ns['solve']
srv=subprocess.Popen(['python3','-m','http.server','8767','-d','site'],stdout=-3,stderr=-3);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport={'width':390,'height':800});g=c.new_page();er=[];g.add_init_script('window.TESTING=1');g.on('pageerror',lambda e:er.append(str(e)))
  go=lambda h:(g.evaluate("h=>{location.hash=h}",h),g.wait_for_timeout(70));done=lambda i:g.evaluate("i=>!!JSON.parse(localStorage['kav.guest']||'{}').done?.[i]",i)
  g.goto('http://localhost:8767/');g.wait_for_timeout(900);g.click('#ts')
  go('learn-pc-5');g.screenshot(path='/tmp/l1.png',full_page=True);go('learn-pc-6');g.screenshot(path='/tmp/l2.png',full_page=True)
  # wrong on purpose: chapter must stay open
  go('learn-net-check');k=0
  while g.locator('.qb').count():
    q=g.evaluate("(()=>{const q=document.querySelector('#qh').q;return {a:q.a,op:q.op,t:q.t}})()")
    if q.get('op') and k<3:g.click('.opt >> nth=%d'%next(i for i,x in enumerate(q['op']) if x!=q['a']));k+=1
    else:solve(g)
    if k==1:g.wait_for_timeout(200);g.locator('.src summary').first.click();g.screenshot(path='/tmp/l3.png',full_page=True)
    g.click('#nx')
  g.screenshot(path='/tmp/l4.png',full_page=True);print('failed check:',g.inner_text('h1'),'done',done('net'))
  bad=[];n=0
  for i in g.evaluate("DATA.lines.flatMap(l=>l.c.map(c=>c.id))"):
   for r in range(2):
    go('home');go('learn-'+i+'-check');q=0
    while g.locator('.qb').count():
      solve(g);n+=1;q+=1
      if not g.locator('.src').count():bad.append((i,'no pointer'))
      if g.locator('.why b.r').count():bad.append((i,'marked wrong',g.inner_text('.q')))
      if not g.locator('.why .ex').count():bad.append((i,'no explanation',g.inner_text('.q')))
      if g.evaluate("document.documentElement.scrollWidth>innerWidth+1"):bad.append((i,'wide'))
      if n==3:  # pointer lands on the passage
        h=g.get_attribute('.src a','href');
      g.click('#nx')
    if q!=6:bad.append((i,'questions',q))
   if not done(i):bad.append((i,'not completed'))
  print('questions answered',n,'problems',len(bad),bad[:12])
  # back button
  B=lambda:(g.evaluate('onBack()'),g.wait_for_timeout(80),g.evaluate('location.hash'))
  go('home');go('path');go('learn-net');go('learn-net-2');print('back:',[B()[::2] for _ in range(4)]);go('learn-net-check');print('in quiz:',B()[::2],B()[::2])
  for i in ['learn-%s-%d'%(c,k+1) for c,m in g.evaluate("DATA.lines.flatMap(l=>l.c.map(c=>[c.id,c.s.length]))") for k in range(m)]:
    go(i)
    if g.evaluate("document.documentElement.scrollWidth>innerWidth+1"):print('WIDE',i)
  print('errors',er)
finally:srv.kill()
