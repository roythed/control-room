# Plays consecutive rounds in the real app and counts repeated questions
import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8971','-d','site'],stdout=-3,stderr=-3);time.sleep(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for kind in ('due','base','pt','ch-ptmap','ch-aisec','ch-reg'):
   g=b.new_context(viewport={'width':412,'height':900}).new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:120]))
   g.add_init_script("window.TESTING=1;localStorage['kav.lang']='he';localStorage['kav.agreed']='3';localStorage['kav.guest']=JSON.stringify({tour:1})")
   g.goto('http://localhost:8971/');g.wait_for_timeout(1000);g.evaluate("location.hash='#practice-%s'"%kind);g.wait_for_timeout(400);R=[]
   for r in range(4):
    ids=[]
    for i in range(14):
     q=g.evaluate("(()=>{const q=document.querySelector('#qh')?.q;return q?(q.id||'gen:'+q.q):null})()")
     if not q:break
     ids.append(q)
     g.evaluate("""()=>{const h=document.querySelector('#qh'),q=h.q,B=h.querySelector('.opts .opt');
       if(h.querySelector('#skip'))h.querySelector('#skip').click();
       else if(q.t==='match'){const l=[...h.querySelectorAll('[data-l]')];l.forEach(x=>{x.click();h.querySelector('[data-r="'+x.dataset.l+'"]').click()});h.querySelector('#mck').click()}
       else if(q.t==='bucket'){for(let k=0;k<30&&!document.querySelector('#nx');k++)h.querySelector('.bk button:not([disabled])')?.click()}
       else if(q.t==='spot')h.querySelector('.ln2 button').click();
       else if(q.t==='graph')h.querySelector('.dot').onclick();
       else if(q.t==='topo')h.querySelector('.nd').onclick();
       else if(q.t==='prio'){for(let k=0;k<60&&!document.querySelector('#nx');k++){const o=[...h.querySelectorAll('.opt:not(.no)')];(o[0]||h.querySelector('.opt'))?.click()}}
       else B?.click()}""");g.wait_for_timeout(60)
     g.evaluate("document.querySelector('#nx')?.click()");g.wait_for_timeout(60)
    R.append(ids);g.evaluate("document.querySelector('#ag')?.click()");g.wait_for_timeout(300)
   print(kind,[len(x) for x in R],'repeats vs previous round:',[len(set(R[i])&set(R[i-1])) for i in range(1,4)],'distinct over 4 rounds:',len(set(sum(R,[]))),er[:2]);g.close()
finally:srv.kill()
