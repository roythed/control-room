# Which part of the chapter explains each question, taken from the Hebrew app, plus checks that English has the same structure
import subprocess,time,json,shutil,sys,re
from playwright.sync_api import sync_playwright
shutil.rmtree('/tmp/secs',1);shutil.copytree('site','/tmp/secs')
X="\nwindow.X9={secs:()=>Object.fromEntries(bank.filter(b=>b.id).map(b=>[b.id,(q=>secOf(q))(b)])),orders:()=>orders.map(o=>o.id),arts:()=>ART.map(a=>[a.id,chap[a.c].s.findIndex(s=>s.t.includes(a.s))]),li:()=>Object.values(chap).flatMap(c=>c.s.map((s,i)=>c.id+i+':'+s.b.map(b=>b[0]+(b[0]==='li'?/^(.{2,48}?) – (.+)$/s.test(b[1])?1:0:'')).join())),ids:()=>bank.map(b=>b.id).sort()};\n"
for f in ('/tmp/secs/app.js','/tmp/secs/en/app.js'):
  t=open(f,encoding='utf8').read();i=t.rindex('}');open(f,'w',encoding='utf8').write(t[:i]+X+t[i:])
srv=subprocess.Popen(['python3','-m','http.server','8813','-d','/tmp/secs'],stdout=-3,stderr=-3);time.sleep(1);R={}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
 for l in ('he','en'):
  g=b.new_context().new_page();g.on('pageerror',lambda e:print(l,'ERR',str(e)[:200]));g.add_init_script(f"localStorage['kav.lang']='{l}'");g.goto('http://localhost:8813/');g.wait_for_timeout(2500)
  R[l]=g.evaluate("({secs:X9.secs(),orders:X9.orders(),arts:X9.arts(),li:X9.li(),ids:X9.ids()})")
srv.kill();json.dump(R['he']['secs'],open('i18n/secs.json','w'));json.dump(R['he']['orders'],open('i18n/orders.json','w'))
h,e=R['he'],R['en'];print('questions',len(h['ids']),h['ids']==e['ids'],[x for x in h['ids'] if x not in e['ids']][:20],[x for x in e['ids'] if x not in h['ids']][:20]);print('orders missing',set(h['orders'])-set(e['orders']),'extra',set(e['orders'])-set(h['orders']))
print('arts',[(a,b) for a,b in zip(h['arts'],e['arts']) if a!=b]);print('lines',[(a,b) for a,b in zip(h['li'],e['li']) if a!=b][:12]);print('secs differ',sum(h['secs'][k]!=e['secs'].get(k) for k in h['secs']))
