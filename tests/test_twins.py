# Opens many rounds of every kind and reports two questions in one round that check the same point
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8972','-d','site'],stdout=-3,stderr=-3);time.sleep(1)
N=int(sys.argv[1]) if len(sys.argv)>1 else 25
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for lang in ('he','en'):
   g=b.new_context(viewport={'width':412,'height':900}).new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:160]))
   g.add_init_script("window.TESTING=1;localStorage['kav.lang']='%s';localStorage['kav.agreed']='3';localStorage['kav.guest']=JSON.stringify({tour:1})"%lang)
   g.goto('http://localhost:8972/');g.wait_for_timeout(1300)
   r=g.evaluate("""async N=>{const out={},wait=()=>new Promise(r=>setTimeout(r,25)),ids=DATA.lines.flatMap(l=>l.c.map(c=>c.id));
    const kinds=[...ids.map(i=>'practice-ch-'+i),...ids.map(i=>'learn-'+i+'-check'),'practice-base','practice-noc','practice-soc','practice-pt','practice-subnet','practice-due','practice-warm',...['all','base','noc','soc','pt'].flatMap(k=>[1,2,3].map(v=>'exam-'+k+'-'+v))];
    let rounds=0,bad={},len={},pat=0;
    for(const k of kinds)for(let i=0;i<(k.startsWith('learn')?8:N);i++){window.lastQ=null;location.hash='#home';await wait();location.hash='#'+k;await wait();
      document.querySelector('[data-fresh]')?.click();await wait();const Q=window.lastQ;if(!Q){(bad[k]??=[]).push('no round');continue}
      rounds++;const t=k.replace(/-(\\w+)$/,'');len[t]=len[t]||new Set();len[t].add(Q.length);
      for(let a=0;a<Q.length;a++)for(let c=a+1;c<Q.length;c++)if(k!=='practice-subnet'?twin9(Q[a],Q[c]):(Q[a].q===Q[c].q))(bad[k]??=new Set()).add([Q[a].k9||Q[a].id,Q[c].k9||Q[c].id].sort().join('+'))}
    return {rounds,bad:Object.fromEntries(Object.entries(bad).map(([k,v])=>[k,[...v]])),len:Object.fromEntries(Object.entries(len).map(([k,v])=>[k,[...v]]))}}""",N)
   print(lang,r['rounds'],'rounds. same point twice:',r['bad'],'lengths',r['len'],'errors',er[:3])
finally:srv.kill()
