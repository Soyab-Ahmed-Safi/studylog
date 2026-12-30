// Run from the repository root with Playwright and its Chromium browser installed.
// Guest fixtures only. Block network requests and leave production records untouched.
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
 const p=await browser.newPage({hasTouch:true,viewport:{width:1360,height:940}});
 const faults=[];
 p.on('pageerror',e=>faults.push(e.message));
 await p.route('**/*',r=>{
  const url=new URL(r.request().url());
  if(url.origin!=='https://studylog.test')return r.abort();
  if(url.pathname==='/config.js')return r.fulfill({contentType:'text/javascript',body:'const firebaseConfig=null'});
  const file=url.pathname==='/app/'?'/app/index.html':url.pathname;
  return r.fulfill({path:'docs'+file});
 });
 await p.goto('https://studylog.test/app/');
 await p.waitForSelector('.timer',{timeout:5000});
const assert=require('node:assert/strict')
p.setDefaultTimeout(2500)
const click=sel=>p.locator(sel).first().click(), txt=sel=>p.locator(sel).first().innerText()
const theme=()=>p.locator('html').getAttribute('data-theme')
const choose=(value,scope='#sidebar')=>click(scope+' study-appearance input[value='+value+']')
await p.emulateMedia({colorScheme:'dark'})
await p.waitForSelector("html[data-theme=dark]")
assert.equal(await theme(),'dark')
assert.equal(await p.locator('#sidebar study-appearance input:checked').inputValue(),'system')
await choose('light')
assert.equal(await theme(),'light')
await p.reload()
await p.waitForSelector('.timer')
assert.equal(await theme(),'light')
await p.locator('#sidebar study-appearance input:checked').press('ArrowRight')
assert.equal(await theme(),'dark')
await p.emulateMedia({colorScheme:'light'})
assert.equal(await theme(),'dark')
await click('#sidebar [data-action="go(10)"]')
await choose('system','.appearance')
assert.equal(await theme(),'light')
assert.equal(await p.locator('study-appearance input[value=system]:checked').count(),2)
await click('#sidebar .brand')
assert.equal(await txt('h1'),'Dashboard')
console.log('Appearance control, keyboard, override and reload passed')
await click('[aria-label="Next lesson"]');assert((await txt('.hero h2')).includes('IP addressing'))
await click('.hero .light');await click('#toast button');assert((await txt('.hero h2')).includes('IP addressing'))
await p.keyboard.press('Control+k');await p.fill('#find','OSI and TCP');await p.keyboard.press('Enter')
assert((await txt('dialog h2')).includes('Day 1'));await p.keyboard.press('Escape')
await click('[aria-label="Focus mode"]');await click('.zen .primary')
const timer=await p.evaluate(()=>st.timer.start)
await p.emulateMedia({colorScheme:'dark'})
await p.waitForSelector('html[data-theme=dark]')
assert.equal(await p.evaluate(()=>st.timer.start),timer)
await click('.zen .primary');assert.equal(await txt('.zen .primary'),'Resume');await click('.zen .primary');await click('.zen .finish')
await click('dialog [type=submit]');await p.reload();await p.waitForSelector('.hero')
assert((await txt('.kpi:last-child')).includes('1 timed session'))
await click('.plans button:last-child');assert.equal(await p.locator('.dot').count(),168)
await click('#chart');await p.keyboard.press('Escape')
await p.setViewportSize({width:375,height:812})
assert.equal(await p.locator('.headbar>.row [data-action="drawer(true)"]').count(),0)
const menu=p.locator('.brandMenu')
const isOpen=async expected=>{
 assert.equal(await menu.getAttribute('aria-expanded'),String(expected))
 assert.equal(await p.locator('main').evaluate(el=>el.inert),expected)
}
await click('.dock button:nth-child(2)')
await p.evaluate(()=>window.scrollTo(0,1800))
await menu.click()
await isOpen(true)
await p.keyboard.press('Escape')
await isOpen(false)
assert(await menu.evaluate(el=>el===document.activeElement))
await p.locator('.headbar .brand').press('ArrowDown')
await isOpen(true)
await click('#sidebar .brand')
assert.equal(await txt('h1'),'Dashboard')
await isOpen(false)
await click('.dock button:nth-child(3)')
await p.locator('.headbar .brand').click({delay:600})
await isOpen(true)
assert.equal(await txt('h1'),'Skills')
// Start the swipe over a real link to exercise native touch capture transfer.
await p.locator('#sidebar [data-action="go(1)"]').waitFor()
const linkRect=await p.locator('#sidebar [data-action="go(1)"]').boundingBox()
const cdp=await p.context().newCDPSession(p)
const touch=(type,x)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x===undefined?[]:[{x,y:linkRect.y+linkRect.height/2}]})
await touch('touchStart',240)
for (const x of [215,190,165,135,110,80]) await touch('touchMove',x)
await touch('touchEnd')
await isOpen(false)
assert.equal(await txt('h1'),'Skills')
await menu.click()
await p.mouse.click(358,125)
await isOpen(false)
await click('.headbar .logo')
assert.equal(await txt('h1'),'Dashboard')
await menu.click()
await click('[aria-label="Close navigation"]')
await isOpen(false)
console.log('Brand, menu, long press, swipe, focus return and keyboard checks passed')
await click('.dock button:last-child')
await choose('light')
assert.equal(await theme(),'light')
await choose('system')
assert.equal(await theme(),'dark')
await click('#sidebar [data-action="go(4)"]')
await click('.tabs button:last-child');await click('.dock button:nth-child(2)')
await p.fill('[data-search]','Day 5');await p.fill('[data-search]','')
await click('.dock button:first-child');await click('.plans button:first-child')
await click('.timer .primary');await click('.dock button:nth-child(3)');await click('.mobile [data-action="jumpTimer()"]')
await click('.timer .finish');await click('dialog [type=submit]')
console.log('Interaction checks passed')
for (const colorScheme of ['light','dark']){
await p.emulateMedia({reducedMotion:'reduce',colorScheme})
await p.waitForSelector('html[data-theme='+colorScheme+']')
assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('study-appearance'),'::before').transitionDuration),'0s')
for(let width of [320,375,430,680,700,820,1051,1280]){
 await p.setViewportSize({width,height:800})
 let errors=await p.evaluate(()=>{
 let result=[];
 for(let plan of ['short','long']){
 changePlan(plan)
 for(let j=0;j<11;j++){
 go(j)
 const list=[...document.querySelectorAll('#page button,#page .item,#page .card,#page select,#page h2,#page .row,#page .clock,#page input')].filter(x=>x.offsetWidth&&x.getBoundingClientRect().right>innerWidth+1)
 if(list.length||document.documentElement.scrollWidth>innerWidth)result.push([plan,j,document.documentElement.scrollWidth,list[0]?.outerHTML.slice(0,60)])
 }
 }
 return result
 })
 assert.deepEqual(errors,[],`Overflow at ${width}px`)
 }
 }
 assert.deepEqual(faults,[])
 console.log('All 11 pages passed on both plans and themes at 8 viewport widths')
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
