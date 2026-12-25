"""Production browser smoke test; run with no API keys (retrieval-only)."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os, json
base=os.getenv("PORTFOLIO_URL","http://127.0.0.1:3101")
out=Path(os.getenv("QA_OUTPUT_DIR","/tmp"))
results=[]
errors=[]
def check(label, result):
    results.append({"check":label,"passed":bool(result)})
    print(("PASS " if result else "FAIL ")+label,flush=True)
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,executable_path=os.getenv("CHROMIUM_PATH","/usr/bin/chromium"),args=["--enable-unsafe-swiftshader","--use-angle=swiftshader","--no-sandbox"])
    for name,width,height,theme in [("desktop-light",1440,1000,"light"),("tablet-dark",768,1024,"dark"),("mobile-dark",390,844,"dark")]:
        ctx=browser.new_context(viewport={"width":width,"height":height},color_scheme=theme,reduced_motion="reduce")
        page=ctx.new_page()
        page.on("pageerror",lambda e:errors.append(str(e)))
        response=page.goto(base+"/playground/tnjuk",wait_until="networkidle")
        check(name+" HTTP 200",response.status==200)
        check(name+" no horizontal overflow",page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"))
        check(name+" webgl canvas or fallback",page.locator(".tnjuk-scene canvas").count()==1 or page.locator(".tnjuk-scene-fallback").is_visible())
        check(name+" mode selection",page.get_by_role("button",name="KRL Commuter Line",exact=True).is_visible())
        if width<800:
            check(name+" chat appears before transit",page.locator(".tnjuk-chat").bounding_box()["y"]<page.locator(".tnjuk-transit-panel").bounding_box()["y"])
        page.get_by_role("button",name="KRL Commuter Line",exact=True).click()
        check(name+" selected question populates composer", "KRL" in page.get_by_label("Tanyakan TNJUK").input_value())
        page.screenshot(path=str(out/("tnjuk-"+name+".png")),full_page=True)
        if width==1440:
            page.get_by_role("button",name="Send message").click()
            page.get_by_text("Generation belum dikonfigurasi",exact=False).wait_for(timeout=15000)
            check("unconfigured generation honest status",page.get_by_text("Generation belum dikonfigurasi",exact=False).is_visible())
            page.get_by_text("3 retrieved sources",exact=False).click()
            check("retrieved evidence expands",page.locator(".tnjuk-response details[open]").count()==1)
            check("retrieval inspector actual rank",page.get_by_text("Actual ranking for your latest question",exact=False).is_visible())
            page.screenshot(path=str(out/"tnjuk-response.png"),full_page=True)
            page.get_by_role("button",name="Clear conversation").click()
            check("clear chat",page.get_by_text("Halo! Mau bepergian ke mana hari ini?",exact=True).is_visible())
            page.goto(base+"/projects/tnjuk-rag",wait_until="networkidle")
            check("TNJUK case study links to demo",page.locator("a[href='/playground/tnjuk']").count()>0)
            page.goto(base+"/playground",wait_until="networkidle")
            check("House page has existing form",page.get_by_role("button",name="Estimate price").count()==1)
            check("House page links to TNJUK",page.locator("a[href='/playground/tnjuk']").count()>0)
            page.goto(base,wait_until="networkidle")
            check("homepage keeps five project cards",page.locator(".work-card").count()==5)
            check("homepage has TNJUK demo",page.locator("a[href='/playground/tnjuk']").count()>0)
        ctx.close()
    request=browser.new_context().request
    check("GET status",request.get(base+"/api/tnjuk/chat").json()["configured"] is False)
    check("reject empty question",request.post(base+"/api/tnjuk/chat",data={"question":""}).status==400)
    check("reject invalid vector",request.post(base+"/api/tnjuk/chat",data={"question":"MRT","vector":[1,2]}).status==400)
    check("reject cross origin",request.post(base+"/api/tnjuk/chat",data={"question":"MRT"},headers={"Origin":"https://example.invalid"}).status==403)
    browser.close()
check("no uncaught browser JS errors",not errors)
(out/"tnjuk-qa-results.json").write_text(json.dumps({"checks":results,"errors":errors},indent=2))
assert all(x["passed"] for x in results), errors
