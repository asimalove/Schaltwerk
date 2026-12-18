const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm')
let app={addEventListener(){},querySelector(){return {insertBefore(){},querySelector(){}}},style:{},focus(){}},sql={},store
const env={assert,document:{createElement:()=>({dataset:{}}),getElementById:()=>app,querySelector:()=>sql},localStorage:{getItem:()=>store,setItem:(_,s)=>store=s},scrollY:0,scrollTo(){},sql}
process.chdir(__dirname)
const src='let account=null;const tr=(a,b)=>lang==="ru"?b:a;function storeProgress(){localStorage.setItem(key,JSON.stringify(state))}\n'+['course','ru','language','app','shell','coach','terminal','more'].map(n=>fs.readFileSync('web/'+n+'.js','utf8')).join('\n').replace(/start\(\)\s*$/, "go('Home')")
vm.runInNewContext(src+`
assert.equal(topics.length,8)
assert.equal(lang,'en')
command('lang ru')
assert.equal(topics.length,8)
assert(app.innerHTML.includes('Начать'))
for(let i=0;i<8;i++){
 assert.equal(topics[i].terms.length,5)
 assert(topics[i].terms.every(row=>row.length===2))
}
for(let i=0;i<8;i++){
 let t=topics[i]
 assert.equal(t.ticket.length,10)
 assert(t.cases.concat(t.quiz).every(q=>q.length===4))
 command('open '+i)
 for(let j=1;j<=5;j++)command('step '+j)
 command('answer 2');command('advance');assert.equal(state.lessons[i].step,5)
 for(let j=0;j<8;j++){command('answer '+(j===7?2:1));command('advance')}
 assert.equal(count(),i+1)
 command('play '+i);command('tool 0');command('tool 2');command('fix 7');assert(game.warn)
 command('fix 6');command('close');assert(state.lessons[i].won)
}
command('exam')
const first=questions[0]
command('lang en');assert.notEqual(questions[0],first)
command('lang ru');assert.equal(questions[0],first)
for(let j=0;j<16;j++){command('answer 1');command('advance')}
assert.equal(state.exam,16);command('Certificate')
command('lab 0');command('toggle 2')
command('lab 1');command('run');assert(!lab.ok);command('toggle 2');command('run')
command('lab 2');command('toggle 0');command('toggle 2');command('run')
command('lab 3');sql.value='DELETE FROM students';command('run');assert(!lab.ok)
sql.value='SELECT name FROM students WHERE id = 103';command('run');assert.equal(lab.log,'Alex')
assert.equal(state.labs.length,4)
assert.throws(()=>validate({version:1}))
`,env)
vm.runInNewContext(src+';assert.equal(count(),8);assert.equal(state.exam,16)',{...env})
console.log('Passed: lessons, retries, tickets, labs, exam, persistence')
vm.runInNewContext(src+`
for(const locale of ['en','ru']){
 lang=locale
 for(const task of [...shellCourses(),...shellMissions()]){
  const s=initShell()
  assert(!task[4](s),task[0])
  for(const c of task[2]){const r=executeShell(s,c);assert(r.ok,c+' '+r.text)}
  assert(task[4](s),task[0])
 }
}
const fsim=initShell()
const run=c=>executeShell(fsim,c)
assert.equal(run('pwd').text,'/home/student')
assert.equal(run('cd University').text,'')
assert(run('ls').text.includes('Archive'))
assert(!run('cd archive').ok)
assert(run('cd Archive').ok)
assert(run('mv exams.txt ../Reports').ok)
assert(run('cat ../Reports/exams.txt').text.includes('204'))
assert(shellMissions()[0][4](fsim))
assert(run('cd').ok)
assert(run('ls -a Downloads').text.includes('.receipt'))
assert(!run('ls Downloads').text.includes('.receipt'))
assert(!run('touch /outside').ok)
assert(!run('touch x; whoami').ok)
assert(!run('unknown').ok)
assert(run('clear').clear)
assert(!initShell().files.has(baseDir+'/University/Reports/exams.txt'))
assert.throws(()=>validate({...empty(),terminal:[12]}))
assert(validate({...empty(),terminal:[0,11]}))
`,{...env})
console.log('Terminal checks passed in EN and RU')
vm.runInNewContext(src+`
for(const locale of ['en','ru']){
 lang=locale
 for(const [i,task] of shellCourses().entries()){
  level=i
  const s=initShell()
  for(const line of task[2]){
   assert.equal(coachTip(s,'')[1],line)
   for(let n=1;n<=line.length;n++)coachTip(s,line.slice(0,n))
   assert(!task[4](s))
   assert(executeShell(s,line).ok)
  }
  assert(task[4](s))
  assert(!nextGuide(s,i))
 }
 level=1
 let s=initShell()
 executeShell(s,'cd University')
 assert.equal(coachTip(s,'cd . .')[1],'cd ..')
 assert.equal(coachTip(s,'cat Documents/brief.txt')[1],'cd ..')
 executeShell(s,'ls')
 executeShell(s,'cd ..')
 assert(!shellCourses()[1][4](s))
 executeShell(s,'ls')
 assert(shellCourses()[1][4](s))
 level=3;s=initShell()
 const [cp,mv]=shellCourses()[3][2]
 assert.equal(coachTip(s,mv)[1],cp)
 s.lines.push(['',mv,'error',false])
 assert.equal(coachTip(s,'')[1],cp)
 executeShell(s,'mkdir Notes')
 s.lines.push(['','mkdir Notes','',true])
 assert(coachTip(s,'')[0].includes('Notes'))
 assert.equal(coachTip(s,'')[1],cp)
 executeShell(s,cp)
 assert.equal(coachTip(s,'')[1],mv)
 assert(executeShell(s,mv).ok)
 assert(shellCourses()[3][4](s))
 s=initShell()
 executeShell(s,'cp Documents/brief.txt Downloads/backup.txt')
 assert(shellCourses()[3][4](s))
}
`,{...env})
console.log('Live hints passed')
const messages=[]
const tutorDialog={querySelectorAll:()=>[],querySelector:()=>({append:el=>messages.push(el.textContent)})}
const chatEnv={...env,AbortController,setTimeout,clearTimeout,document:{...env.document,querySelector:()=>tutorDialog,createElement:()=>({dataset:{},remove(){}})},fetch:async(path,options)=>{
 const data=JSON.parse(options.body)
 assert.equal(path,'/api/chat');assert(!('topic' in data))
 if(data.question==='DNS')return {ok:false,status:429}
 assert.equal(data.history.length,messages.length===2?0:2)
 return {ok:true,json:async()=>({answer:'Reply from test model'})}
}}
vm.runInNewContext(src+'\n'+fs.readFileSync('web/tutor.js','utf8')+'\n(async()=>{lang="en";await answerTutor("Explain Python generators");await answerTutor("Give an example");await answerTutor("DNS")})()',chatEnv).then(()=>{
 assert.equal(messages.filter(x=>x==='Reply from test model').length,2)
 assert(messages.some(x=>x.includes('Daily limit')))
 console.log('Passed: tutor conversation and fallback')
}).catch(e=>{console.error(e);process.exitCode=1})

