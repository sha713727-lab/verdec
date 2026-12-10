from pathlib import Path
from playwright.sync_api import sync_playwright
import json
root=Path(__file__).resolve().parents[1]
html=(root/'preview/standalone.html').read_text()
checks=[('flight-booking','.vd-plane','transform'),('dispatch','.vd-wheel-a','transform'),('web-hosting','.vd-rack-top','transform'),('tech-services','.vd-circuit','strokeDashoffset')]
results=[]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1426,'height':900})
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(html);page.wait_for_timeout(1050)
    cards=page.locator('.service-card');boxes=[c.bounding_box() for c in cards.all()]
    get=lambda loc,prop:loc.evaluate('(el,p)=>getComputedStyle(el)[p]',prop)
    for i,(file,sel,prop) in enumerate(checks):
        card=cards.nth(i);part=card.locator(sel);loop=card.locator('.vd-loop');rest=get(part,prop)
        assert get(loop,'animationPlayState')=='paused'
        card.hover();page.wait_for_timeout(200)
        mid=get(part,prop);assert mid!=rest,(file,rest,mid)
        assert get(loop,'animationPlayState')=='running'
        t1=loop.evaluate('e=>e.getAnimations()[0].currentTime');page.wait_for_timeout(120);t2=loop.evaluate('e=>e.getAnimations()[0].currentTime');assert t2>t1
        assert all(get(cards.nth(j).locator('.vd-loop'),'animationPlayState')=='paused' for j in range(4) if j!=i)
        page.wait_for_timeout(480);end=get(part,prop);assert end!=rest and end!=mid,(file,rest,mid,end)
        page.screenshot(path=str(root/f'qa/{file}-active.png'))
        page.mouse.move(2,800);page.wait_for_timeout(850)
        assert get(part,prop)==rest and get(loop,'animationPlayState')=='paused'
        assert get(card.locator('.vd-accent'),'opacity')=='0'
        assert [c.bounding_box() for c in cards.all()]==boxes
        results.append({'svg':file,'mid_motion':mid,'active':end,'rest':rest,'loop_active_only':True,'reversal':True,'card_geometry_unchanged':True})
        standalone=browser.new_page(viewport={'width':400,'height':400});standalone.set_content('<style>svg{display:block;width:360px;height:360px}</style>'+ (root/'assets/icons'/f'{file}.svg').read_text());standalone.locator('svg').hover();standalone.wait_for_timeout(300);assert get(standalone.locator(sel),prop)!=rest;standalone.close()
    for i in range(4):
        page.keyboard.press('Tab');page.wait_for_timeout(120);assert get(cards.nth(i).locator('.vd-loop'),'animationPlayState')=='running'
    assert not errors,errors
    page.close();page=browser.new_page(viewport={'width':1426,'height':900},reduced_motion='reduce');page.set_content(html)
    for i,(_,sel,prop) in enumerate(checks):
        c=page.locator('.service-card').nth(i);part=c.locator(sel);rest=get(part,prop);c.hover();page.wait_for_timeout(120);assert get(part,prop)==rest;assert get(c.locator('.vd-loop'),'animationName')=='none'
    page.close();browser.close()
    results.append({'isolated_svg_hover_all_four':'PASS','keyboard_svg_activation_all_four':'PASS','reduced_motion_all_four':'PASS','console_errors':errors})
(root/'qa/svg-motion-results.json').write_text(json.dumps(results,indent=2))
print(json.dumps(results,indent=2))
