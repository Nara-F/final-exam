from pathlib import Path
def read(s):
 return [x.split('|') for x in Path(s+'.txt').read_text().splitlines()]
lessons,calc,extra,score,more=[read(n) for n in ['概念课','演算','衔接','评分','补充评分']]
def build(data):
 for i,g in enumerate(data):
  for j,q in enumerate(g[1:]):
   if j<2:
    intro,*old=q.pop()
    given,*lines=calc[2*i+j]
    q.append([given+intro]+[[*v.split('~')[:1],o,v.split('~')[1]] for o,v in zip(old,lines)])
   else:q.append(None)
   q.append(score[4*i+j])
  src,stem,given,*rest=extra[i]
  q=[src,stem,'',*rest[4:7],[given]+[[x.split('~')[0],x.split('~')[1],''] for x in rest[:4]],more[i]+[rest[-1]]]
  g.append(q)
  assert len(g)==6 and all(len(q)==8 and len(q[-1])==4 for q in g[1:])
 return data
