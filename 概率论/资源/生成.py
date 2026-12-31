from pathlib import Path
import json,html,os,hashlib
os.chdir(Path(__file__).parent)
rows=[x.split('|') for x in Path('题库.txt').read_text().splitlines()]
assert all(len(r)==(5 if r[0].startswith('#') else 6) for r in rows)
order=[1,2,5,6,3,4,7,8,9,10,11,12,13,14,15]
data=[rows[5*i-5:5*i] for i in order]
for g in data:g[0][0]=g[0][0][1:]
guides=[r.split('|') for r in Path('带做.txt').read_text().splitlines()]
assert len(guides)==30
for i,g in enumerate(data,1):
 for j,name in enumerate('ab'):
  code,*lines=guides[2*i-2+j]
  assert code==f'{i:02}{name}' and len(lines)==5
  g[j+1].append(lines)
from 组装 import build,lessons,extra,more
import copy
courses=[]
for rank,(line,warm) in enumerate(zip(Path('入门课.txt').read_text().splitlines(),lessons,strict=True),1):
 code,*parts=line.split('|')
 assert int(code)==rank and len(parts)==7 and len(warm)==2
 assert all(q.count('~')==1 for q in warm)
 assert len(parts[-1].split('／'))>=3 and all(pair.count('~')==1 for pair in parts[-1].split('／'))
 grid=parts[3].split(';')
 assert all(row.count(',')==grid[0].count(',') for row in grid)
 courses.append([html.escape(t) for t in (*parts,*warm)])
assert len(courses)==len(data)==15
safe=json.loads(json.dumps(build(copy.deepcopy(data)),ensure_ascii=False).replace('&','&amp;').replace('<','&lt;').replace('>','&gt;'))
starts=[line.split('|') for line in Path('起笔.txt').read_text().splitlines()]
for g,questions in zip(safe,starts,strict=True):
 for q,question in zip((g[1],g[2],g[5]),questions,strict=True):
  assert question
  q[6].insert(1,html.escape(question))
import 专项 as supplement
def escaped(value):
 if isinstance(value,list):return [escaped(x) for x in value]
 return html.escape(value) if isinstance(value,str) else value
