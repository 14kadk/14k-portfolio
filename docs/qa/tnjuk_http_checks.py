"""HTTP smoke checks for a local production build with no generation keys."""
import json, os
from urllib.request import Request, urlopen
from urllib.error import HTTPError
from html.parser import HTMLParser
base=os.getenv("PORTFOLIO_URL","http://127.0.0.1:3103")
def request(path, payload=None,headers=None):
    h=headers or {}
    if payload is not None:
        h={"Content-Type":"application/json",**h}
    req=Request(base+path, data=json.dumps(payload).encode() if payload is not None else None,headers=h)
    try:
        with urlopen(req,timeout=10) as r: return r.status,r.read()
    except HTTPError as e: return e.code,e.read()
checks=[]
def check(name,value):
    checks.append({"check":name,"passed":bool(value)})
    print(("PASS " if value else "FAIL ")+name)
class PageHTML(HTMLParser):
    def __init__(self,body):
        super().__init__()
        self.links=[];self.demo_cards=0;self.classes=[];self.content=[];self.skip=0
        self.feed(body.decode())
    def handle_starttag(self,tag,attrs):
        values=dict(attrs)
        if tag in ("script","style"):self.skip+=1
        if tag=="a":self.links.append(values.get("href"))
        names=values.get("class","").split()
        self.classes.extend(names)
        if "playground-demo-card" in names:self.demo_cards+=1
    def handle_endtag(self,tag):
        if tag in ("script","style"):self.skip=max(0,self.skip-1)
    def handle_data(self,text):
        if not self.skip:self.content.append(text)
    @property
    def text(self):return " ".join(self.content)
pages={}
for path in ["/","/playground","/playground/house-prices","/playground/tnjuk","/projects/tnjuk-rag","/projects/house-prices-mlops"]:
    status,body=request(path)
    check(path+" status 200",status==200)
    pages[path]=PageHTML(body)
for path in ["/","/playground","/projects/tnjuk-rag"]:
    check(path+" has TNJUK link","/playground/tnjuk" in pages[path].links)
for path in ["/","/playground","/projects/house-prices-mlops"]:
    check(path+" has direct House Prices link","/playground/house-prices" in pages[path].links)
overview=pages["/playground"]
check("Overview displays two live cards",overview.demo_cards==2 and "Intelligence in action" in overview.text)
check("Overview excludes live forms and coming-soon cards","tnjuk-chat" not in overview.classes and "property-form" not in overview.classes and "Coming soon" not in overview.text)
for path in ["/playground/house-prices","/playground/tnjuk"]:
    check(path+" links back to overview","/playground" in pages[path].links and "Back to Playground" in pages[path].text)
house=pages["/playground/house-prices"]
tnjuk=pages["/playground/tnjuk"]
check("Existing house form and tabs retained","property-form" in house.classes and "Try the model" in house.text and "Under the Hood" in house.text)
check("TNJUK starts in demo tab; technical content hidden","tnjuk-chat" in tnjuk.classes and "Try the assistant" in tnjuk.text and "Under the Hood" in tnjuk.text and "Retrieval inspector" not in tnjuk.text)
with urlopen(base+"/lab",timeout=10) as response:
    check("Legacy /lab lands on House Prices",response.geturl().endswith("/playground/house-prices"))
status,body=request("/api/tnjuk/chat")
check("API status honest in absence of keys",status==200 and json.loads(body)["configured"] is False)
for label,payload,headers,expected in [
 ("empty input",{"question":""},{},400),("invalid vector",{"question":"MRT","vector":[1,2]},{},400),
 ("long input",{"question":"x"*501},{},400),("cross-origin",{"question":"MRT"},{"Origin":"https://example.invalid"},403)]:
    status,body=request("/api/tnjuk/chat",payload,headers)
    check(label,status==expected)
status,body=request("/api/tnjuk/chat",{"question":"KRL Sudirman dan MRT Dukuh Atas BNI"})
data=json.loads(body)
check("BM25 returns 3 real citations without generated claims",status==200 and data["mode"]=="bm25" and data["status"]=="unavailable" and len(data["citations"])==3 and not data["claims"])
check("targeted Dukuh Atas release evidence retrieved",any(c["chunkId"]=="release-dukuh-atas-01" for c in data["citations"]))
vec=json.load(open(os.path.join(os.path.dirname(__file__),"../../website/src/data/tnjuk/vectors.json")))[0]
status,body=request("/api/tnjuk/chat",{"question":"KRL Sudirman dan MRT","vector":vec})
data=json.loads(body)
check("provided normalized embedding enables real hybrid ranking",status==200 and data["mode"]=="hybrid" and len(data["comparison"]["dense"])==3)
for _ in range(3): request("/api/tnjuk/chat",{"question":"MRT"})
status,body=request("/api/tnjuk/chat",{"question":"MRT"})
check("rate limiter returns 429",status==429)
print(json.dumps(checks))
assert all(c["passed"] for c in checks)
