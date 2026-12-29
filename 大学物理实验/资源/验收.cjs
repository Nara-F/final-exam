const {chromium}=require('playwright'),assert=require('node:assert/strict')
const file=name=>require('node:url').pathToFileURL(__dirname+'/'+name).href
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'})
 try{
  const p=await b.newPage({offline:true}),errors=[]
  p.on('pageerror',e=>errors.push(String(e)))
  const preview=await b.newPage({javaScriptEnabled:false,offline:true,viewport:{width:390,height:844},hasTouch:true,isMobile:true})
  preview.setDefaultTimeout(3000)
  await preview.goto(file('../题型汇编.html'))
  const reader=preview.locator('#reader')
  assert(await reader.isVisible())
  assert.equal(await reader.locator('.exercise').count(),102)
  assert.equal(await reader.locator('.lesson').count(),24)
  assert.equal(await reader.locator('.exercise>details[open]').count(),0)
  await reader.locator('.links a').first().tap()
  await reader.locator('a[href="#test1"]').tap()
  const answer=reader.locator('#test1 + article details').first()
  await answer.locator('summary').tap()
  assert(await answer.locator('aside').isVisible())
  assert(await preview.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  console.log('无脚本预览：24类、102题，触摸跳转及解析通过')
  await preview.close()
  if(!process.argv.includes('--html-only')){
  await p.goto(file('速记.html'))
  await p.emulateMedia({media:'print'})
  const gaps=await p.locator('section').evaluateAll(ss=>ss.map(s=>Math.round(s.getBoundingClientRect().bottom-s.lastElementChild.getBoundingClientRect().bottom)))
  console.log('PDF 页脚余量 px',gaps)
  assert(gaps.every(g=>g>=20))
  await p.pdf({path:__dirname+'/../全局总结.pdf',preferCSSPageSize:true,printBackground:true})
  await p.emulateMedia({media:'screen'})
  }
  p.setDefaultTimeout(3000)
  for(const width of [1366,375]){
   await p.setViewportSize({width,height:840})
   await p.goto(file('../题型汇编.html'))
   await p.evaluate(()=>localStorage.clear())
   await p.reload()
   assert.equal(await p.locator('nav>div:first-of-type button').count(),24)
   await p.locator('nav .start').click()
   await p.locator('.all').first().click()
   await p.locator('.mark').first().click()
   assert.equal(await p.locator('.guide').first().locator('details:not([open])').count(),0)
   await p.locator('.guide summary').first().click()
   await p.waitForFunction(()=>document.querySelector('.all').textContent==='全部展开')
   await p.reload()
   assert.equal(await p.locator('.guide').first().locator('details:not([open])').count(),1)
   if(process.env.PREVIEW){
    await p.goto(file('../题型汇编.html')+'#7');await p.reload()
    await p.locator('.whole').click()
    await p.locator('.all').last().click()
    await p.locator('.guide svg').last().screenshot({path:'/tmp/cal'+width+'.png'})
    await p.goto(file('../题型汇编.html')+'#9');await p.reload()
    await p.screenshot({path:'/tmp/front'+width+'.png'})
   }
   const results=await p.evaluate(()=>{
    const ok=(v,s)=>{if(!v)throw Error(i+' / '+s)}
    let count=0
    const over=[]
    function fit(){
     for(const d of [document.documentElement,...area.querySelectorAll('article,details,.lesson,.work,aside,pre')]){
      if(d.clientWidth&&d.scrollWidth>d.clientWidth+2&&getComputedStyle(d).overflowX==='visible')over.push([i+1,m,d.tagName,d.scrollWidth-d.clientWidth,d.textContent.slice(0,20)])
     }
    }
    for(let n=0;n<G.length;n++){
     nav.querySelectorAll('div:first-of-type button')[n].click()
     ok(i===n&&area.querySelector('.lesson'),'目录')
     const more=area.querySelector('.more'),whole=area.querySelector('.whole')
     while(!more.hidden)more.click()
     ok(!area.querySelector('.quiz').hidden&&area.querySelectorAll('.part[hidden]').length===0,'逐段阅读')
     whole.click();ok(area.querySelector('.quiz').hidden,'回到开头');whole.click()
     const slider=area.querySelector("input[type=range]")
     if(slider){slider.value=slider.max;slider.dispatchEvent(new Event("input"));ok(slider.value===area.querySelector("output").value,"演示")}
     area.querySelectorAll('.lesson details').forEach(d=>d.open=true)
     for(const a of area.querySelectorAll('article:not(.lesson)')){
      const btn=a.querySelector('.all')
      if(btn.textContent==='全部收起')btn.click()
      btn.click()
      ok(!a.querySelector('details:not([open])')&&btn.textContent==='全部收起','展开')
      fit()
      btn.click()
      ok(!a.querySelector('details[open]')&&btn.textContent==='全部展开','收起')
      a.querySelector('.finish').click();count++
     }
     area.querySelectorAll(':scope>button')[1].click()
     ok(m===1&&!area.querySelector('.lesson,.guide,.review,details,input'),'泄题')
     ok(area.querySelectorAll('article').length===2,'题量')
     fit()
     for(const a of area.querySelectorAll('article')){
      let t=a.querySelector('textarea');t.value='作答';t.dispatchEvent(new Event('input'))
      a.querySelector('.finish').click();count++
     }
     ok(area.querySelectorAll('.review').length===2,'交卷')
     fit()
     area.querySelector('input').click();draw()
     ok(area.querySelector('input').checked&&area.querySelector('textarea').value==='作答','保存')
     area.querySelector('.finish').click()
     ok(!area.querySelector('article').querySelector('.review')&&!area.querySelector('textarea').value,'重练')
     area.querySelector('.finish').click()
    }
    ok(nav.querySelector('progress').value===count,'进度')
    go(0,2);ok(area.querySelectorAll('article').length===1,'错题')
    area.querySelector('.mark').click();ok(!area.querySelector('article'),'移出')
    go(0,3);fit()
    return {count,over}
   })
   console.log(width,results)
   assert.equal(results.over.length,0)
  }
  assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
