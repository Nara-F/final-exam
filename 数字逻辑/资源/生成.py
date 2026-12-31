from pathlib import Path
import json,os
os.chdir(Path(__file__).parent)
rows=[r.split('|') for r in Path('题库.txt').read_text().splitlines()]
groups=[rows[i:i+5] for i in range(0,len(rows),5)]
assert all(list(map(len,g))==[5,4,4,4,4] for g in groups)
assert len(set(q[1] for g in groups for q in g[1:]))==52
guides={}
for block in Path('带做.txt').read_text().split('#')[1:]:
    key,*lines=block.strip().splitlines()
    steps=[]
    for line in lines:
        question,body,*table=line.split('|')
        grid=[r.split() for r in table[0].split(';')] if table else []
        assert all(len(r)==len(grid[0]) for r in grid),line
        steps.append([question,body,grid])
    assert len(steps)>=3
    guides[int(key)]=steps
assert set(guides)=={5*j+l for j in range(len(groups)) for l in (1,2)}
lessons=[r.split('|') for r in Path('概念课.txt').read_text().splitlines()]
assert len(lessons)==13 and all(len(l)==5 for l in lessons)
def keyed(file):
    for line in Path(file+'.txt').read_text().splitlines():
        key,*fields=line.split('|')
        yield int(key),fields
extra={}
for k,fields in keyed('变式'):
    title,body,*table=fields
    grid=[r.split() for r in table[0].split(';')] if table else []
    assert all(len(r)==len(grid[0]) for r in grid),k
    extra.setdefault(k,[]).append([title,body,grid])
figs={k:v[0].replace(';','\n') for k,v in keyed('图示')}
keys=[k for k in range(65) if k%5]
checks={k:r.split('|') for k,r in zip(keys,Path('核对.txt').read_text().splitlines(),strict=True)}
assert all(len(c)==3 and len(c[1].split('；'))>=3 and bool(c[0])==(k%5<3) for k,c in checks.items())
def cells(s):
    rows=[r.split() for r in s.split(';')] if s else []
    assert all(len(r)==len(rows[0]) for r in rows),s
    return rows
intro={}
for block in Path('入门.txt').read_text().split('#')[1:]:
    rank,*lines=block.strip().splitlines()
    slides=[]
    for line in lines:
        title,first,example,*tab=line.split('|')
        slides.append([title,first,example,cells(tab[0] if tab else '')])
    intro[int(rank)-1]=slides
assert set(intro)==set(range(13))
tryone=dict(keyed('试一步'))
review=dict(keyed('测后'))
assert set(tryone)==set(guides) and set(review)==set(keys)-set(guides)
assert all(len(v) in (6,8) for v in tryone.values())
for k,row in review.items():
    assert len(row) in (4,5)
    review[k]=row[:4]+[cells(row[4] if len(row)>4 else '')]
data=dict(intro=intro,tryone=tryone,review=review,lessons=lessons,extra=extra,figs=figs,checks=checks)
units=[]
for block in Path('专项.txt').read_text().split('#')[1:]:
    u=[line.split('|') for line in block.strip().splitlines()]
    assert len(u)==5 and len(u[0])==6
    for q in u[1:]:
        assert len(q) in (8,9) and all('：' in a for a in q[3:5]) and len(q[6].split('；'))>=3,q
        if len(q)==9:cells(q[8])
    units.append(u)
