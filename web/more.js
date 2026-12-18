const labs=[
 ['Resource monitor','Get CPU and memory below 80% while keeping the call and notes open. The export can wait.',16],
 ['Network path','Restore access to campus.example. Test each link to locate the fault.',7],
 ['Page request','Load the catalog with current data. Inspect the response at each step.',6],
 ['Record finder','Return only the name of student 103 using a read-only query.',4]
]
function labHome(){render(intro('Lab · Linux + 04 simulations','Test a system','Change one thing at a time and watch the result. All data and devices here are simulated.')+terminalCard()+'<div class="grid">'+labs.map(([n,b,p],i)=>`<button class="photo" data-do="lab ${i}">${image(p)}<small>${state.labs.includes(i)?'✓ Complete':'Lab '+pad(i+1)}</small><h3>${n} ↗</h3><p>${b}</p></button>`).join('')+'</div>')}
const applications=[['Video call',26,2],['Notes',5,1],['Video export',52,3],['Browser',9,1]]
function labView(){
 const {i,on}=lab,[name,goal]=labs[i]
 let content='',ok=false
 if(i===0){
 let cpu=6,ram=1
 applications.forEach(([,c,r],j)=>{if(on[j]){cpu+=c;ram+=r}})
 ok=cpu<80&&ram<6.4&&on[0]&&on[1]
 content=`<h3>CPU · ${cpu}%</h3>${bar(cpu,100)}<h3>RAM · ${ram} / 8 GB</h3>${bar(ram,8)}<p>System baseline · 6% CPU and 1 GB RAM</p>${applications.map(([n,c,r],j)=>action(`<span>${n} · ${c}% · ${r} GB</span><span>${on[j]?'Pause':'Resume'}</span>`,'toggle '+j,'entry')).join('')}`
 }else if(i===1){
 const checks=['Wi-Fi','Gateway','DNS']
 content=checks.map((n,j)=>`<div class="line"><h3>${n}</h3>${action(on[j]?(j===2?'Automatic':'Connected'):(j===2?'Manual':'Offline'),'toggle '+j,'pill ghost')}</div>`).join('')+action('Test connection','run')
 }else if(i===2){
 content=`<div class="line">Browser path ${action(on[0]?'/catalog':'/old-catalog','toggle 0','pill ghost')}</div><div class="line">Server ${action(on[1]?'Online':'Offline','toggle 1','pill ghost')}</div><div class="line">Database ${action(on[2]?'Connected':'Disconnected','toggle 2','pill ghost')}</div>${action('Send request','run')}`
 }else{
 content=`<table><caption>students</caption><tr><th>id</th><th>name</th><th>status</th></tr><tr><td>101</td><td>Jo</td><td>active</td></tr><tr><td>102</td><td>Kim</td><td>active</td></tr><tr><td>103</td><td>Alex</td><td>archived</td></tr></table><p>Choose a field and filter. The simulator accepts SELECT queries on this table.</p><input aria-label="SQL query" id="sql" value="${escapeText(lab.sql)}" autocomplete="off" spellcheck="false">${action('Run query','run')}<details><summary>Show a hint</summary><p>Replace * with name, then add WHERE id = 103 after students.</p></details>`
 }
 ok=ok||lab.ok
 if(ok){add(state.labs,i);save()}
 render(`<div class="sheet">${intro('Lab / '+pad(i+1),name,goal)}<div class="box">${content}${lab.log?`<div class="console">${escapeText(lab.log)}</div>`:''}${ok?'<p class="note">✓ Objective complete. Try another configuration or return to the lab.</p>':''}<div class="row">${action('← All labs','Lab','pill ghost')}${action('Reset','lab '+i,'pill ghost')}</div></div></div>`,'shell',false)
 if(i===3)document.querySelector('#sql').onkeydown=e=>{if(e.key==='Enter')runLab()}
}
function runLab(){
 const [a,b,c]=lab.on
 lab.ok=false
 if(lab.i===1){lab.log=!a?'No Wi-Fi link. Reconnect to the network.':!b?'Local link OK. Gateway unavailable.':!c?'Gateway OK. Outside IP reachable. Manual DNS timed out.':'campus.example → 192.0.2.9 → connected';lab.ok=a&&b&&c}
 if(lab.i===2){lab.log=!b?'No response. The server is offline.':!a?'404 · Path not found. The current path is /catalog.':!c?'500 · Server could not reach the database.':'200 OK · Catalog returned 24 current items.';lab.ok=a&&b&&c}
 if(lab.i===3){
 lab.sql=document.querySelector('#sql').value
 const m=lab.sql.trim().match(/^select\s+(\*|name|id|status)\s+from\s+students(?:\s+where\s+id\s*=\s*(\d+))?\s*;?$/i)
 if(!m)lab.log='Try SELECT field FROM students WHERE id = number'
 else{const field=m[1].toLowerCase(),rows=[[101,'Jo','active'],[102,'Kim','active'],[103,'Alex','archived']].filter(r=>!m[2]||r[0]===Number(m[2]))
 lab.log=rows.map(r=>field==='*'?r.join(' · '):r[['id','name','status'].indexOf(field)]).join('\n')||'No matches'
 lab.ok=field==='name'&&Number(m[2])===103}
 }
 labView()
}
function missions(){
 render(intro('Störfall · Incident simulator','IT service desk','Read a ticket, investigate the evidence and resolve the issue. Complete a lesson with 4/5 or better to unlock its ticket.')+`<div class="grid">${topics.map((t,i)=>{const l=state.lessons[i];return `<div class="box"><small>${pad(i+1)} · ${l.won?'Resolved':complete(l)?'Ready':'Requires lesson '+pad(i+1)}</small><h3>${t.mission}</h3><p>${t.title}</p><div>${complete(l)?action((l.won?'Replay':'Open ticket')+arrow,'play '+i):action('Open lesson '+arrow,'open '+i,'pill ghost')}</div></div>`}).join('')}</div>`)
}
function mix(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function beep(){if(state.sound&&window.AudioContext){const ctx=new AudioContext(),osc=ctx.createOscillator(),vol=ctx.createGain();vol.gain.value=.045;osc.connect(vol);vol.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.1);osc.onended=()=>ctx.close()}}
function desktop(){
 const t=topics[current],d=t.ticket,g=game
 let panel=''
 if(g.closed)panel=`<small>Incident resolved</small><h2>Ticket closed</h2><p>${d[9]}</p><p>Solved on first attempt · ${g.misses===0?'Yes':'No'} &nbsp; Attempts · ${g.misses+1}</p>${action('All incidents','Störfall','pill mint')}${action('Replay','play '+current,'pill ghost')}`
 else if(g.fixed)panel=`<small>Verification passed</small><h3>Reply to ${d[0].split(' ·')[0]}</h3><p>${d[9]}</p>${action('Send simulated reply & close','close','pill mint')}`
 else if(g.tool===2)panel=`<small>Action center</small><h3>Choose a fix</h3>${g.options.map(x=>action(d[x],'fix '+x,'option')).join('')}${g.warn?'<p role="alert">That action does not address the evidence. No changes applied. Review the diagnostic results.</p>':''}`
 else if(g.tool>=0)panel=`<div class="line"><small>${d[2+g.tool*2]}</small>${round('Minimize','tool -1','−')}</div><div class="console">${escapeText(d[3+g.tool*2]).split(' • ').join('\n')}</div>${action('Choose a fix →','tool 2','pill mint')}`
 else panel='<h3>Investigate</h3><p>Open a tool above to inspect the workstation. Check the evidence before you apply a fix.</p>'
 render(`<header><span>Störfall &nbsp; / &nbsp; Desk ${pad(current+1)}</span><div class="row">${action('Sound '+(state.sound?'on':'off'),'sound','pill ghost')}${round('Exit desk','Störfall','×')}</div></header><div class="intro"><small>Simulated desktop · Ticket #${410+current}</small><h2>${t.mission}</h2></div>
 ${g.fixed?'':`<div class="row tools">${[0,1].map(x=>action((g.seen.includes(x)?'✓ ':'')+d[2+x*2],'tool '+x,g.tool===x?'pill mint':'pill ghost')).join('')}</div>`}
 <div class="grid"><div class="box"><small>Incoming request</small><h3>${d[0]}</h3><p>${d[1]}</p>${g.seen.map(x=>`<div class="console">${d[2+x*2]} · ${escapeText(d[3+x*2])}</div>`).join('')}</div><div class="box">${panel}</div></div>`,'desk',false)
 app.style.backgroundImage='linear-gradient(#031419ae,#051a20e8),url('+photo(17)+')'
}
function go(p){
 app.style.backgroundImage=''
 page=p
 if(page==='Home')hero=state.last
 if(page==='exam'){fresh();exam=[];questions=mix(topics.flatMap(t=>mix([...t.quiz]).slice(0,2)));reader();return}
 if(page==='Glossary')filterStars=false
 ;({Home:home,Learn:learn,Profile:profile,Progress:progress,Glossary:glossary,Störfall:missions,Lab:labHome,Certificate:certificate})[p]()
}
function applyAction(raw){
 const [k,v]=raw.split(' '),n=Number(v),l=state.lessons[current],test=page==='exam'
 switch(k){
 case 'terminal':scrollTo(0,0);openTerminal();break
 case 'help':openTutor();break
 case 'join':getVisitor().then(welcome);break
 case 'lang':switchLanguage(v);break
 case 'hero':hero=(hero+n+8)%8;home(false);break
 case 'scroll':document.querySelector('.rail').scrollBy({left:n*innerWidth*.6,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});break
 case 'term':case 'open':current=state.last=k==='term'?Math.floor(n/5):n;page='lesson';if(k==='term')state.lessons[current].step=n%5;fresh();reader();break
 case 'step':l.step=n;fresh();reader();break
 case 'star':state.stars.includes(n)?state.stars.splice(state.stars.indexOf(n),1):state.stars.push(n);reader();break
 case 'answer':if(feedback===null){feedback=n;reader()}break
 case 'advance':
 if(!test&&l.step<8){if(feedback===1){add(l.cases,l.step-5);l.step++}}
 else{const a=test?exam:l.answers;a.push(feedback===1);const score=a.filter(Boolean).length;if(test&&a.length===16)state.exam=Math.max(score,state.exam);if(!test&&a.length===5)l.best=Math.max(score,l.best)}
 fresh();reader();break
 case 'retry':if(test)go('exam');else{l.answers=[];fresh();reader()}break
 case 'saved':page='Glossary';filterStars=true;glossary();break
 case 'filter':filterStars=!filterStars;glossary();break
 case 'lab':page='simulation';lab={i:n,on:n===0?[true,true,true,true]:n===1?[true,true,false]:[false,true,false],sql:'SELECT * FROM students'};scrollTo(0,0);labView();break
 case 'toggle':lab.on[n]=!lab.on[n];lab.ok=false;lab.log='';labView();break
 case 'run':runLab();break
 case 'play':if(!complete(state.lessons[n]))return;current=n;page='desk';game={tool:-1,seen:[],misses:0,options:mix([6,7,8])};scrollTo(0,0);desktop();break
 case 'sound':state.sound=!state.sound;save();beep();desktop();break
 case 'tool':game.tool=n;if(n>=0&&n<2)add(game.seen,n);game.warn=false;desktop();break
 case 'fix':if(n===6){game.fixed=true;beep()}else{game.warn=true;game.misses++}desktop();break
 case 'close':game.closed=true;l.won=true;save();desktop();break
 case 'name':state.name=document.querySelector('#name').value.trim()||'Guest';save();profile();document.querySelector('#status').textContent=translate('Name saved.');break
 case 'print':window.print();break
 case 'export':{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.download='Schaltwerk-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);break}
 case 'import':document.querySelector('#file').click();break
 case 'reset':if(confirm(account?tr('Reset your synced profile progress on all devices?','Сбросить прогресс профиля на всех устройствах?'):translate('Erase all local lessons, scores, saved terms and profile data?'))){state=empty();current=0;save();go('Home')}break
 default:go(k)
 }
}
let endExpansion=null
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const easeOut='cubic-bezier(.22,1,.36,1)'
function glide(rail){
 let frame=0,target=rail.scrollLeft,last=0
 function stop(){cancelAnimationFrame(frame);frame=0}
 function tick(t){
  if(!rail.isConnected)return
  const distance=target-rail.scrollLeft
  if(Math.abs(distance)<1.5||calm()){rail.scrollLeft=target;frame=0;return}
  const fraction=1-Math.exp(-Math.min(48,t-last)/72)
  rail.scrollLeft+=Math.sign(distance)*Math.max(1,Math.abs(distance)*fraction)
  last=t;frame=requestAnimationFrame(tick)
 }
 rail.onpointerdown=stop
 rail.onwheel=e=>{
  if(e.ctrlKey||e.shiftKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY)){stop();return}
  const max=rail.scrollWidth-rail.clientWidth
  const amount=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?rail.clientWidth:1)
  if(!max||(!frame&&(amount<0&&rail.scrollLeft<=0||amount>0&&rail.scrollLeft>=max-1)))return
  e.preventDefault()
  if(!frame)target=rail.scrollLeft
  target=Math.max(0,Math.min(max,target+amount))
  if(calm()){rail.scrollLeft=target;return}
  if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}
 }
}
function enter(el,x,y,duration=260,delay=0){
 if(el)el.animate([{opacity:0,transform:'translate('+x+'px,'+y+'px)'},{opacity:1,transform:'translate(0,0)'}],{duration,delay,easing:easeOut,fill:'backwards'})
}
function command(raw){
 if(endExpansion)endExpansion()
 const k=raw.split(' ')[0],find=s=>app.querySelector(s)
 if(k==='lang'||!app.animate||calm()||!app.querySelector)return applyAction(raw)
 const from=page,oldStep=state.lessons[current].step
 const returning=from==='lesson'&&k==='Learn'
 const tile=()=>find('[data-do="open '+current+'"] .frame')
 const source=returning?find('.visual'):k==='open'&&from==='Learn'?find('[data-do="'+raw+'"] .frame'):null
 const start=source?.getBoundingClientRect(),oldHero=k==='hero'?find('.hero img'):null
 const oldBar=find('.reader .bar i')?.style.width
 const stable=['star','answer','advance','step','retry'].includes(k)?find('.visual'):null
 const oldY=scrollY
 applyAction(raw)
 if(stable&&find('.visual')){
  find('.visual').replaceWith(stable)
  if(k==='answer'||k==='star')scrollTo(0,oldY)
  const b=find('.reader .bar i')
  if(b)b.animate([{width:oldBar},{width:b.style.width}],{duration:310,easing:easeOut})
  if(k==='answer')enter(find('.feedback'),0,4,180)
  else if(k!=='star')enter(find('article section'),state.lessons[current].step<oldStep?-14:14,0,270)
  return
 }
 if(oldHero){
  find('.hero').append(oldHero)
  oldHero.animate([{opacity:1},{opacity:0}],{duration:390,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>oldHero.remove()
  enter(find('.hero .bottom > div'),raw.endsWith('-1')?-10:10,0,300)
  return
 }
 const dest=returning?tile():find('.visual')
 if(start&&dest){
  const end=dest.getBoundingClientRect()
  if(end.width&&start.width&&end.left<innerWidth&&end.right>0&&end.top<innerHeight&&end.bottom>0){
   const layer=source.cloneNode(true)
   layer.setAttribute('aria-hidden','true')
   layer.querySelector('small')?.remove()
   layer.style.cssText='position:fixed;display:block;min-height:0;pointer-events:none;z-index:99;padding:0;overflow:hidden;margin:0;'
   document.body.append(layer)
   const box=r=>({top:r.top+'px',left:r.left+'px',width:r.width+'px',height:r.height+'px'})
   const duration=returning?345:435
   dest.style.visibility='hidden'
   const finish=()=>{dest.style.visibility='';layer.remove();if(endExpansion===finish)endExpansion=null};endExpansion=finish
   const anim=layer.animate([box(start),box(end)],{duration,easing:'cubic-bezier(.32,.02,.16,1)',fill:'both'})
   anim.onfinish=anim.oncancel=finish
   if(!returning)enter(find('article section'),0,12,310,100)
   return
  }
 }
 if(from!==page)enter(find('article section,.intro,.sheet,.hero'),0,8)
}

app.onclick=e=>{const b=e.target.closest('[data-do]');if(b&&!b.disabled)command(b.dataset.do)}
function move(dir){
 if(page==='Learn')command('scroll '+dir)
 if(page==='Home')command('hero '+dir)
 if(page==='lesson'||page==='exam'){
 const b=document.querySelector(dir===1?'footer .mint':'footer .round')
 if(b)b.click()
 }
}
document.onkeydown=e=>{
 if(gate.open||tutor.open)return
 if(e.target.matches('input,select,textarea')||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.key==='Escape'){if(page==='lesson')go('Learn');if(page==='exam')go('Progress');if(page==='desk')go('Störfall');if(page==='terminal')go('Lab')}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
}
let touch
app.ontouchstart=e=>touch=e.touches[0]
app.ontouchend=e=>{if(!touch||page!=='lesson')return;const end=e.changedTouches[0],dx=touch.clientX-end.clientX;if(Math.abs(dx)>70&&Math.abs(dx)>2*Math.abs(touch.clientY-end.clientY))move(Math.sign(dx))}
start()
