// Definitions that repeat the second half of a line already translated
const L=require('./lib'),fs=require('fs'),D=L.load();let n=0;const miss=[];
L.transform(fs.readFileSync(L.SITE+'data.js','utf8'),D,'data',k=>miss.push(k));const K=Object.keys(D).filter(k=>k.includes(' – '));
for(const k of new Set(miss)){const h=K.find(x=>x.endsWith(' – '+k)&&D[x].includes(' – '));if(h){const at=h.length-k.length-3,idx=h.slice(0,at).split(' – ').length;const p=D[h].split(' – ');const v=p.slice(idx).join(' – ');if(v){D[k]=v[0].toUpperCase()+v.slice(1);n++}}}
fs.writeFileSync('en.json',JSON.stringify(D));console.log('auto',n)