assert len({q[1] for g in groups+units for q in g[1:]})==84
Path('../题型汇编.html').write_text(Path('模板.html').read_text().replace('/*专项*/',Path('专项.js').read_text().replace('UNITDATA',json.dumps(units,ensure_ascii=False))).replace('/*实验样式*/',Path('演示.css').read_text()).replace('/*实验脚本*/',Path('演示.js').read_text()+'\n'+'\n'.join(Path(f'0{j}实验.js').read_text() for j in (1,2,3))).replace('LESSONS',json.dumps(data,ensure_ascii=False)).replace('GUIDES',json.dumps(guides,ensure_ascii=False)).replace('DATASET',json.dumps(groups,ensure_ascii=False)))
idx='''# 数字逻辑 ｜ 2026.12
A、B 指资料目录的两张课堂照片。以 B 印刷分值为准，选择 20、判断 10、简答 20、设计 30、不完全状态表 10、时序分析 10。简答每题约 5、设计每题约 10 取自红笔估计。A 补足真值表、三种码、D/JK、译码器、状态图、时序和自启动。判断具体范围未写，以两图为主，另标旧题补充。

## 资料定位
保留原文件于 ../reference/数字逻辑 和 ../reference/数字逻辑B。卷后数字为《数字逻辑-试卷》PDF 文件页码，离散数学目录的同名卷不重复计。核对前 20 页的匹配题目并补查 21–33 页复习材料，旧分值不沿用。逻为《逻辑部分复习题》PDF，只取第 4、5、7 页可转换的布尔题，其余谓词推理等舍弃。

数、组、同中、同下分别为数字逻辑目录第 1、3、4 中、4 下章幻灯片。复为 2019 秋复习汇总，4–5、10–18、24–27 页参考题型，忽略旧题制。集为数字逻辑B 第 6 章，29、47–50、66、95 页用于译码、选择器和 PLA。B 版大纲只核对课程目标。两版第 1–4 章按主题合并，第 1 章用于 07、11，第 2 章用于 06、08、09、11，第 3 章用于 04、10，第 4 上用于 01、02、12，中下用于 01–03。两版第 5 章异步分析不纳入。毛法尧《数字逻辑》第 2 版扫描本据目录第 7 页定位 1.3、2.4、3.4，不作逐页题源。未扩展异步分析、状态编码专项或软件实验。

## 排序和题目
按独立大题、跨题型复用、单项分值和作答步骤综合估计。客观题为整栏分值，不能累加到具体考点。每行来源按训 1、训 2、测 1、测 2 排列。原题统一符号并压缩措辞，变更条件标改编。解答均为推导或据课件整理，评分点为建议。无本次正式卷和官方评分细则。

'''
for i,(h,*qs) in enumerate(groups,1):
 if i in (1,3,6,8,9): qs[:2]=qs[1::-1]
 idx+=f'- {i:02} {h[0]} ｜ {h[1]} ｜ '+ ' / '.join(q[0] for q in qs)+'\n'
idx+='\n## 零基础学习路线与训练补充\n11 → 07 → 08 → 09 → 06 → 04 → 10 → 05 → 12 → 02 → 01 → 03 → 13。每类两道热身。题内标注的自拟变式仅用于衔接，不计入独立题量。\n'
idx+='\n## 逐题衔接检查\n每行给出本类两道训练的独立练习和两道测试的复盘要点。试一步、入门演示及测试解析均为自行设计或推导，不额外计题。\n\n'
for j,g in enumerate(groups):
    idx+=f'### {j+1:02} {g[0][0]}\n'
    for n,l in enumerate(([2,1] if j in (0,2,5,7,8) else [1,2]),1):
        idx+=f'- 训 {n}　{tryone[5*j+l][0]}\n'
    for l in (3,4):
        r=review[5*j+l]
        idx+=f'- 测 {l-2}　{r[0]} → {r[2]}\n'
    idx+='\n'
