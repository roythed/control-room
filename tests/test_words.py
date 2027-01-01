# Wording: no question may contain its own answer, a translation of it or a word from the same root (unless the other answers have it too)
import subprocess,time,json,re
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8890','-d','site'],stdout=-3,stderr=-3);time.sleep(1);O={}
src=open('site/app.js',encoding='utf8').read()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
 for L in('he','en'):
  g=b.new_context().new_page();g.add_init_script("window.TESTING=1;localStorage['kav.lang']='%s'"%L)
  def h(r):
   x=r.fetch();r.fulfill(response=x,body=x.text().replace("window.onBack = ","window.DUMPB = () => ({bank: bank.map(b=>({...b, w: typeof b.w === 'function' ? [...new Set([...b.w(),...b.w(),...b.w(),...b.w()])] : b.w}))}); window.onBack = ",1))
  g.route('**/app.js',h);g.goto('http://localhost:8890/');g.wait_for_timeout(1800)
  O[L]=g.evaluate("""()=>{const o={};o.bank=DUMPB().bank;o.ops=Object.entries(OPS).flatMap(([k,v])=>v.q.map(q=>({ch:k,q})));o.gen=Object.entries(GEN).flatMap(([k,f])=>f.map(x=>{const s={};for(let i=0;i<30;i++){const r=x();s[r[0]+'|'+(x.rows?r[1]:'')]=r}return{ch:k,rows:!!x.rows,s:Object.values(s).slice(0,x.rows?40:2)}}));o.play=DATA.lines.flatMap(l=>l.c.flatMap(c=>(PLAY(c.id)||[]).map(f=>{const q=f();return{ch:c.id,t:q.t,q}})));return o}""")
 b.close()
srv.kill()
A=json.loads(subprocess.run(['node','-e','''global.window={};for(const f of ["data","terms"])require(process.cwd()+"/site/"+f+".js");const m={};const a=(k,v)=>{if(v)(m[k.toLowerCase()]||=[]).push(v)};for(const l of DATA.lines)for(const c of l.c)for(const s of c.s)for(const b of s.b)if(b[0]=="voc")for(const v of b[1])a(v[0],v[1]);for(const p of PROF){p[2].forEach(x=>a(p[0],x));}for(const g of GLOSS)g[1].split(",").forEach(x=>a(x.trim(),g[0]));console.log(JSON.stringify(m))'''.replace('DATA.','window.DATA.').replace('of PROF','of window.PROF').replace('of GLOSS','of window.GLOSS')],capture_output=True,text=True).stdout)
FIN=str.maketrans('ךםןףץ','כמנפצ');SW=set('the a an of to in on for and or with by is are at as it its from של את על לא או עם אל כל זה לפי יש אין אחד אחת'.split())
def st(w):
  w=w.lower().translate(FIN)
  if re.match('[א-ת]',w):
    if len(w)>4:w=re.sub('(ימ|ות|יות|ית|ה|ת|י)$','',w)
    return w
  return re.sub(r'(ization|isation|ation|ition|tion|sion|ment|ness|ing|ity|ies|ied|ed|es|s|e|y|al|ive|or|er|ance|ence|able)$','',w) if len(w)>4 else w
def toks(s):
  r=set()
  for w in re.findall(r"[A-Za-z0-9]+|[א-ת]+",s):
    if w.lower() in SW:continue
    r.add(st(w))
    if re.match('[א-ת]',w):
      for k in (1,2,3):
        if re.match('^[והבכלמש]{%d}'%k,w) and len(w)-k>2:r.add(st(w[k:]))
  return {x for x in r if len(x)>1 or x.isdigit()}
OK={'he':set("""Reconnaissance|Password Spraying|Credential Stuffing|XSS|CSRF|SSRF|IDOR|Mimikatz|Secure SDLC|SAST|Code Review|Kerberoasting|Pass-the-Hash|CWE|Static IP|Loopback|5-tuple|Lease|Host key|CSR|Revocation|Known good|INFORM|Community string|RCA|Host isolation|Patient zero|Blocklist|Return-Path|BEC|Interactive logon|Network logon|Remote interactive|Egress traffic|Engagement|SCA|Active-Passive|Clock skew|Routing table|Inter-VLAN routing|Log rotation""".split('|')),'en':set("Attack vector|Pass-the-Hash|Kerberoasting|CWE|Reconnaissance|Password Spraying|Credential Stuffing|XSS|CSRF|SSRF|IDOR|Mimikatz|Secure SDLC|SAST|Code Review|Request timed out|Tiered Administration|5-tuple|Service ticket|Routing table|Log rotation".split('|'))} # read by a person: the shared word does not point at the answer
OKID=set('threat.m3 tcp.m5 tools.m2 ptinfra.m1 ptinfra.m5 ptinfra.m6 glossary.m4 pttools.m5 pttools.m6 route.m3 inc.m1 e6005 h503_Service_Unavailable h502_Bad_Gateway mon.m4 mon.m5 inc.m3 ir.m3 ir.m4 ioc.m2 win.m3 ad.m3 ptwork.m6 ptmap.m3 ptreport.m2 net.m5 subnet.m2 crypto.m5 noc.m4 inc.m4 products.x24 noc.x45 principles.m5'.split());n=0
for L in('he','en'):
  B=O[L]['bank'];assert len(B)>=900,len(B)
  for x in B:
    if x.get('t') in('open','tf','cat'):continue
    q=re.sub('^[^:]{5,45}: ','',x['q']) if x['k']=='term' else x['q'];a=str(x['a']);assert a not in x['w'],x['id']
    al=[a]+(A.get(a.lower(),[]) if x['k']=='term' and L=='he' else []);qt=toks(q);wt=[toks(w) for w in x['w']]
    hit={t for z in al for t in toks(z) if any(t==u or (len(t)>3 and len(u)>3 and (u.startswith(t) or t.startswith(u))) for u in qt) and not any(t in w for w in wt)}
    if hit and a not in OK[L] and x['id'].replace(' ','_') not in OKID:n+=1;print(L,x['id'],'|',a,'|',q[:170],'|',','.join(hit))
print('questions that give the answer away:',n)
