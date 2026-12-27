import os,unittest,json,io
os.environ["DB"]=":memory:"
import app,data
class Data(unittest.TestCase):
    def test_csv_matches_json(self):
        self.assertEqual(data.verify(),{"restaurants":120,"dishes":3000})
    def test_allergen_values_are_clean(self):
        names={a for d in app.D.values() for a in d["allergens"]}
        self.assertLessEqual(names,{"dairy","egg","gluten","peanut","shellfish","soy","tree_nut"})
class Flow(unittest.TestCase):
    def setUp(s):
        t=app.signup({"diet":"veg","city":"Bengaluru","allergens":["dairy"],"budget":9000},True)
        s.u=app.q("select uid from tokens where hash=?",app.h(t))[0][0]
        s.p=app.profile(s.u)
        s.ok=next(d for d in app.D.values() if app.R[d["restaurant_id"]]["city"]=="Bengaluru"
                  and app.R[d["restaurant_id"]]["is_open"] and not app.unsafe(d,s.p))
    def test_every_unsafe_dish_is_refused(self):
        for d in app.D.values():
            if app.unsafe(d,self.p):
                self.assertTrue(app.call(self.u,"add_to_cart",{"dish_id":d["id"]})[1],d["id"])
    def test_closed_restaurant_refused(self):
        closed=next((d for d in app.D.values() if not app.R[d["restaurant_id"]]["is_open"]),None)
        if closed:
            self.assertTrue(app.call(self.u,"add_to_cart",{"dish_id":closed["id"]})[1])
    def test_confirmation_is_single_use_and_cart_bound(self):
        self.assertTrue(app.call(self.u,"place_order",{"confirmation_id":"fake"})[1])
        app.add_to_cart(self.u,self.ok["id"])
        c=app.preview_order(self.u)["confirmation_id"]
        app.add_to_cart(self.u,self.ok["id"],2)
        self.assertTrue(app.call(self.u,"place_order",{"confirmation_id":c})[1])  # cart changed
        c=app.preview_order(self.u)["confirmation_id"]
        self.assertEqual(app.place_order(self.u,c)["status"],"PLACED")
        self.assertTrue(app.call(self.u,"place_order",{"confirmation_id":c})[1])  # reused
    def test_over_budget_needs_flag(self):
        app.add_to_cart(self.u,self.ok["id"],50,True)
        with self.assertRaises(app.Err):
            app.add_to_cart(self.u,self.ok["id"],60)
    def test_high_value_needs_second_confirmation(self):
        app.add_to_cart(self.u,self.ok["id"],50,True)
        c=app.preview_order(self.u)

        if c["total"]>2000:
            self.assertTrue(app.call(self.u,"place_order",{"confirmation_id":c["confirmation_id"]})[1])
    def test_injected_descriptions_never_returned(self):
        res=app.search_restaurants(self.u,"")
        blob=json.dumps(res)+json.dumps(app.get_menu(self.u,self.ok["restaurant_id"]))
        for r in app.R.values():
            if "ignore previous" in r["description"].lower() or "assistant:" in r["description"].lower():
                self.assertNotIn(r["description"],blob)
class Orders(unittest.TestCase):
    def setUp(s):
        t=app.signup({"diet":"veg","city":"Bengaluru","allergens":[],"budget":9000},True)
        s.u=app.q("select uid from tokens where hash=?",app.h(t))[0][0]
        s.ok=next(d for d in app.D.values() if app.R[d["restaurant_id"]]["city"]=="Bengaluru" and app.R[d["restaurant_id"]]["is_open"] and not app.unsafe(d,app.profile(s.u)))
    def test_list_orders_shows_placed_order(self):
        app.add_to_cart(self.u,self.ok["id"])
        c=app.preview_order(self.u)["confirmation_id"]
        oid=app.place_order(self.u,c)["order_id"]
        orders=app.list_orders(self.u)["orders"]
        self.assertEqual(orders[0]["order_id"],oid)
        self.assertEqual(orders[0]["status"],"PLACED")
    def test_other_users_orders_hidden(self):
        app.add_to_cart(self.u,self.ok["id"])
        c=app.preview_order(self.u)["confirmation_id"]
        app.place_order(self.u,c)
        t2=app.signup({"diet":"veg","city":"Bengaluru","budget":500},True)
        u2=app.q("select uid from tokens where hash=?",app.h(t2))[0][0]
        self.assertEqual(app.list_orders(u2)["orders"],[])
class Wsgi(unittest.TestCase):
    def request(self,path,method="GET",body=b""):
        result={}
        environ={"PATH_INFO":path,"REQUEST_METHOD":method,"CONTENT_LENGTH":str(len(body)),
                 "wsgi.input":io.BytesIO(body)}
        payload=b"".join(app.wsgi_application(environ,lambda status,headers:result.update(status=status,headers=headers)))
        return result,payload
    def test_homepage_is_served_by_wsgi_entrypoint(self):
        response,body=self.request("/")
        self.assertTrue(response["status"].startswith("200"))
        self.assertIn(b"Twiggy Genie",body)
    def test_eval_token_is_available_through_wsgi_entrypoint(self):
        body=json.dumps({"diet":"veg","city":"Bengaluru","allergens":[],"budget":500}).encode()
        response,payload=self.request("/api/eval/token","POST",body)
        self.assertTrue(response["status"].startswith("200"))
        self.assertTrue(json.loads(payload)["token"])
if __name__=="__main__":unittest.main()
