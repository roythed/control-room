# Bank sources -> site/bank.js (compressed, so questions and answers are not readable by opening the file).
import json,re,zlib,base64,subprocess,os,glob
os.chdir(os.path.dirname(os.path.abspath(__file__)))
B=[];n={}
for f in ['base','noc','soc','pt']:
  c=None
  for ln,l in enumerate(open(f'bank/{f}.txt',encoding='utf8').read().split('\n'),1):
    if not l.strip(): continue
    if l[0]=='#': c=l[2:].strip();continue
    p=l.split('|');key=lambda k:f"{c}.{k}{n.setdefault((c,k),0)}"
    def nid(k): n[(c,k)]=n.get((c,k),-1)+1;return f'{c}.{k}{n[(c,k)]}'
    if l[0] in '123':
      assert len(p)==5,(f,ln,l);w=p[3].split(';');assert len(w)==3 and p[2] not in w and len(set(w))==3,(f,ln,w)
      B.append({'id':nid('m'),'ch':c,'k':'mc','v':int(p[0]),'q':p[1],'a':p[2],'w':w,'y':p[4]})
    elif l[0] in '+-':
      assert len(p)==3,(f,ln);B.append({'id':nid('t'),'ch':c,'k':'tf','v':1,'q':p[1],'a':l[0]=='+','y':p[2]})
    elif l[0]=='=':
      assert len(p)==4,(f,ln);B.append({'id':nid('c'),'ch':c,'k':'cat','v':1,'q':p[1],'i':p[2].split(';'),'o':p[3].split(';')})
    elif l[0]=='?':
      assert len(p)==5,(f,ln);g=[[x.split(':')[0],x.split(':',1)[1].split(',')] for x in p[2].split(';')]
      B.append({'id':nid('o'),'ch':c,'k':'open','v':int(l[1]),'q':p[1],'g':g,'a':p[3],'n':int(p[4])})
      assert int(p[4])<=len(g)
    else: raise SystemExit((f,ln,l))
# earlier questions, mapped to chapters by order
js=json.loads(subprocess.check_output(['node','-e',"global.window={};require('./legacy_q.js');console.log(JSON.stringify(window.LEGACY))"]))
for i,(ch,v,q,a,w,y,*c) in enumerate(js): B.append({'id':f'{ch}.x{i}','ch':ch,'k':'mc','v':v,'q':q,'a':a,'w':w,'y':y,**({'c':c[0]} if c and c[0] else {})})
# the chapter part that explains a question, where its new wording no longer points there by itself
for b in B: b.update({'si':{'diag.m0':2,'tools.m2':3}[b['id']]} if b['id'] in('diag.m0','tools.m2') else {})
# wording of term questions, with its English kept beside it
EN=json.load(open('i18n/en.json',encoding='utf8'));seen=set()
for l in open('bank/ask.txt',encoding='utf8').read().split('\n'):
  if not l.strip() or l[0]=='#': continue
  p=l.split('|');assert len(p)==4,l;t,h,e,w=p;w=w.split(';');assert len(w)==3 and t not in w and len(set(w))==3 and t not in seen,l;seen.add(t)
  assert not re.search('[א-ת]',e+t+''.join(w)),l;EN[h]=e;B.append({'k':'ask','t':t,'q':h,'w':w})
json.dump(EN,open('i18n/en.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
raw=json.dumps(B,ensure_ascii=False,separators=(',',':')).encode();z=zlib.compress(raw,9)
open('site/bank.js','w').write("window.BANK='"+base64.b64encode(z).decode()+"';\n")
from collections import Counter
print(len(B),Counter(b['k'] for b in B));print(Counter(b.get('ch') for b in B))
