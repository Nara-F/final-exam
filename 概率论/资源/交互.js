const lessons=LESSONS,route=[10,6,3,7,4,9,1,13,12,11,14,2,8,5,15]
const training=j=>j<2||j===4
function course(i,a,b,c){
 const [intro,choose,...warm]=lessons[i]
 return '<aside><h2>概念速补</h2>'+intro+'<p><b>怎样选方法</b>　'+choose+'</p><details><summary>符号与数学工具</summary>概率没有单位。P 表示概率，X 是随机取值的量，x 是一次具体取值。n 是次数，x̄ 是总和除以 n。Σ 表示逐项相加，^ 表示乘方，√ 表示开平方。μ 是总体均值，σ 是总体标准差，σ² 是方差。样本标准差 s 是把离样本平均的偏差平方相加，除以 n−1 再开根。N(μ,σ²) 是围绕 μ 对称的正态分布。<p>积分求面积，先找原函数再用上端值减下端值。x^k 的原函数为 x^(k+1)/(k+1)，k≠−1。求导反过来，x^k 的导数为 kx^(k−1)，常数导数为 0，ln x 的导数是 1/x。</p></details><p><b>识别</b>　'+a+'<br><b>列式</b>　'+b+'<br><b>注意</b>　'+c+'</p><b>热身自测 · 先想再点</b>'+warm.map(w=>{let [q,r]=w.split('~');return '<details><summary>'+q+'</summary>'+r+'</details>'}).join('')+'</aside>'
}
function tab(s){return '<table>'+s.split(';').map((row,i)=>'<tr>'+row.split(',').map((v,j)=>i*j?'<td>'+v+'</td>':'<th>'+v+'</th>').join('')+'</tr>').join('')+'</table>'}
function svg(body,label){return '<figure><svg viewBox="0 0 320 155" role="img" aria-label="'+label+'">'+body+'</svg><figcaption>'+label+'</figcaption></figure>'}
function figure(i,j){
let k=(i+1)+'-'+j
const tables={'4-0':'X／Y,0,1,行和;0,5/8,1/8,3/4;1,1/8,1/8,1/4;列和,3/4,1/4,1','4-1':'Y／X,0,1;0,1/3,b;1,a,1/6','4-4':'X／Y,0,1;0,0.3,0.2;1,0.1,0.4','4-2':'X／Y,−1,0,1;−1,0,0.2,0.2;1,0.3,0.2,0.1','9-1':'X／Y,−1,0,1;0,0.1,0.2,0.1;1,0.1,0.2,0.3','9-4':'X／Y,−1,0,1;−1,1/8,0,1/8;0,0,1/2,0;1,1/8,0,1/8','6-0':'人群,患病,健康;男,200,3800;女,10,3990','10-1':'A／B,发生,不发生;发生,0,0.3;不发生,0.4,0.3'}
if(tables[k])return tab(tables[k])+(k==='4-4'?tab('独立硬币,反面,正面;反面,1/4,1/4;正面,1/4,1/4'):'')
if(!training(j))return ''
if(i===0||k==='13-4'){
let poly={'1-0':'M35 130V20H145Z','1-1':'M35 130V20H145Z','1-4':'M35 130H145V20Z','13-4':'M35 130H245V20H35Z'}[k]
return svg('<path d="'+poly+'" fill="#b7ded7" stroke="#14685f"/>'+({'1-0':'<path d="M90 75V20H145Z" fill="#ebaa58"/>','1-1':'<path d="M35 130H145V20Z" fill="#ebaa58"/>','1-4':'<path d="M35 130H90L145 20Z" fill="#ebaa58"/>','13-4':'<path d="M105 20L175 130" stroke="#b45514" stroke-width="4"/>'}[k])+'<path d="M35 8V130H290" stroke="#254046" fill="none"/><text x="10" y="16">y</text><text x="295" y="135">x</text><text x="22" y="148">'+(i===0?'0':'−2')+'</text><text x="15" y="28">1</text><text x="'+(i===0?140:240)+'" y="148">1</text>'+(i===0?'<text x="172" y="60">y = x</text>':''),i===12?'横轴 U，纵轴 V，斜线示例 U+V=0。':j===0?'橙色为两坐标均过半，斜边 y=x。':j===1?'绿色为 X<Y，橙色为 X>Y。':'下三角为支撑域，橙色在 y=2x−1 上方。')
}
const tails={'5-0':['−2.306','2.306'],'5-1':['−1.645',''],'5-4':['','2.353'],'15-0':['','15.507'],'15-1':['3.247','20.483'],'15-4':['6','']}
if(tails[k]){let [l,r]=tails[k];return svg('<path d="M15 76H305" stroke="#38716b" stroke-width="8"/>'+[[l,82,15],[r,235,305]].map(([v,x,end])=>v?'<path d="M'+x+' 76H'+end+'" stroke="#bc4625" stroke-width="8"/><path d="M'+x+' 57v38" stroke="#432"/><text x="'+x+'" y="47" text-anchor="middle">'+v+'</text>':'').join('')+'<text x="160" y="120" text-anchor="middle">绿色保留　红色拒绝</text>',(k==='15-4'?'平方和 R':'检验统计量')+' 从左到右增大，示意图不按比例。')}
if(['7-0','7-4','13-0','13-1'].includes(k))return svg('<path d="M20 112H300" stroke="#123"/><path d="'+({'7-0':'M45 112Q155 112 265 16V112Z','7-4':'M45 112V105Q140 102 155 35Q170 102 265 105V112Z','13-0':'M45 112L265 18V112Z','13-1':'M45 112V50H265V112Z'}[k])+'" fill="#91cabb"/><text y="135" x="36">'+(j===4?'−∞':k==='13-0'?'8':'−1')+'</text><text x="255" y="135">'+(j===4?'+∞':k==='13-0'?'16':'1')+'</text>',j===4?'连续部分示意，零点另有 1/2 的质量。':'密度下的绿色面积表示总概率。')
return ''
}
function sync(g){g.querySelector('button').textContent=g.querySelector('details:not([open])')?'全部展开':'全部收起'}
app.addEventListener('toggle',e=>{const g=e.target.closest('.guide');if(g)sync(g)},true)
function walk(lines,i,j){
return '<div class="guide"><div><strong>读题翻译</strong><button onclick="let g=this.closest(\'.guide\'),v=!!g.querySelector(\'details:not([open])\');g.querySelectorAll(\'details\').forEach(d=>d.open=v);sync(g)">全部展开</button></div><p>'+lines[0]+'</p>'+figure(i,j)+lines.slice(1).map(([name,reason,result],r)=>'<details><summary>'+(r+1)+'　'+name+'</summary><p>'+reason+'</p><b>'+result+'</b>'+(r<3?'<p><button onclick="this.closest(\'details\').nextElementSibling.open=true">继续下一步 ↓</button></p>':'')+'</details>').join('')+'</div>'
}
