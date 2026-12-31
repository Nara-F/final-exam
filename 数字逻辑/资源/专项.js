const units=UNITDATA
const byKey={}, totals=G.map(()=>4)
for(const [u,unit] of units.entries()){
 const [rank,title,why,introText,w1,w2]=unit[0]
 unit.topic=Number(rank)-1
 unit.base=100+u*5
 totals[unit.topic]+=4
 unit.slice(1).forEach(([src,q,read,a,b,ans,pts,pit,tab],j)=>{
  const key=unit.base+j+1
  const steps=[a,b].map(s=>[s.slice(0,s.indexOf('：')),s.slice(s.indexOf('：')+1),[]])
  const rows=tab?tab.split(';').map(r=>r.split(' ')):[]
  steps[1][2]=rows
  byKey[key]={unit,src,q,ans,title,rank}
  checks[key]=[read,pts,pit]
  if(rank==='02'&&j<2){
    steps[1][0]='先写出第 1 拍的 T_A、Y、新 AB，再推四拍'
    steps.push(['先标出初态。第一个下降沿，哪条线需要拐弯？',
      '横轴向右表示时间，每条线上方表示 1，下方表示 0。先在第一条竖虚线左边画初态，再把每一行新 AB 画到对应虚线右边。某位变了才在虚线上画竖线，不变就横着穿过。'+
      (j===0?'初态 00，两条都画低。第 1 沿后为 01，A 继续低，B 竖直升高。第 2 沿后回 00，只有 B 降低。':'初态 10，A 高、B 低。第 1 沿后为 11，只有 B 上升。第 2 沿后为 00，两条同时下降。')+
      '两下降沿之间一直画水平线，即使 x 改变或 CLK 上升，A、B 都不更新。请自己画完后两拍，把表中的 Y 标在各下降沿左边。',[]])
    steps.push(['核对最后两拍，检查读数位置',
      (j===0?'第 3 沿 00→11，两条都升。第 4 沿 11→00，两条都降。':'第 3 沿 00→01，A 不变，B 升。第 4 沿 01→10，A 升、B 降。')+
      '检查 Y 是否取沿前值。完成后打开末步的标准作答，对齐四条虚线核对波形。',[]])
    if(j===1){
      steps.push(['自拟变式 · 两只门都加输出小圈，还能用原表吗？',
        '仍用同一时钟。改接 T_B=x，并把 x、旧 B 同时送入两个门。上门是带圈的异或门，下门是带圈的或门。两门输入相同，输出也总相同吗？'+
        '<pre>x、B → [=1]○ → T_A<br>x、B → [≥1]○ → Y<br>x   ───────→ T_B</pre>'+
        '先算 x=B=1 时两门各给几，再从 AB=00 开始，按 x=0110 连推四拍。',[]])
      steps.push(['先比较两门，再核对四拍（自行推导）',
        '同或表示先异或再反，T_A=(x⊕B)′，两位相同时得 1。或非表示先或再反，Y=(x+B)′，只有两位都为 0 才得 1。当两位都为 1 时，同或给 0′=1，或非给 1′=0。'+
        '第 1 拍两门输入 00，均为 1，T_B=0，只翻 A 得 10。第 2 拍输入 10，两门均为 0，T_B=1，只翻 B 得 11。第 3 拍输入 11，T_A=1、Y=0，T_B=1，两位都翻得 00。第 4 拍重复第 1 拍。'+
        '把初态也画入，A 从低到高、保持高、降低、再升高，B 低、低、高、低、低。换图后先辨清每只门的两根输入，再套相应规则。',
        [['旧AB','x','T_A','T_B','沿前Y','新AB'],['00','0','1','0','1','10'],['10','1','0','1','0','11'],['11','1','1','1','0','00'],['00','0','1','0','1','10']]])
    }
  }
  if(j<2)guides[key]=steps
  else review[key]=[...steps[0].slice(0,2),...steps[1]]
 })
}
const capacity=totals.reduce((a,b)=>a+b,0)
function unitLinks(){
 return units.filter(u=>u.topic===i).map(u=>'<button onclick="document.getElementById(\'unit'+u.base+'\').scrollIntoView()">专项 · '+u[0][1]+' ↓</button>').join('')
}
function addUnits(){
 for(const u of units.filter(u=>u.topic===i)){
  const [rank,title,why,lesson,...warm]=u[0]
  const section=document.createElement('div')
  section.id='unit'+u.base
  section.innerHTML='<h2>'+rank+' · '+title+'</h2><small>'+why+'</small>'
  if(!m)section.innerHTML+='<article><b>读题与选法</b><p>'+lesson+'</p>'+warm.map(w=>{const [q,a]=w.split('？');return '<details><summary>'+q+'？</summary>'+a+'</details>'}).join('')+'</article>'
  for(const k of m?[3,4]:[1,2])section.append(card(u.base+k))
  S.append(section)
 }
}
function circuitTask(k,solution){
 const j=k%5-1
 const [[start,x],mid,last,inv1,inv2]=[
  [['00','0110'],'=1','&amp;',false,true],
  [['10','1101'],'&amp;','≥1',false,false],
  [['01','1010'],'≥1','=1',false,false],
  [['11','1001'],'=1','≥1',true,true]
 ][j]
 let a=+start[0],b=+start[1],A=[a],B=[b],Y=[]
 for(const t of Array.from(x,Number)){
  Y.push([1-(t&(1-a)),t|a,t^a,1-(t|a)][j])
  a^=[t^b,t&b,t|b,1-(t^b)][j]
  b^=1;A.push(a);B.push(b)
 }
 if(solution==="values")return Y.flatMap((y,n)=>[String(A[n+1])+B[n+1],String(y)])
 const art=(h,s)=>'<div class="finished"><svg role="img" aria-label="'+(h===215?'两级 T 触发器门级接线':'下降沿波形')+'" viewBox="0 0 480 '+h+'" fill="none" stroke="#17565d" stroke-width="1.7" font-size="16">'+s+'</svg></div>'
 const txt=(x,y,s)=>`<text x="${x}" y="${y}" fill="#153644" stroke="none">${s}</text>`
 const line=d=>'<path d="'+d+'"/>'
 const bubble=(x,y)=>`<circle cx="${x}" cy="${y}" r="4" fill="white"/>`
 const block=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#eef8f6"/>`
 let fig=txt(9,30,'x')+txt(9,89,'1')+txt(8,199,'CLK')+txt(451,55,'Y')
 fig+=line('M26 25H382 M163 25V68H182 M28 84H69 M139 84H182 M226 76H266V84H277 M45 194H253V130H277 M46 194V130H69 M424 50H447')
 fig+='<circle cx="163" cy="25" r="3" fill="#17565d"/><circle cx="46" cy="194" r="3" fill="#17565d"/>'
 for(const [p,name] of [[69,'B'],[277,'A']]){
  fig+=block(p,57,70,100)+txt(p+9,89,'T')+txt(p+44,89,name)+txt(p+44,145,name+'′')+bubble(p-4,130)+line(`M${p} 123l10 7 -10 7`)+bubble(p+4+70,140)
 }
 fig+=block(182,52,44,49)+txt(194,82,mid)+block(382,12,42,73)+txt(390,56,last)
 fig+=line(j?'M347 84H365V69H382':'M355 140H365V69H382')
 if(inv1)fig+=bubble(230,76)
 if(inv2)fig+=bubble(428,50)
 let wave=''
 for(let n=0;n<4;n++){
  const p=105+96*n
  wave+=`<path d="M${p} 23V209" stroke="#bc7224" stroke-dasharray="4 4"/>`+txt(p-7,17,'↓'+(n+1))
 }
 function trace(name,row,first,y,step=96){
  wave+=txt(8,y-3,name)
  if(!row){wave+=`<path d="M55 ${y}H455" stroke="#abc4c6" stroke-dasharray="2 4"/>`;return}
  let d='M55 '+(y-20*row[0])
  for(let n=1;n<row.length;n++)d+='H'+(first+(n-1)*step)+'V'+(y-20*row[n])
  wave+=line(d+'H455')
 }
 trace('CLK',[1,0,1,0,1,0,1,0,1],105,52,48)
 trace('x',Array.from(x,Number),153,90)
 trace('A',solution?A:null,105,128);trace('B',solution?B:null,105,166)
 wave+=txt(8,202,'Y 前')+Array.from(x,(_,n)=>txt(99+96*n,202,solution?Y[n]:'?')).join('')
 return (solution?'':art(215,fig))+'<small>'+(solution?'核对每条竖线右侧的新状态，Y 取左侧。':'虚线是下降沿。先在纸上补 A、B，再填每沿之前的 Y。')+'</small>'+art(220,wave)
}

