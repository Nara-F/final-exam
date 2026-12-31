function lab02(page,s,btn,sw,bits,lamp){
 const v=s.v, binary=n=>n.toString(2).padStart(2,'0')
 const say=t=>'<div class="sum" aria-live="polite">'+t+'</div>'
 const pick=(arr,key='v',val=v)=>'<div>'+arr.map((a,j)=>btn(a,key,j,val===j)).join('')+'</div>'
 const reset=()=>btn('从头来','v',0)
 const svg=(h,inside)=>'<svg viewBox="0 0 344 '+h+'" width="100%" font-size="13" fill="#123c48" text-anchor="middle" role="img" aria-label="'+intro[1][page][0]+'">'+inside+'</svg>'
 const text=(x,y,t)=>'<text x="'+x+'" y="'+y+'">'+t+'</text>'
 const line=(d,color='#146c61')=>'<path fill="none" stroke="'+color+'" stroke-width="2" d="'+d+'"/>'
 const block=(x,name,q)=>'<rect x="'+x+'" y="27" width="72" height="70" rx="5" fill="#fff" stroke="#166659" stroke-width="2"/>'+text(x+36,20,name)+text(x+11,53,'D')+text(x+59,53,'Q')+text(x+36,78,'存 '+q)+line('M'+x+' 73l9 8 -9 8')
 const pair=(a,b,x,gate=false)=>svg(135,block(53,'B',b)+block(185,'A',a)+text(19,41,'x='+x)+line('M8 48H53l-6 -4m6 4 -6 4 M125 48H185l-6 -4m6 4 -6 4 M257 48H288l-6 -4m6 4 -6 4 M8 114H162V81H185 M33 114V81H53')+text(155,40,b)+text(271,40,a)+text(70,131,'共同时钟')+(gate?line('M36 48V3H304V28l-4 -6m4 6 4 -6')+'<circle cx="36" cy="48" r="3" fill="#146c61"/>'+text(306,48,'与')+'<rect x="288" y="28" width="36" height="36" rx="7" stroke="#146c61" fill="none"/>'+text(306,83,'灯 '+(a&x)):text(308,53,'灯 '+a)))
 const single=(d,q)=>svg(121,block(130,'D 触发器',q)+line('M74 48H130l-6 -4m6 4 -6 4 M202 48H266l-6 -4m6 4 -6 4 M74 81H130')+text(45,53,'按钮 '+d)+text(293,53,'灯 '+q)+text(45,86,'记一次'))
 if(page===0)return svg(65,text(47,38,'按钮 '+v)+line('M78 33H251l-7 -5m7 5 -7 5')+text(166,24,'导线上的值 '+v)+text(287,38,'灯 '+v))+pick(['松开','按住'])+lamp('灯',v)
 if(page===1){
  const d=v&1,q=v>>1
  return single(d,q)+btn('按住','v',q*2+1,d)+btn('松开','v',q*2,!d)+btn('记','v',3*d)+reset()+say('入口 D = '+d+'　已存 Q = '+q)+lamp('灯',q)
 }
 if(page===2||page===7){
  const clock=page===2,rows=clock?[['时钟',0,1,1,0,1],['D',1,1,0,0,0],['Q',0,1,1,1,0]]:[['时钟',0,1,0,1,0,1],['A',0,0,0,1,1,0],['B',0,1,1,0,0,1]]
  const count=clock?4:3,last=clock?v:v*2,dx=clock?56:47
  let g=''
  for(let j=1;j<=count;j++){
   let x=46+dx*(clock?j:2*j-1)
   if(!clock||j===1||j===4)g+='<path d="M'+x+' 21V164" stroke="#c58531" stroke-dasharray="4 3"/>'+text(x,16,'↑'+(clock?(j===1?1:2):j))
  }
  rows.forEach(([name,...r],k)=>{
   let y=60+k*49,d='M46 '+(y-24*r[0])
   g+=text(17,y-9,name)+text(36,y-20,1)+text(36,y+4,0)
   for(let j=1;j<=last;j++)d+='H'+(46+dx*j)+'V'+(y-24*r[j])
   g+=line(d+'H'+(46+dx*(last+1)),k===0?'#607080':'#087566')
  })
  return svg(175,g)+say(clock?['准备好 D=1，Q 还没写入。','第一次上升，Q 抄到 1。','D 降到 0，时钟未动，Q 仍为 1。','时钟下降，Q 仍为 1。','第二次上升，Q 才变 0。'][v]:['初态 00　输入依次为 1、0、1','第 1 拍　00 → 01','第 2 拍　01 → 10','第 3 拍　10 → 01'][v])+(v<count?btn(clock?'走一步':'再画一拍','v',v+1):'')+reset()
 }
 if(page===3){
  let q=(v>>1)&1,d=v&1
  return single(d,v>3?d:q)+(v<4?sw(2,['旧 Q','D'])+btn('让时钟上升','v',v+4):say('沿前灯 '+q+' → 沿后灯 '+d)+reset())
 }
 if(page===4)return pair(0,1,0)+btn('沿线看','v',(v+1)%4)+say(['看方框左边的 D。哪条线进了 B？','x → B 的 D，准备写 0。','B 的 Q → A 的 D，准备写 1。','A 的 Q → 灯。此刻 A=0，灯灭。'][v])
 if(page===5){
  const a=+(v===4),b=+(v===2||v===3),x=+(v<2)
  return pair(a,b,x)+say(['第 1 拍　先别写，两个入口各是多少？','读入口　B 准备抄 1，A 准备抄 0。','已写入。第 2 拍输入改为 0，B 仍存 1。','读入口　B 准备抄 0，A 准备抄 1。','已写入。A 留住上一拍的 1，灯亮。'][v])+(v<4?btn(v%2?'一起写入':'读两个入口','v',v+1):'')+reset()
 }
 if(page===6)return pair([0,0,1,0][v],[0,1,0,1][v],[1,0,1,1][v])+grid([['拍','旧AB','x','沿前z','新AB'],...[['1','00','1','0','01'],['2','01','0','0','10'],['3','10','1','1','01']].map((r,j)=>j<v?r:[r[0],j===v?r[1]:'?',r[2],'?','?'])])+(v<3?btn('揭开第 '+(v+1)+' 拍','v',v+1):'')+reset()
 if(page===8||page===9){
  const gate=page===9,ab=s.ab??(gate?2:1),a=ab>>1,b=ab&1,x=s.x,z=gate?a*x:a,n=b*2+x
  const circle=(cx,t)=>'<circle cx="'+cx+'" cy="49" r="33" fill="#e2f2eb" stroke="#177362"/>'+text(cx,54,t)
  const links=[
   [0,0,'M54 73C0 19 122 19 82 71',62,25],
   [0,1,'M99 95H245',172,85],
   [1,0,'M245 101Q142 130 82 228',134,142],
   [1,1,'M274 124V225',302,179],
   [2,0,'M70 225V124',43,179],
   [2,1,'M99 248Q202 219 262 121',210,214],
   [3,0,'M245 254H99',172,276],
   [3,1,'M262 280C220 335 345 335 290 278',280,343]]
  let graph='<defs><marker id="tip02" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#12665f"/></marker></defs>'
  for(const [old,input,path,lx,ly] of links){
   const hot=ab===old&&x===input
   graph+='<path d="'+path+'" stroke="'+(hot?'#bb531b':'#12665f')+'" stroke-width="'+(hot?3:1.5)+'" fill="none" marker-end="url(#tip02)"/>'+text(lx,ly,gate?input+'/'+((old>>1)&input):input)
  }
  graph+=[0,1,2,3].map(t=>{
   let px=t%2?274:70,py=t<2?95:254
   return '<circle cx="'+px+'" cy="'+py+'" r="29" fill="'+(t===ab?'#ffe8cc':'#e5f3ed')+'" stroke="#146c61"/>'+text(px,py+5,binary(t)+(gate?'':'/'+(t>>1)))
  }).join('')
  const whole=btn(s.whole?'收起完整图':'展开四个状态的完整图','whole',s.whole?0:1)+(s.whole?say('橙色起点和加粗箭头对应当前选择。弯回原圆表示状态不变。')+svg(350,graph):'')
  return (gate?pair(a,b,x,true):'')+'起点 AB'+pick(['00','01','10','11'],'ab',ab)+pick(['输入 0','输入 1'],'x',x)+svg(100,circle(56,binary(ab)+(gate?'':'/'+a))+line('M89 49H255l-9 -6m9 6 -9 6')+text(172,38,gate?x+'/'+z:'输入 '+x)+circle(288,binary(n)+(gate?'':'/'+b)))+say('沿前灯 '+z+'　'+(ab===n?'起点和终点相同，画图时把箭头弯回原圆。':'新 AB = '+binary(n)))+whole
 }
 if(page===10||page===11){
  const q=v>>2,j=(v>>1)&1,k=v&1,r=q?1-k:j
  const sym=svg(124,'<rect x="122" y="8" width="100" height="108" fill="white" stroke="#166659"/>'+text(137,35,'J')+text(137,70,'K')+text(205,35,'Q')+text(172,92,'存 '+q)+line('M66 30H122 M66 65H122 M66 96H122l9 -8m-9 8 9 8 M222 30H278')+text(47,35,j)+text(47,70,k)+text(38,101,'时钟')+text(300,35,q))
  return sym+(page===10?[0,1,2,3].map(d=>btn('JK='+binary(d),'v',4*q+d,v%4===d)).join('')+btn('走一拍','v',r*4+j*2+k)+reset():sw(3,['旧 Q','J','K'])+say(q?'只读 K = '+k+'，新 Q = 1 − '+k+' = '+r:'只读 J = '+j+'，新 Q = '+r))
 }
 if(page===12){
  const a=v>>1,b=v&1,u=(1-a)*b,w=(1-a)*(1-b)
  return say('现态 AB = '+binary(v))+svg(119,text(64,29,'A′ 与 B')+text(64,83,'A′ 与 B′')+line('M107 25H200 M107 79H200')+text(154,18,u)+text(154,72,w)+text(247,30,'A 的 D')+text(247,84,'B 的 D')+text(172,111,'时钟一到，两格一起抄'))+btn('走一拍','v',u*2+w)+btn('从 11 开机','v',3)+reset()
 }
 return pair(0,1,0,true)+[0,1].map(t=>'<div>第 '+(t+1)+' 拍　x='+t+'　沿前灯'+pick(['0','1'],'z'+t,s['z'+t]??-1)+'沿后 AB'+pick(['00','01','10','11'],'n'+t,s['n'+t]??-1)+'</div>').join('')+btn('核对两拍','v',1)+(v?say(['z0','n0','z1','n1'].map((key,k)=>s[key]===[0,2,1,1][k]?'':(['第 1 拍灯看旧 A','第 1 拍先取旧 B，再抄 x','第 2 拍用上拍的新 A','第 2 拍把旧 B 放在高位'][k])).find(Boolean)||'两拍都正确。'): '')
}
