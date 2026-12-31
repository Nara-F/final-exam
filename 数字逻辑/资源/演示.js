// 所有交互只模拟逻辑值。物理图按 DIP-16 顶视方向绘制。
const labs={}
function pinboard(mux,s){
 const names=mux?['允许工作','编号算 2','3 号开关','2 号开关','1 号开关','0 号开关','送出结果','接地','另一组结果','另一组 0','另一组 1','另一组 2','另一组 3','编号算 1','另一组控制','电源']:
 ['输入 1 分','输入 2 分','输入 4 分','控制工作','控制工作','控制工作','7 号输出','接地','6 号输出','5 号输出','4 号输出','3 号输出','2 号输出','1 号输出','0 号输出','电源']
 const ycode=[7,9,10,11,12,13,14,15]
 const selected=s.pin||0
 const info=n=>{
 if(n===16)return '给这块芯片供电。'
 if(n===8)return '接地，电路用它作电压的参照。'
 if(mux){
 if(n>=3&&n<=6)return '这里接第 '+(6-n)+' 号开关。开关送来 0 或 1，等着芯片来抄。'
 if(n===7)return '看这个脚，就知道芯片刚抄到了 0 还是 1。'
 if(n===2||n===14)return '第 2 脚和第 14 脚一起决定抄哪个开关。第 2 脚算 2，第 14 脚算 1。'
 if(n===1)return '给这里 0，第一组开始工作。'
 return '这块芯片有两套四选一。这个脚属于第二套，今天先不看。'
 }
 if(n<=3)return '给这里 1，就把 '+(1<<(n-1))+' 加到编号里。给 0 就不加。'
 if(n<=6)return '第 4、5 脚都给 0，第 6 脚给 1，芯片才工作。'
 const num=7-ycode.indexOf(n)
 return '输入 '+num.toString(2).padStart(3,'0')+' 表示数字 '+num+'。芯片正常工作时，这时第 '+n+' 脚给出 0，其他七个输出都给 1。'
 }
 return `<div class="pinboard"><div class="bodyic"><div>◉</div><span>${mux?'SN74HC153N':'SN74LS138N'}</span></div>
 ${names.map((v,j)=>{
 let right=j>7,row=right?16-j:j+1
 return `<button style="grid-row:${row};grid-column:${right?3:1}" class="pin ${right?'r':'l'} ${selected===j+1?'chosen':''}" onclick="changeLab('pin',${j+1})" aria-pressed="${selected===j+1}">${right?'<i></i>':''}<em>${j+1}</em><span>${v}</span>${right?'':'<i></i>'}</button>`
 }).join('')}</div><div class="caption">深色框里的数字是脚号，点一下看用途</div><div class="explain" aria-live="polite">${selected?'<b>第 '+selected+' 脚</b>　'+info(selected):'试着点一下第 '+(mux?6:12)+' 脚，看看它接什么。'}</div>`
}
function changeLab(key,value){
 const s=labs[i+'-'+slide]
 s[key]=value
 document.querySelector('.experiment').outerHTML=experiment()
}
function experiment(){
 const num=i+1,k=i+'-'+slide

 const s=labs[k]??=num<=3?{v:0,x:0}:{v:slide>0?(num===12?4:num===10?3:num===11?5:0):num===7?7:num===2?1:num===13?3:0,pick:0,bits:slide===4?0:9,x:0}
 const btn=(label,key,value,active=false)=>`<button class="${active?'on':''}" onclick="changeLab('${key}',${value})">${label}</button>`
 const bits=n=>s.v.toString(2).padStart(n,'0')
 const sw=(n,labels=[])=>'<div class="switches">'+Array.from({length:n},(_,j)=>{
 const w=1<<(n-j-1)
 return btn((labels[j]||w+' 分')+'<br><strong>'+Number(!!(w&s.v))+'</strong>','v',s.v^w,w&s.v)
 }).join('')+'</div>'
 const lamp=(l,on)=>'<span class="lamp '+(on?'lit':'')+'">'+l+'　'+(on?'亮':'灭')+'</span>'
 if(num<=3)return '<div class="experiment liveLesson">'+[lab01,lab02,lab03][i](slide,s,btn,sw,bits,lamp)+'<div class="restartLab"><button onclick="resetExperiment()">重置本页实验</button></div></div>'
 if(slide>0&&!(num===5&&slide<=4||num===10&&slide<=5)){
   const inner=extraLab(num,intro[i][slide][0],s,btn,sw,bits,lamp)
   return inner?'<div class="experiment">'+inner+'</div>':''
 }
 const msg13=()=>'<div class=sum>'+(s.v<2?'左边没开，还没满足前提。':s.v===2?'左开右关，灯灭。这个反例成立。':'左边开着，灯也亮。再试一种情况。')+'</div>'
 let html=''
 if((num===5||num===10)&&slide===0)html=pinboard(num===5,s)
 else if(num===5){
  const a=s.pick,val=s.bits>>a&1
  let picks=Array.from({length:4},(_,n)=>btn('抄 '+n+' 号','pick',n,n===a)).join('')
  if(slide>=3)picks=btn('S₁ = '+(a>>1),'pick',a^2,a>>1)+btn('S₀ = '+(a&1),'pick',a^1,a&1)+'　编号 '+a
  html=`<div class="pick">${picks}</div><div class="mux"><div>${[0,1,2,3].map(n=>btn(n+' 号开关　'+(s.bits>>n&1),'bits',s.bits^(1<<n),n===a)).join('')}</div>
  <svg viewBox="0 0 110 160" aria-label="第 ${a} 路通向右边"><path d="M10 3 L82 30 V130 L10 157Z" fill="#e2ece8" stroke="#8ca7a0"/>${[0,1,2,3].map(n=>`<path d="M0 ${20+n*40} H12" stroke="#405468" stroke-width="2"/>`).join('')}<path d="M0 ${20+a*40} H20 L68 80 H110" fill="none" stroke="#00776b" stroke-width="4"/></svg><strong>结果<br>${val}</strong></div><div>现在抄 ${a} 号。它给 ${val}，右边就得到 ${val}。</div>`
 }else if(num===10){
 const high=slide===2&&s.high,off=slide===3&&s.off
 const read=n=>Number(high?n===s.v:off||n!==s.v)
 const pins=[15,14,13,12,11,10,9,7]
 html=sw(3)
 if(slide===2)html+=btn('74138 · 选中给 0','high',0,!high)+btn('另一种 · 选中给 1','high',1,high)
 if(slide===3)html+=btn('工作','off',0,!off)+btn('暂停','off',1,off)+'<div>第 4、5、6 脚现在分别是 0、0、'+(off?0:1)+'</div>'
 if(slide>=4)html+=[3,5,4].map(n=>btn('试 '+n,'v',n,s.v===n)).join('')
 html+='<div class="sum">'+bits(3).split('').map((v,n)=>Number(v)*(4>>n)).join(' + ')+' = '+s.v+(off?'　暂停，全部为 1':'　→　'+s.v+' 号输出为 '+read(s.v))+'</div>'
 html+='<div class="outs">'+Array.from({length:8},(_,n)=>`<span class="${n===s.v&&!off?'hot':''}">${n} 号<b>${read(n)}</b>${high?'':'<small>脚 '+pins[n]+'</small>'}</span>`).join('')+'</div>'
 if(slide>=4){
 const result=slide===4?1-(read(3)&read(5)):read(3)&read(5)
 html+=`<svg viewBox="0 0 340 110" style="width:100%;max-width:460px" role="img" aria-label="第12和10脚分别接到门的两个入口"><g fill="#153d46" font-size="14"><text x="3" y="27">3 号值　　${read(3)}</text><text x="3" y="94">5 号值　　${read(5)}</text></g><path d="M90 22 H125 V42 H158 M90 89 H125 V68 H158 M235 55 H276" fill="none" stroke="#147268" stroke-width="3"/><rect x="158" y="28" width="79" height="54" rx="7" fill="#135451"/><text x="197" y="61" fill="white" text-anchor="middle">${slide===4?'与非门':'与门'}</text><text x="280" y="62" fill="#135451" font-weight="bold">F = ${result}</text></svg>`
 }
 }else if(num===1)html='<div class="readout" aria-live="polite">'+s.v+' 件</div>'+btn('通过一个零件','v',(s.v+1)%3)+btn('从头来','v',0)
 else if(num===2)html='<div class="sum">左边　'+(s.v>>1)+'　 右边　'+(s.v&1)+'</div>'+lamp('出口灯',s.v>>1)+btn('输入 0','v',(s.v&1)*2)+btn('输入 1','v',(s.v&1)*2+1)
 else if(num===3)html=btn('红键 · 输入 0','v',0,!s.v)+btn('蓝键 · 输入 1','v',1,s.v)+'<div>'+lamp('甲',true)+lamp('乙',!s.v)+'</div>'
 else if(num===6)html=sw(2,['左','右'])+'<div class="four">'+[0,1,2,3].map(n=>'<span class="'+(s.v===n?'hot':'')+'">'+(n&1)+'</span>').join('')+'</div>'
 else if(num===7)html='<div class="readout">'+bits(4)+'</div>'+btn('加一','v',(s.v+1)%16)+btn('设为 0111','v',7)+btn('设为 1111','v',15)
 else if(num===13)html=sw(2,['左','右'])+lamp('灯',s.v===3)+msg13()
 else if(num===9)html=sw(1,['开关'])+lamp('直接接',s.v)+lamp('翻两次',s.v)
 else if(num===11)html=sw(4)+'<div class="sum">'+bits(4).split('').map((v,j)=>v*(8>>j)).join(' + ')+' = '+s.v+' 分</div>'
 else if(num===12)html=btn('记下 1','v',1)+btn('记下 0','v',0)+'<div class="sum">现在记着　'+s.v+'</div>'
 else html=sw(2,['左','右'])+(num===4?'<div class="sum">'+(s.v===3?'门开了':'门还关着')+'</div>':num===8?lamp('两只都开',s.v===3)+lamp('至少一只开',s.v>0):lamp('灯',s.v===3))
 return '<div class="experiment">'+html+'</div>'
}
function extraLab(num,title,s,btn,sw,bits,lamp){
 const v=s.v
 const msg=t=>'<div class="sum" aria-live="polite">'+t+'</div>'
 if(title.startsWith('箭头旁')){
   const q=v>>1,x=v&1,z=q&x
   return sw(2,['旧值','输入 x'])+
    msg('沿前灯 z = '+q+' × '+x+' = '+z)+
    '<div style="font-size:20px">（'+q+'） ── '+x+'/'+z+' ──▶ （'+x+'）</div>'+
    '<small>左边是原来的值。右边是格子抄入的 x。</small>'
 }
 if(title.startsWith('自己划一次叉')){
  return grid([['当前','灯','接着去'],['P','亮','R'],['Q','亮','S'],['R','亮','R'],['S','灭','S']])+
   grid([['比较','记录'],['RS',v?'× 灯不同':'待查'],['PQ',v===2?'× 依赖 RS':'等 RS 的结果']])+
   btn(['划掉 RS','回头检查 PQ','从头来'][v],'v',(v+1)%3,true)
 }
 if(title.startsWith('先学画圈')){
  const gray=[0,1,3,2],bin=n=>n.toString(2).padStart(4,'0')
  return ['四角一圈','下方八格','一角是 0'].map((t,n)=>btn(t,'v',n,n===v)).join('')+
   grid([['AB / CD','00','01','11','10'],...gray.map(r=>[bin(r).slice(2),...gray.map(c=>{
    const m=4*r+c,corner=[0,2,8,10].includes(m)
    const on=v===1?m>=8:corner&&(!v||m!==10)
    return '<div class="cell '+(on?(v===2?('split c'+m):'circled'):'')+'"><small>'+m+'</small><strong>'+Number(on)+'</strong></div>'
   })])])+msg(['0、2、8、10 四格的 B、D 都是 0，所以只写 B′D′。','下两行共 8 格，行号的第一位一直为 1，只写 A。','绿圈 0、2，橙圈 0、8。共用 0 号格，不能圈进 10 号格。'][v])
 }
 if(title.startsWith('上一列多出来')){
  return grid([['位权',8,4,2,1],['第一个数',0,1,0,1],['第二个数',0,0,1,1],['右侧进位',...[1,1,1,0].map((x,j)=>v>=3-j?x:'·')],['写下',...[1,0,0,0].map((x,j)=>v>=4-j?x:'·')]])+
   msg(['从最右边的 1 和 1 开始。','1 + 1 = 2，写 0，进 1。','0 + 1 + 进来的 1 = 2，写 0，进 1。','1 + 0 + 进来的 1 = 2，写 0，进 1。','0 + 0 + 进来的 1 = 1，写 1。'][v])+btn(v===4?'再算一次':'算下一列','v',(v+1)%5,true)
 }
 if(title.startsWith('移位时')){
  return msg('现在是　'+bits(3))+btn('左边送入 0','v',v>>1)+btn('左边送入 1','v',4+(v>>1))+
   grid([['送入','留下','掉出','新状态'],...[0,1].map(x=>[x,bits(3).slice(0,2),v&1,(4*x+(v>>1)).toString(2).padStart(3,'0')])])
 }
 if(title.startsWith('自己发几次命令')){
  const log=s.log||'0'
  return msg('存着的 Q = '+log.slice(-1))+['01','11','10'].map((t,j)=>btn(t,'log',"'"+(log+['1',log.slice(-1),'0'][j]).slice(-8)+"'")).join('')+
   msg('最近的 Q：'+log.split('').join(' → '))+btn('初值回到 0','log',"'0'")
 }
 if(title.startsWith('查激励')){
  const a=v>>1,b=v&1
  return sw(2,['原来的 Q','想要的 Q'])+msg('J = '+(a?'X':b)+'　K = '+(a?1-b:'X'))+
   grid([['J','K','新值','达到目标？'],...[0,1,2,3].map(z=>{const next=a?1-(z&1):z>>1;return [z>>1,z&1,next,next===b?'✓':'×']})])
 }
 if(title.startsWith('PLA 表')){
  const a=v>>1,b=v&1
  return sw(2,['A','B'])+msg('AB = '+(a&b)+'　　A′ = '+(1-a))+lamp('F',a&b)+lamp('Y',(a&b)|(1-a))+
  '<pre> A、B → 与门 ─┬─→ F\n              └─┐\n A → 反相器 ────┴→ 或门 → Y</pre>'
 }
 if(title.startsWith('格雷码里')){
  const g=v^(v>>1)
  return sw(3,['第一位','第二位','第三位'])+grid([['原数',...bits(3)],['比较','照抄',g&2?'不同':'相同',g&1?'不同':'相同'],['格雷码',...g.toString(2).padStart(3,'0')]])
 }
 return ''
}

