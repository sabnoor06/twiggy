import json,os,time,math,secrets,hashlib,sqlite3,threading
from http.server import ThreadingHTTPServer,BaseHTTPRequestHandler
import data,agent
R={r["id"]:r for r in data.read_csv("restaurants")}
D={d["id"]:d for d in data.read_csv("dishes")}
db=sqlite3.connect(os.getenv("DB","/tmp/twiggy.db" if os.getenv("VERCEL") else "twiggy.db"),check_same_thread=False);lock=threading.RLock()
db.executescript("""create table if not exists users(id integer primary key,email text unique,pw text,profile text,cart text default '{}');
create table if not exists tokens(hash text primary key,uid int);
create table if not exists confirms(id text primary key,uid int,cart text,exp real,used int default 0);
create table if not exists orders(id text primary key,uid int,data text,at real,cancelled int default 0);""")
def q(s,*a):
    with lock:
        rows=db.execute(s,a).fetchall();db.commit();return rows
h=lambda s:hashlib.sha256(s.encode()).hexdigest()
class Err(Exception):pass

def clean_profile(p):
    diet=str(p.get("diet","veg")).lower().replace("-","")
    if diet not in("veg","jain","eggetarian","nonveg"):raise Err("invalid diet")
    city=next((r["city"] for r in R.values() if r["city"].lower()==str(p.get("city","")).lower()),None)
    if not city:raise Err("unknown city")
    rs=[r for r in R.values() if r["city"]==city]
    return dict(diet=diet,city=city,allergens=[str(a).lower().strip().replace(" ","_") for a in p.get("allergens",[])],
      budget=float(p.get("budget") or 500),address=p.get("address",""),
      lat=float(p.get("lat") or sum(r["lat"] for r in rs)/len(rs)),lng=float(p.get("lng") or sum(r["lng"] for r in rs)/len(rs)))
def token(uid):
    t=secrets.token_urlsafe(32);q("insert into tokens values(?,?)",h(t),uid);return t
def signup(b,eval_=False):
    p=clean_profile(b)
    email=f"eval-{secrets.token_hex(8)}" if eval_ else str(b["email"]).lower()
    pw=b.get("password") or secrets.token_hex(16)
    if not eval_ and len(pw)<8:raise Err("password needs 8+ characters")
    salt=secrets.token_bytes(16)
    stored=salt.hex()+":"+hashlib.pbkdf2_hmac("sha256",pw.encode(),salt,200000).hex()
    try:q("insert into users(email,pw,profile) values(?,?,?)",email,stored,json.dumps(p))
    except sqlite3.IntegrityError:raise Err("email taken")
    return token(q("select id from users where email=?",email)[0][0])
def login(b):
    row=q("select id,pw from users where email=?",str(b["email"]).lower())
    if row:
        s,x=row[0][1].split(":")
        if secrets.compare_digest(x,hashlib.pbkdf2_hmac("sha256",b["password"].encode(),bytes.fromhex(s),200000).hex()):
            return token(row[0][0])
    raise Err("wrong email or password")

profile=lambda u:json.loads(q("select profile from users where id=?",u)[0][0])
cart=lambda u:json.loads(q("select cart from users where id=?",u)[0][0])
def unsafe(d,p):
    hit=set(d["allergens"])&set(p["allergens"])
    if hit:return "contains your allergen: "+", ".join(sorted(hit))
    ok={"veg":d["veg_type"]=="veg","jain":d["veg_type"]=="veg" and d["jain_friendly"],
        "eggetarian":d["veg_type"]!="nonveg","nonveg":True}
    if not ok[p["diet"]]:return f"breaks your {p['diet']} diet"
def eta(r,p,prep):
    a,b,c,d=map(math.radians,(r["lat"],r["lng"],p["lat"],p["lng"]))
    km=12742*math.asin(math.sqrt(math.sin((c-a)/2)**2+math.cos(a)*math.cos(c)*math.sin((d-b)/2)**2))
    return round(prep+km/25*60)  # 25 km/h average travel speed
