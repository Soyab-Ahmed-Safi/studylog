// Run from the repository root with Playwright and its Chromium browser installed.
// Guest fixtures only. Block network requests and leave production records untouched.
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
 const p=await browser.newPage({viewport:{width:1360,height:940}});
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
await click('[aria-label="Next lesson"]');assert((await txt('.hero h2')).includes('IP addressing'))
await click('.hero .light');await click('#toast button');assert((await txt('.hero h2')).includes('IP addressing'))
await p.keyboard.press('Control+k');await p.fill('#find','OSI and TCP');await p.keyboard.press('Enter')
assert((await txt('dialog h2')).includes('Day 1'));await p.keyboard.press('Escape')
await click('[aria-label="Focus mode"]');await click('.zen .primary');await click('.zen .primary');assert.equal(await txt('.zen .primary'),'Resume');await click('.zen .primary');await click('.zen .finish')
await click('dialog [type=submit]');await p.reload();await p.waitForSelector('.hero')
assert((await txt('.kpi:last-child')).includes('1 timed session'))
await click('.plans button:last-child');assert.equal(await p.locator('.dot').count(),168)
await click('#chart');await p.keyboard.press('Escape')
await p.setViewportSize({width:375,height:812})
await click('.dock button:last-child');await click('#sidebar [data-action="go(4)"]')
await click('.tabs button:last-child');await click('.dock button:nth-child(2)')
await p.fill('[data-search]','Day 5');await p.fill('[data-search]','')
await click('.dock button:first-child');await click('.plans button:first-child')
await click('.timer .primary');await click('.dock button:nth-child(3)');await click('.mobile [data-action="jumpTimer()"]')
await click('.timer .finish');await click('dialog [type=submit]')
console.log('Interaction checks passed')
await p.emulateMedia({reducedMotion:'reduce'})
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
 assert.deepEqual(faults,[])
 console.log('All 11 pages passed on both plans at 8 viewport widths')
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
