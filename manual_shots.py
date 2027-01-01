import shutil,zipfile,os,re,sys
EN='en' in sys.argv;MAN='man_en' if EN else 'man';ME='Roy' if EN else 'רועי';os.makedirs(MAN,exist_ok=True)
from playwright.sync_api import sync_playwright
ns={};src=open('test_local.py',encoding='utf8').read();exec(src[:src.index("with sync_playwright")],ns)
dev,go,F=ns['dev'],ns['go'],ns['F']
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
 c=b.new_context(viewport={'width':1120,'height':700},device_scale_factor=1.5)
 g=c.new_page();import json;g.add_init_script('window.TESTING=1;try{localStorage["kav.lang"]="%s"}catch{}'%('en' if EN else 'he'))
 g.expose_function('fsRead',ns['rd']);g.expose_function('fsWrite',ns['wr']);g.expose_function('fsHas',os.path.exists);g.add_init_script('('+ns['BR']+')('+json.dumps(F('C'))+')')
 g.goto('file://'+F('C')+'/index.html');g.wait_for_selector('#ts');g.wait_for_timeout(400);S=lambda n,**k:(g.wait_for_timeout(900),g.evaluate("document.querySelector('.unl')?.remove()"),g.screenshot(path=f'{MAN}/{n}.jpg',type='jpeg',quality=82,**k))
 g.click('#tn');S('tour');g.click('#ts')
 go(g,'account');S('choose');g.click('[data-go=new]');g.fill('#us',ME);g.fill('#pw','lamp river stone');g.fill('#p2','lamp river stone');S('create');g.click('form .btn');g.wait_for_timeout(1500);S('connect');g.click('#cn');g.wait_for_timeout(900)
 g.evaluate("document.querySelector('#toast').classList.remove('on')");S('connected')
 # sample progress for the pictures, saved through the app itself
 for ch in ['pc','net']:ns['fin'](g,ch)
 g.evaluate("document.querySelector('#toast').classList.remove('on')");go(g,'home');g.wait_for_timeout(9000);S('home');go(g,'settings');g.wait_for_timeout(4000);S('settings')
 g.wait_for_timeout(6000);go(g,'profile');g.fill('#nn',ME);g.click('#nf .btn');g.wait_for_timeout(9000);g.evaluate('scrollTo(0,0)');S('profile');go(g,'trophies');g.wait_for_timeout(3500);g.evaluate("document.querySelector('.cab').scrollIntoView()");S('trophies')
 go(g,'account');g.evaluate("document.querySelector('#xd').open=true");g.fill('#xp','lamp river stone');g.click('#xg');g.wait_for_selector('.keyc');g.locator('#xd').scroll_into_view_if_needed();S('extra')
 go(g,'home');g.click('[data-s="1"]');g.evaluate("location.hash='practice-warm'");g.wait_for_timeout(200)
 while g.locator('.qb').count():ns['solve'](g);g.click('#nx')
 ns['fin'](g,'osi');g.wait_for_timeout(2500);go(g,'shift');S('shift');g.click('#qt') if 0 else None
 LB=open('test_shift.py',encoding='utf8').read();LB=LB[LB.index('def term'):LB.index('def event')];exec(LB,ns)
 h=g.evaluate("[...document.querySelectorAll('.tline .c a')].map(a=>a.hash.slice(1))[0]");go(g,h);ns['lab'](g,h[4:]);g.wait_for_timeout(2600);go(g,'shift');g.wait_for_timeout(1300);S('call');g.click('#wt');g.click('#qt') if g.locator('#qt').count() else None
 g.click('#cl');go(g,'lab-nms');g.click('#app button:text-is("Map")');S('lab');go(g,'lab-svc');ns['term'](g,['systemctl status web','df -h']);g.evaluate("scrollTo(0,0)");S('term');go(g,'path');S('path');go(g,'learn-subnet');S('opener');go(g,'learn-net-4');S('section')
 go(g,'learn-net-check');ns['solve'](g);g.wait_for_timeout(200);g.locator('.src summary').click();S('check')
 go(g,'practice');S('practice');go(g,'inv-i-video');[g.click(f'.acts2 button >> nth={k}') for k in range(3)];g.evaluate('scrollTo(0,0)');S('inv')
 go(g,'talk-t-angry');g.click('.opt >> nth=0');S('talk');go(g,'exam');S('exam');go(g,'library');S('library');go(g,'kb');S('kb');go(g,'kb-i-o_net');S('kbart');go(g,'search');g.fill('#sq','why does the website not open even though I have internet' if EN else 'למה האתר לא נפתח למרות שיש אינטרנט?');g.wait_for_timeout(600);S('ask');go(g,'ops-diag');S('ops');go(g,'cmds');S('cmds');go(g,'shell-dns');S('shell');go(g,'search');g.fill('#sq','vlan trunk' if EN else 'רשתות וירטואליות');g.wait_for_timeout(700);S('search');go(g,'update');S('update')
 g.close();b.close()
