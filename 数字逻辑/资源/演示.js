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

 const s=labs[k]??={v:slide>0?(num===12?4:num===10?3:num===11?5:0):num===7?7:num===2?1:num===13?3:0,pick:0,bits:slide===4?0:9,x:0}
 const btn=(label,key,value,active=false)=>`<button class="${active?'on':''}" onclick="changeLab('${key}',${value})">${label}</button>`
 const bits=n=>s.v.toString(2).padStart(n,'0')
 const sw=(n,labels=[])=>'<div class="switches">'+Array.from({length:n},(_,j)=>{
 const w=1<<(n-j-1)
 return btn((labels[j]||w+' 分')+'<br><strong>'+Number(!!(w&s.v))+'</strong>','v',s.v^w,w&s.v)
 }).join('')+'</div>'
 const lamp=(l,on)=>'<span class="lamp '+(on?'lit':'')+'">'+l+'　'+(on?'亮':'灭')+'</span>'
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
 }else if(num===1)html='<div class="readout">'+s.v+' 件</div><div class="sum" aria-live="polite">当前 A、B 存着 '+bits(2)+'　下一拍将写入 '+((s.v+1)%3).toString(2).padStart(2,'0')+'</div>'+btn('通过一个零件','v',(s.v+1)%3)+btn('从头来','v',0)
 else if(num===2)html='<div class="sum">左边　'+(s.v>>1)+'　 右边　'+(s.v&1)+'</div>'+btn('外面给 0，同时换牌','v',(s.v&1)*2)+btn('外面给 1，同时换牌','v',(s.v&1)*2+1)
 else if(num===3)html=btn('按红色','v',0,!s.v)+btn('按蓝色','v',1,s.v)+'<div>'+lamp('甲',true)+lamp('乙',!s.v)+'</div>'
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
