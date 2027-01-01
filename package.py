# Builds the installable ZIP, the update pack and the single-file preview.
import base64,re,zipfile,os,json,hashlib,subprocess
r=lambda f:open('site/'+f,encoding='utf8').read()
APP=json.loads(subprocess.check_output(['node','-e',"global.self={};require('./site/version.js');console.log(JSON.stringify(self.APP))"]))
files=sorted(os.path.relpath(os.path.join(d,f),'site') for d,_,fs in os.walk('site') for f in fs)
z=zipfile.ZipFile('Control Room - Browser.zip','w',zipfile.ZIP_DEFLATED);z.write('README.txt');z.write('README (English).txt');z.write('supabase.sql','server/supabase.sql');z.write('site/manual.pdf','Control Room - Guide (Hebrew).pdf');z.write('site/en/manual.pdf','Control Room - Guide.pdf')
for f in files:z.write('site/'+f,'Control Room/'+f)
z.writestr('Control Room/data/progress.css',':root{--kav:""}\n');z.close()
y=zipfile.ZipFile('Control Room - iPhone.zip','w',zipfile.ZIP_DEFLATED)
for f in files:y.write('site/'+f,'Control Room/'+f)
y.close()
pack={'app':'heder-bakara','version':APP['version'],'date':APP['date'],'notes':APP['notes'],'notesEn':APP['notesEn'],'files':{}}
for f in files:
  if f=='config.js':continue
  b=open('site/'+f,'rb').read();pack['files'][f]={'sha256':hashlib.sha256(b).hexdigest(),'data':base64.b64encode(b).decode()}
signed='\n'.join([pack['app'],str(pack['version'])]+[n+':'+pack['files'][n]['sha256'] for n in sorted(pack['files'])])
pack['sig']=subprocess.check_output(['node','-e',"const c=require('crypto'),fs=require('fs');const k=fs.readFileSync('keys/update_priv.pem');let d=[];process.stdin.on('data',x=>d.push(x));process.stdin.on('end',()=>{const s=c.sign('sha256',Buffer.concat(d),{key:k,dsaEncoding:'ieee-p1363'});process.stdout.write(s.toString('base64'))})"],input=signed.encode()).decode()
json.dump(pack,open('Control Room - Update.json','w',encoding='utf8'),ensure_ascii=False)
h=r('index.html');h=re.sub(r'<meta http-equiv.*?>\n','',h);h=re.sub(r'<link rel="(manifest|icon|apple-touch-icon)".*?>\n','',h);h=h.replace('<script src="vendor/supabase.js"></script>\n','')
uri=lambda c:re.sub(r'url\((?:\.\./)?(vendor/[^)]+)\)',lambda m:'url(data:font/woff2;base64,'+base64.b64encode(open('site/'+m[1],'rb').read()).decode()+')',c)
face=''.join(re.findall(r'@font-face\{[^}]*\}',r('style.css')));bare=lambda f:re.sub(r'@font-face\{[^}]*\}','',r(f))
h=h.replace('<link rel="stylesheet" href="style.css" id="css">','<style>'+uri(face)+'</style><style id="css">'+uri(bare('style.css'))+'</style><style data-f="en" media="not all">'+uri(bare('en/style.css'))+'</style><script>window.SINGLE=true</script>')
esc=lambda s:s.replace('</script','<\\/script').replace('<!--','<\\!--')
ORDER=re.search(r"for \(const f of \[(.+?)\]\)",r('boot.js'))[1].replace("'",'').split(', ');shared=re.search(r"own = \[(.+?)\]",r('boot.js'))[1].replace("'",'').split(', ')
tx=''.join('<script type="text/plain" data-f="'+f+'.js">'+esc(r(f+'.js'))+'</script>\n' for f in ORDER+['en/'+f for f in ORDER if f not in shared] if f!='vendor/supabase')
h=h.replace('<script src="version.js"></script>\n<script src="boot.js"></script>',tx+'<script>'+esc(r('version.js'))+'</script>\n<script>'+esc(r('boot.js'))+'</script>')
assert '<script src' not in h
open('Control Room - Preview.html','w',encoding='utf8').write(h)
print(APP['version'],len(files))
u=open('Control Room - Update.json','rb').read();f=hashlib.sha256(u).hexdigest()[:16].upper();f='-'.join(f[i:i+4] for i in range(0,16,4));open('fingerprint.txt','w').write(f);print('fingerprint',f)