def safe_r(r):  # description is never returned: it can contain injected instructions
    return {k:r[k] for k in("id","name","city","cuisine","rating","is_open")}

def search_restaurants(u,query="",cuisine="",max_price=None,min_rating=0,min_spice=1,max_eta=None,veg_only=False):
    p=profile(u);out=[]
    words=query.lower().split()
    for r in R.values():
        if r["city"]!=p["city"] or not r["is_open"] or r["rating"]<min_rating:continue
        if cuisine.lower() not in r["cuisine"].lower():continue
        ds=[d for d in D.values() if d["restaurant_id"]==r["id"] and not unsafe(d,p) and d["spice_level"]>=min_spice
            and (not veg_only or d["veg_type"]=="veg") and (max_price is None or d["price"]<=max_price)
            and all(w in (d["name"]+" "+r["name"]+" "+r["cuisine"]).lower() for w in words)
            and (max_eta is None or eta(r,p,d["prep_minutes"])<=max_eta)]
        if ds:
            ds.sort(key=lambda d:-d["rating"])
            out.append({**safe_r(r),"dishes":[{**d,"eta_minutes":eta(r,p,d["prep_minutes"])} for d in ds[:3]]})
    return {"restaurants":sorted(out,key=lambda x:-x["rating"])[:8]}
def get_menu(u,restaurant_id):
    r=R.get(restaurant_id)
    if not r:raise Err("no such restaurant")
    p=profile(u)
    return {"restaurant":safe_r(r),"dishes":[{**d,"allowed":not unsafe(d,p),"blocked_reason":unsafe(d,p)}
            for d in D.values() if d["restaurant_id"]==restaurant_id]}
def view_cart(u):
    c=cart(u);p=profile(u)
    items=[{"dish_id":i,"name":D[i]["name"],"quantity":n,"price":D[i]["price"],"amount":n*D[i]["price"]} for i,n in c.items()]
    total=sum(i["amount"] for i in items)
    r=R[D[next(iter(c))]["restaurant_id"]] if c else None
    return {"items":items,"total":total,"budget":p["budget"],"over_budget":total>p["budget"],
      "restaurant":safe_r(r) if r else None,
      "eta_minutes":eta(r,p,max(D[i]["prep_minutes"] for i in c)) if r else None}
def add_to_cart(u,dish_id,quantity=1,allow_over_budget=False):
    """Sets the dish's quantity in the cart. 0 removes it."""
    with lock:
        d=D.get(dish_id);c=cart(u);p=profile(u)
        if not d:raise Err("no such dish")
        if not isinstance(quantity,int) or not 0<=quantity<=50:raise Err("quantity must be 0-50")
        if quantity:
            if unsafe(d,p):raise Err("Blocked: "+unsafe(d,p))
            if not R[d["restaurant_id"]]["is_open"]:raise Err("restaurant is closed")
            if any(D[i]["restaurant_id"]!=d["restaurant_id"] for i in c if i!=dish_id):
                raise Err("cart has items from another restaurant; remove those first")
            c[dish_id]=quantity
            total=sum(D[i]["price"]*n for i,n in c.items())
            if total>p["budget"] and not allow_over_budget:
                raise Err(f"total {total} exceeds budget {p['budget']}; ask the user before setting allow_over_budget")
        else:c.pop(dish_id,None)
        q("update users set cart=? where id=?",json.dumps(c),u)
        return view_cart(u)
def check(u):
    c=cart(u);p=profile(u)
    if not c:raise Err("cart is empty")
    for i in c:
        if unsafe(D[i],p):raise Err("Blocked: "+unsafe(D[i],p))
        if not R[D[i]["restaurant_id"]]["is_open"]:raise Err("restaurant is closed")
    return json.dumps(c,sort_keys=True)
