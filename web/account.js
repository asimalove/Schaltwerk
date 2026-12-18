const tr=(a,b)=>lang==='ru'?b:a
let account=null, pending='',busy=false, syncError='',saved='',visitor=null
const gate=document.querySelector('#welcome')
function signin(){return visitor?.google?`<a class="pill" href="/api/login">${tr('Continue with Google','Продолжить через Google')} ↗</a>`:''}
function signout(){return `<form method="POST" action="/api/logout"><button class="pill ghost">${tr('Sign out','Выйти')}</button></form>`}
function syncLabel(){
 return syncError||((busy||pending)?tr('Saving…','Сохранение…'):tr('Progress synced','Прогресс сохранён'))
}
function refreshSync(){document.querySelectorAll('[data-sync]').forEach(el=>el.textContent=syncLabel())}
async function sync(){
 if(busy||!account||!pending||syncError)return
 busy=true
 refreshSync()
 try{
  while(pending){
   const payload=pending;pending=''
   const res=await fetch('/api/profile',{method:'POST',headers:{'Content-Type':'application/json','X-Learner':account.tag},body:JSON.stringify({revision:account.revision,progress:JSON.parse(payload)}),keepalive:true})
   if(!res.ok)throw Error()
   account.revision=(await res.json()).revision
   saved=payload
  }
 }catch{syncError=tr('Changes not synced. Export your progress before reloading.','Не удалось сохранить изменения. Скачай прогресс перед обновлением страницы.')}
 finally{busy=false;refreshSync()}
}
function storeProgress(){
 const payload=JSON.stringify(state)
 if(account){
  if(payload!==saved||busy){pending=payload;sync()}
 }else{try{localStorage.setItem(key,payload);persistent=true}catch{persistent=false}}
}
function accountPanel(){
 return `<div class="line account">${account?'<span data-sync>'+syncLabel()+'</span>'+signout():(visitor?.google?action(tr('Create profile or sign in','Создать профиль или войти'),'join','pill ghost'):'')}</div>`
}
function welcome(){
 const newUser=visitor?.signed&&!visitor.progress
 gate.innerHTML=`<div class="gate-layout"><div class="gate-photo"><small>01 / 08</small><h2>Schaltwerk</h2></div>
 <section><div class="line"><small>IT · 01</small>${selector()}</div><h2>${newUser?tr('Create your profile','Создай профиль'):tr('Learn how tech works','Разберись в технологиях')}</h2>
 <p>${newUser?tr('Choose a display name to save your progress across devices.','Выбери имя для сохранения прогресса на разных устройствах.'):tr('Eight lessons. A Linux terminal. Your first shift in IT support.','Восемь уроков, терминал Linux и первая смена в техподдержке.')}</p>
 ${newUser?`<form id="signup"><label>${tr('Display name','Имя в профиле')}<input required maxlength="40" autocomplete="nickname" id="alias"></label>
 ${state.lessons.some(l=>l.seen.length)||state.labs.length||state.terminal?.length||state.stars.length?`<label class="bring"><input type="checkbox" id="bring">${tr('Copy guest progress to this profile','Перенести прогресс гостя в профиль')}</label>`:''}
 <button class="pill">${tr('Create profile','Создать профиль')} →</button></form>`:visitor?.progress?action(tr('Return to my profile','Вернуться в профиль'),'resume'):visitor?signin():'<p>'+tr('Sign-in is unavailable. You can still study as a guest.','Вход пока недоступен. Можно заниматься как гость.')+'</p>'}
 <button data-do="guest" class="pill ${visitor?.google||newUser?'ghost':''}">${tr('Explore as guest','Войти как гость')}</button>
 <p class="fine" role="status">${location.search.includes('loginError')?tr('Sign-in was cancelled or failed. Try again or continue as a guest.','Вход отменён или не удался. Повтори или войди как гость.'):tr('Guest progress is saved in this browser. Export it in Profile to move devices.','Прогресс гостя хранится в этом браузере. Для переноса скачай его в профиле.')}</p></section></div>`
 if(!gate.open)gate.showModal()
}
function afterEntry(){
 if(location.hash==='#terminal'){
  history.replaceState(null,'',location.pathname+location.search)
  openTerminal()
 }else go('Home')
}
function enterGuest(){
 gate.close()
 try{sessionStorage.setItem('sw.guest','1')}catch{}
 afterEntry()
}
function enterUser(user){
 account=user;state=validate(user.progress);saved=JSON.stringify(state);current=state.last;persistent=true
 try{sessionStorage.removeItem('sw.guest')}catch{}
 gate.close();afterEntry()
}
async function start(){
 go('Home')
 const join=new URL(location.href).searchParams.has('join')
 let skip=false
 try{skip=sessionStorage.getItem('sw.guest')==='1'&&!join}catch{}
 if(skip&&!location.search.includes("loginError")){await getVisitor();return afterEntry()}
 gate.innerHTML='<div class="checking">Schaltwerk ···</div>';gate.showModal()
 await getVisitor()
 if(join)history.replaceState(null,'',location.pathname)
 if(visitor?.progress)enterUser(visitor)
 else welcome()
}
async function getVisitor(){
 try{const res=await fetch('/api/profile',{cache:'no-store',signal:AbortSignal.timeout(6000)})
 if(!res.ok)throw Error()
 visitor=await res.json()
 if(visitor.progress)validate(visitor.progress)
 }catch{visitor=null}
}
gate.oncancel=e=>{e.preventDefault();if(!gate.querySelector('button:disabled'))enterGuest()}
gate.onclick=e=>{
 const cmd=e.target.closest('[data-do]')?.dataset.do
 if(!cmd||gate.querySelector('#signup button:disabled'))return
 if(cmd==='guest')enterGuest()
 if(cmd==='resume')enterUser(visitor)
 if(cmd.startsWith('lang ')){
  const name=document.querySelector('#alias')?.value,carry=document.querySelector('#bring')?.checked
  switchLanguage(cmd.slice(5));welcome()
  if(name)document.querySelector('#alias').value=name
  if(carry)document.querySelector('#bring').checked=true
 }
}
gate.onsubmit=async e=>{
 e.preventDefault()
 const name=document.querySelector('#alias').value.trim()
 if(!name)return
 const progress={...(document.querySelector('#bring')?.checked?state:empty()),name}
 const button=gate.querySelector('#signup button');button.disabled=true
 try{
  const res=await fetch('/api/profile',{method:'POST',headers:{'Content-Type':'application/json','X-Learner':visitor.tag},body:JSON.stringify({revision:0,progress}),signal:AbortSignal.timeout(10000)})
  if(!res.ok)throw Error()
  enterUser({...visitor,revision:(await res.json()).revision,progress})
 }catch{button.disabled=false;gate.querySelector('[role=status]').textContent=tr('Could not confirm registration. Refresh to check your profile.','Регистрация не подтверждена. Обнови страницу для проверки профиля.')}
}
window.addEventListener('beforeunload',e=>{if(busy||syncError){e.preventDefault();e.returnValue=''}})
