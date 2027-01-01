"""Read 19 screens behind the login: screens.py <base> <out.json> [map for screenshots]"""
import json,os,sys,re
from playwright.sync_api import sync_playwright
base,out=sys.argv[1],sys.argv[2]; shots=sys.argv[3] if len(sys.argv)>3 else None
cred=json.load(open(os.environ['WERK']+'/test-login.json'))
P=["/dashboard","/lezen","/lezen?book=Johannes&chapter=3","/studie","/studies","/studie/boek-markus/2","/notities","/profiel","/instellingen","/groepen","/vriendenkring","/ranglijst","/bronnen","/abonnement","/feedback","/succes","/geannuleerd","/help","/contact"]
JS="""()=>{const o=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const p=n.parentElement;if(!p||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName))continue;const t=n.textContent.replace(/\\s+/g,' ').trim();if(t)o.push(t)}
const a=[];document.querySelectorAll('[aria-label],[title],[placeholder],[alt]').forEach(e=>['aria-label','title','placeholder','alt'].forEach(k=>{const v=e.getAttribute(k);if(v)a.push(k+'='+v)}));return {text:o.join(' ').replace(/\\s+/g,' '),attrs:a,nodes:o}}"""
res={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); c=b.new_context(viewport={'width':1280,'height':900},locale='nl-NL',timezone_id='Europe/Amsterdam'); pg=c.new_page()
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    r=c.request.get(base+'/api/auth/csrf').json()
    c.request.post(base+'/api/auth/callback/credentials',form={'csrfToken':r['csrfToken'],'email':cred['email'],'password':cred['pw'],'json':'true'})
    s=c.request.get(base+'/api/auth/session').json(); print('ingelogd' if s.get('user') else 'NIET ingelogd')
    for path in P:
        try: pg.goto(base+path,wait_until='networkidle',timeout=30000)
        except Exception as e: pass
        pg.wait_for_timeout(1200); d=pg.evaluate(JS); d['url']=pg.url.replace(base,''); res[path]=d
        if shots: pg.screenshot(path=f"{shots}/shot{re.sub(r'[^a-z0-9]','_',path)}.png")
    res['_errors']=errs; b.close()
json.dump(res,open(out,'w'),ensure_ascii=False); print(len(res)-1,'schermen', 'js-fouten',len(errs),errs[:3]); print({k:len(v['text']) for k,v in res.items() if k!='_errors'})
