// Finding an answer to a question written in everyday words. Works on the device, from the material of the app only.
// Each line: how people say it in Hebrew | in English | the professional words behind it
window.LEXI = `
לא נפתח,לא עולה,לא נטען,לא עובד לי האתר,האתר לא עובד,אתר למטה|does not open,doesnt open,wont open,will not load,not loading,site is down,website is down|אתר http https dns פורט 443 שירות website port service
אין אינטרנט,אין חיבור,אין רשת,מנותק,התנתק,אין תקשורת,נפל האינטרנט|no internet,no connection,offline,disconnected,lost connection|אינטרנט שער gateway dhcp ping כבל internet cable noinet
איטי,איטית,איטיות,זוחל,נתקע,נתקעת,לוקח שעות,כבד|slow,laggy,lagging,sluggish,takes forever,freezes,hangs|איטי השהיה latency עומס cpu זיכרון איבוד חבילות slow load memory packet loss
מקוטע,מקוטעת,נקטעת,נקטעות,קופא באמצע,רובוטי,הקול נחתך|choppy,breaks up,robotic voice,cuts out,stutters|jitter ריצוד איבוד חבילות packet loss השהיה שיחות calls
מחשב מת,לא נדלק,כבוי,מכובה|dead,wont turn on,powered off,switched off|חשמל כבל שכבה 1 power cable layer
מתרסק,קורס,נופל כל הזמן,נופל שוב,עולה ונופל|crashes,keeps crashing,keeps failing,goes down again,restarts itself|שירות לוג systemctl crash service log root cause problem
נגמר המקום,אין מקום,מלא הדיסק,דיסק מלא|out of space,no space,disk is full,ran out of space|דיסק df du disk logs rotation
נעול,ננעל,ננעלתי,לא נותן להיכנס,לא מצליח להתחבר,לא מצליח להיכנס|locked out,cant log in,cannot log in,cant sign in,wont let me in|נעילה חשבון account lockout 4740 סיסמה password login
שכחתי סיסמה,איפוס סיסמה|forgot password,reset password|סיסמה password account
מנסים לנחש סיסמה,ניחוש סיסמאות,הרבה סיסמאות,ניסיונות כניסה,ניסיונות התחברות,נכשל שוב ושוב|guessing passwords,many failed logins,failed sign ins,repeated failed attempts,trying passwords|brute force 4625 כישלונות failed ssh password spraying
פרצו,פרץ,נפרץ,האקר,נגנב החשבון,גנבו לי,מישהו נכנס,מישהו אחר התחבר|hacked,broken into,compromised,stolen account,someone logged in,someone else signed in|חשבון שנפרץ compromised account 4624 תגובה response credential
מייל מוזר,מייל חשוד,מייל מזויף,הודעה חשודה,קישור חשוד,לחצתי על קישור,מתחזה,התחזות|strange email,suspicious email,fake email,clicked a link,suspicious link,pretending to be|פישינג phishing spf dkim dmarc כותרות headers social
וירוס,נדבק,נגוע,תוכנה זדונית|virus,infected,malicious software|נוזקה malware edr בידוד isolation
קבצים ננעלו,דורשים כופר,הצפינו לי|files are locked,ransom,encrypted my files|כופרה ransomware גיבוי backup isolation
מדברים אחד עם השני,איך מחשבים מדברים,מתקשרים ביניהם|talk to each other,computers communicate|פרוטוקול protocol רשת network osi tcp
כתובת של אתר,שם של אתר,מתרגם שם,להפוך שם לכתובת,מוצא את האתר|turn a name into an address,find the address of a site,translate names,website name|dns תרגום שמות nslookup resolver
מאיפה מגיעה הכתובת,מי נותן כתובת,מקבל כתובת לבד,מחלק כתובות,כתובת אוטומטית|who gives addresses,gets an address automatically,hands out addresses,assigns addresses|dhcp lease dora
איזה מכשיר,למי שייכת הכתובת,כתובת פיזית|physical address,which device has|mac arp
לאן ללכת,איזו דרך,איפה זה נעצר,איפה נתקע בדרך,באיזה מסלול|which path,where does it stop,which route,along the way|tracert traceroute ניתוב routing hop
להפריד בין מחלקות,לחלק את הרשת,להפריד מצלמות,רשתות נפרדות באותו מתג|separate departments,split the network,separate networks on one switch|vlan trunk segmentation
כתובת אחת לכל הבית,כמה מחשבים בכתובת אחת,כתובת אחת לכולם|one address for the whole home,share one address,many devices one address|nat pat
להתחבר מהבית,עבודה מהבית,גישה מרחוק לעבודה,להתחבר לעבודה|work from home,connect from home,remote access to work|vpn rdp mfa
להתחבר לשרת,להיכנס לשרת מרחוק,לשלוט במחשב מרחוק|connect to a server,control a computer remotely,log into a server|ssh rdp
מי מאזין,מה פתוח,אילו פורטים פתוחים,דלת פתוחה|what is listening,which ports are open,open door|netstat ss פורט port listening
חסום,חוסם,נחסם,לא מגיע תשובה,לא מחזיר תשובה|blocked,blocking,no answer,gets no reply|חומת אש firewall timeout filtered drop
מישהו מסרב,דחה את החיבור|refuses,rejected the connection|connection refused rst פורט סגור closed port
מנעול בדפדפן,האתר לא בטוח,לא מאובטח,אזהרת אבטחה בדפדפן,חיבור לא פרטי|padlock,not secure,browser warning,connection is not private|תעודה certificate tls https expired
להסתיר מידע,לנעול מידע,שאף אחד לא יקרא|hide data,so nobody can read,keep data secret|הצפנה encryption aes
קובץ השתנה,לוודא שהקובץ לא שונה,טביעת אצבע של קובץ|file was changed,make sure a file was not changed,fingerprint of a file|hash sha-256 integrity
איך שומרים סיסמאות|how are passwords stored,store passwords|hash salt bcrypt סיסמאות passwords
רק מה שצריך,יותר מדי הרשאות,למי מותר,מי רשאי|only what is needed,too many permissions,who is allowed|least privilege הרשאות rbac authorization
קוד מהטלפון,אימות נוסף,קוד נוסף,שני שלבים|code from the phone,second step,extra code|mfa אימות דו-שלבי factor authentication
הרבה התראות,מוצף בהתראות,מתעלמים מהתראות,יותר מדי התראות|too many alerts,flooded with alerts,ignore alerts|alert fatigue threshold deduplication tuning כוונון
מתי להתריע,איפה לשים את הגבול|when to alert,where to set the limit|threshold סף baseline hysteresis
למי מעבירים,למי להעביר,למי לפנות,מתי להעיר,להעביר הלאה|who do i pass,who to contact,wake someone,pass it on|הסלמה escalation כונן on-call
מה עושים קודם,במה מתחילים,מאיפה מתחילים,מה דחוף יותר|what first,where to start,which is more urgent,what to handle first|triage priority סדר בדיקות severity
סוף משמרת,להחליף משמרת,מחליף אותי,העברת מקל|end of shift,next shift,replaces me|handover העברת משמרת shift
לכתוב בקריאה,איך מתעדים,מה לרשום|write in the ticket,how to document,what to write down|ticket תיעוד documentation
לעדכן את המנהל,לעדכן משתמשים,מה אומרים ללקוח|update the manager,update users,tell the customer|תקשורת בזמן תקלה communication update
למה זה קורה שוב,שלא יחזור,חוזר על עצמו|why it happens again,keep it from happening,comes back|problem root cause rca סיבת השורש
כמה זמן לקח,כמה מהר,זמן טיפול|how long it took,how fast,time to fix|mttr mtta sla
כמה מידע נאבד,לשחזר,לחזור לעבודה אחרי|how much data is lost,restore,get back to work after|rpo rto גיבוי backup recovery
כמה שרתים על מחשב אחד,שרת בתוך שרת|several servers on one computer,server inside a server|וירטואליזציה vm hypervisor esxi
להעביר שרת בלי לכבות|move a server without downtime|vmotion live migration
צילום מצב,לחזור למצב קודם|go back to a previous state|snapshot
מי נכנס למחשב,מי התחבר,מתי התחברו|who logged in,who signed in to,when did they log in|4624 logon event viewer
מי מחק,מי שינה|who deleted,who changed|audit log לוג event
לחפש בלוגים,לחפש בהרבה לוגים,למצוא שורה|search the logs,find a line in|siem elastic grep query שאילתה
מה קורה עכשיו בלוג,לראות לוג בזמן אמת|watch a log live,follow a log|tail journalctl
כל המשתמשים במקום אחד,לנהל את כל המחשבים|all users in one place,manage all computers|active directory domain gpo
להיכנס פעם אחת להכול|sign in once for everything|sso kerberos
מתקדם ברשת,עובר ממחשב למחשב,קופץ בין מחשבים|moves between computers,spreads inside the network|lateral movement
מתקשר החוצה,פונה כל דקה,פונה לכתובת קבועה|calls out,contacts the same address,every minute|beaconing c2 command and control
מוציאים מידע,גונבים מידע,כמות חריגה יוצאת|stealing data,data leaving,large amount going out|exfiltration egress
להקליד קוד בשדה,שדה חיפוש שבור,קלט זדוני,גרש בשדה|typing code in a field,malicious input,quote in a field|sql injection xss input validation
לראות חשבונית של מישהו אחר,לשנות מספר בכתובת|see another persons invoice,change the number in the address|idor הרשאה access control
מותר לתקוף,מותר לפרוץ,חוקי לבדוק,אישור לבדוק|allowed to hack,allowed to attack,legal to test,permission to test|אישור היקף scope authorization roe pentest
כמה חמור,ציון חומרה|how severe,severity score|cvss severity חומרה
השעון לא נכון,שעה לא נכונה|wrong clock,wrong time|ntp clock skew kerberos
לסנן כתובות,רשימה שחורה,לחסום כתובת|block an address,blacklist|blocklist firewall ioc
כתובת חשודה,לבדוק כתובת,האם הכתובת מסוכנת|suspicious address,check an address,is this address dangerous|ioc reputation virustotal asn
כמה מחשבים נכנסים,כמה כתובות יש|how many devices fit,how many addresses|cidr subnet hosts prefix
מהירות הורדה,למה ההורדה לא מהירה|download speed|סיביות בייטים bandwidth mbps bits
כבל פגום,שגיאות בכבל|bad cable,cable errors|crc errors interface duplex
המסך אדום,הכול אדום,הכול נופל ביחד|screen is red,everything is red,everything fails together|תקלה רחבה root cause major incident dependency
קבצים,ננעלו קבצים,מבקשים כסף,מבקשים כופר|files locked,want money,pay money|כופרה ransomware גיבוי backup
לסרוק אתר של מישהו,לסרוק של אחר,לפרוץ חוקי,בלי אישור,מותר לסרוק|scan someone,scan another,someone elses site,without permission|אישור היקף scope authorization roe חוקי legal
מה תוקע בדרך,תוקע את הדרך,איפה נעצר,איפה זה נתקע|where it gets stuck,stuck along the way|tracert traceroute pathping hop ניתוב
פינג אבל השירות,מגיב לפינג,עונה לפינג,יש פינג|answers ping,responds to ping,ping works|ping שירות פורט service port מאזין
בלי לכבות,להעביר שרת,מעבירים שרת,בזמן שהוא עובד|without turning it off,without shutting,while it runs,move a server|vmotion live migration vm
לא שונה,לא השתנה,השתנה בדרך,קובץ שונה|was not changed,has changed,was modified,not altered|hash sha-256 digest integrity שלמות
כתובת אחת,יוצא לאינטרנט עם,כל הבית|one address,whole house,whole home|nat pat כתובות פרטיות private
לאותה כתובת,כל דקה,כל כמה דקות,בקצב קבוע|same address every,every minute,every few minutes,regular interval|beaconing c2 interval
כתובת ip שלי,הכתובת שלי,ההגדרות של הרשת|my ip,my address,my network settings|ipconfig ip addr
פורט פתוח בשרת,לבדוק פורט,פורט פתוח מרחוק|check a port,port is open,test a port|test-netconnection nc פורט port
להעיר,באמצע הלילה,את הכונן|wake,middle of the night,on call person|הסלמה escalation on-call
וידאו,זום,טימס,שיחות וידאו|zoom,teams,video call|jitter השהיה איבוד חבילות latency packet loss שיחות calls
שכבה,שכבות,המודל|layer,layers|osi model שכבות layers
למנוע הזרקה,להזריק|prevent injection|parameterized prepared statement קלט input
זמן יש לנו,כמה זמן מותר,זמן לתקן,תוך כמה זמן|how long we have,time to fix,time do we have|sla severity חומרה response time
עובר בין מחשבים,עבר למחשב אחר|moving between machines,moves to another computer|lateral movement
סניף שלם,סניף נפל,האתר מנותק,סניף מנותק|whole branch,branch went down,site is disconnected|סניף אתר מנותק branch site provider ספק route
אחרי שדרוג,אחרי עדכון,אחרי שינוי,מאז העדכון|after an upgrade,after an update,after a change,since the update|שינוי change rollback חזרה לאחור
שירותים רצים,מה רץ|services are running,what is running|systemctl ps services שירותים תהליכים
`.trim();
window.ASKX = SEARCH => {
  const {fold, words, one, STOP2} = SEARCH.kit; let V = null, PS = null, LX = null; const GEN = new Set('בודקים לבדוק בודק בדיקה לבדיקה עובד עובדת עובדים לעבוד מתקנים לתקן מטפלים לטפל פותרים לפתור נכון טוב check checking checked work works working fix handle happen'.split(' ').map(fold)), stop = w => STOP2.has(w) || (w.length > 2 && /^[ושה]/.test(w) && STOP2.has(w.slice(1)));
  const he = /[\u05d0-\u05ea]/;
  // Endings are cut so that different forms of a word meet. Prefix letters are handled when matching
  const lem = w => he.test(w) ? w.length > 4 ? w.replace(/(ימ|ות|יות|ית|ה|ת|י)$/, '') : w : w.length > 4 ? w.replace(/(ies)$/, 'y').replace(/(?<=[a-z]{3})(es|s|ing|ed|ly)$/, '') : w;
  const bare = w => { const o = [w]; if (he.test(w)) { const m = /^[והבכלמש]{1,3}/.exec(w)?.[0].length || 0; for (let k = 1; k <= m; k++) if (w.length - k > 1 && !(w.length - k < 3 && /כ/.test(w.slice(0, k)))) o.push(w.slice(k)); } return o; };
  const keys = w => [...new Set(bare(w).flatMap(x => [x, lem(x)]))];
  function prep(IX) {
    PS = []; V = new Map(); IX.forEach((e, ei) => { const put = (ws, f) => { const id = PS.length, tf = new Map(); ws.forEach(x => { for (const k of keys(x.w)) tf.set(k, (tf.get(k) || 0) + 1); }); PS.push({ei, f, n: ws.length}); for (const [k, c] of tf) { let l = V.get(k); if (!l) V.set(k, l = []); l.push(id, c); } }; put(e.tw.concat(words(e.sub || '')), -1); e.p.forEach((p, i) => put(p.w, i)); });
    LX = window.LEXI.split('\n').map(l => { const [a, b, c] = l.split('|'); return {q: a.split(',').concat(b.split(',')).map(x => words(x).map(z => z.w)), t: [...new Set(words(c.replace(/(\w)-(?=\w)/g, '$1-')).map(z => z.w))]}; });
  }
  const INT = [['diff', /הבדל|לעומת|\bמול\b|להשוות|עדיף|\bvs\b|versus|differen|compare|better/], ['cmd', /איזו פקודה|איזה פקודה|פקודה ל|באיזו פקודה|which command|what command|command (to|for)/], ['port', /איזה פורט|באיזה פורט|מה הפורט|פורט של|which port|what port/], ['form', /נוסח|טופס|תבנית|דוגמה להודעה|איך לכתוב|איך כותבים|template|form\b|wording|how to write|how do i write/], ['why', /למה|מדוע|מה הסיבה|\bwhy\b|what causes|reason/], ['fix', /מה עושים|מה לעשות|איך מטפלים|איך פותרים|איך מתקנים|איך בודקים|איך יודעים|לא עובד|לא מצליח|תקלה|what (do|should) (i|you) (do|check)|how (do|can) (i|you) (fix|check|know|tell)|not working|doesnt work|cant/], ['how', /איך|כיצד|\bhow\b/], ['def', /מה זה|מהו|מהי|מה הכוונה|מה המשמעות|תסביר|הסבר|what is|what are|what does|explain|meaning|define/]];
  const BO = {def: {term: 1.5, learn: 1.15, kb: .9}, why: {ops: 1.15, kb: 1.35, learn: 1.1, term: .85}, fix: {ops: 1.35, kb: 1.4, learn: 1, term: .75, cmd: .9}, how: {learn: 1.25, kb: 1.15, ops: 1.05, term: .95}, cmd: {cmd: 1.9}, port: {learn: 1.1}, form: {kb: 1.6}, diff: {kb: 1.7, learn: 1.2}, '': {term: 1.1}};
  // The words of a phrase in order, with up to two other words between them
  const phrase = (ws, ph) => { const eq = (w, p) => { const l = lem(p); return keys(w).some(k => k === p || k === l); }; for (let i = 0; i < ws.length; i++) { if (!eq(ws[i], ph[0])) continue; let at = i, ok = true; for (let j = 1; j < ph.length && ok; j++) { let n = at + 1; while (n < ws.length && n <= at + 3 && !eq(ws[n], ph[j])) n++; if (n >= ws.length || n > at + 3) ok = false; else at = n; } if (ok) return true; } return false; };
  return {
    // Returns the entries that answer best, with the paragraph that explains it
    ask(q, IX, G, ctx) {
      if (!PS) prep(IX); const raw = words(q).map(x => x.w), low = ' ' + fold(q).replace(/[?!,.]/g, ' ') + ' ', it = INT.find(([, r]) => r.test(q.toLowerCase().replace(/['’]/g, '')) || r.test(low))?.[0] || '';
      let core = raw.filter(w => !stop(w)); const follow = /\bזה\b|אותו|אותה|\bit\b|\bthis\b|\bthat\b|עליו|עליה|ואיך|ומה|ולמה/.test(' ' + q.toLowerCase() + ' ') || /(^|\s)(זה|אותו|אותה|עליו|עליה|אותם|ואיך|ומה|ולמה)(\s|\?|$)/.test(q), used = !!ctx && follow && core.every(w => GEN.has(w)); if (used) core = core.concat(words(ctx).map(x => x.w).filter(w => !stop(w)));
      const Q = new Map(), add = (w, v) => { if ((Q.get(w) || 0) < v) Q.set(w, v); }; core.forEach(w => add(w, GEN.has(w) ? .4 : 1)); const own = new Set(core);
      for (let i = 0; i < core.length; i++) for (let n = Math.min(4, core.length - i); n > 0; n--) { const g = G.get(core.slice(i, i + n).join(' ')); if (g) { g.forEach(x => x.split(' ').forEach(w => { if (!own.has(w)) add(w, .75 / Math.sqrt(x.split(' ').length)); })); break; } }
      const lx = LX.filter(l => l.q.some(ph => phrase(raw, ph))); lx.forEach(l => l.t.forEach(w => { if (!own.has(w)) add(w, .8); }));
      const N = PS.length, sc = new Map(), hitE = new Map(); let tot = 0, kn = 0, al = 0;
      for (const [w, v] of Q) { const ks = keys(w), seen = new Map(); let df = 0; for (const [ki, k] of ks.entries()) { const l = V.get(k); if (!l) continue; for (let i = 0; i < l.length; i += 2) if (!seen.has(l[i])) { seen.set(l[i], l[i + 1] * (ki ? .8 : 1)); df++; } }
        if (!df && w.length > 3) for (const [k, l] of V) if (Math.abs(k.length - w.length) < 2 && one(k, w, 1) >= .8) for (let i = 0; i < l.length; i += 2) if (!seen.has(l[i])) { seen.set(l[i], .6); df++; }
        const idf = Math.log(1 + (N - df + .5) / (df + .5)); if (own.has(w)) { tot += df ? idf : 3; if (!GEN.has(w)) { al++; kn += V.has(w) ? 1 : V.has(lem(w)) ? .8 : bare(w).some(x => V.has(x)) ? .8 : ks.some(k => V.has(k)) ? .4 : df ? .3 : 0; } } for (const [id, tf] of seen) { const p = PS[id], b = tf * 2.2 / (tf + 1.2 * (.4 + .6 * p.n / 24)) * idf * v; sc.set(id, (sc.get(id) || 0) + b * (p.f < 0 ? 1.25 : 1)); if (own.has(w) || v >= .7) { const s = hitE.get(p.ei) || hitE.set(p.ei, new Map()).get(p.ei); s.set(w, Math.max(s.get(w) || 0, idf * v)); } } }
      const E = new Map(); for (const [id, s] of sc) { const p = PS[id], o = E.get(p.ei) || E.set(p.ei, {t: 0, b: 0, bi: 0, r: 0}).get(p.ei); if (p.f < 0) o.t = s; else { o.r += s; if (s > o.b) { o.b = s; o.bi = p.f; } } }
      const B = BO[it] || BO[''], R = [...E].map(([ei, o]) => { const e = IX[ei], cov = [...(hitE.get(ei)?.values() || [])].reduce((a, b) => a + b, 0); return {e, bi: o.bi, s: (o.t * 1.15 + o.b + Math.min(o.r - o.b, o.b) * .25 + cov * .7) * (B[e.k] || 1) * (e.k === 'see' || e.k === 'lab' ? .72 : 1) * (e.rev ? .45 : 1) * (e.whole ? .8 : 1), cov}; }).sort((a, b) => b.s - a.s);
            return {it, core, r: R.slice(0, 40), used, lx: lx.length, conf: R[0] ? R[0].cov / Math.max(tot, 1) : 0, known: al ? kn / al : 1};
    }
  };
};
