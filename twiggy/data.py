"""Loads the Twiggy dataset. CSV is the source; JSON is checked against it."""
import csv,json,os
DIR=os.path.join(os.path.dirname(os.path.abspath(__file__)),"data")
def _b(v): return v=="True"
def _list(v): return [a for a in v.split(";") if a] if v else []
SCHEMA={
 "restaurants":{"id":str,"name":str,"city":str,"cuisine":str,"description":str,"lat":float,"lng":float,
   "rating":float,"open_hours":str,"is_open":_b,"price_band":int},
 "dishes":{"id":str,"restaurant_id":str,"name":str,"veg_type":str,"jain_friendly":_b,"spice_level":int,
   "allergens":_list,"price":int,"prep_minutes":int,"rating":float},
}
def read_csv(name):
    with open(os.path.join(DIR,name+".csv"),encoding="utf-8",newline="") as f:
        return [{k:SCHEMA[name][k](v) for k,v in row.items()} for row in csv.DictReader(f)]
def read_json(name):
    with open(os.path.join(DIR,name+".json"),encoding="utf-8") as f: return json.load(f)
def verify():
    """Raises if the CSV and JSON disagree. Returns counts."""
    out={}
    for name in SCHEMA:
        csv_rows,js=read_csv(name),read_json(name)
        if len(csv_rows)!=len(js): raise ValueError(f"{name}: csv {len(csv_rows)} rows, json {len(js)}")
        jm={r["id"]:r for r in js}
        for r in csv_rows:
            j=jm.get(r["id"])
            if j is None or any(j[k]!=v for k,v in r.items()):
                raise ValueError(f"{name} {r['id']} differs between csv and json")
        out[name]=len(csv_rows)
    return out
