import {validate} from './validate.mjs'
const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store'}})
const random=()=>crypto.randomUUID()+crypto.randomUUID()
const hash=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),n=>n.toString(16).padStart(2,'0')).join('')
const cookie=(name,value,age)=>'__Host-'+name+'='+value+'; Secure; HttpOnly; Path=/; SameSite=Lax; Max-Age='+age
function redirect(url,...cookies){
 const headers=new Headers({Location:url,'Cache-Control':'no-store','Referrer-Policy':'no-referrer'})
 for(const c of cookies)headers.append('Set-Cookie',c)
 return new Response(null,{status:303,headers})
}
const schema=[
 'CREATE TABLE IF NOT EXISTS learners(owner TEXT PRIMARY KEY, progress TEXT NOT NULL, revision INTEGER NOT NULL DEFAULT 1)',
 'CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY, owner TEXT NOT NULL, expires INTEGER NOT NULL)',
 'CREATE TABLE IF NOT EXISTS quota(id TEXT PRIMARY KEY, n INTEGER NOT NULL, expires INTEGER NOT NULL)'
]
let ready
async function route(request,env){
 const url=new URL(request.url),path=url.pathname
 if(!path.startsWith('/api/'))return env.ASSETS.fetch(request)
 const post=request.method==='POST'
 if(post&&request.headers.get('Origin')!==url.origin)return json({},403)
 if(!post&&request.method!=='GET')return json({},405)
 const google=!!(env.GOOGLE_CLIENT_ID&&env.GOOGLE_CLIENT_SECRET)
 const read=name=>(request.headers.get('cookie')||'').split(/;\s*/).find(x=>x.startsWith('__Host-'+name+'='))?.split('=')[1]||''
 const now=Date.now(),db=env.DB
 const sql=(q,...values)=>db.prepare(q).bind(...values)
 if(!ready)ready=db.batch(schema.map(q=>db.prepare(q))).catch(e=>{ready=null;throw e})
 await ready
 const redirect_uri=url.origin+'/api/callback'
 if(path==='/api/login'&&!post&&google){
  const state=random()
  const params=new URLSearchParams({client_id:env.GOOGLE_CLIENT_ID,redirect_uri,response_type:'code',scope:'openid',state})
  return redirect('https://accounts.google.com/o/oauth2/v2/auth?'+params,cookie('state',state,600))
 }
 if(path==='/api/callback'&&!post&&google){
  const state=read('state'),code=url.searchParams.get('code')
  if(!state||state!==url.searchParams.get('state')||!code)return redirect('/?loginError=1',cookie('state','',0))
  const token=await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({code,redirect_uri,grant_type:'authorization_code',client_id:env.GOOGLE_CLIENT_ID,client_secret:env.GOOGLE_CLIENT_SECRET})})
  if(!token.ok)return redirect('/?loginError=1',cookie('state','',0))
  const info=await fetch('https://openidconnect.googleapis.com/v1/userinfo',{headers:{Authorization:'Bearer '+(await token.json()).access_token}})
  const sub=info.ok&&(await info.json()).sub
  if(!sub)return redirect('/?loginError=1',cookie('state','',0))
  const sid=random()
  await db.batch([sql('DELETE FROM sessions WHERE expires<=?',now),sql('INSERT INTO sessions VALUES(?,?,?)',await hash(sid),await hash('google:'+sub),now+604800000)])
  return redirect('/?join=1',cookie('state','',0),cookie('sid',sid,604800))
 }
 if(path==='/api/logout'&&post){
  await sql('DELETE FROM sessions WHERE id=?',await hash(read('sid'))).run()
  return redirect('/',cookie('sid','',0))
 }
 if(post&&(request.headers.get('content-type')!=='application/json'||Number(request.headers.get('content-length'))>48000))return json({},400)
 if(path==='/api/chat'&&post){
  const raw=await request.text()
  if(raw.length>14000)return json({},413)
  let data
  try{data=JSON.parse(raw)}catch{return json({},400)}
  const {question,history=[],lang}=data||{}
  if(typeof question!=='string'||!question.trim()||question.length>1400||!Array.isArray(history)||history.length>6||history.length%2||!history.every((m,i)=>m?.role===(i%2?'assistant':'user')&&typeof m.content==='string'&&m.content.length<=1500))return json({},400)
  const day=Math.floor(now/86400000),ip=request.headers.get('CF-Connecting-IP')||'local'
  const key=await hash(day+':'+ip)
  const allow=async(id,limit)=>!!await sql('INSERT INTO quota VALUES(?,1,?) ON CONFLICT(id) DO UPDATE SET n=n+1 WHERE n<? RETURNING n',id,now+86400000,limit).first()
  if(!await allow(key,20)||!await allow('all:'+day,100))return json({error:'limit'},429)
  if(Math.random()<0.05)await sql('DELETE FROM quota WHERE expires<=?',now).run()
  const system='You are the Schaltwerk IT tutor. Reply in the language of the current user message, default to '+(lang==='ru'?'Russian':'English')+'. Let the learner choose every topic. Respond naturally and briefly to greetings or casual conversation without starting a lesson. Never assume a topic, invent a current lesson or suggest an unrelated subject. If a request needs a topic and none is clear from the conversation, ask one short clarifying question. Answer technical questions directly in beginner-friendly plain text, under 180 words. Give examples, quizzes or exercises when requested. For practice, wait for the learner to try before giving feedback. Never claim to execute commands, browse or see devices or private data. Avoid harmful instructions. Never ask for passwords or keys.'
 const messages=[{role:'system',content:system},...history.map(({role,content})=>({role,content})),{role:'user',content:question.trim()}]
 const result=await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast',{messages,max_tokens:600,temperature:0.35})
  return result?.response?.trim()?json({answer:result.response.trim()}):json({},503)
 }
 if(path!=='/api/profile')return json({},404)
 const session=read('sid')
 const owner=session&&(await sql('SELECT owner FROM sessions WHERE id=? AND expires>?',await hash(session),now).first())?.owner
 if(!owner)return json({signed:false,google},post?401:200)
 const tag=await hash(session)
 if(!post){
  const row=await sql('SELECT progress,revision FROM learners WHERE owner=?',owner).first()
  return json({signed:true,google,tag,revision:row?.revision||0,progress:row?JSON.parse(row.progress):null})
 }
 if(request.headers.get('X-Learner')!==tag)return json({},403)
 let revision,progress
 try{
  const data=await request.json()
  revision=data.revision
  if(!Number.isSafeInteger(revision)||revision<0)throw Error()
  progress=JSON.stringify(validate(data.progress))
  if(progress.length>12000)throw Error()
 }catch{return json({},400)}
 const result=revision===0?await sql('INSERT OR IGNORE INTO learners(owner,progress) VALUES(?,?)',owner,progress).run():await sql('UPDATE learners SET progress=?, revision=revision+1 WHERE owner=? AND revision=?',progress,owner,revision).run()
 return result.meta.changes?json({revision:revision+1}):json({},409)
}
export default {async fetch(request,env){try{return await route(request,env)}catch{return json({error:'unavailable'},503)}}}
