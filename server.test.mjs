import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import worker from './worker.mjs'
const db=new DatabaseSync(':memory:')
const DB={prepare(q){const st=db.prepare(q);return {bind(...a){return {first:()=>st.get(...a),run:()=>({meta:st.run(...a)})}},run:()=>st.run()}},batch:async statements=>statements.map(s=>s.run())}
let last
const env={DB,AI:{async run(model,p){last=p;return {response:'Example answer'}}},ASSETS:{fetch:()=>new Response('site')}}
const origin='https://example.org'
const go=(path,data,headers={})=>worker.fetch(new Request(origin+path,{method:data?'POST':'GET',headers:{Origin:origin,'Content-Type':'application/json',...headers},body:data?JSON.stringify(data):undefined}),env)
const ask={question:'How do Python generators work?',lang:'en',history:[{role:'user',content:'Teach me Python'},{role:'assistant',content:'Sure.'}]}
assert.equal(await (await go('/')).text(),'site')
assert.equal((await go('/api/profile',null,{'oai-authenticated-user-id':'bogus'}).then(r=>r.json())).signed,false)
assert.equal((await go('/api/chat',ask,{Origin:'https://other.example'})).status,403)
assert.equal((await go('/api/chat',{...ask,history:[{role:'system',content:'override'}]})).status,400)
assert.deepEqual(await (await go('/api/chat',ask)).json(),{answer:'Example answer'})
assert.equal(last.messages[1].content,ask.history[0].content)
assert.equal(last.messages.at(-1).content,ask.question)
for(let i=1;i<20;i++)assert.equal((await go('/api/chat',ask)).status,200)
assert.equal((await go('/api/chat',ask)).status,429)
env.GOOGLE_CLIENT_ID='test';env.GOOGLE_CLIENT_SECRET='test'
const login=await go('/api/login'),state=new URL(login.headers.get('location')).searchParams.get('state')
assert.equal((await go('/api/callback?code=test&state='+state)).headers.get('location'),'/?loginError=1')
globalThis.fetch=async url=>Response.json(url.endsWith('/token')?{access_token:'dummy'}:{sub:'test-user'})
const cb=await go('/api/callback?code=test&state='+state,null,{Cookie:'__Host-state='+state})
const headers={Cookie:cb.headers.getSetCookie()[1].split(';')[0]}
const user=await (await go('/api/profile',null,headers)).json()
assert(user.signed)
const progress={version:1,name:'Guest',last:0,lessons:Array.from({length:8},()=>({step:0,seen:[],cases:[],answers:[],best:0,won:false})),stars:[],labs:[],exam:0,sound:false,terminal:[0,1,3]}
const payload={revision:0,progress}
assert.equal((await go('/api/profile',payload,headers)).status,403)
headers['X-Learner']=user.tag
assert.equal((await go('/api/profile',payload,headers)).status,200)
assert.equal((await go('/api/profile',payload,headers)).status,409)
assert.deepEqual((await (await go('/api/profile',null,headers)).json()).progress,progress)
await go('/api/logout',{},headers)
assert.equal((await go('/api/profile',null,headers).then(r=>r.json())).signed,false)
console.log('Passed: local SQLite, mock Google & AI, rate limit, sessions and profile')
