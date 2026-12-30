const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
for (let src of ['docs/app.js']){
 const code=fs.readFileSync(src,'utf8').split("$('page').innerHTML='<h1>Studylog")[0]
 let storage=new Map(),els={},el=id=>els[id]??={innerHTML:'',showModal(){this.open=true},close(){this.open=false},querySelector(){return {}}}
 let ctx=vm.createContext({document:{getElementById:id=>id==="list"&&!el("page").innerHTML.includes("id=\"list\"")?null:el(id),body:{classList:{toggle(){}}}},window:{scrollTo(){}},localStorage:{getItem:n=>storage.get(n),setItem:(n,v)=>storage.set(n,v)},navigator:{onLine:true},assert,setTimeout(){},clearTimeout(){},console})
 vm.runInContext(code+`
 useAccount(null)
 assert.equal(N(),90)
 assert(valid(st))
 assert.equal(st.apps.length,0)
 assert(!DATA.milestones.some(r=>r[4]==='Done'))
 accountBox()
 assert($('modal').innerHTML.includes('Continue as guest'))
 closeModal()
 begin(0);st.timer.since-=60000;pause();finish()
 assert(st.logs[0].sec>=60)
 closeModal();toggleDay(0)
 assert.equal(runs()[0],1)
 assert(guestData())
 let old=st;useAccount(null);assert.equal(st.logs[0].sec,old.logs[0].sec);assert(done(0))
 for(let plan of ['short','long']){changePlan(plan);for(let j=0;j<11;j++){go(j);if(j!==0&&j!==10)list()}}
 console.log('Guest flow, timers, calendar, guest persistence and both lesson plans passed')
 `,ctx)
}