function mountPaper7(){
 const box=S.querySelector('#paper7')
 let pla=i===3
 const blank=()=>({gates:[0,0],lines:[[],[]],rows:Array.from({length:8},()=>[0,0,0,0,0])})
 let state=blank()
 try{state=JSON.parse(localStorage.paper7v1)}catch{}
 const names=['F','Y'], gates=['选择门','与非门','或门','与门','或非门']
 const btn=(label,active,cmd)=>`<button class="${active?'on':''}" aria-pressed="${!!active}" data-op="${cmd}">${label}</button>`
 function paint(){
  box.innerHTML=`<summary>原卷第 4 页 · 第七题｜74138 与 PLA 动手练</summary>
  <p>用两种电路分别实现以下函数，每问 8 分。′ 表示取反。<br><b>F = ABC′ + BC + A′C<br>Y = AC + AB′C + ABC′</b></p>
  ${btn('① 74138 接线',!pla,'decoder')}${btn('② PLA 编程',pla,'pla')}
  ${pla?`<p>每行生成一个乘积项。点击输入格循环切换「– 不接、1 原变量、0 反变量」。点亮 F 或 Y，把这一行接到对应的或门。可共用同一行。</p>
  <div class="plane">${['行','A','B','C','F','Y'].map(x=>'<b>'+x+'</b>').join('')}
  ${state.rows.map((row,r)=>'<span>P'+(r+1)+'</span>'+row.map((v,c)=>btn(c<3?['–','1','0'][v]:v?'●':'○',v,'cell '+r+' '+c)).join('')).join('')}</div>`:
  `<p>已使能，芯片 C、B、A 脚依次接变量 A、B、C。输入 ABC 选中第几号线，该线就为 0，其余为 1。为每个输出选一个外接门，点击线号接入，再点断开。</p>
  ${names.map((name,j)=>`<b>${name} ← </b><select aria-label="${name} 外接门" data-gate="${j}">${gates.map((g,k)=>`<option ${state.gates[j]===k?'selected':''}>${g}</option>`).join('')}</select>
  <div class="wires">${Array.from({length:8},(_,n)=>btn('L'+n,state.lines[j].includes(n),'line '+j+' '+n)).join('')}</div>`).join('')}`}
  <button class="on" data-op="check">检查 8 组输入</button><button data-op="reset">清空本问</button><output aria-live="polite"></output>`
 }
 function saveWork(){
  box.querySelector('output').textContent=''
  try{localStorage.paper7v1=JSON.stringify(state)}catch{}
 }
 function check(){
  if(!pla&&names.some((_,j)=>!state.gates[j]||!state.lines[j].length))return '请为两个输出都选门并接线。'
  if(pla&&names.some((_,j)=>!state.rows.some(row=>row[3+j])))return '请为 F 和 Y 都接入乘积项。'
  for(let n=0;n<8;n++){
   const bits=n.toString(2).padStart(3,'0'),[a,b,c]=Array.from(bits,Number)
   const target=[a&&b&&!c||b&&c||!a&&c,a&&c||a&&!b&&c||a&&b&&!c]
   for(let j=0;j<2;j++){
    const lines=state.lines[j],and=!lines.includes(n),or=lines.some(k=>k!==n)
    const got=pla?state.rows.some(row=>row[3+j]&&[a,b,c].every((bit,k)=>!row[k]||row[k]===2-bit)):[null,!and,or,and,!or][state.gates[j]]
    if(+got!==+target[j])return `检查 ABC = ${bits}。你的 ${names[j]} = ${+got}，原式为 ${+target[j]}。`
   }
  }
  return '全部通过！8 组输入的 F、Y 均与原式一致。'
 }
 box.onchange=e=>{state.gates[e.target.dataset.gate]=e.target.selectedIndex;saveWork()}
 box.onclick=e=>{
  if(!e.target.dataset.op)return
  const [op,x,y]=e.target.dataset.op.split(' '),r=+x,c=+y
  if(op==='check'){
   const out=box.querySelector('output'),result=check()
   out.textContent=result
   if(result.startsWith('全部通过'))showCircuit(out,pla?'pla':'decoder',state)
   return
  }
  if(op==='cell')state.rows[r][c]=(state.rows[r][c]+1)%(c<3?3:2)
  if(op==='line'){
   const list=state.lines[r]
   if(list.includes(c))list.splice(list.indexOf(c),1)
   else list.push(c)
  }
  if(op==='reset'){
   if(pla)state.rows=blank().rows
   else Object.assign(state,{lines:[[],[]],gates:[0,0]})
  }
  if(op==='pla'||op==='decoder')pla=op==='pla'
  paint();saveWork()
 }
 paint()
}

