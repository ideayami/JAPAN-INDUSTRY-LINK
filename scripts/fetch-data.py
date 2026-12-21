#!/usr/bin/env python3
"""統計ダッシュボードAPIから製造業関連の都道府県別統計を再取得し public/data を更新する。完全無料・PDL1.0。"""
import urllib.request, urllib.parse, json, os, re
BASE='https://dashboard.e-stat.go.jp/api/1.0/Json'
ROOT=os.path.join(os.path.dirname(__file__),'..','public','data')
NEW=[
 ("従業者数（製造業）","0701020201000210050","人"),
 ("１企業当たり年間売上高（製造業）（個人企業）","0701320100000010030","千円"),
 ("１企業当たり年間営業利益（製造業）（個人企業）","0701330100000010030","千円"),
 ("標準価格（対前年平均変動率）（工業地）","0703020000000030030","%"),
 ("工業・準工業地域面積","1405060203000010010","ha"),
 ("専修学校生徒数（工業関係）","1201051200000010010","人"),
 ("各種学校生徒数（工業関係）","1201051300000010010","人"),
]
def arr(x): return x if isinstance(x,list) else [x] if x else []
def get(code):
 u=BASE+'/getData?'+urllib.parse.urlencode({'Lang':'JP','IndicatorCode':code,'Cycle':'3','RegionalRank':'3','IsSeasonalAdjustment':'1','MetaGetFlg':'Y'})
 req=urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'})
 return json.load(urllib.request.urlopen(req,timeout=90))
meta=json.load(open(os.path.join(ROOT,'statistics.json')))
indicators=[(i['indicator'],i['code'],i['unit']) for i in meta['indicators']]
codes={c for _,c,_ in indicators}
for n in NEW:
 if n[1] not in codes: indicators.append(n)
rows=[]; ind_meta=[]
for name,code,unit in indicators:
 j=get(code); data=j['GET_STATS']['STATISTICAL_DATA']
 regions={}
 for obj in arr(data.get('CLASS_INF',{}).get('CLASS_OBJ')):
  if obj.get('@id')=='regionCode':
   for c in arr(obj.get('CLASS')): regions[c['@code']]=c.get('$') or c.get('@name')
 got=[]
 for o in arr(data.get('DATA_INF',{}).get('DATA_OBJ')):
  v=o['VALUE']; m=re.match(r'(\d{4})CY00$',v.get('@time',''))
  if not m: continue
  year=int(m.group(1))
  if year<2005 or year>2026: continue
  pref=regions.get(v.get('@regionCode'))
  if not pref or pref=='全国': continue
  raw=str(v.get('$','')).replace(',','').strip()
  if raw=='': continue
  try: val=float(raw)
  except: continue
  if val==int(val): val=int(val)
  got.append([pref,name,year,val,unit])
 # dedupe
 seen={}
 for r in got: seen[(r[0],r[2])]=r
 got=sorted(seen.values(),key=lambda r:(r[0],r[2]))
 if not got: raise SystemExit(f'no data {name} {code}')
 years=[r[2] for r in got]
 ind_meta.append({'indicator':name,'code':code,'unit':unit,'years':[min(years),max(years)]})
 rows.extend(got); print(name,len(got),min(years),max(years))
parts=[]
for i in range(0,len(rows),2000):
 fn=f'statistics-{len(parts)+1}.json'; parts.append(fn)
 json.dump({'rows':rows[i:i+2000]},open(os.path.join(ROOT,fn),'w'),ensure_ascii=False,separators=(',',':'))
# remove stale parts
for f in os.listdir(ROOT):
 if re.match(r'statistics-\d+\.json',f) and f not in parts: os.remove(os.path.join(ROOT,f))
meta.update({'retrievedAt':'2026-12-21','indicators':ind_meta,'parts':parts,'total':len(rows)})
json.dump(meta,open(os.path.join(ROOT,'statistics.json'),'w'),ensure_ascii=False,indent=1)
print('TOTAL',len(rows),'indicators',len(ind_meta),'parts',parts)