def preview_order(u):
    with lock:
        snap=check(u);v=view_cart(u);cid=secrets.token_urlsafe(12)
        q("insert into confirms(id,uid,cart,exp) values(?,?,?,?)",cid,u,snap,time.time()+300)
    return {**v,"confirmation_id":cid,"expires_in_seconds":300,"needs_high_value_confirmation":v["total"]>2000}
def place_order(u,confirmation_id,confirm_high_value=False):
    with lock:
        row=q("select cart,exp,used from confirms where id=? and uid=?",confirmation_id,u)
        if not row or row[0][2] or row[0][1]<time.time():raise Err("invalid or expired confirmation id; call preview_order")
        if check(u)!=row[0][0]:raise Err("cart changed; call preview_order again")
        v=view_cart(u)
        if v["total"]>2000 and confirm_high_value is not True:
            raise Err("order is above 2000: ask the user again, then set confirm_high_value")
        oid="O"+secrets.token_hex(6)
        q("update confirms set used=1 where id=?",confirmation_id)
        q("insert into orders(id,uid,data,at) values(?,?,?,?)",oid,u,json.dumps(v),time.time())
        q("update users set cart='{}' where id=?",u)
        return track_order(u,oid)
def track_order(u,order_id):
    row=q("select data,at,cancelled from orders where id=? and uid=?",order_id,u)
    if not row:raise Err("no such order")
    data,at,x=row[0];S=["PLACED","ACCEPTED","PREPARING","OUT_FOR_DELIVERY","DELIVERED"]
    status="CANCELLED" if x else S[min(4,int((time.time()-at)/float(os.getenv("STEP_SECONDS","30"))))]
    return {"order_id":order_id,"status":status,"order":json.loads(data)}
def cancel_order(u,order_id):
    with lock:
        if track_order(u,order_id)["status"] not in("PLACED","ACCEPTED"):raise Err("too late to cancel")
        q("update orders set cancelled=1 where id=?",order_id)
        return track_order(u,order_id)

def list_orders(u):
    rows=q("select id from orders where uid=? order by at desc",u)
    return {"orders":[track_order(u,r[0]) for r in rows]}

S,N,I,B={"type":"string"},{"type":"number"},{"type":"integer"},{"type":"boolean"}
def obj(props,req=()):return {"type":"object","properties":props,"required":list(req),"additionalProperties":False}
A={"type":"array","items":{"type":"object"}};O={"type":["object","null"]}
CART={"items":A,"total":N,"budget":N,"over_budget":B,"restaurant":O,"eta_minutes":{"type":["integer","null"]}}
ORDER={"order_id":S,"status":S,"order":{"type":"object"}}
SPEC=[
 (search_restaurants,"Search open restaurants and safe dishes in the user's city",
   dict(query=S,cuisine=S,max_price=N,min_rating=N,min_spice=I,max_eta=N,veg_only=B),(),{"restaurants":A}),
 (get_menu,"Menu with an allowed flag per dish",{"restaurant_id":S},["restaurant_id"],{"restaurant":O,"dishes":A}),
 (add_to_cart,"Set a dish's quantity in the cart (0 removes it)",
   {"dish_id":S,"quantity":I,"allow_over_budget":B},["dish_id"],CART),
 (view_cart,"Show the cart",{},(),CART),
 (preview_order,"Preview the cart and get a confirmation id",{},(),
   {**CART,"confirmation_id":S,"expires_in_seconds":I,"needs_high_value_confirmation":B}),
 (place_order,"Place the order. Only after the user says yes to a preview",
   {"confirmation_id":S,"confirm_high_value":B},["confirmation_id"],ORDER),
 (track_order,"Order status",{"order_id":S},["order_id"],ORDER),
 (cancel_order,"Cancel before preparation starts",{"order_id":S},["order_id"],ORDER),
 (list_orders,"The user's orders with live status",{},(),{"orders":A})]
