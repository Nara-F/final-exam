const lessons=LESSONS,route=[10,6,3,7,4,9,1,13,12,11,14,2,8,5,15,16,17]
const training=j=>j<2||j===4
function course(i,a,b,c){
 const [title,task,reason,rows,question,answer,bridge,...warm]=lessons[i]
 const paragraphs=s=>s.split('¶').map(t=>'<p>'+t+'</p>').join('')
 const n=i+1
 const table='<div class="scroll">'+tab(rows)+'</div>'
 const readFirst=[4,9,10,14].includes(n)
 const follow=bridge.split('／').map((pair,j)=>{
   const [heading,body]=pair.split('~')
   return '<div class="follow"><h4>'+heading+'</h4>'+paragraphs(body)+(n===11&&j===1?examplePlot(n):'')+'</div>'
 }).join('')
 const quiz=warm.map((w,j)=>{const [q,r]=w.split('~');return '<details><summary>'+(j+1)+'　'+q+'</summary><p>'+r+'</p></details>'}).join('')
 return `<div class="intro"><small>零基础路线 · 第 ${route.indexOf(n)+1} 站　/　自拟示例</small>
 <h2>${title}</h2>${paragraphs(task)}${[1,7].includes(n)?examplePlot(n):''}
 ${readFirst?table:''}${paragraphs(reason)}${readFirst?'':table}
 <div class="predict"><b>先想一步</b><p>${question}</p></div>
 ${paragraphs(answer)}${[5,8,15].includes(n)?examplePlot(n):''}
 ${follow}
 <details><summary>考场速查 · 识别、列式与易错点</summary><p>${a}</p><p>${b}</p><p>${c}</p></details>
 <h2>热身自测</h2><small>先自己作答，再点题目核对。</small>${quiz}</div>`
}
function examplePlot(n){
 const line='<path d="M30 12V122H299" fill="none" stroke="#23494a" stroke-width="2"/>'
 if(n===1)return svg('<path d="M32 22H272V122H32Z" fill="#d8eee9"/><path d="M32 22H152V122H32Z" fill="#91cabd"/><path d="M32 72H152V122H32Z" fill="#efb864"/><path d="M95 22V122" stroke="#13594f" stroke-width="5"/>'+line+'<text x="17" y="24">1</text><text x="20" y="142">0</text><text x="147" y="142">1</text><text x="268" y="142">2</text><text x="301" y="127">x</text><text x="10" y="12">y</text>','竖线示意固定 x 后的扫描范围，橙色是左半边的下半块。')
 if(n===7)return svg('<path d="M30 122L270 22V122Z" fill="#d8eee9"/><path d="M30 122L150 72V122Z" fill="#efb864"/>'+line+'<text x="16" y="144">0</text><text x="139" y="144">½</text><text x="266" y="144">1</text><text x="299" y="126">t</text><text x="134" y="39">f(t)=2t</text>','橙色面积给出前半秒的概率，横轴是秒。')
 if(n===11)return svg([2,3,4,5,6].map((k,j)=>'<rect x="'+(30+j*52)+'" y="48" width="52" height="42" fill="'+(j>0&&j<4?'#efb864':'#d8eee9')+'" stroke="#24514a"/><text x="'+(51+j*52)+'" y="75">'+k+'</text>').join('')+'<text x="71" y="113">2.5</text><text x="227" y="113">5.5</text>','换成整数计数时，保留 3、4、5 三格，边界各向外移半格。')
 const range={5:[201,290,'1.645','右尾拒绝域'],8:[61,259,'±1.96','中间 95%'],15:[201,290,'5.991','右尾拒绝域']}[n]
 if(!range)return ''
 const [l,r,v,label]=range
 return svg(`<path d="M30 77H290" stroke="#adcac4" stroke-width="10"/><path d="M${l} 77H${r}" stroke="#ae5815" stroke-width="10"/><text x="${(l+r)/2}" text-anchor="middle" y="49">${label}</text>`+(n===8?'<text x="38" y="110">−1.96</text><text x="242" y="110">1.96</text>':'<text x="186" y="110">'+v+'</text>'),(n===15?'卡方统计量':'标准化距离 Z')+' 的区间示意，长度不代表概率。')
}
function tab(s){return '<table>'+s.split(';').map((row,i)=>'<tr>'+row.split(',').map((v,j)=>i*j?'<td>'+v+'</td>':'<th>'+v+'</th>').join('')+'</tr>').join('')+'</table>'}
function svg(body,label){return '<figure><svg viewBox="0 0 320 155" role="img" aria-label="'+label+'">'+body+'</svg><figcaption>'+label+'</figcaption></figure>'}
function figure(i,j){
let k=(i+1)+'-'+j
if(k==='7-5')return tab('区间,F(x);x&lt;−1,0;−1≤x&lt;0,a+x/2;0≤x≤1,b+cx²;x&gt;1,1')
if(k==='17-1')return svg('<path d="M95 130V10M80 120H230M95 120L205 10" fill="none" stroke="#11685b" stroke-width="2"/><text x="105" y="58">x＜y</text><text x="165" y="100">x＞y</text><text x="210" y="25">x=y</text>','沿对角线交换坐标，观察两侧区域如何对应。')
if(k==='16-1')return tab('等尾区间,左侧,中央,右侧;面积,?,0.90,?')
const tables={'4-0':'X／Y,0,1,行和;0,5/8,1/8,3/4;1,1/8,1/8,1/4;列和,3/4,1/4,1','4-1':'Y／X,0,1;0,1/3,b;1,a,1/6','4-4':'X／Y,0,1;0,0.3,0.2;1,0.1,0.4','4-2':'X／Y,−1,0,1;−1,0,0.2,0.2;1,0.3,0.2,0.1','9-1':'X／Y,−1,0,1;0,0.1,0.2,0.1;1,0.1,0.2,0.3','9-4':'X／Y,−1,0,1;−1,1/8,0,1/8;0,0,1/2,0;1,1/8,0,1/8','6-0':'人群,患病,健康;男,200,3800;女,10,3990','10-1':'A／B,发生,不发生;发生,0,0.3;不发生,0.4,0.3'}
if(tables[k])return tab(tables[k])+(k==='4-4'?tab('独立硬币,反面,正面;反面,1/4,1/4;正面,1/4,1/4'):'')
if(!training(j))return ''
if(i===0||k==='13-4'){
let poly={'1-0':'M35 130V20H145Z','1-1':'M35 130V20H145Z','1-4':'M35 130H145V20Z','13-4':'M35 130H245V20H35Z'}[k]
return svg('<path d="'+poly+'" fill="#b7ded7" stroke="#14685f"/>'+({'1-0':'<path d="M90 75V20H145Z" fill="#ebaa58"/>','1-1':'<path d="M35 130H145V20Z" fill="#ebaa58"/>','1-4':'<path d="M35 130H90L145 20Z" fill="#ebaa58"/>','13-4':'<path d="M105 20L175 130" stroke="#b45514" stroke-width="4"/>'}[k])+'<path d="M35 8V130H290" stroke="#254046" fill="none"/><text x="10" y="16">y</text><text x="295" y="135">x</text><text x="22" y="148">'+(i===0?'0':'−2')+'</text><text x="15" y="28">1</text><text x="'+(i===0?140:240)+'" y="148">1</text>'+(i===0?'<text x="172" y="60">y = x</text>':''),i===12?'横轴 U，纵轴 V，斜线示例 U+V=0。':j===0?'橙色为两坐标均过半，斜边 y=x。':j===1?'绿色为 X＜Y，橙色为 X＞Y。':'下三角为支撑域，橙色在 y=2x−1 上方。')
}
const tails={'5-0':['−2.306','2.306'],'5-1':['−1.645',''],'5-4':['','2.353'],'15-0':['','15.507'],'15-1':['3.247','20.483'],'15-4':['6','']}
if(tails[k]){let [l,r]=tails[k];return svg('<path d="M15 76H305" stroke="#38716b" stroke-width="8"/>'+[[l,82,15],[r,235,305]].map(([v,x,end])=>v?'<path d="M'+x+' 76H'+end+'" stroke="#bc4625" stroke-width="8"/><path d="M'+x+' 57v38" stroke="#432"/><text x="'+x+'" y="47" text-anchor="middle">'+v+'</text>':'').join('')+'<text x="160" y="120" text-anchor="middle">绿色保留　红色拒绝</text>',(k==='15-4'?'平方和 R':'检验统计量')+' 从左到右增大，示意图不按比例。')}
if(['7-0','7-4','13-0','13-1'].includes(k))return svg('<path d="M20 112H300" stroke="#123"/><path d="'+({'7-0':'M45 112Q155 112 265 16V112Z','7-4':'M45 112V105Q140 102 155 35Q170 102 265 105V112Z','13-0':'M45 112L265 18V112Z','13-1':'M45 112V50H265V112Z'}[k])+'" fill="#91cabb"/><text y="135" x="36">'+(j===4?'−∞':k==='13-0'?'8':'−1')+'</text><text x="255" y="135">'+(j===4?'+∞':k==='13-0'?'16':'1')+'</text>',j===4?'连续部分示意，零点另有 1/2 的质量。':'密度下的绿色面积表示总概率。')
return ''
}
function sync(g){g.querySelector('button').textContent=g.querySelector('details:not([open])')?'全部展开':'全部收起'}
app.addEventListener('toggle',e=>{const g=e.target.closest('.guide');if(g)sync(g)},true)
function walk(lines,i,j){
// 题面给出的数据先展示，推导出的表格和拒绝域跟随对应步骤。
const key=(i+1)+'-'+j
const stage={'4-0':2,'6-0':2,'9-4':0,'10-1':1,'5-0':3,'5-1':3,'5-4':3,'15-0':3,'15-1':3,'15-4':1}[key]
const diagram=figure(i,j)
const given=key==='4-0'?tab('X／Y,0,1,行和;0,?,?,?;1,?,?,1/4;列和,?,?,1'):stage===undefined?diagram:''

return '<div class="guide"><div><strong>读题翻译</strong><button onclick="let g=this.closest(\'.guide\'),v=!!g.querySelector(\'details:not([open])\');g.querySelectorAll(\'details\').forEach(d=>d.open=v);sync(g)">全部展开</button></div><p>'+lines[0]+'</p>'+given+'<p><b>落笔前</b>　'+lines[1]+'</p>'+lines.slice(2).map(([name,reason,result],r)=>'<details><summary>'+(r+1)+'　'+name+'</summary><p>'+reason+'</p><b>'+result+'</b>'+(stage===r?diagram:'')+(r<3?'<p><button onclick="this.closest(\'details\').nextElementSibling.open=true">继续下一步 ↓</button></p>':'')+'</details>').join('')+'</div>'
}
