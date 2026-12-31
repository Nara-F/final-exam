function lab01(slide,s,btn,sw,bits,lamp){
 const v=s.v,bin=(x,n=2)=>x.toString(2).padStart(n,'0'),out=t=>'<div class="sum" aria-live="polite">'+t+'</div>'
 const table=rows=>grid(rows.map(r=>r.split(' ')))
 const pick=(xs,k='v',val=v)=>xs.map((x,i)=>btn(x,k,i,i===val)).join('')
 const states=pick(['00','01','10','11']),next=[1,2,0,0],n=next[v]
 const draw=(h,body)=>'<svg viewBox="0 0 320 '+h+'" style="display:block;width:100%;max-width:510px;margin:auto" role="img" aria-label="信号从左流向右，三角口接时钟"><g stroke="#206762" stroke-width="2" fill="none">'+body+'</g></svg>'
 const txt=(x,y,t)=>'<text x="'+x+'" y="'+y+'" font-size="14" fill="#133c45" stroke="none">'+t+'</text>'
 const path=d=>'<path d="'+d+'"/>'
 const ff=(x,y,label,q,jk=false)=>'<rect x="'+x+'" y="'+y+'" width="82" height="62" fill="#e4f4ee"/>'+txt(x+8,y+17,jk?'J':'D')+(jk?txt(x+8,y+36,'K'):'')+txt(x+44,y+17,label)+path('M'+x+' '+(y+40)+'l9 8 -9 8 M'+(x+82)+' '+(y+12)+'h27')+txt(x+112,y+17,q)
 const reset=btn('从头来','v',0)
 if(slide===0)return out(['□ □ □','■ □ □','■ ■ □'][v%3]+'　盒内 '+v%3+' 件')+btn('通过一个零件','v',v+1)+reset+out('已送入 '+v+' 件　已装满 '+Math.floor(v/3)+' 盒')
 if(slide===1)return sw(2,['A','B'])+out(bits(2)+'　→　'+(v>>1)+' × 2 + '+(v&1)+' × 1 = '+v)
 if(slide===2){
  return draw(150,ff(132,12,'Q',+(v>=2))+txt(7,29,'待写入 '+Number(v>0))+path('M80 24H132 M80 60H132')+txt(7,65,'时钟 CP')+txt(7,127,'CP')+path(['M45 122H100','M45 122H142','M45 122H142V92H225','M45 122H142V92H225V122H300'][v])+(v>=2?txt(103,85,'抄入'):''))+lamp('Q',v>=2)+'<br>'+btn(['① D 改成 1','② CP 上升','③ CP 下降','再试一次'][v],'v',(v+1)%4)+reset
 }
 if(slide===3||slide===6){
  const manual=slide===3,ab=manual?(v<4?1:(v>>2)-1):v,d=manual?v%4:next[v],a=ab>>1,b=ab&1
  let fig=path('M20 178H182V145H192 M182 145V60H192')+txt(21,171,'同一时钟 CP')+'<circle cx="182" cy="145" r="3" fill="#206762"/>'
  for(let r=0;r<2;r++){
   const y=12+r*85,val=r?d&1:d>>1
   fig+=ff(192,y,r?'B':'A',r?b:a)+path('M146 '+(y+12)+'H192')+txt(164,y+8,val)
   if(manual)fig+=txt(44,y+17,r?'低位入口 D_B':'高位入口 D_A')
   else fig+=txt(4,y+10,'A′ = '+(1-a))+txt(4,y+33,r?'B′ = '+(1-b):'B = '+b)+path('M59 '+(y+5)+'H96 M59 '+(y+28)+'H96 M96 '+(y-6)+'h30a20 20 0 0 1 0 40H96Z')+txt(107,y+19,'与')
  }
  return (manual?'':states)+draw(191,fig)+(manual?btn('改 D_A','v',v^2)+btn('改 D_B','v',v^1):'')+btn('送一个上升沿','v',manual?4*(d+1)+d:d)+(manual?reset:'')+out('现在存着 '+bin(ab)+'　入口备好 '+bin(d))
 }
 if(slide===4){
  const id='guess'+v,g=s[id]
  return '现态 '+states+out('你选的次态')+pick(['00','01','10','11'],id,g??-1)+out(g===undefined?'先选一行的去向':g===n?'正确，'+bin(v)+' → '+bin(n):v===3?'上电误入 11 时题目规定回空盒。':'数到第三件要立刻换盒，再试试。')+table(['现态 你的正确记录',...next.map((w,r)=>bin(r)+' '+(s['guess'+r]===w?bin(w):'？'))])
 }
 if(slide===5)return '现态 '+states+table(['现态 D_A D_B',...next.map((w,r)=>(r===v?'▶':'')+bin(r)+' '+(w>>1)+' '+(w&1))])
 if(slide===7){
  const q=v>>2,j=v>>1&1,k=v&1
  return draw(100,ff(133,10,'Q',q,true)+txt(42,27,'J = '+j)+txt(42,46,'K = '+k)+txt(42,68,'CP')+path('M90 22H133 M90 41H133 M90 58H133'))+btn('改 J','v',v^2)+btn('改 K','v',v^1)+btn('送一个上升沿','v',4*(q?1-k:j)+(v&3))+reset+table(['JK 旧0变成 旧1变成',['00 0 1','01 0 0','10 1 1','11 1 0'][v&3]])
 }
 if(slide===8){
  const test=s.jk,q=v>>1
  return sw(2,['旧值','目标'])+out('选择 J、K')+pick(['00','01','10','11'],'jk',test??-1)+(test===undefined?'':out('更新得 '+(q?1-(test&1):test>>1)+((q?1-(test&1):test>>1)===(v&1)?'，可用':'，换个接法')))+table(['旧值 目标 JK'].concat([0,1,2,3].map(i=>[i>>1,i&1,s.show?['0X','1X','X1','X0'][i]:'？'].join(' '))))+btn(s.show?'盖住表':'核对四种变化','show',s.show?0:1)
 }
 if(slide===9||slide===10){
  const jk=(a,b)=>a?'X'+(1-b):b+'X'
  return states+out(bin(v)+' → '+bin(n))+btn(s.show?'盖住右列':'核对右列','show',s.show?0:1)+table([slide===9?'现态 次态 JA/KA JB/KB':'现态 次态 翻A 翻B',...next.map((w,r)=>(v===r?'▶':'')+bin(r)+' '+bin(w)+' '+(!s.show?'？ ？':slide===9?jk(r>>1,w>>1)+' '+jk(r&1,w&1):bin(r^w).split('').join(' ')))])
 }
 return pick(['000','001','010','011','100','101'])+out('目前 '+bin(v,3)+'　'+v+' 件')+btn('通过一件','v',(v+1)%6)+btn('核对翻转位','show',1)+(s.show?out(bin(v,3)+' → '+bin((v+1)%6,3)+'　翻转 '+Array.from('ABC').filter((_,i)=>(v^(v+1)%6)&(4>>i)).join('、')):'')
}