const output=[]
const dialog={showModal(){},querySelector:()=>({append:el=>output.push(el.textContent)})}
vm.runInNewContext(src+'\n'+fs.readFileSync('web/tutor.js','utf8')+`
for(const locale of ['ru','en']){
 lang=locale
 for(const location of ['terminal','lesson','Home']){
  page=location
  openTutor()
  assert(!/DNS|устройство ввода|current topic/i.test(tutor.innerHTML))
  assert(tutor.innerHTML.includes('class="chips" hidden'))
  assert.equal(output.pop(),locale==='ru'?'Привет! Чем могу помочь?':'Hi! How can I help?')
  assert(smallTalk('Привет. Как дела?').includes('хорошо'))
  assert(!smallTalk('Привет! Как работает DNS?'))
  assert(smallTalk('Hello, how are you?').includes('thanks'))
  localAnswer('Пример')
  assert(!output.pop().includes('Устройство ввода'))
 }
}
`,{...chatEnv,output,document:{...chatEnv.document,querySelector:()=>dialog}})
const styles={},classes={},feed={scrollHeight:730,scrollTop:330,clientHeight:400}
const mockDialog={open:true,style:{setProperty(k,v){styles[k]=v}},classList:{toggle(k,v){classes[k]=v}},querySelector(){return feed}}
const viewport={height:844,width:390,offsetTop:0,addEventListener(){}}
const layoutEnv={...chatEnv,document:{...chatEnv.document,querySelector:()=>mockDialog},window:{visualViewport:viewport,addEventListener(){}}}
vm.runInNewContext(src+'\n'+fs.readFileSync('web/tutor.js','utf8'),layoutEnv)
for(const [width,height,offset] of [[320,568,0],[375,667,0],[390,844,0],[390,390,75],[430,429,10],[844,390,0],[768,1024,0]]){
 Object.assign(viewport,{width,height,offsetTop:offset})
 vm.runInNewContext('fitChat()',layoutEnv)
 assert.equal(styles['--chat-h'],height+'px')
 assert.equal(styles['--chat-top'],offset+'px')
 assert.equal(classes.compact,height<500)
}
const css=fs.readFileSync('web/style.css','utf8')
assert.equal(css.split('{').length,css.split('}').length)
assert(css.includes('#welcome:focus{outline:none}'))
assert(!css.includes('#228cdd'))
console.log('Chat viewport calculations and focus rules passed')
