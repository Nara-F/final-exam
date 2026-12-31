function lab03(slide,s,btn,sw,bits,lamp){
 const v=s.v, names='ABCDE',pairs=['AB','AC','AD','AE','BC','BD','BE','CD','CE','DE']
 const pick=(labels,key='v',value=v)=>'<div>'+labels.map((t,i)=>btn(t,key,i,i===value)).join('')+'</div>'
 const info=t=>'<p aria-live="polite" style="padding:10px;background:#e4f3ee;color:#143b37;text-align:left">'+t+'</p>'
 const table=(h,rows)=>'<div style="overflow:auto"><table style="margin:10px auto"><thead><tr>'+h.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(t=>'<td>'+t+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
 const original=[['A','B/0','A/0'],['B','C/0','A/0'],['C','D/0','A/0'],['D','D/1','A/0'],['E','E/–','–/0']]
 const tab=table(['现态','前进 0','清零 1'],original)
 const dot=x=>x?'<b style="color:#914308">● 亮</b>':'○ 灭'
 if(slide===0){
  const n=v%10,clear=v>=10
  const rows=Array.from({length:n},(_,j)=>[j+1,dot(j>=3),dot(j+(clear?0:1)>=3)])
  if(clear)rows.unshift(['清零',dot(0),dot(0)])
  return table(['此前检查','左边','右边'],[['起始',0,clear?0:1],['现在',n,n+(clear?0:1)]])+
    btn('前进','v',v+1).replace('<button ',n>=6?'<button disabled ':'<button ')+btn('清零','v',10)+btn('恢复两个起点','v',0)+
    (rows.length?table(['第几次','左灯','右灯'],rows):info('按前进，两边各检查一次。'))+(n===6?info('已记录六次。可清零或恢复起点。'):'')
 }
 if(slide===1){
  const q=s.origin??2
  return pick(['A · 0 次','B · 1 次','C · 2 次','D · 至少 3 次'],'origin',q)+
    pick(['遮住结果','前进','清零'])+(v?info('起点 '+names[q]+'　→　'+(v===1?'前进':'清零')+'　→　下次从 '+(v===1?names[Math.min(q+1,3)]:'A')+' 开始<br>本次灯光　'+dot(q===3&&v===1)):'')
 }
 if(slide===2)return tab+pick(['先判断','E 前进','E 清零'])+(v?info(v===1?'E/–　→　E/0 或 E/1':'–/0　→　A/0、B/0、C/0、D/0 或 E/0'):'')
 if(slide===3||slide===4){
  const pair=pairs[v-1]
  const row=x=>original[names.indexOf(x)]
  return tab+pick(['先判断',...pairs])+(v?table(['输入','来自 '+pair[0],'来自 '+pair[1],'检查'],[0,1].map(x=>{
   const [a,b]=[...pair].map(n=>row(n)[x+1].split('/')[slide===3?1:0])
   return [x,a,b,[a,b].includes('–')?'可配合':slide===3?(a===b?'灯相同':'× 冲突'):(a===b?'同去 '+a:'需查 '+[a,b].sort().join(''))]
  })):'')
 }
 if(slide===5){
  const dep=['BC','BD','','BE','CD','','CE','','DE','DE'],cross=[2,1,0,99,1,0,99,0,99,99]
  return info('格内字母是待查的后继对。× 已排除，橙色标本轮新增。')+
    table(['配对','A','B','C','D'],[1,2,3,4].map(r=>[names[r],...[0,1,2,3].map(c=>{
      if(c>=r)return ''
      const k=pairs.indexOf(names[c]+names[r])
      return cross[k]>v?dep[k]:cross[k]===v?'<b style="color:#ad4800">×'+dep[k]+'</b>':'×'+dep[k]
    })]))+btn('回到直接冲突','v',0)+(v<3?btn('传播一轮','v',v+1):'')+
    info(['只查出直接冲突。','新增 AC、BC。','新增 AB。','本轮没有新增，停止。'][v])
 }
 if(slide===6)return table(['现态','前进','清零'],original.slice(3))+pick(['先预测','连续前进','清零'])+(v?info(v===1?'D → D → D　两次亮<br>E → E → E　两次可选亮':'D → A　灭<br>E → A　可选去 A，灯必须灭'):'')
 if(slide===7){
  const points=[[50,38],[210,38],[50,158],[210,158],[130,98]]
  const chosen=[...names].filter((_,j)=>v&(1<<j))
  return '<svg role="img" aria-label="E 分别与 A、B、C、D 连线，其他点之间没有线" style="width:100%;max-width:315px" viewBox="0 0 260 196"><path d="M50 38L210 158M210 38L50 158" stroke="#637c83" stroke-width="2"/>'+
    points.map(([x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r="21" fill="'+(v&(1<<j)?'#11665c':'#e5efe9')+'" stroke="#11665c"/><text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" font-size="18" fill="'+(v&(1<<j)?'white':'#17343e')+'">'+names[j]+'</text>').join('')+'</svg><div>'+
    [...names].map((q,j)=>btn(q,'v',v^(1<<j),!!(v&(1<<j)))).join('')+'</div>'+
    info(!v?'按字母选点，再按一次可撤掉。':chosen.join('')+(chosen.filter(q=>q!=='E').length>1?' 含没有连线的两点，不能同组。':' 可以同组。'))
 }
 if(slide===8||slide===9){
  const labels=slide===8?['放在 A','放在 B','放在 C','放在 D']:['先预测','同时放 C 和 D','仅放 C']
  const groups=['A','B','C','D'].map((a,j)=>a+((slide===8?j===v:j===2||v===1&&j===3)?'E':''))
  return tab+pick(labels)+(slide===9&&!v?'':table(['已选组','按 0 后','容纳它们的组'],groups.map(g=>{
    const dest=[...g].map(q=>original[names.indexOf(q)][1][0])
    return [g,dest.join('、'),groups.find(h=>dest.every(q=>h.includes(q)))||'无']
  })))
 }
 if(slide===10)return tab+pick(['先填表','C 按 0','R 按 0','R 按 1','核对全表'])+(v===4?table(['现态','输入0','输入1'],[['A','B/0','A/0'],['B','C/0','A/0'],['C','R/0','A/0'],['R','R/1','A/0']]):v?info(['','C 去 D，D 在 R 中。灯灭，写 R/0。','D 去 D，E 去 E，合起来回 R。灯取 1。','D 去 A，E 去向未定，可同去 A。灯取 0。'][v]):'')
 return table(['现态','前进 0','清零 1'],[...original.slice(0,4),['E','E/0','–/0']])+pick(['先推算','直接冲突','第一轮','第二轮','第三轮'])+(v?info(['DE ×，D 亮，E 灭。','CE 依赖 DE，划叉。','BE 依赖 CE，划叉。','AE 依赖 BE，划叉。'].slice(0,v).join('<br>')):'')
}
