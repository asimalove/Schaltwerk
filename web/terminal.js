const shellCourses=()=>[
 [tr('Where am I?','Где я?'),tr('Print the full path to your home folder. Type only the command after the $ sign and press Enter.','Выведи полный путь к домашней папке. Вводи только команду после знака $ и нажми Enter.'),['pwd'],tr('pwd prints the working directory. The tilde ~ in the prompt means your home folder.','pwd показывает текущую папку. Знак ~ в приглашении означает домашнюю папку.'),s=>s.seen.has('pwd '+baseDir)],
 [tr('Explore the campus','Папки университета'),tr('List your home directory, enter University and list the folders inside.','Посмотри содержимое домашней папки, перейди в University и выведи список её папок.'),['ls','cd University','ls'],tr('ls lists names. cd changes the current directory. Look for ~/University in the prompt after cd.','ls выводит имена. cd меняет папку. После cd в строке терминала появится ~/University.'),s=>guideSteps(s,1).every(([done])=>done)],
 [tr('Create a workspace','Рабочая папка'),tr('Create a folder called Notes at home. Create an empty file day1.txt inside it.','Создай в домашней папке каталог Notes. Внутри него создай пустой файл day1.txt.'),['mkdir Notes','touch Notes/day1.txt'],tr('mkdir creates a directory. touch creates a file if it does not exist. A slash separates a folder from its contents.','mkdir создаёт папку. touch создаёт файл, если его ещё нет. Через / указывают, что находится внутри папки.'),s=>s.files.get(baseDir+'/Notes/day1.txt')?.body===''],
 [tr('Back up a file','Копия документа'),tr('Copy Documents/brief.txt to Downloads. Rename the copy to backup.txt. Keep the original.','Скопируй Documents/brief.txt в Downloads. Переименуй копию в backup.txt. Сохрани оригинал.'),['cp Documents/brief.txt Downloads/','mv Downloads/brief.txt Downloads/backup.txt'],tr('cp makes a copy. mv changes a file’s location or name. The source comes first, then the destination.','cp создаёт копию. mv меняет имя или расположение. Сначала укажи исходный файл, затем новое место.'),s=>sameFile(s,'Documents/brief.txt','Downloads/backup.txt')],
 [tr('Read a log','Читаем журнал'),tr('Open Projects/status.log and identify the path that returned a successful response.','Прочитай файл Projects/status.log и определи, какой путь вернул успешный ответ.'),['cat Projects/status.log'],tr('cat prints a file. Look at the number at the end of each line. 200 means success and 404 means not found.','cat выводит содержимое файла. В конце строки указан код ответа. 200 — успех, 404 — ресурс не найден.'),s=>s.seen.has('cat '+baseDir+'/Projects/status.log'),['/schedule','/agenda']],
 [tr('Private grades','Защита оценок'),tr('Make University/Students/grades.csv readable and writable only by its owner. Then verify the permissions.','Оставь чтение и запись University/Students/grades.csv только владельцу. Затем проверь права.'),['chmod 600 University/Students/grades.csv','ls -l University/Students'],tr('The digits represent owner, group and everyone else. 6 means read (4) plus write (2). 0 means no access. Look for -rw-------.','Цифры означают владельца, группу и остальных. 6 — чтение (4) и запись (2). 0 — нет доступа. Ищи -rw-------.'),s=>privateFile(s,'University/Students/grades.csv')],
 [tr('Find the busy process','Нагрузка на процессор'),tr('View the process list. Which program is using the most CPU?','Открой список процессов. Какая программа сильнее всех нагружает процессор?'),['ps aux'],tr('ps aux lists running programs. Compare the %CPU column. PID is the process number.','ps aux показывает запущенные программы. Сравни значения в столбце %CPU. PID — номер процесса.'),s=>s.seen.has('ps '),['export','browser','notes']],
 [tr('Diagnose an install failure','Почему не идёт установка?'),tr('A new application needs 12 GB of disk space. Check disk and memory usage, then identify the problem.','Для приложения нужно 12 ГБ на диске. Проверь диск и оперативную память и определи причину сбоя.'),['df -h','free -h'],tr('df shows disk space. Read Avail. free shows RAM. The -h option displays sizes in convenient units.','df показывает место на диске, смотри Avail. free показывает ОЗУ. Параметр -h делает единицы удобными для чтения.'),s=>s.seen.has('df ')&&s.seen.has('free '),[tr('Only 8 GB of disk space is free','На диске свободно только 8 ГБ'),tr('Only 4 GB of RAM is available','Доступно только 4 ГБ ОЗУ')]]
]
const sameFile=(s,a,b)=>!!s.files.get(baseDir+'/'+a)?.body&&s.files.get(baseDir+'/'+a).body===s.files.get(baseDir+'/'+b)?.body
const privateFile=(s,a)=>s.files.get(baseDir+'/'+a)?.mode==='600'&&s.seen.has('stat '+baseDir+'/'+a)
const shellMissions=()=>[
 [tr('The missing schedule','Пропавшее расписание'),tr('Daniel · Academic office — I misplaced exams.txt somewhere in University. Please find it, move it to University/Reports and read it there to check the room.','Даниэль · Учебный отдел — Файл exams.txt потерялся где-то в University. Найди его, перенеси в University/Reports и прочитай там, чтобы узнать номер аудитории.'),['find University -name exams.txt','mv University/Archive/exams.txt University/Reports/','cat University/Reports/exams.txt'],tr('Search with find or explore folders with ls. Use mv to move the original.','Ищи через find или осмотри папки с помощью ls. Для переноса оригинала используй mv.'),s=>!s.files.has(baseDir+'/University/Archive/exams.txt')&&s.files.get(baseDir+'/University/Reports/exams.txt')?.body.includes('Room 204')&&s.seen.has('cat '+baseDir+'/University/Reports/exams.txt'),['204','102','305']],
 [tr('A copy for a meeting','Копия для встречи'),tr('Maya · Faculty — Create University/Meeting and place a copy of University/Teachers/agenda.txt there named plan.txt. Leave my original alone.','Майя · Факультет — Создай University/Meeting. Скопируй туда University/Teachers/agenda.txt под именем plan.txt. Оригинал оставь на месте.'),['mkdir University/Meeting','cp University/Teachers/agenda.txt University/Meeting/plan.txt'],tr('The destination of cp can include a new name.','В конце пути назначения cp можно указать новое имя.'),s=>sameFile(s,'University/Teachers/agenda.txt','University/Meeting/plan.txt')],
 [tr('A confidential copy','Закрытая копия'),tr('Sam · Registrar — Copy University/Students/grades.csv to Documents/grades.csv. Keep the original. Restrict the copy to owner read and write only and verify.','Сэм · Регистратура — Скопируй University/Students/grades.csv в Documents/grades.csv. Оставь оригинал. Разреши чтение и запись копии только владельцу и проверь права.'),['cp University/Students/grades.csv Documents/','chmod 600 Documents/grades.csv','ls -l Documents'],tr('Use cp, chmod and a detailed listing.','Используй cp, chmod и подробный список файлов.'),s=>sameFile(s,'University/Students/grades.csv','Documents/grades.csv')&&privateFile(s,'Documents/grades.csv')],
 [tr('Missing receipt','Где квитанция?'),tr('Ada · Library — I saved a hidden receipt under Downloads. Find it, read it and tell me the reference code.','Ада · Библиотека — В Downloads есть скрытая квитанция. Найди её, прочитай и сообщи номер.'),['ls -a Downloads','cat Downloads/.receipt'],tr('Names starting with a dot are hidden in a normal listing.','Имена с точкой в начале скрыты в обычном списке.'),s=>s.seen.has('cat '+baseDir+'/Downloads/.receipt'),['SW-424','SW-242','SW-442']]
]
let mode='guide',level=0,sessionOwner,termSessions=new Map(),terminal
const termCount=()=>state.terminal?.length||0
function terminalCard(){
 return `<button class="termCard" data-do="terminal"><span><small>Linux · ${termCount()}/12</small><strong>${tr('Virtual terminal','Виртуальный терминал')} ↗</strong><span>${tr('Guided practice, sandbox and campus missions','Обучение, песочница и задания университета')}</span></span><span aria-hidden="true" class="glyph">›_</span></button>`
}
function openTerminal(nextMode=mode,n=level){
 if(sessionOwner!==state){sessionOwner=state;termSessions.clear();mode='guide';level=0;nextMode=mode;n=(state.terminal||[]).length?Math.max(0,shellCourses().findIndex((_,i)=>!state.terminal.includes(i))):0}
 mode=nextMode;level=n;page='terminal'
 const key=mode+n
 if(!termSessions.has(key))termSessions.set(key,initShell())
 terminal=termSessions.get(key)
 showTerminal()
}
const promptText=()=> 'student@schaltwerk:'+(terminal.cwd===baseDir||terminal.cwd.startsWith(baseDir+'/')?'~'+terminal.cwd.slice(baseDir.length):terminal.cwd)+'$'
const termItems=()=>mode==='guide'?shellCourses():mode==='missions'?shellMissions():[]
const termNumber=i=>mode==='guide'?i:i+8
function showTerminal(){
 const modes=[['guide',tr('Guided','Обучение')],['sandbox',tr('Sandbox','Песочница')],['missions',tr('Missions','Миссии')]]
 const items=termItems()
 render(`<div class="termTitle line"><div><button data-do="Lab">← ${tr('Lab','Практика')}</button><h2>${tr('Virtual terminal','Виртуальный терминал')}</h2></div><div class="termTabs">${modes.map(([id,label])=>`<button data-mode="${id}" aria-pressed="${mode===id}">${label}</button>`).join('')}</div></div>
 <div class="workbench"><aside><div id="brief"></div><details class="manual"><summary>${tr('Command guide','Справочник команд')}</summary><p>${tr('Tap an example to insert it.','Нажми на пример, чтобы вставить его.')}</p>${Object.entries(commandsList).map(([c,v])=>`<button data-paste="${usage[c]}"><code>${usage[c]}</code>${tr(...v)}</button>`).join('')}</details></aside>
 <div class="consoleWrap"><div class="termWindow"><div class="line termHead"><small><i class="dot"></i>Linux · ${tr('Simulation','Тренажёр')}</small><button data-term="reset">↺ ${tr('Reset','Сбросить')}</button></div>
 <div class="termLog" tabindex="0"><div id="terminalLog" role="log"></div><form id="cmdForm"><label for="cmdInput" id="prompt"></label><input id="cmdInput" aria-label="${tr('Command','Команда')}" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="off" maxlength="200" enterkeyhint="send"><button aria-label="${tr('Run','Выполнить')}">↵</button></form></div></div>
 <div id="live" role="status"></div><div id="coach" role="status"></div>
 <p class="termFine">${tr('Practice files only. Nothing runs on your device or the server. Each task has its own files. Only completed tasks persist after reload.','Только учебные файлы. Команды не выполняются на устройстве или сервере. У каждого задания свои файлы. После перезагрузки сохраняются только результаты.')}</p></div></div>`,'shell linux',false)
 const input=document.querySelector('#cmdInput')
 input.value=terminal.draft
 input.oninput=()=>{terminal.draft=input.value;drawTip()}
 input.onkeydown=e=>{
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){
   e.preventDefault()
   terminal.index=Math.max(0,Math.min(terminal.history.length,terminal.index+(e.key==='ArrowUp'?-1:1)))
   input.value=terminal.history[terminal.index]||terminal.draft;drawTip()
  }
 }
 document.querySelector('#cmdForm').onsubmit=e=>{
  e.preventDefault()
  const line=input.value.trim()
  if(!line)return
  const before=promptText(),r=executeShell(terminal,line)
  terminal.history.push(line)
  terminal.history=terminal.history.slice(-80);terminal.index=terminal.history.length
  terminal.draft=input.value=''
  if(r.clear)terminal.lines=[]
  else terminal.lines.push([before,line,r.text,r.ok])
  terminal.lines=terminal.lines.slice(-60)
  drawLog();checkGoal();input.focus({preventScroll:true})
 }
 document.querySelector('.termLog').onclick=e=>{if(!getSelection().toString()&&!e.target.closest('button'))input.focus()}
 drawLog();drawBrief()
 if(matchMedia('(pointer:fine)').matches)input.focus({preventScroll:true})
}
function drawLog(){
 const box=document.querySelector('#terminalLog')
 box.innerHTML=terminal.lines.map(([prompt,line,text,ok])=>`<div><span>${escapeText(prompt)}</span> ${escapeText(line)}</div><pre class="${ok?'':'mistake'}">${escapeText(text)}</pre>`).join('')
 document.querySelector('#prompt').textContent=promptText()
 box.parentElement.scrollTop=box.parentElement.scrollHeight
}
function checkGoal(){
 const item=termItems()[level]
 if(item&&!terminal.done&&item[4](terminal)&&!item[5])finishTask()
 drawBrief()
}
function finishTask(){
 terminal.done=true;terminal.note=''
 state.terminal??=[];add(state.terminal,termNumber(level));save()
}
function drawBrief(){
 const items=termItems(),q=items[level],guide=mode==='guide'
 const insert=c=>`<button class="cmdChip" data-paste="${c}">${c}</button>`
 let body=''
 if(!q)body=`<small>Sandbox</small><h3>${tr('Try it yourself','Свободная практика')}</h3><p>${tr('Explore freely. Start with ls and try reading a file. Use ↑ and ↓ for command history.','Изучай систему в своём темпе. Начни с ls и попробуй прочитать файл. Стрелки ↑ и ↓ листают историю команд.')}</p>${insert('ls')} ${insert('help')}`
 else{
  body=`<select id="level" aria-label="${tr('Task','Задание')}">${items.map((it,i)=>`<option value="${i}" ${level===i?'selected':''}>${state.terminal?.includes(termNumber(i))?'✓ ':''}${pad(i+1)} · ${it[0]}</option>`).join('')}</select>
  <h3>${q[0]}</h3><p>${q[1]}</p>`
  if(!terminal.done){
   if(guide||terminal.hint)body+=`<p class="why">${q[3]}</p>`
   if(guide)body+='<ol class="steps">'+guideSteps(terminal,level).concat(q[5]?[[false,tr('Choose an answer below the terminal','Выбери ответ под терминалом')]]:[]).map(([ok,name],i)=>`<li class="${ok?'checked':''}"><b>${ok?'✓':i+1}</b>${name}</li>`).join('')+'</ol>'
   else if(terminal.hint===2)body+=`<small>${tr('Tap to insert · Enter to run','Нажми для вставки · Enter для запуска')}</small><div>${q[2].map(insert).join('')}</div>`
   else body+=`<button class="pill ghost" data-term="hint">${terminal.hint?tr('Show commands','Показать команды'):tr('Hint','Подсказка')}</button>`
  }
 }
 document.querySelector('#brief').innerHTML=body
 const select=document.querySelector('#level')
 if(select)select.onchange=()=>openTerminal(mode,Number(select.value))
 drawTip()
 const coach=document.querySelector('#coach')
 if(terminal.done){
 const final=level===items.length-1
 coach.innerHTML=`<div class="line"><strong>✓ ${tr('Task complete','Задание выполнено')}</strong><button class="pill" data-term="next">${final?(guide?tr('Missions','К миссиям'):tr('Sandbox','В песочницу')):tr('Next','Дальше')} →</button></div>`
 }else{
 coach.textContent=''
 if(q?.[5]&&q[4](terminal)){
  const choices=q[5]
  terminal.order??=mix(choices.map((_,i)=>i))
  coach.innerHTML=`<p>${terminal.wrong?tr('Check the output and try again.','Посмотри на вывод и попробуй ещё раз.'):tr('Choose your answer','Выбери ответ')}</p><div class="row">${terminal.order.map(i=>`<button class="pill ghost" data-reply="${i}">${choices[i]}</button>`).join('')}</div>`
 }
 }
}
app.addEventListener('click',e=>{
 if(page!=='terminal')return
 const b=e.target.closest('button');if(!b)return
 const {mode:m,term:t,paste,reply}=b.dataset
 if(m&&m!==mode)openTerminal(m,0)
 if(t==='reset'&&confirm(tr('Reset just this task’s files and history? Completed results stay saved.','Сбросить файлы и историю текущего задания? Пройденные задания останутся отмеченными.'))){termSessions.delete(mode+level);openTerminal()}
 if(t==='hint'){terminal.hint=Number(terminal.hint)+1;drawBrief()}
 if(t==='next')level+1<termItems().length?openTerminal(mode,level+1):openTerminal(mode==='guide'?'missions':'sandbox',0)
 if(paste){const box=document.querySelector('#cmdInput');box.value=terminal.draft=paste;box.focus();drawTip()}
 if(reply!==undefined&&termItems()[level]?.[4](terminal)){
  if(reply==='0')finishTask()
  else terminal.wrong=true
  drawBrief()
 }
})