function mountPractice(topic){
 const box=document.createElement('details'),key='logic-practice-v1-'+topic
 box.className=topic===4?'practice muxTask':'practice'
 S.querySelector('.lesson').before(box)
 const tests=[],bits=n=>n.toString(2).padStart(3,'0')
 function field(label,options,expected,why){
  tests.push({label,expected,why})
  return options?`<select required aria-label="${label}"><option value="">·</option>${options.split(' ').map(x=>'<option>'+x+'</option>').join('')}</select>`:`<input aria-label="${label}" maxlength="5" autocomplete="off">`
 }
 const grid=(heads,rows)=>`<div class="matrix" style="grid-template-columns:repeat(${heads.length},minmax(0,1fr))">${heads.map(h=>'<b>'+h+'</b>').join('')}${rows.flat().join('')}</div>`
 let html='',extra=()=>'',title=['JK 激励表与接线','沿前输出与沿后状态','隐含表与最小闭覆盖','多数表决与两级与非门','四选一数据选择器配线'][topic]
 const abc=Array.from('ABC')
 if(topic===0){
  const ring=[0,1,3,7,6,4]
  html='<p>卷 5 第八题 · 共钟 JK 计数器按 000 → 001 → 011 → 111 → 110 → 100 → 000 循环。逐位对照现态与次态，填 J、K 两位，能任取的位写 X。</p>'
  html+=grid(['现态','次态','JK·A','JK·B','JK·C'],ring.map((n,j)=>{
   const a=bits(n),b=bits(ring[(j+1)%6])
   return [a,b,...abc.map((q,k)=>field(a+' 的 '+q,'0X 1X X0 X1',a[k]==='0'?b[k]+'X':'X'+(1-b[k]),'观察 '+q+' 从 '+a[k]+' 到 '+b[k]+'，先确定哪一端无关。'))]
  }))
  html+='<p>再为六个输入端各选一根线。′ 表示反相。检查时会模拟六次跳转。</p>'
  html+=grid(['触发器','J 接','K 接'],abc.map(q=>[q,...['J','K'].map(t=>field(t+q,'0 1 A A′ B B′ C C′'))]))
  extra=v=>{
   for(const [j,n] of ring.entries()){
    const a=bits(n),wire=s=>'01'.includes(s)?+s:+a[abc.indexOf(s[0])]^Number(s.length===2)
    const next=abc.map((_,k)=>a[k]==='0'?wire(v[18+2*k]):1-wire(v[19+2*k])).join('')
    if(next!==bits(ring[(j+1)%6]))return a+' 实际跳到 '+next+'，请检查该拍起作用的 J 或 K。'
   }
   return ''
  }
 }else if(topic===1){
  let a=0,b=0
  html='<p>改编自复习汇总第 10 页 · 初态 AB = 00，两个 D 触发器共钟。DA = B，DB = x，z = xA。每拍先用旧状态算输出，再同时更新 A、B。</p>'
  html+=grid(['拍','x','沿前 AB','沿前 z','沿后 AB'],Array.from('10101100',(x,j)=>{
   const row=[j+1,x,...['沿前 AB','沿前 z','沿后 AB'].map((t,k)=>field('第 '+(j+1)+' 拍'+t,k===1?'0 1':'00 01 10 11',[String(a)+b,String(a*x),String(b)+x][k],['看初态或上一拍的沿后值。','用旧 A 与本拍 x 相与。','同时复制旧 B 和当前 x。'][k]))]
   a=b;b=+x;return row
  }))
  html+='输出模型'+field('输出模型','Mealy Moore','Mealy','观察 z 是否直接用到本拍输入。')
 }else if(topic===2){
  html='<p>同步时序逻辑电路（中）第 33–35 页 · 每格为次态 / 输出，– 表示未指定。先找同一输入下输出冲突的状态对，再传播不相容关系，填最终结果。</p>'
  html+=grid(['现态','x = 0','x = 1'],[['A','A/–','–/–'],['B','C/1','B/0'],['C','D/0','–/–'],['D','–/–','B/0'],['E','A/0','C/1']])
  const states=Array.from('ABCDE'),bad=['BC','BE','DE']
  html+=grid(['配对','A','B','C','D'],states.slice(1).map((s,j)=>[s,...states.slice(0,4).map((t,k)=>k>j?'':field(t+s,'相容 ×',bad.includes(t+s)?'×':'相容','未指定输出不构成冲突。检查两个后继是否已被划叉。'))]))
  html+='<p>填写最小闭覆盖，每格写一类的状态字母，可重叠。多余格留空。每类在同一输入下的所有已知后继必须落入某个选中类。</p>'
  html+=grid(states.map((_,k)=>'类 '+(k+1)),[states.map((_,k)=>field('类 '+(k+1)))])
  extra=v=>{
   const sets=v.slice(10).filter(Boolean)
   for(const s of sets){
    if(/[^A-E]/.test(s)||new Set(s).size!==s.length)return '每类只写 A 到 E，类内字母不重复。'
    if(bad.some(p=>Array.from(p).every(c=>s.includes(c))))return s+' 含不相容状态。'
   }
   if(states.some(c=>!sets.join('').includes(c)))return '还有状态未覆盖。'
   for(const s of sets)for(const [x,map] of ['ACD-A','-B-BC'].entries()){
    const dest=Array.from(s,c=>map[states.indexOf(c)]).filter(c=>c!=='-')
    if(!sets.some(t=>dest.every(c=>t.includes(c))))return s+' 在 x = '+x+' 时的后继没有被同一类包含。'
   }
   return sets.length===2?'':'覆盖已闭合，还能减少类数。'
  }
 }else if(topic===3){
  html='<p>改编自组合电路设计第 37 页 · A、B、C 各投一票，1 表示同意。至少两票同意时 F = 1。先填真值表，再用三个二输入与非门接一个三输入与非门实现。</p>'
  html+=grid(['ABC','F','ABC','F'],Array.from({length:4},(_,j)=>[j,j+4].flatMap(n=>[bits(n),field(bits(n)+' 的 F','0 1',String(+(bits(n).split('1').length>=3)),'数一下这一行有几个 1。')])))
  html+=grid(['第一级','输入 1','输入 2'],[1,2,3].map(n=>['N'+n,...[1,2].map(k=>field('N'+n+' 输入 '+k,'A B C'))]))
  html+='<p>第二级固定接成 F = (N1 · N2 · N3)′。门的先后顺序不限。</p>'
  extra=v=>{
   for(let n=0;n<8;n++){
    const high=k=>bits(n)[abc.indexOf(v[k])]==='1'
    const f=+(![8,10,12].every(k=>!(high(k)&&high(k+1))))
    if(f!==+v[n])return 'ABC = '+bits(n)+' 时接线输出 '+f+'，与表格不符。'
   }
   return ''
  }
 }
 if(topic===4){
  const terms=[0,1,5,6,7,9,10,14,15]
  html='<p>改编自第 6 章第 49 页 · 用四选一选择器实现 F(A,B,C,D) = Σm('+terms.join(', ')+')。编号按 ABCD 从高到低，表内编号输出 1，其余输出 0。</p><p>按课件将 S₁、S₀ 固定接 A、B，使能端低有效并接 0。每行先填四个输出，再选一条由 C、D 产生的数据线。+ 为或，⊕ 为异或，′ 为非。</p>'
  const options=['0','1','C','D','C′','D′','CD','C+D','C⊕D','(C⊕D)′']
  html+=grid(['AB','00','01','10','11','接线'],Array.from({length:4},(_,r)=>{
   const ab=bits(r).slice(1)
   return [ab,...[0,1,2,3].map(c=>field('m'+(4*r+c),'0 1',String(+terms.includes(4*r+c)),'把 AB 和列头 CD 拼成四位二进制，再查编号。')),field('D'+r,options.join(' '))]
  }))
  html+='<small>中间四列的列头是 CD。第 1 至 4 行依次接 D₀ 至 D₃，输出同相。</small>'
  extra=v=>{
   for(let n=0;n<16;n++){
    const r=n>>2,c=n>>1&1,d=n&1
    const f=[0,1,c,d,1-c,1-d,c&d,c|d,c^d,1-(c^d)][options.indexOf(v[5*r+4])]
    if(f!==+terms.includes(n))return 'ABCD = '+n.toString(2).padStart(4,'0')+' 时，D'+r+' 输出 '+f+'，与表格不符。'
   }
   return ''
  }
 }
 box.innerHTML='<summary>动手练 · '+title+'</summary>'+html+'<button class="on">检查作答</button><button>清空本练习</button><output aria-live="polite"></output>'
 const fields=[...box.querySelectorAll('select,input')],out=box.querySelector('output')
 const values=()=>fields.map(f=>f.required?f.value:f.value.trim().toUpperCase())
 try{const old=JSON.parse(localStorage[key]);fields.forEach((f,k)=>f.value=old[k]||'')}catch{}
 box.oninput=()=>{
  fields.forEach(f=>f.classList.remove('miss'));out.textContent=''
  try{localStorage[key]=JSON.stringify(values())}catch{}
 }
 const [check,reset]=box.querySelectorAll('button')
 reset.onclick=()=>{fields.forEach(f=>f.value='');box.oninput()}
 check.onclick=()=>{
  const v=values()
  for(const [k,{label,expected,why}] of tests.entries()){
   if(!v[k]&&fields[k].required||v[k]&&expected!==undefined&&v[k]!==expected){
    fields[k].classList.add('miss')
    out.textContent=v[k]?label+' 需要再看一下。'+why:'请先填写'+label+'。'
    return
   }
  }
  const error=extra(v)
  out.textContent=error||'全部通过！本练习各项均正确。'
  if(!error&&[0,3,4].includes(topic))showCircuit(out,topic,v)
 }
}