function wavePractice(k,x,train){
 const node=document.createElement('div')
 node.className='practice'
 const labels=['沿后 AB','沿前 Y']
 node.innerHTML='<strong>逐拍记录</strong><div class="matrix" style="grid-template-columns:1fr 1.4fr 1.4fr"><b>沿</b><b>沿后 AB</b><b>沿前 Y</b>'+
 Array.from({length:4},(_,r)=>'<span>↓'+(r+1)+'</span>'+labels.map((name,j)=>
 '<select required aria-label="第'+(r+1)+'拍'+name+'" '+(x.done?'disabled':'')+'><option value="">·</option>'+
 (j?['0','1']:['00','01','10','11']).map(t=>'<option>'+t+'</option>').join('')+'</select>').join('')).join('')+
 '</div>'+(train&&!x.done?'<button>检查波形</button>':'')+'<output aria-live="polite"></output>'
 const fields=[...node.querySelectorAll('select')],status=node.querySelector('output')
 fields.forEach((s,n)=>s.value=x.wave?.[n]??'')
 node.onchange=()=>{x.wave=fields.map(s=>s.value);status.textContent='';save()}
 function compare(){
  const expected=circuitTask(k,'values')
  const n=fields.findIndex((f,i)=>f.value!==expected[i])
  status.textContent=n===-1?'四拍全部正确。':('第 '+(1+Math.floor(n/2))+' 拍的'+labels[n%2]+(fields[n].value?'需要复查。':'还没填。'))
 }
 if(x.done)compare()
 else if(train)node.querySelector('button').onclick=compare
 return node
}

function extensionDrawing(k){
 const schematic=k===16?`A,B ──► [NOR 1] ─ U ─┐
                     ├─► [NOR 3] ─► F
C,D ──► [NOR 2] ─ V ─┘`:`                   ┌── 74LS161 ──┐
  0 后转 1 ────────► CLR′         │
  1 ──────────────► ENP, ENT     │
  0000 ───────────► D₃…D₀   Q₃…Q₀ ├──► 计数
  CLK ────────────► ↑            │     │
             ┌────► LOAD′        │     │
             │     └─────────────┘     │
             └── NAND(Q₃,Q₂′,Q₁′,Q₀) ◄─┘`
 return '<pre class="extension" style="overflow:auto;white-space:pre">'+schematic+'</pre>'
}