courses[6][6]+='／'+escaped(supplement.practice)
courses.extend(escaped(supplement.courses))
safe[6].append(escaped(supplement.boundary))
safe.extend(escaped([supplement.obj,supplement.proof]))
Path('../题型汇编.html').write_text(Path('页面.html').read_text().replace('/*COURSE*/',Path('交互.js').read_text()).replace('DATA',json.dumps(safe,ensure_ascii=False)).replace('LESSONS',json.dumps(courses,ensure_ascii=False)))
doc='''<!doctype html><meta charset=utf-8><style>@page{size:A4;margin:15mm 16mm}body{margin:0;color:#162e38;font:13pt/1.75 "Noto Sans CJK SC"}section{break-before:page}header{background:#113d42;color:white;padding:12px 18px;font-size:17pt}span{float:right;font-size:12pt;padding-top:5px}h2{font-size:15pt;color:#11685b;margin:23px 0 6px;border-bottom:1px solid #a1bcb6;padding-bottom:4px}b{color:#11685b;margin-right:10px}p{margin:5px 0}aside{background:#edf5f0;padding:6px 10px}footer{font-size:10pt;margin-top:16px;color:#566670}</style>'''
index='''# 概率论与数理统计 · 资料索引

[离线练习](题型汇编.html) · [全局总结](全局总结.pdf) · [逐题出处和推导](资源/题库.txt)

## 选题口径

未见本次明确卷别、考纲、教师通知或排除项。以新增 B 类复习资料和 2017–18、2018–19 两学年的 A/B 课程卷为主。先排反复出现、步骤可拆分的大题，兼顾专题提示与客观题收益。序号均为暂估，不推算命中率。原库与 B 班是指向 reference 的相对链接。17B16 指 2017–18 学年统计 B 课程 A 卷第 16 题，18A六同理。14B 指 2014–15 学年 B 课程 a 卷。强一至三指强化训练，模拟指 20 线上卷，笔指概统笔记章节。

新增《概率统计期末复习_ForGao》（题签“总”后接 PDF 页）第 2 页写冬季线上开卷、50 道选择判断、平时与期末 3 比 7、25 日或 26 日待通知。缺年份及本班确认，不能认作本次通知。第 28 页的 6–10 分也只作历史提示。若沿用客观题形式，优先刷 03、09、10、12、14，再遮住解答快速列式。第 36 页要求证明，故保留证明练习。

习、习三、习四分别对应 B 班 PPT 下的《概率习题课》《概率习题课三》《概率统计习题课四》。极限对应《中心极限定理_JU》。2-5 和第19讲按课件文件名定位。习第 2–3 页第 1 题双重否定与给出的“错”冲突，按独立定义订正。第 4 页第 6 题补集横线按图核读。17A18(2) 解答中 χ²₈ 临界值写成 15.057，按左侧累计概率 0.95 复算为 15.507（代入卡方分布函数分别约为 0.942 和 0.950），结论不变。习四封面为哈尔滨理工大学，仅作练习。原题有压缩措辞、统一符号、补表或拆分独立小问。参考解答和核对项为自行推导，不作官方分步评分。分位一律左侧累计，原表右尾需换算。

## 题型与依据

[零基础带做稿](资源/带做.txt) 按排名编号，a、b 对应每类前两道训练。第 01 类按 b、a 展示，先练矩形再练三角形。每题从读题到检查分五步，可逐步展开或一次看完。

[入门课](资源/入门课.txt) 按题型编号排列，[训练起笔](资源/起笔.txt)按题库 a、b、衔接题排列。例子与热身均为自拟，不计入题量。默认会高数、二进制和基本计算机概念。正文完整展示示例与推导，再用分步小例说明条件变化。热身题点击后核对，考场速查可单独展开。第 03 类先用单次记录引入期望与方差，第 09 类再推广到两个变量。

前 15 类先训练三题再测试两至三题。第 3 题为同类衔接训练，详见[衔接题](资源/衔接.txt)。[概念课](资源/概念课.txt)和[演算](资源/演算.txt)按排名对应。建议从 10 → 06 → 03 → 07 → 04 → 09 → 01 → 13 → 12 → 11 → 14 → 02 → 08 → 05 → 15 → 16 → 17 学习。重复出现的 17A17、17B16、强一16 只选一次。18A七与 17A19 属参数平移，同卷不同独立小问可分列。合计训练 50、测试 36，专项按整组计。

'''
for i,(head,*qs) in enumerate(data):
 if i==0:qs[0],qs[1]=qs[1],qs[0]
 t,r,a,b,c=map(html.escape,head)
 if i%3==0:doc+=f'<section><header><span>速记　{1+i//3} / 6</span>概率论与数理统计</header>'
 doc+=f'<h2>{i+1:02}　{t}</h2><p><b>识别</b>{a}</p><p><b>列式</b>{b}</p><aside><b>核对</b>{c}</aside>'
 if i%3==2:doc+='<footer>按暂估优先级排列　·　x̄ 为样本均值，s 为修正样本标准差，分位数按左侧累计概率。</footer></section>'
 index+=f'### {i+1:02} {head[0]}\n\n{head[1]}。\n\n训练　'+ '、'.join(q[0] for q in qs[:2])+'、'+extra[i][0]+'　｜　测试　'+'、'.join(q[0] for q in qs[2:])+('、18B五（S032 第2页右栏，15 分，先练概念课接段示例）' if i==6 else '')+'\n\n'
 index+='衔接训练覆盖　'+'、'.join(more[i])+'。\n\n'