// 仅用已校验的接线绘图。坐标单位为 SVG 用户单位。
function showCircuit(out,type,v){
 let art='',height=310,caption=''
 const label=(x,y,t)=>art+=`<text x="${x}" y="${y+5}" text-anchor="middle" fill="#163749" stroke="none">${t}</text>`
 const line=d=>art+=`<path d="${d}" fill="none"/>`
 const rect=(x,y,w,h)=>art+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e7f5f1"/>`
 const dot=(x,y,open=false)=>art+=`<circle cx="${x}" cy="${y}" r="4" fill="${open?'white':'#096e63'}"/>`
 const gate=(x,y,h,s,inv=false)=>{
  rect(x,y-h/2,42,h);label(x+21,y,s)
  if(inv)dot(x+46,y,true)
 }
 if(type==='pla'){
  const rows=v.rows.map((a,k)=>({a,k})).filter(({a})=>a[3]||a[4])
  const end=95+rows.length*40
  height=end+85
  label(123,19,'与阵列');label(337,19,'或阵列')
  ;['A','A′','B','B′','C','C′'].forEach((s,k)=>{
   const x=48+30*k;label(x,48,s);line(`M${x} 62V${end-22}`)
  })
  rows.forEach(({a,k},j)=>{
   const y=82+40*j
   label(17,y,'P'+(k+1));line(`M34 ${y}H216 M258 ${y}H378`);gate(216,y,28,'&amp;')
   a.slice(0,3).forEach((b,c)=>{if(b)dot(48+60*c+30*(b-1),y)})
  })
  ;['F','Y'].forEach((s,k)=>{
   const x=307+58*k;line(`M${x} 62V${end} M${x} ${end+32}v18`)
   rows.forEach(({a},j)=>{if(a[3+k])dot(x,82+40*j)})
   gate(x-21,end+16,32,'≥1');label(x,end+65,s)
  })
  caption='实心点表示连接，空交叉不接。每条横线先做与，再按右侧连接点送入或门。仅画接入输出的行。'
 }else if(type==='decoder'){
  rect(67,20,100,270);label(117,41,'74138')
  ;['C','B','A','S₁','S₂','S₃'].forEach((s,k)=>{
   const y=70+38*k;label(21,y,['A','B','C',1,0,0][k]);line(`M38 ${y}H67`);label(88,y,s);if(k>3)dot(63,y,true)
  })
  for(let k=0;k<8;k++){
   const y=65+29*k;label(143,y,'L'+k);dot(171,y,true)
   line(`M175 ${y}H${v.lines.some(l=>l.includes(k))?200+12*k:186}`)
  }
  v.lines.forEach((list,j)=>{
   const y=j?225:108
   gate(307,y,82,'&amp;',true);line(`M357 ${y}h25`);label(395,y,'FY'[j])
   ;[...list].sort((a,b)=>a-b).forEach((k,p)=>{
    const x=200+12*k,start=65+29*k
    line(`M${x} ${start}V${y+15*(p-(list.length-1)/2)}H307`)
    if(v.lines[1-j].includes(k))dot(x,start)
   })
  })
  caption='空心圈表示取反，实心点表示分支。L₀ 至 L₇ 低有效，外接与非门。'
 }else if(type===4){
  rect(166,26,130,202);label(231,48,'4 → 1')
  for(let k=0;k<4;k++){
   const y=78+33*k;label(72,y,v[k*5+4]);line(`M116 ${y}H166`);label(189,y,'D'+k)
  }
  label(72,207,0);line('M116 207H158');dot(162,207,true);label(190,207,'EN')
  label(272,128,'Y');line('M296 128H355');label(369,128,'F')
  ;[209,265].forEach((x,k)=>{label(x,207,k?'S₀':'S₁');line(`M${x} 228v37`);label(x,282,'AB'[k])})
  caption='左侧标注每路需要生成的信号，底部接地址，右侧为同相输出。'
 }else if(type===3){
  for(let k=0;k<3;k++){
   const y=55+k*100
   for(let j=0;j<2;j++){const t=y-12+24*j;label(40,t,v[8+2*k+j]);line(`M55 ${t}H105`)}
   gate(105,y,50,'&amp;',true);label(181,y-14,'N'+(k+1));line(`M155 ${y}H235V${135+k*20}H270`)
  }
  gate(270,155,72,'&amp;',true);line('M320 155H365');label(380,155,'F')
  caption='每个带空心圈的 &amp; 方框都是与非门。'
 }else{
  line('M33 258H352');label(28,280,'CLK')
  for(let k=0;k<3;k++){
   const x=55+132*k
   rect(x,52,68,150);label(x+34,29,'ABC'[k])
   ;[89,162].forEach((y,j)=>{label(x-38,y,v[18+2*k+j]);line(`M${x-21} ${y}h21`);label(x+15,y,'JK'[j]);label(x+51,y,'Q'+(j?'′':''));line(`M${x+68} ${y}h10`)})
   line(`M${x+26} 202l8 -10 8 10 M${x+34} 202V258`);dot(x+34,258)
  }
  caption='三只触发器共用 CLK。输入旁的同名标记代表接到对应触发器的 Q 或 Q′。'
 }
 out.insertAdjacentHTML('beforeend',`<div class="finished"><svg role="img" aria-label="我的成果电路图" viewBox="0 0 412 ${height}" stroke="#146b66" stroke-width="1.6" font-size="16" font-weight="500">${art}</svg></div><small>${caption}</small>`)
}

function resetExperiment(){delete labs[i+"-"+slide];S.querySelector(".experiment").outerHTML=experiment()}
