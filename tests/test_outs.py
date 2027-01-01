# Opens every exercise in both languages, shows every command output, and checks that no arrow covers its text
import subprocess,time,re
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8982','-d','site'],stdout=-3,stderr=-3);time.sleep(1)
OV="""()=>[...document.querySelectorAll('main summary')].filter(s=>s.offsetParent).flatMap(s=>{const c=getComputedStyle(s,'::after');if(c.content==='none'||c.display==='none'||c.position!=='absolute')return [];const b=s.getBoundingClientRect(),w=parseFloat(c.width)+3,l=b.left+parseFloat(c.left)-3,r=l+w+6;const t=b.top+parseFloat(c.top)-3,bt=t+w+6;const W=document.createTreeWalker(s,4);let n;while(n=W.nextNode()){if(!n.textContent.trim())continue;const g=document.createRange();g.selectNodeContents(n);for(const q of g.getClientRects())if(q.left<r&&q.right>l&&q.top<bt&&q.bottom>t)return [s.textContent.trim().slice(0,50)]}return []})"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for lang in('he','en'):
   g=b.new_context(viewport={'width':360,'height':800}).new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)))
   g.add_init_script("window.TESTING=1;localStorage['kav.lang']='%s';localStorage['kav.agreed']='3';localStorage['kav.guest']=JSON.stringify({tour:1})"%lang)
   g.goto('http://localhost:8982/');g.wait_for_timeout(1000);n=0;ov={};bad=[]
   P=g.evaluate("[...Object.keys(OPS).map(k=>'ops-'+k),...DATA.lines.flatMap(l=>l.c.flatMap(c=>['learn-'+c.id,...c.s.map((_,i)=>'learn-'+c.id+'-'+(i+1))])),...VULNS.map(v=>'kb-i-vn_'+v.id),...GUIDES.map(v=>'kb-i-g_'+v.id),'home','path','practice','kb','kb-all','kb-k-guide','account','search','cmds','kb-f-soc-ai']")
   for h in P:
    g.evaluate("location.hash=%r"%h);g.wait_for_timeout(60)
    g.evaluate("document.querySelector('[data-st=all]')?.click()")
    for o in(1,0):
     for x in g.evaluate(OV):ov.setdefault(x,h)
     if o:g.evaluate("document.querySelectorAll('main details').forEach(d=>d.open=!d.open)")
    for x in g.evaluate("[...document.querySelectorAll('.run9')].map(r=>{const o=r.closest('.cx9').querySelector('.ox9');if(o.hidden)r.click();return [r.dataset.c,o.textContent]})"):
     n+=1
     if re.search('No events were found|permissible|not recognized',x[1]):bad.append((h,x[0]))
   print(lang,'pages',len(P),'outputs',n,'contradicting',bad,'covered',len(ov),list(ov.items())[:25],'errors',er[:3])
finally:srv.kill()