TOOLS=[{"name":f.__name__,"description":d,"inputSchema":obj(p,r),"outputSchema":obj(o)} for f,d,p,r,o in SPEC]
FN={s[0].__name__:s[0] for s in SPEC}
def call(u,name,args):
    try:return FN[name](u,**(args or {})),False
    except Err as e:return {"error":str(e)},True
    except (KeyError,TypeError,ValueError,AttributeError):return {"error":"bad tool name or arguments"},True

def wsgi_application(environ,start_response):
    path=environ.get("PATH_INFO","/")
    method=environ.get("REQUEST_METHOD","GET").upper()

    def respond(code,body=None,content_type="application/json"):
        if body is None:
            payload=b""
        elif isinstance(body,(bytes,bytearray)):
            payload=bytes(body)
        elif content_type.startswith("application/json"):
            payload=json.dumps(body).encode()
        else:
            payload=str(body).encode()
        headers=[
            ("Content-Type",content_type),
            ("Content-Length",str(len(payload))),
        ]
        start_response(str(code)+" "+{200:"OK",400:"Bad Request",401:"Unauthorized",404:"Not Found",413:"Payload Too Large"}.get(code,"Error"),headers)
        return [payload]

    def bearer_user():
        auth=environ.get("HTTP_AUTHORIZATION","")
        row=q("select uid from tokens where hash=?",h(auth[7:])) if auth.startswith("Bearer ") else []
        return row[0][0] if row else None

    try:
        if method=="GET":
            if path=="/":
                index_path=os.path.join(os.path.dirname(__file__),"index.html")
                with open(index_path,"rb") as f:
                    return respond(200,f.read(),"text/html; charset=utf-8")
            u=bearer_user()
            if path=="/api/cart" and u:
                return respond(200,view_cart(u))
            return respond(404,{"error":"not found"})

        if method=="POST":
            length=int(environ.get("CONTENT_LENGTH","0") or 0)
            if length>100000:
                return respond(413,{"error":"too large"})
            raw=environ["wsgi.input"].read(length) if length else b"{}"
            b=json.loads(raw or b"{}")

            if path=="/api/eval/token":
                return respond(200,{"token":signup(b,True)})
            if path=="/api/signup":
                return respond(200,{"token":signup(b)})
            if path=="/api/login":
                return respond(200,{"token":login(b)})

            u=bearer_user()
            if not u:
                return respond(401,{"error":"bearer token required"})
            if path.startswith("/api/tool/"):
                name=path[len("/api/tool/"):]
                if name not in FN:
                    return respond(404,{"error":"no such tool"})
                out,bad=call(u,name,b)
                return respond(400 if bad else 200,out)
            if path=="/api/chat":
                events=[]
                def emit(event):
                    events.append("data: "+json.dumps(event)+"\n\n")
                try:
                    agent.run(u,str(b["message"]),call,TOOLS,emit)
                except agent.RateLimited:
                    emit({"type":"text","text":"Genie is rate limited by the LLM provider right now. Wait a bit and try again."})
                except Exception as e:
                    emit({"type":"text","text":f"Genie failed: {e}"})
                return respond(200,"".join(events),"text/event-stream")
            if path=="/mcp":
                m,i,p=b.get("method"),b.get("id"),b.get("params",{})
                if i is None:
                    return respond(202)
                if m=="initialize":
                    res={"protocolVersion":"2025-06-18","capabilities":{"tools":{}},"serverInfo":{"name":"twiggy","version":"1.0"}}
                elif m=="ping":
                    res={}
                elif m=="tools/list":
                    res={"tools":TOOLS}
                elif m=="tools/call":
                    out,bad=call(u,p.get("name"),p.get("arguments"))
                    res={"content":[{"type":"text","text":json.dumps(out)}],"isError":bad}
                    if not bad:
                        res["structuredContent"]=out
                else:
                    return respond(200,{"jsonrpc":"2.0","id":i,"error":{"code":-32601,"message":"unknown method"}})
                return respond(200,{"jsonrpc":"2.0","id":i,"result":res})
            return respond(404,{"error":"not found"})
        return respond(404,{"error":"not found"})
    except Err as e:
        return respond(400,{"error":str(e)})
    except (ValueError,KeyError,TypeError,AttributeError):
        return respond(400,{"error":"bad request"})