doc+=supplement.sheet
index+='''### 16 高频客观题速查表

按总第 2 页题型提示和 S032 第 4 页右尾表设计，3 组训练、3 组测试，均自拟。作为跨类复习排在单项之后，客观题冲刺优先做。高频指复习重点，未核实本次分值。

### 17 交换变量证明大小概率

17A/B20（S014、S016）同题 7 分只计一次。训练为自拟骰子题、原卷证明与离散反例，测试为自拟混合分布与相依反例。两类新增题及 07 补题见[专项源稿](资源/专项.py)，答案均自行推导。

'''
Path('速记.html').write_text(doc)
index+='''## 文件清单与定位

同名课件优先按 PDF 页码定位，可编辑版不另计。历年卷.zip 的非空条目按 CRC 核对解压目录，无独有内容。对旧版 Office 文件按转换稿核对主题，转换可能丢失公式。未单独逐页比对所有可编辑版。题型编号表示主要映射，不代表该文件所有小题都入选。

'''
seen={}
files=[]
def tag(p):
 s=p.stem
 if 'ForGao' in s:return '3–7→06/10，8–15→03/07/13，16–23→01/04/13，25–33→03/09，35–41→11/12/14，43–50→02/08/14，51–55→05/15'
 if p.suffix=='.zip':return '解压副本，不计'
 if p.suffix=='.md':return {'1':'06/10','2':'03/07/13','3':'01/04/13','4':'09','5':'11/12','6':'14','7':'02/08/14','8':'05/15'}.get(s[0],'仅阅读说明')
 if '浙江' in s:return '443 页，扫描文字不全，用作备查，不取题'
 if 'PPT' in p.parts:
  if '第' in s:return ['14','14','02/14','08','05/15','双总体拓展，本轮未单列'][int(s[-3:-1])-18]
  if '极限' in s:return '例1–4→12/11'
  if '习题课' in s:return {'一':'06/10','二':'03/07/13','三':'01/04/10','四':'09'}.get(s[-1],'1–11→06/10/13')
  return {'1':'06/10','2':'03/07/13','3':'01/04/13','4':'09'}[p.parent.name]
 for k,v in {'2017':'15–20→01/02/05/06/07/15，20→17','2018':'B 卷五→07、附表→16；六至八→01/02/04/05/08','模拟':'客观题→10/14/15，部分公式提取缺失','强化训练题一':'16、19、20→07/13/02','强化训练题二':'五至八→07/04/02/08','强化训练题三':'四至八→06/07/09/02/11/08','复习题1':'01/02/05','复习题2':'01/02/08','14-15':'计算2–4→13/01/08/05','12-13':'01/02/08/09','13-14':'01/02/05','15-16冬概率论与':'01/02/05','15-16':'07/09/10，纯概率卷单作补充','16-17':'07/09/10，纯概率卷单作补充'}.items():
  if k in s:return v
 raise ValueError(s)
for folder in ['原库','B班']:
 for p in sorted(Path('../资料',folder).rglob('*')):
  if p.name.startswith('.') or not p.is_file() or '.git' in p.parts:continue
  digest=hashlib.sha256(p.read_bytes()).digest()
  ident=f'S{len(files)+1:03}'
  files.append(p)
  note='与 '+seen[digest]+' 字节相同，不另计' if digest in seen else tag(p)
  seen.setdefault(digest,ident)
  index+=f'- {ident}　{p.relative_to("../资料")}　→ {note}\n'
index+='''\n## 待补与范围边界

尚缺本班最新范围与样卷。旧题录入以可核对题面为准，2018–19 年卷文本乱码，关键大题按 PDF 原页读取。未逐一复核所有历史参考解答。当前 17 类题量齐备，未覆盖所有知识点。双总体检验（第23讲）暂列扩展，待补训练 2、测试 2。若新通知指定范围，需重新分配优先级。
'''
Path('../资料索引.md').write_text(index)
print(len(files))
