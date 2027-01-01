// Useful external resources, grouped by category. Inline bilingual. Each item is tagged with the
// lesson domains it fits (base/noc/soc/pt), so a lesson shows only the links relevant to it.
// All links open through the external-link warning. Only well-known, legitimate industry resources.
window.LINKS = {
cats: [
 ['intel', 'מודיעין איומים ותחקור', 'Threat intelligence & investigation'],
 ['vuln', 'חולשות, CVE וניצול', 'Vulnerabilities, CVE & exploits'],
 ['frame', 'מסגרות וסטנדרטים', 'Frameworks & standards'],
 ['detect', 'זיהוי, חוקים ותגובה', 'Detection, rules & response'],
 ['patch', 'עדכונים, פאצ\u2019ים והתראות', 'Updates, patches & advisories'],
 ['net', 'כלי רשת ותשתית', 'Network & infrastructure tools'],
 ['learn', 'לימוד ותרגול מעשי', 'Hands-on learning & practice'],
 ['ref', 'מקורות עזר ועיון', 'Reference']],
items: [
 // intel
 {n: 'VirusTotal', u: 'https://www.virustotal.com', c: 'intel', d: 'soc,pt,noc', h: 'בודק קובץ, כתובת, דומיין או hash מול עשרות מנועי אנטי-וירוס ומקורות מודיעין.', e: 'Checks a file, address, domain or hash against dozens of antivirus engines and intel sources.'},
 {n: 'AbuseIPDB', u: 'https://www.abuseipdb.com', c: 'intel', d: 'soc,noc', h: 'מאגר מוניטין של כתובות IP: האם כתובת דווחה כזדונית.', e: 'A reputation database of IP addresses: whether an address was reported as malicious.'},
 {n: 'urlscan.io', u: 'https://urlscan.io', c: 'intel', d: 'soc,pt', h: 'סורק כתובת אתר בארגז חול ומראה למה היא מתחברת ומה היא טוענת.', e: 'Scans a URL in a sandbox and shows what it connects to and loads.'},
 {n: 'Shodan', u: 'https://www.shodan.io', c: 'intel', d: 'pt,noc', h: 'מנוע חיפוש של מכשירים ושירותים חשופים לאינטרנט, לתחקור ולמיפוי משטח תקיפה.', e: 'A search engine for internet-exposed devices and services, for investigation and attack-surface mapping.'},
 {n: 'Censys', u: 'https://search.censys.io', c: 'intel', d: 'pt,noc', h: 'מיפוי נכסים חשופים לאינטרנט, תעודות ושירותים.', e: 'Mapping of internet-exposed assets, certificates and services.'},
 {n: 'Have I Been Pwned', u: 'https://haveibeenpwned.com', c: 'intel', d: 'soc,base', h: 'בודק אם כתובת מייל נחשפה בדליפת נתונים ידועה.', e: 'Checks whether an email address appeared in a known data breach.'},
 {n: 'Hybrid Analysis', u: 'https://www.hybrid-analysis.com', c: 'intel', d: 'soc,pt', h: 'ניתוח דינמי של קבצים חשודים בסביבה מבוקרת.', e: 'Dynamic analysis of suspicious files in a controlled environment.'},
 {n: 'Cisco Talos', u: 'https://talosintelligence.com', c: 'intel', d: 'soc,noc', h: 'מודיעין איומים ומוניטין של כתובות ודומיינים.', e: 'Threat intelligence and reputation for addresses and domains.'},
 // vuln
 {n: 'CVE (MITRE)', u: 'https://www.cve.org', c: 'vuln', d: 'pt,soc,noc', h: 'המאגר הרשמי של מזהי חולשות (CVE).', e: 'The official registry of vulnerability identifiers (CVE).'},
 {n: 'NVD (NIST)', u: 'https://nvd.nist.gov', c: 'vuln', d: 'pt,soc', h: 'מסד הנתונים הלאומי של חולשות, עם ציוני CVSS ופרטים.', e: 'The national vulnerability database, with CVSS scores and details.'},
 {n: 'CVE Details', u: 'https://www.cvedetails.com', c: 'vuln', d: 'pt,soc', h: 'ממשק נוח לחיפוש חולשות לפי מוצר, גרסה וחומרה.', e: 'A convenient interface to search vulnerabilities by product, version and severity.'},
 {n: 'Exploit-DB', u: 'https://www.exploit-db.com', c: 'vuln', d: 'pt', h: 'ארכיון של ניצולים ו-PoC לחולשות ידועות, לבדיקות מורשות.', e: 'An archive of exploits and PoCs for known vulnerabilities, for authorized testing.'},
 {n: 'Rapid7 Vulnerability DB', u: 'https://www.rapid7.com/db/', c: 'vuln', d: 'pt,soc', h: 'מאגר חולשות ומודולים, עם הסברי תיקון.', e: 'A database of vulnerabilities and modules, with remediation notes.'},
 {n: 'CVSS Calculator', u: 'https://www.first.org/cvss/calculator/3.1', c: 'vuln', d: 'pt,soc', h: 'מחשבון רשמי לציון חומרה של חולשה לפי הווקטור.', e: 'The official calculator for a vulnerability severity score from its vector.'},
 // frame
 {n: 'MITRE ATT&CK', u: 'https://attack.mitre.org', c: 'frame', d: 'soc,pt,noc,base', h: 'בסיס הידע של טקטיקות וטכניקות של תוקפים, עמוד שדרה לזיהוי ולתחקור.', e: 'The knowledge base of adversary tactics and techniques, a backbone for detection and investigation.'},
 {n: 'MITRE D3FEND', u: 'https://d3fend.mitre.org', c: 'frame', d: 'soc,noc', h: 'בסיס ידע של טכניקות הגנה, משלים ל-ATT&CK.', e: 'A knowledge base of defensive techniques, a counterpart to ATT&CK.'},
 {n: 'OWASP Top 10', u: 'https://owasp.org/www-project-top-ten/', c: 'frame', d: 'pt,soc', h: 'עשר קטגוריות הסיכון הנפוצות ביותר באפליקציות Web.', e: 'The ten most common risk categories in web applications.'},
 {n: 'OWASP Cheat Sheets', u: 'https://cheatsheetseries.owasp.org', c: 'frame', d: 'pt,base', h: 'מדריכי תיקון קצרים וממוקדים לכל חולשה.', e: 'Short, focused remediation guides for each weakness.'},
 {n: 'OWASP Testing Guide (WSTG)', u: 'https://owasp.org/www-project-web-security-testing-guide/', c: 'frame', d: 'pt', h: 'מתודולוגיה מסודרת לבדיקת אבטחה של אפליקציות Web.', e: 'An organized methodology for testing the security of web applications.'},
 {n: 'NIST Cybersecurity Framework', u: 'https://www.nist.gov/cyberframework', c: 'frame', d: 'soc,noc,base', h: 'מסגרת ניהול סיכוני סייבר: זהה, הגן, זהה, הגב, התאושש.', e: 'A framework for managing cyber risk: identify, protect, detect, respond, recover.'},
 {n: 'CIS Controls', u: 'https://www.cisecurity.org/controls', c: 'frame', d: 'soc,noc,base', h: 'רשימת בקרות אבטחה מומלצות לפי סדר עדיפויות.', e: 'A prioritized list of recommended security controls.'},
 // detect
 {n: 'Sigma (SigmaHQ)', u: 'https://github.com/SigmaHQ/sigma', c: 'detect', d: 'soc', h: 'פורמט פתוח לכתיבת חוקי זיהוי שאפשר להמיר לכל SIEM.', e: 'An open format for writing detection rules that convert to any SIEM.'},
 {n: 'ATT&CK Navigator', u: 'https://mitre-attack.github.io/attack-navigator/', c: 'detect', d: 'soc', h: 'כלי להצגה וסימון של כיסוי הזיהוי מול מטריצת ATT&CK.', e: 'A tool to view and mark detection coverage against the ATT&CK matrix.'},
 {n: 'Atomic Red Team', u: 'https://atomicredteam.io', c: 'detect', d: 'soc,pt', h: 'בדיקות קטנות ומבוקרות לאימות שהזיהוי עובד, ממופות ל-ATT&CK.', e: 'Small, controlled tests to verify detection works, mapped to ATT&CK.'},
 {n: 'Elastic Detection Rules', u: 'https://github.com/elastic/detection-rules', c: 'detect', d: 'soc', h: 'אוסף פתוח של חוקי זיהוי מוכנים.', e: 'An open collection of ready detection rules.'},
 // patch
 {n: 'CISA Known Exploited Vulns (KEV)', u: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog', c: 'patch', d: 'soc,noc', h: 'רשימת חולשות שידוע כי מנוצלות בפועל, לתיקון בעדיפות.', e: 'A list of vulnerabilities known to be actively exploited, to patch first.'},
 {n: 'CISA Advisories', u: 'https://www.cisa.gov/news-events/cybersecurity-advisories', c: 'patch', d: 'soc,noc', h: 'התראות אבטחה רשמיות ועדכונים קריטיים.', e: 'Official security advisories and critical updates.'},
 {n: 'Microsoft MSRC', u: 'https://msrc.microsoft.com/update-guide', c: 'patch', d: 'noc,soc', h: 'מדריך העדכונים והחולשות של מיקרוסופט, כולל Patch Tuesday.', e: 'Microsoft\u2019s update and vulnerability guide, including Patch Tuesday.'},
 {n: 'Cisco Security Advisories', u: 'https://sec.cloudapps.cisco.com/security/center/publicationListing.x', c: 'patch', d: 'noc', h: 'התראות אבטחה ועדכונים לציוד רשת של Cisco.', e: 'Security advisories and updates for Cisco network equipment.'},
 // net
 {n: 'MXToolbox', u: 'https://mxtoolbox.com', c: 'net', d: 'noc,base', h: 'כלי בדיקה ל-DNS, דואר, רשומות ו-blacklists.', e: 'Checks for DNS, mail, records and blacklists.'},
 {n: 'DNSChecker', u: 'https://dnschecker.org', c: 'net', d: 'noc,base', h: 'בודק התפשטות רשומות DNS מרחבי העולם.', e: 'Checks DNS record propagation from around the world.'},
 {n: 'SSL Labs', u: 'https://www.ssllabs.com/ssltest/', c: 'net', d: 'noc,base,pt', h: 'בדיקה מעמיקה של תצורת TLS של שרת.', e: 'A deep check of a server\u2019s TLS configuration.'},
 {n: 'Hurricane Electric BGP', u: 'https://bgp.he.net', c: 'net', d: 'noc', h: 'מידע על מערכות אוטונומיות, ניתוב BGP וקידומות.', e: 'Information on autonomous systems, BGP routing and prefixes.'},
 {n: 'Down Detector', u: 'https://downdetector.com', c: 'net', d: 'noc', h: 'האם שירות חיצוני מושבת ברמה רחבה, או רק אצלכם.', e: 'Whether an external service is broadly down, or only for you.'},
 // learn
 {n: 'TryHackMe', u: 'https://tryhackme.com', c: 'learn', d: 'pt,soc,base', h: 'מסלולי לימוד מעשיים מודרכים בסביבה בטוחה.', e: 'Guided, hands-on learning paths in a safe environment.'},
 {n: 'Hack The Box', u: 'https://www.hackthebox.com', c: 'learn', d: 'pt', h: 'מכונות ואתגרים לתרגול בדיקות חדירה.', e: 'Machines and challenges for practicing penetration testing.'},
 {n: 'PortSwigger Web Security Academy', u: 'https://portswigger.net/web-security', c: 'learn', d: 'pt', h: 'קורס חינמי ומעמיק לחולשות Web, עם מעבדות תרגול.', e: 'A free, in-depth course on web weaknesses, with practice labs.'},
 {n: 'OverTheWire', u: 'https://overthewire.org/wargames/', c: 'learn', d: 'pt,base', h: 'אתגרי Linux ורשת מהיסוד, שלב אחר שלב.', e: 'Linux and networking challenges from the ground up, step by step.'},
 {n: 'LetsDefend', u: 'https://letsdefend.io', c: 'learn', d: 'soc', h: 'תרגול מעשי של עבודת אנליסט SOC על אירועים.', e: 'Hands-on practice of SOC analyst work on incidents.'},
 // ref
 {n: 'RFC Editor', u: 'https://www.rfc-editor.org', c: 'ref', d: 'base,noc', h: 'המסמכים הרשמיים שמגדירים את פרוטוקולי האינטרנט.', e: 'The official documents that define the internet protocols.'},
 {n: 'IANA Port Numbers', u: 'https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml', c: 'ref', d: 'base,noc', h: 'הרשימה הרשמית של פורטים ושירותים.', e: 'The official list of ports and services.'},
 {n: 'GTFOBins', u: 'https://gtfobins.github.io', c: 'ref', d: 'pt', h: 'כיצד בינאריים לגיטימיים ב-Unix מנוצלים להסלמה, ואיך להגן.', e: 'How legitimate Unix binaries are abused for escalation, and how to defend.'},
 {n: 'LOLBAS', u: 'https://lolbas-project.github.io', c: 'ref', d: 'pt,soc', h: 'בינאריים לגיטימיים ב-Windows שתוקפים מנצלים, לזיהוי ולהגנה.', e: 'Legitimate Windows binaries that attackers abuse, for detection and defense.'}]
};
