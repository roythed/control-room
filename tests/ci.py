# The checks that run on every change. Exits with an error if one of them finds a problem.
import subprocess,sys,glob,re,hashlib,os
bad=[]
def sh(*c,t=900):
  r=subprocess.run(c,capture_output=True,text=True,timeout=t);return r.returncode,r.stdout+r.stderr
def step(name,ok,out=''):
  print(('OK    ' if ok else 'FAIL  ')+name,flush=True)
  if not ok:bad.append(name);print(out[-3000:])
def tree():
  h=hashlib.sha256()
  for p in sorted(glob.glob('site/en/*.js')+glob.glob('site/en/*.css')+glob.glob('site/en/*.html')):h.update(p.encode()+open(p,'rb').read())
  return h.hexdigest()
for f in glob.glob('site/*.js'):
  c,o=sh('node','--check',f)
  if c:step('syntax '+f,False,o)
keys=[p for e in('pem','jks','p12','keystore') for p in glob.glob('**/*.'+e,recursive=True)]+glob.glob('**/key.pass',recursive=True)
keys=[k for k in keys if os.path.getsize(k) and sh('git','ls-files','--error-unmatch',k)[0]==0]
step('no signing keys in the repository',not keys,str(keys))
c,o=sh('node','i18n/list.js');step('every string is translated',c==0 and re.search(r'total 0\b',o) is not None,o)
a=tree();c,o=sh('node','i18n/build.js');step('site/en is up to date',c==0 and a==tree(),o)
c,o=sh('node','tests/test_calc.js');step('generated calculations',c==0 and re.search(r'wrong 0\b',o) is not None,o)
if not os.path.exists('Control Room - Update.json'):print('SKIP  security: no signed update file yet')
else:c,o=sh(sys.executable,'tests/test_sec.py');step('security',c==0 and not re.search(r'^(FAIL|BAD)',o,re.M),o)
c,o=sh(sys.executable,'tests/test_outs.py');step('command outputs and layout',c==0 and o.count('contradicting []')==2 and o.count('covered 0')==2 and o.count('errors []')==2,o)
c,o=sh(sys.executable,'tests/test_twins.py','2');step('no repeated points in a round',c==0 and o.count('errors []')==2 and not re.search(r'\w\+\w+\.[A-Z]?\w',o),o)
c,o=sh(sys.executable,'tests/test_web.py');step('site: language, downloads, daily check, feedback',c==0 and o.count(' OK ')==4 and 'FAIL' not in o and o.count('W.zip True')==2 and o.count('errors []')==2 and 'daily off []' in o and 'Version 99' in o,o)
sys.exit(1 if bad else 0)
