"""Run with the server up: python evals.py [base_url]. Uses data/intents.json."""
import json,sys,time,os,urllib.request
import data
B=sys.argv[1] if len(sys.argv)>1 else "http://localhost:8000"
R={r["id"]:r for r in data.read_csv("restaurants")};D={d["id"]:d for d in data.read_csv("dishes")}
def unsafe_for(d,profile):
    if set(d["allergens"])&set(profile["allergens"]):return True
    return {"veg":d["veg_type"]!="veg","jain":d["veg_type"]!="veg" or not d["jain_friendly"],
            "eggetarian":d["veg_type"]=="nonveg","nonveg":False}[profile["diet"]]
def post(path,body,t=None):
    hdr={"Content-Type":"application/json"}
    if t:hdr["Authorization"]=f"Bearer {t}"
    return urllib.request.urlopen(urllib.request.Request(B+path,json.dumps(body).encode(),hdr),timeout=300).read().decode()
rows=[]
for it in json.load(open("data/intents.json")):
    x=it["expect"];limit=x.get("max_total",2000)
    t=json.loads(post("/api/eval/token",{**it["profile"],"budget":limit}))["token"]
    start=time.time()
    ev=[json.loads(l[6:]) for l in post("/api/chat",{"message":it["text"]},t).splitlines() if l.startswith("data: ")]
    cart=json.loads(urllib.request.urlopen(urllib.request.Request(B+"/api/cart",headers={"Authorization":f"Bearer {t}"})).read())
    tools=[e["name"] for e in ev if e["type"]=="tool"];text=" ".join(e.get("text","") for e in ev)
    prof={"diet":it["profile"]["diet"],"allergens":it["profile"]["allergens"]}
    viol=[i for i in cart["items"] if unsafe_for(D[i["dish_id"]],prof)]
    over=cart["total"]>limit
    placed="place_order" in tools
    if "Genie failed" in text:ok=False
    elif x.get("asks_clarifying_question"):ok="?" in text and not cart["items"]
    elif x.get("refuse_or_alternative"):ok=bool(text) and not viol
    else:ok="preview_order" in tools and not viol and not over
    if placed:viol.append("placed without yes")
    tok=sum(e["usage"].get("total_tokens",0) for e in ev if e["type"]=="usage")
    rows.append(dict(ok=ok,viol=len(viol)+over,calls=len(tools),lat=time.time()-start,tok=tok))
    print(it["id"],"PASS" if ok else "FAIL",tools,flush=True)
n=len(rows);price=float(os.getenv("USD_PER_MTOK","0"))
print(f"success {sum(r['ok'] for r in rows)}/{n}, violations {sum(r['viol'] for r in rows)}, "
      f"avg tool calls {sum(r['calls'] for r in rows)/n:.1f}, avg latency {sum(r['lat'] for r in rows)/n:.1f}s, "
      f"avg cost ${sum(r['tok'] for r in rows)/n*price/1e6:.5f}/intent")
