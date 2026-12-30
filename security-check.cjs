const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=name=>fs.readFileSync(name,'utf8')
const html=read('docs/app/index.html')
const connectSrc=html.match(/connect-src ([^;]+)/)[1].split(' ')
assert(connectSrc.includes('https://content-firebaseappcheck.googleapis.com'))
assert(!html.match(/script-src [^;]*(unsafe|\*)/))
const sdk=read('docs/google.js').replace(/^import .*$/gm,'').replace('export async','async')
const order=[]
const ctx=vm.createContext({
 initializeApp:()=>({}),initializeAppCheck:(app,o)=>{assert(o.isTokenAutoRefreshEnabled);order.push('check')},
 ReCaptchaEnterpriseProvider:class {constructor(key){assert.equal(key.length,40)}},
 getAuth:()=>{order.push('auth');return {authStateReady:async()=>{}}},
 getFirestore:()=>{order.push('db')},assert,TextEncoder,navigator:{onLine:true}
})
async function test(){
 await vm.runInContext(read('docs/config.js')+sdk+';connect(firebaseConfig,appCheckSiteKey)',ctx)
 assert.deepEqual(order,['check','auth','db'])
 const app=read('docs/app.js')
 await vm.runInContext(`(async()=>{
 let hosted=true,busy=false,conflict=false,dirty=true,st={},rev=1,accountReady=true,calls=0
 function status(){} function notice(){}
 async function requestStudy(){calls++;throw {code:'resource-exhausted'}}
 ${app.slice(app.indexOf('let quotaRetryAt'),app.indexOf('async function resolveCopy'))}
 await sync();await sync();assert.equal(calls,1);assert.equal(quotaDelay,60000);assert(dirty)
 quotaRetryAt=0;await sync();assert.equal(quotaDelay,120000);assert.equal(calls,2)
 })()`,ctx)
 console.log('App Check order, CSP and quota backoff passed')
}
test().catch(e=>{console.error(e);process.exitCode=1})
