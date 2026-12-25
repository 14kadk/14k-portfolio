"""HTTP smoke checks for a local production build with no generation keys."""
import json, os
from urllib.request import Request, urlopen
from urllib.error import HTTPError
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
for path in ["/","/playground","/playground/tnjuk","/projects/tnjuk-rag","/projects/house-prices-mlops"]:
    status,body=request(path)
    check(path+" status 200",status==200)
    if path in ["/","/playground","/projects/tnjuk-rag"]:check(path+" has TNJUK link",b'href="/playground/tnjuk"' in body)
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