idx+='\n## 器件图核对\n第 05、10 类外形图按 TI 的 16 脚直插封装顶视方向绘制。仅用于说明课内器件，不新增型号记忆要求。[74HC153 双四选一](https://www.ti.com/lit/ds/symlink/sn74hc153.pdf) 只演示第一组。[74LS138 译码器](https://www.ti.com/lit/ds/symlink/sn74ls138.pdf) 用逻辑值模拟，图中的输出编号与物理脚号分别标注。\n'
idx+='\n卷4 七①（10）与七②（04）共用一组函数。两类训练页提供同一原题的接线与编程练习，不重复计题。\n'
idx+="动手练沿用 01 卷5 八、02 复10、03 同中33–35、04 组37、05 集49 的训练任务，分步检查，不另计题。\n"
idx+=Path('专项索引.md').read_text()
for h,*qs in sorted(units,key=lambda u:u[0][0]):
    idx+='\n### '+h[0]+' '+h[1]+'\n'+h[2]+'\n'
    for tag,q in zip(('训 1','训 2','测 1','测 2'),qs):
        idx+='- '+tag+' · '+q[0]+' ｜ '+q[1]+'\n'
for note in ('前三章考点','一章复审','二章复审','三章复审'):
    idx+='\n'+Path(note+'.md').read_text().strip()+'\n'
idx+='\n'+Path('01-03复审.md').read_text().strip()+'\n'
Path('../资料索引.md').write_text(idx)
s='''<!doctype html><meta charset=utf-8><style>@page{size:A4;margin:0}body{margin:0;font:11.6pt/1.65 "Noto Sans CJK SC";color:#152c42}section{height:296mm;padding:15mm 17mm;box-sizing:border-box;break-after:page;position:relative}header,footer{color:#087568;font-weight:bold;letter-spacing:1px;display:flex;justify-content:space-between;border-bottom:2px solid;padding-bottom:8px}footer{position:absolute;bottom:12mm;left:17mm;right:17mm;border:0;border-top:1px solid;padding-top:8px;font-size:10pt}h1{font-size:24pt;margin:12px 0}h2{font-size:16pt;margin:16px 0 4px;color:#07675f}p{margin:5px 0}aside{background:#edf6f4;padding:7px 12px;border-left:3px solid #178778}b{color:#994510}article{margin-top:24px;background:#f3f5fa;padding:14px}</style>'''
for j,(a,b,title,extra) in enumerate([(0,3,'时序大题的三条解题路径',''),(3,6,'从真值表到接线与圈图',''),(6,9,'补码计算、化简与证明',''),(9,11,'译码、标准式与码制','三变量速查｜ABC 从高到低。<p>编号　0　　1　　2　　3　　4　　5　　6　　7</p><p>地址　000　001　010　011　100　101　110　111</p><p>例如 010 对应 m₂=A′BC′，M₂=A+B′+C。若仅该行输出 0，直接写 F=M₂，低有效译码器可直接取 L₂。</p><p>从真值表写标准式时，缺少的变量用 X+X′ 补齐乘积项。变量的书写顺序决定编号。</p>'),(11,13,'器件辨析与考场检查','整卷核对 ｜ 100 分<p>选择 20　判断 10　简答 20　设计 30　状态表 10　时序分析 10</p><p>简答逐项核对字长、等号依据、真值行数和圈图覆盖。设计逐项标注变量顺序、使能、取反、时钟及输出端。</p><p>状态化简交隐含表、相容类、闭覆盖和化简表。时序分析交激励、次态、输出、表、图及功能说明，按题意补波形与自启动检查。</p><p>符号约定 ｜ + 为或，连写为与，′ 为非，⊕ 为异或，Q⁺ 为次态。</p>')],1):
 s+=f'<section><header>数字逻辑　/　考前速记<span>2026.12　　{j:02} / 06</span></header><h1>{title}</h1>'
 for i in range(a,b):
  n,r,x,y,z=groups[i][0]
  s+=f'<h2>{i+1:02}　{n}</h2><p>{x}</p><aside>{y}</aside><p><b>检查　</b>{z}</p>'
 if extra:s+='<article>'+extra+'</article>'
 s+='<footer>数字逻辑　 /　 题型编号与离线题库一致<span>范围依据　课堂照片 A + B</span></footer></section>'
Path('速记.html').write_text(s+Path('速记增补.html').read_text())
