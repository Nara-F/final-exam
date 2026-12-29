const labs={
 M1:['用同一把尺量 10 mm 标准块。移动滑块模拟零点偏移，预测三个读数之间的间距会不会变。','零偏 / mm',-2,2,1,1,v=>[
  [9,10,11].map(x=>x+v).join('、')+' mm',
  '均值 '+(10+v)+' mm，均值的误差 '+v+' mm。最大值减最小值始终为 2 mm。零偏改变中心，对这一组的离散程度没有影响。']],
 M3:['用 1 级、满量程 5 V 的指针表。往大处调示值，观察误差限与相对限值分别怎么变。','示值 / V',0.5,5,0.5,1,v=>[
  '0.05 V ÷ '+v+' V = '+(5/v).toFixed(2)+'%',
  '误差限始终为 1% × 5 V = 0.05 V。示值变大，分母变大，所以相对限值下降。']],
 M4:['假定每次读数独立，单次标准差稳定在 1 mm，共同仪器分量为 0.3 mm。把次数从 4 调到 16，观察哪一项减半。','次数',1,25,1,4,n=>[
  '随机项 '+(1/Math.sqrt(n)).toFixed(3)+' mm，仪器项 0.300 mm',
  '合成值 √(1/'+n+' + 0.3²) = '+Math.hypot(1/Math.sqrt(n),.3).toFixed(3)+' mm。次数乘四，随机项除二，合成值仍大于 0.3 mm。']],
 M7:['秒表启停一次的标准不确定度为 0.12 s。只改连续测的周期数，试让每周期的标准不确定度严格小于 0.03 s。','连续周期数',1,10,1,4,n=>[
  '0.12 ÷ '+n+' = '+(0.12/n).toFixed(4)+' s',
  n===4?'刚好等于上限，再多计一个周期。':n>4?'达到要求。试试减一个周期还能否过关。':'尚未达到要求。只按一次启停，整段的波动由全部周期分摊。']],
 E6:['后足到支点 4 cm，钢丝伸长 0.02 mm。改变镜尺距离，观察尺像移动量能否达到 1 mm。','镜尺距 / cm',20,200,10,60,D=>[
  '放大 '+D/2+' 倍，尺移 '+(D/100).toFixed(2)+' mm',
  '放大倍数 2×'+D+'÷4。镜面转角没变，光走得更远，落点就移得更多。']],
 E1:['微移台使霍尔片沿磁场梯度移动。观察电压从初值 3 mV 增加了多少，再判断能否直接拿总电压算伸长。','位移 / mm',0,1,.1,.5,z=>[
  '电压 '+(3+4*z).toFixed(1)+' mV，增量 '+(4*z).toFixed(1)+' mV',
  '每毫米增加 4 mV，所以位移 = (读数−3)÷4 mm。回到零位时电压仍为 3 mV。']],
 E3:['上支路由一根 100 cm 均匀丝组成，下支路两个电阻为 3 Ω 和 2 Ω。左端 5 V、右端 0 V。只移动上支路触点，预测两中点何时等势。按检流计未接入时比较。','触点距左端 / cm',10,90,5,40,x=>[
  '上中点 '+((100-x)/20).toFixed(2)+' V，下中点 2 V',
  '从右端算，上段取总压的 '+(100-x)+'/100，下段取 2/5。'+(x===60?'两电势相同，接入检流计仍无电流。':'两电势不同，接入检流计会偏转。')]],
 O1:['游标 10 格占 9 mm，零线已过主尺 5 mm。拖动游标，先找上下重合的绿线，再看它距离游标零线几格。','新增长度 / mm',0,.9,.1,.3,v=>{
  const n=Math.round(10*v),x=36+32*v
  return ['<svg viewBox="0 0 400 106">'+Array.from({length:11},(_,j)=>{
   let a=36+32*j,b=x+28.8*j
   return '<path d="M'+a+' 25v25 M'+b+' 50v25" stroke="'+(j===n?'#008470':'#81939c')+'" stroke-width="'+(j===n?3:1)+'"/><text text-anchor="middle" x="'+a+'" y="20">'+(5+j)+'</text><text text-anchor="middle" x="'+b+'" y="95">'+j+'</text>'
  }).join('')+'</svg>','下尺每格短 0.1 mm，第 '+n+' 格对齐。读数 5 + '+n+' × 0.1 = '+(5+v).toFixed(1)+' mm。']
 }],
 O3:['令 x=sin(2t)，y=sin(3t+φ)。横纵频率都固定，只改起始相位。观察某些相位下轨迹会不会重描，想想这时还能否直接数交点。','相位 / °',0,90,15,0,v=>{
  const pts=Array.from({length:721},(_,j)=>{let t=j*Math.PI/360;return (150+112*Math.sin(2*t))+','+(90-75*Math.sin(3*t+v*Math.PI/180))}).join(' ')
  return ['<svg viewBox="0 0 300 180" style="width:300px"><path d="M10 90H290M150 5V175" stroke="#abc"/><polyline stroke="#087568" stroke-width="2" fill="none" points="'+pts+'"/></svg>',v===45?'有重描。t 与 3π/2−t 两个位置代回两坐标相同，数可见交点会少算。':'频率比始终为 2∶3。把相位调到 45° 再比较。']
 }]
}
function mountLab(id){
 const spec=labs[id]
 if(!spec)return
 const [intro,label,min,max,step,start,solve]=spec,el=document.createElement('aside')
 el.innerHTML='<b>动手验证</b><div>'+intro+'</div><label>'+label+'　<output></output><input style="display:block;width:100%" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+start+'"></label><strong></strong><div></div>'
 const slider=el.querySelector('input')
 slider.oninput=()=>{
  const [value,reason]=solve(slider.valueAsNumber)
  el.querySelector('output').value=slider.value
  el.querySelector('strong').innerHTML=value
  el.lastElementChild.textContent=reason
 }
 slider.oninput()
 area.querySelector('.lesson h3').before(el)
}
