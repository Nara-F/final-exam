"""在本目录运行 python3 生成.py，再用 node 验收.cjs 打印及验收。"""
import json, re, runpy
from pathlib import Path
here=Path(__file__).resolve().parent
root=here.parent
read=lambda f:(here/f).read_text()
source,=(root/'资料').glob('*.pdf')
rank='M5 M4 E1 E2 M8 M7 M3 M6 M1 M2 E3 E4 O3 O2 O4 O1 O6 E6 O7 O5 E5 E7 J1 O8'.split()
path='M1 O1 M2 M3 M4 J1 M5 M7 M6 M8 E4 E5 E2 E3 E7 E6 E1 O2 O3 O4 O7 O5 O6 O8'.split()
route=[rank.index(t) for t in path]
topics={g['id']:g for f in ('测量','光学','电学','判据') for g in runpy.run_path(str(here/(f+'.py')))['topics']}
assert set(topics)==set(rank)==set(path) and len(set(route))==24
G=[topics[t] for t in rank]
seen=set()
for g in G:
 assert 4<=len(g['qs'])<=5 and 2<=len(g['warm'])<=3,g['id']
 for q in g['qs']:
  src,stem,trans,steps,answer,points,trap=q
  assert all(q) and len(points)>=2 and all(len(s)==2 for s in steps) and stem not in seen,(g['id'],src)
  seen.add(stem)
stats=f'24 类　·　训练 {len(seen)-48} 题　·　测试 48 题'
html=read('模板.html').replace('__LAB__',read('演示.js')).replace('__STATS__',stats).replace('__PATH__',str(route)).replace('__NOTES__',read('补遗.html')).replace('__SOURCE__',str(source.relative_to(root))).replace('__DATA__',json.dumps(G,ensure_ascii=False).replace('</script','<\\/script'))
(root/'题型汇编.html').write_text(html)
idx=f'''# 大学物理实验｜{stats}

[离线练习](题型汇编.html) · [六页速记](全局总结.pdf) · [模拟题八套](<{source.relative_to(root)}>)

唯一原件为上述 33 页 PDF，页码按文件页，从 1 开始。S1–S8 依文件顺序编号。未收到本次考纲、教师划重点、指定教材或统一评分细则。这里的排名是练习顺序建议，不能推断本次概率或分值。优先跨卷可迁移的综合计算，其次看设计题可得分值、选做限制、基础小题复现与对其他题的帮助。卷八单题 50 分仅见该卷，故列在两项通用计算之后。卷六、七含选做，不能把可选题分值相加。

所有解答独立推导，得分点为建议。标“原题”允许重排、转写和修正明显字形，改变条件、补充假设或合并任务时见各题来源。原卷分步分值可在答案页核查，尤其 S1 综合、S2 计算、S8 计算与设计。S6、S7 缺答案。索引和 PDF 不列测试答案。

## 零基础路线

'''+ ' → '.join(f'{n+1:02d} {G[n]["name"]}' for n in route)+'''

## 题型与优先级

|排名|解题任务|训练＋测试|排序依据|资料定位（中文数字表示卷）|
|---|---|---|---|---|
'''
for j,g in enumerate(G,1):
 idx+=f"|{j:02d}|[{g['name']}](题型汇编.html#{j})|{len(g['qs'])-2}＋2|{g['why']}|{g['refs']}|\n"
idx+='\n'+re.sub('[MOEJ][1-9]',lambda m:f'第{rank.index(m[0])+1:02d}类',read('映射.md'))
idx+='\n## 逐题出处\n\n每行按训练、测试的实际显示次序列出。\n\n'
for j,g in enumerate(G,1):
 idx+=f"### {j:02d} {g['name']}\n\n"
 for k,q in enumerate(g['qs']):
  n=len(g['qs'])-2
  idx+=f"- {'训练'+str(k+1) if k<n else '测试'+str(k-n+1)}　{q[0]}\n"
 idx+='\n'
(root/'资料索引.md').write_text(idx.rstrip()+'\n')
titles=['综合计算与设计','数据处理与精度','误差与电阻','示波与读数','光学与形变','判据与实验原理']
checks=['检查结果的量纲。先写测量模型，后代入数值，最后统一修约。设计题注明实际读什么、保持什么不变。','先分清仪器给的是限差还是标准不确定度。写清是否除以 √3。严格小于时，恰好相等不能过关。','记录有效数字时保留末位零。准备接线时，先核对电压、电流和功率三个限制。','先看仪器处于哪种工作方式。看清刻度与看清目标分两步调，移动眼睛检查是否有相对滑动。','同向逼近可减少回程差。成对作差能去掉共同的常量偏置，仍要检查比例系数。','判断题留心“一定”“完全消除”。写出成立条件，遇到缺参数的题先列比较式。']
pages=''
tips=read("速记提示.txt").splitlines()
for p,title in enumerate(titles):
 cards=''
 for k in range(p*4,p*4+4):
  g=G[k]
  cards+=f'<article><h2><b>{k+1:02d}</b>{g["name"]}</h2><div>{g["brief"]}</div><small>{tips[k]}</small></article>'
 pages+=f'<section><header>大学物理实验　 /　考前速记<span>0{p+1}　/　06</span></header><h1>{title}</h1>{cards}<footer><strong>交卷前</strong>　{checks[p]}</footer></section>'
(here/'速记.html').write_text(read('打印.html').replace('PAGES',pages))
print(stats)
