const app=document.getElementById('app'), photo=n=>'photos/'+n+'.jpg', pad=n=>String(n).padStart(2,'0')
const escapeText=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const key='schaltwerk.1',empty=()=>({version:1,name:'Guest',last:0,lessons:topics.map(()=>({step:0,seen:[],cases:[],answers:[],best:0,won:false})),stars:[],labs:[],exam:0,sound:false})
let state=empty(),persistent=true
function validate(s){
 let num=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max
 let list=(a,max)=>Array.isArray(a)&&a.length<=max+1&&new Set(a).size===a.length&&a.every(x=>num(x,max))
 if(s.version!==1||!num(s.last,7)||typeof s.name!=='string'||s.name.length>40||typeof s.sound!=='boolean'||!num(s.exam,16)||!list(s.stars,39)||(s.terminal!==undefined&&!list(s.terminal,11))||!list(s.labs,3)||!Array.isArray(s.lessons)||s.lessons.length!==8||!s.lessons.every(l=>num(l.step,8)&&list(l.seen,4)&&list(l.cases,2)&&num(l.best,5)&&typeof l.won==='boolean'&&Array.isArray(l.answers)&&l.answers.length<=5&&l.answers.every(a=>typeof a==='boolean')))throw Error()
 return s
}
try{state=validate(JSON.parse(localStorage.getItem(key)||'null')||empty())}catch{persistent=false}
function save(){storeProgress()}
function add(arr,id){if(!arr.includes(id))arr.push(id)}
let page='',current=state.last,hero=current,offset=0,feedback=null,order=false,game,lab,exam=[],questions=[],filterStars=false
const complete=l=>l.seen.length===5&&l.cases.length===3&&l.best>=4
const count=()=>state.lessons.filter(complete).length
const action=(label,cmd,cls='pill')=>`<button class="${cls}" data-do="${cmd}">${label}</button>`
const arrow='<b aria-hidden="true">↗</b>', next='<b aria-hidden="true">→</b>'
const round=(label,cmd,symbol)=>`<button class="round" aria-label="${label}" data-do="${cmd}">${symbol}</button>`
const bar=(a,b)=>`<div class="bar"><i style="width:${a*100/b}%"></i></div>`
const image=n=>`<img src="${photo(n)}" alt="">`
const intro=(tag,title,body)=>`<div class="intro"><small>${tag}</small><h1>${title}</h1><p>${body}</p></div>`
const nav=()=>`<header><button class="logo" aria-label="Schaltwerk home" data-do="Home"><i></i><i></i><i></i></button><nav>${['Home','Learn','Lab','Störfall','Progress'].map(t=>action(t,t,(page===t||page==='terminal'&&t==='Lab')?'active':'')).join('')}</nav><button aria-label="Profile" data-do="Profile" class="round user">${escapeText(state.name[0].toUpperCase())}</button></header>${persistent?'':'<p class="note">Storage unavailable. Export your progress before leaving.</p>'}`
function render(html,cls='shell',reset=true){
 let y=scrollY
 app.className=cls
 if(document.documentElement)document.documentElement.lang=lang
 document.title=lang==='ru'?'Schaltwerk — Основы ИТ':'Schaltwerk — IT foundations'
 const content=(cls.startsWith('shell')?nav():'')+html
 app.innerHTML=localize(content.replace('<header>', '<header>'+selector())).replace('%%DISPLAY_NAME%%',()=>escapeText(state.name==='Guest'&&lang==='ru'?'Гость':state.name))
 if(!['exam','desk'].includes(page)){
 const help=document.createElement('button')
 help.className='help'
 help.dataset.do='help'
 help.textContent=tr('✧ Tutor','✧ Помощник')
 const head=app.querySelector('header')
 head.insertBefore(help,head.querySelector('.languages'))
}
app.focus({preventScroll:true})
 scrollTo(0,reset?0:y)
}
function home(reset=true){
 const t=topics[hero],l=state.lessons[hero]
 render(`<svg class="word" viewBox="0 0 1000 139" role="img" aria-label="Schaltwerk"><text x="-6" y="136" font-size="185" font-weight="500" letter-spacing="-8" textLength="996" lengthAdjust="spacingAndGlyphs">Schaltwerk</text></svg>
 <div class="hero">${image(t.img)}<div class="line"><small><i class="dot"></i>IT foundations</small><small>Unit 01 &nbsp; / &nbsp; Beginner</small></div>
 <div class="line bottom"><div><small>Lesson &nbsp; ${pad(hero+1)} / 08</small><h2>${t.title}</h2><div class="row">${action((complete(l)?'Resume':l.seen.length?'Continue':'Start learning')+next,'open '+hero,'pill white')}${action('All topics','Learn','pill ghost')}</div></div>
 <div class="row">${round('Previous lesson','hero -1','←')}${round('Next lesson','hero 1','→')}</div></div></div>
 <div class="block line"><h2>How technology works</h2>${action('Glossary '+arrow,'Glossary','pill ghost')}</div>
 <div class="grid">${[['Lab',5,'Linux terminal and four interactive models'],['Störfall',17,'Solve eight incidents on the IT desk']].map(([n,p,d])=>`<button class="photo" data-do="${n}">${image(p)}<small>${d}</small><h2>${n} ↗</h2></button>`).join('')}</div>`,'shell',reset)
}
function learn(){
 render(`<div class="line bottom"><div>${intro('Unit 01 &nbsp; / &nbsp; IT foundations','How technology works','Choose a topic to begin. Each lesson includes three cases and a short quiz.')}</div><div class="wide" style="margin-bottom:5vh">${action('Glossary '+arrow,'Glossary','pill ghost')}</div></div>
 <div class="rail" tabindex="0" aria-label="Lessons">${topics.map((t,i)=>action(`<span class="frame">${image(t.img)}<small>${pad(i+1)} ${complete(state.lessons[i])?'✓':''}</small></span><strong>${t.title}</strong>`,'open '+i,'tile')).join('')}</div>
 <div class="line railfoot"><small>${count()} / 08 complete</small>${bar(count(),8)}${round('Scroll left','scroll -1','←')}${round('Scroll right','scroll 1','→')}</div>
 <div class="mobile">${action('Glossary ↗','Glossary','pill white')}</div>`,'shell learn')
 const rail=document.querySelector('.rail')
 rail.scrollLeft=offset
 rail.onscroll=()=>offset=rail.scrollLeft
 glide(rail)
}
function choose(q){
 return `<h2>${q[0]}</h2>${(order?[2,1]:[1,2]).map(a=>`<button class="option ${feedback!==null&&a===feedback?(a===1?'yes':'no'):''}" data-do="answer ${a}" ${feedback!==null?'disabled':''}>${q[a]}</button>`).join('')}${feedback===null?'':`<div role="status" class="feedback">${feedback===1?'Correct. ':'Not quite. '}${q[3]}</div>`}`
}
function fresh(){feedback=null;order=Math.random()<.5}
function reader(){
 const test=page==='exam',l=state.lessons[current],s=test?8:l.step,t=topics[current],a=test?exam:l.answers,total=test?16:5,done=a.length===total
 let body='',label='',cta='',back='',progress=s===8?8+a.length/5:s+0.5
 if(s<5){
 add(l.seen,s)
 const id=current*5+s,[title,desc]=t.terms[s]
 label='Concept '+(s+1)+' / 5'
 body=`<h1>${title}</h1><p>${desc}</p><div class="spacer"></div>${action(state.stars.includes(id)?'★ Saved to glossary':'☆ Save term','star '+id,'pill ghost')}`
 cta=action((s===4?'Try a case':'Continue')+next,'step '+(s+1),'pill mint')
 }else if(s<8||!done){
 const isCase=s<8
 label=isCase?'Case '+(s-4)+' / 3':(test?'Final check':'Quiz')+' · '+(a.length+1)+' / '+total
 body=choose(isCase?t.cases[s-5]:test?questions[a.length]:t.quiz[a.length])
 if(feedback!==null)cta=action(isCase&&feedback===2?'Try again':(a.length===total-1&&!isCase?'See results':'Continue')+next,'advance','pill mint')
 else if(isCase&&l.cases.includes(s-5))cta=action('Already solved →','step '+(s+1),'pill ghost')
 }else{
 const score=a.filter(Boolean).length,pass=score>=total*.8
 label=test?'Final check':'Lesson quiz'
 body=`<h1>${score} / ${total}</h1><p>${test?(pass?'You passed the final check. Your certificate is ready.':'Review your missed questions and try again. You need 13 correct answers.'):(complete(l)?'Lesson complete. Your incident is ready in Störfall.':'Read all five concepts, score at least 4 out of 5 and solve all three cases to open the incident.')}</p>${a.map((ok,i)=>ok?'':`<details><summary>${(test?questions:t.quiz)[i][0]}</summary><p>${(test?questions:t.quiz)[i][1]}. ${(test?questions:t.quiz)[i][3]}</p></details>`).join('')}<div class="spacer"></div>${action('Retake','retry','pill ghost')}`
 cta=test?action(pass?'Certificate':'Progress',pass?'Certificate':'Progress','pill mint'):complete(l)?action('Play incident '+arrow,'play '+current,'pill mint'):action('Review lesson','step 0','pill mint')
 progress=9
 }
 if(!test&&s>0)back=round('Previous screen','step '+(s-1),'←')
 save()
 render(`<header><span>${test?'Unit 01 · Final check':pad(current+1)+' &nbsp; / &nbsp; '+t.title}</span>${round('Exit',test?'Progress':'Learn','×')}</header>${bar(test?a.length:progress, test?16:9)}
 <article class="${s>=5?'exercise':''}"><div class="visual">${image(test?5:t.img)}<small>${test?'Schaltwerk':t.goal}</small></div><section><div class="tag">${label}</div>${body}</section></article>
 <footer class="line"><div class="row">${back}<small>${test?'Final':s<5?'Learn':s<8?'Practice':'Check'} &nbsp; ${test?a.length+'/16':pad(s+1)+' / 09'}</small></div>${cta}</footer>`,'reader')
}
function glossary(){
 render(`<div class="sheet">${intro('Reference · 40 terms','Glossary','Search in English or Russian. Save terms while reading a lesson.')}<div class="row">${action(filterStars?'View all':'★ Saved ('+state.stars.length+')','filter','pill ghost')}<input id="search" placeholder="Search terms" aria-label="Search terms"></div><div id="terms"></div></div>`)
 const search=document.querySelector('#search')
 search.oninput=()=>document.querySelector('#terms').innerHTML=localize(topics.flatMap((t,i)=>t.terms.map(([word,def],j)=>(!filterStars||state.stars.includes(i*5+j))&&[...englishCourse[i].terms[j],...russianCourse[i].terms[j]].join(' ').toLowerCase().includes(search.value.toLowerCase())?`<details><summary>${word} <span class="other" lang="${lang==='ru'?'en':'ru'}">${(lang==='ru'?englishCourse:russianCourse)[i].terms[j][0]}</span></summary><p>${def}</p>${action('Open lesson ↗','term '+(i*5+j),'pill ghost')}</details>`:'')).join('')||'<p class="spacer">No matching terms.</p>')
 search.oninput()
}
function progress(){
 render(`<div class="sheet">${intro('Progress · Unit 01',count()+' of 8 lessons',account?tr('Complete all eight lessons to unlock the final check.','Пройди восемь уроков, чтобы открыть итоговый тест.'):'Best scores are saved on this device. Finish all eight lessons to take the final check.')}${bar(count(),8)}<div class="spacer"></div><div class="row">${action('Linux · '+(state.terminal?.length||0)+'/12','terminal','pill ghost')}${action('Labs · '+state.labs.length+'/4','Lab','pill ghost')}${action('Incidents · '+state.lessons.filter(l=>l.won).length+'/8','Störfall','pill ghost')}${action('Saved terms · '+state.stars.length,'saved','pill ghost')}</div><div class="spacer"></div>${topics.map((t,i)=>{let l=state.lessons[i];return action(`<small>${pad(i+1)}</small><span>${t.title}<br><small class="meta">${l.seen.length}/5 concepts · ${l.cases.length}/3 cases · best ${l.best}/5</small></span>${complete(l)?'✓':'↗'}`,'open '+i,'entry')}).join('')}<div class="spacer"></div><div class="box"><h3>Final check</h3><p>Answer 13 of 16 questions correctly to earn a practice certificate. Best score · ${state.exam}/16</p><div class="row">${count()===8?action('Start final check','exam'):action('Continue learning','Learn')}${state.exam>=13?action('Certificate','Certificate'):''}</div></div></div>`)
}
function profile(){
 render(`<div class="sheet">${intro('Profile','Your workspace',account?tr('Your lessons sync with this profile.','Уроки синхронизируются с твоим профилем.'):'Your progress stays in this browser. Export a copy to move it to another device.')}${accountPanel()}<div class="box"><label for="name">Name for your certificate</label><input maxlength="40" id="name" value="${escapeText(state.name)}"><div class="row">${action('Save name','name')}${action('Export progress','export','pill ghost')}${action('Import progress','import','pill ghost')}<input hidden type="file" accept=".json" id="file">${action('Reset progress','reset','pill ghost')}</div><p id="status" role="status"></p></div></div>`)
 document.querySelector('#file').onchange=async e=>{let f=e.target.files[0];if(!f)return;try{if(f.size>50000)throw Error();let imported=validate(JSON.parse(await f.text()));if(confirm(translate('Replace your current progress with this file?'))){state=imported;hero=state.last;save();go('Progress')}}catch{document.querySelector('#status').textContent=translate('Choose a valid Schaltwerk progress file.')}}
}
function certificate(){render(`<div class="spacer"></div><div class="cert"><small>Schaltwerk · Practice certificate</small><h1>%%DISPLAY_NAME%%</h1><h3>How technology works</h3><p>Completed eight IT foundations lessons and passed the final knowledge check with ${state.exam} out of 16.</p><small>Self-paced learning · Unverified personal record</small></div><div class="spacer"></div><div class="row noprint">${action('Print / Save PDF','print')}${action('Edit name','Profile','pill ghost')}</div>`)}

