// Loaded only after the owner configures Firebase.
import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import {getFirestore,doc,getDocFromServer,runTransaction} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import {initializeAppCheck,ReCaptchaEnterpriseProvider} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app-check.js';
export async function connect(config,siteKey){
 const app=initializeApp(config);
 if(siteKey){
  initializeAppCheck(app,{
   provider:new ReCaptchaEnterpriseProvider(siteKey),
   isTokenAutoRefreshEnabled:true
  });
 }
 const auth=getAuth(app),db=getFirestore(app);
 await auth.authStateReady();
 function id(){return auth.currentUser?.uid||null}
 const unpack=snap=>snap.exists()?{rev:snap.data().revision,st:JSON.parse(snap.data().body)}:{rev:0,st:null};
 async function request(opts){
  const uid=id();if(!uid)throw Error('Sign in first');
  const ref=doc(db,'progress',uid);
  if(opts.method!=='PUT')return Response.json(unpack(await getDocFromServer(ref)));
  const {rev,st}=JSON.parse(opts.body);
  return runTransaction(db,async tx=>{
   const current=unpack(await tx.get(ref));
   if(current.rev!==rev)return Response.json(current,{status:409});
   tx.set(ref,{revision:rev+1,body:JSON.stringify(st)});
   return Response.json({rev:rev+1})
  })
 }
 return {id,request,watch:fn=>onAuthStateChanged(auth,()=>fn(id())),login:()=>signInWithPopup(auth,new GoogleAuthProvider()),logout:()=>signOut(auth)}
}