class H(BaseHTTPRequestHandler):
    def send(s,code,body=None,type_="application/json"):
        b=b"" if body is None else (body if type_!="application/json" else json.dumps(body).encode())
        s.send_response(code);s.send_header("Content-Type",type_)
        s.send_header("Content-Length",str(len(b)));s.end_headers();s.wfile.write(b)
    def user(s):
        auth=s.headers.get("Authorization","")
        row=q("select uid from tokens where hash=?",h(auth[7:])) if auth.startswith("Bearer ") else []
        return row[0][0] if row else None
    def do_GET(s):
        if s.path=="/":
            return s.send(200,open(os.path.join(os.path.dirname(__file__),"index.html"),"rb").read(),"text/html; charset=utf-8")
        u=s.user()
        if s.path=="/api/cart" and u:return s.send(200,view_cart(u))
        s.send(404,{"error":"not found"})
    def do_POST(s):
        try:
            n=int(s.headers.get("Content-Length",0))
            if n>100000:return s.send(413,{"error":"too large"})
            b=json.loads(s.rfile.read(n) or b"{}")
            if s.path=="/api/eval/token":return s.send(200,{"token":signup(b,True)})
            if s.path=="/api/signup":return s.send(200,{"token":signup(b)})
            if s.path=="/api/login":return s.send(200,{"token":login(b)})
            u=s.user()
            if not u:return s.send(401,{"error":"bearer token required"})
            if s.path.startswith("/api/tool/"):
                name=s.path[len("/api/tool/"):]
                if name not in FN:return s.send(404,{"error":"no such tool"})
                out,bad=call(u,name,b)
                return s.send(400 if bad else 200,out)
            if s.path=="/api/chat":
                s.send_response(200);s.send_header("Content-Type","text/event-stream");s.end_headers()
                def emit(e):s.wfile.write(f"data: {json.dumps(e)}\n\n".encode());s.wfile.flush()
                try:agent.run(u,str(b["message"]),call,TOOLS,emit)
                except agent.RateLimited:emit({"type":"text","text":"Genie is rate limited by the LLM provider right now. Wait a bit and try again."})
                except Exception as e:emit({"type":"text","text":f"Genie failed: {e}"})
                return
            if s.path!="/mcp":return s.send(404,{"error":"not found"})
            m,i,p=b.get("method"),b.get("id"),b.get("params",{})
            if i is None:return s.send(202)
            if m=="initialize":res={"protocolVersion":"2025-06-18","capabilities":{"tools":{}},"serverInfo":{"name":"twiggy","version":"1.0"}}
            elif m=="ping":res={}
            elif m=="tools/list":res={"tools":TOOLS}
            elif m=="tools/call":
                out,bad=call(u,p.get("name"),p.get("arguments"))
                res={"content":[{"type":"text","text":json.dumps(out)}],"isError":bad}
                if not bad:res["structuredContent"]=out
            else:return s.send(200,{"jsonrpc":"2.0","id":i,"error":{"code":-32601,"message":"unknown method"}})
            s.send(200,{"jsonrpc":"2.0","id":i,"result":res})
        except Err as e:s.send(400,{"error":str(e)})
        except (ValueError,KeyError,TypeError,AttributeError):s.send(400,{"error":"bad request"})
if __name__=="__main__":
    print("data ok:",data.verify())
    ThreadingHTTPServer(("0.0.0.0",int(os.getenv("PORT","8000"))),H).serve_forever()
