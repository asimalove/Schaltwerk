// Bilingual nearest-neighbor retrieval over course concepts and worked cases.
const aliases=[
'keyboard mouse клавиатура мышь ввод','motherboard материнская плата','cpu processor процессор','gpu video graphics видеокарта графика','monitor display монитор экран сигнал',
'cpu загрузка процессора процессор','core ядра ядро','ram озу оперативка оперативная память','process процессы диспетчер задач','paging подкачка тормозит',
'ssd hdd disk диск накопитель storage','file файл формат расширение','path путь папка','space место ёмкость','backup бэкап резервная копия',
'windows linux macos ос операционная система','software приложения зависла','driver драйвер','permission доступ права','recover восстановление',
'wifi wi-fi вайфай интернет сеть','router роутер шлюз маршрутизатор','ip айпи адрес ipv4','dns днс доменное имя','ping пинг latency задержка',
'client browser браузер клиент','server сервер','http https шифрование','404 500 200 ошибка status code','cache кэш кеш',
'table таблица база данных database','row строка запись','column столбец поле','key ключ id','sql select where запрос',
'phishing фишинг мошенники','domain домен','password пароль пароли','mfa 2fa код подтверждения','report жалоба угроза'
]
const examples=[
['Typing A sends an input event. The editor decides where to insert it.','Нажатие А отправляет сигнал. Редактор определяет, куда вставить букву.'],
['A memory stick communicates with the CPU through the board.','Планка памяти связана с процессором через плату.'],
['Adding two spreadsheet cells uses processor instructions.','Сложение чисел в таблице требует команд процессора.'],
['A game uses the GPU to draw each frame.','В игре GPU рисует каждый кадр.'],
['A powered screen can stay black if the wrong HDMI input is selected.','Включённый экран может оставаться чёрным, если выбран другой вход HDMI.'],
['Pause a video export and see if other apps respond faster.','Поставь экспорт видео на паузу и проверь, ускорились ли другие программы.'],
['Two cores can handle different pieces of work at the same time.','Два ядра могут одновременно выполнять разные части работы.'],
['A draft lives in working memory. Save it to a drive so it survives a restart.','Черновик держится в рабочей памяти. Сохрани его на диск, чтобы он пережил перезагрузку.'],
['One browser may run separate processes for different tabs.','У каждой вкладки браузера может быть свой процесс.'],
['Switching between many large apps can force data to travel back and forth to disk.','При смене тяжёлых программ данные могут постоянно перемещаться между ОЗУ и диском.'],
['A saved photo stays on the drive after you turn off the laptop.','Сохранённая фотография остаётся на диске после выключения ноутбука.'],
['Renaming a photo to .pdf leaves its contents unchanged.','Если дописать .pdf к имени фотографии, содержимое останется прежним.'],
['May/report.pdf and June/report.pdf are two different paths.','Май/отчёт.pdf и Июнь/отчёт.pdf — два разных пути.'],
['A 12 GB download needs more than 8 GB of free space.','Чтобы скачать 12 ГБ, восьми свободных гигабайт не хватит.'],
['Try opening a restored copy before relying on your backup.','Попробуй восстановить файл из копии и открыть его.'],
['When you save a file, the operating system handles access to the drive.','Когда ты сохраняешь файл, ОС управляет записью на диск.'],
['If only a text editor freezes, first check whether other apps respond.','Если редактор завис, проверь, реагируют ли другие программы.'],
['A printer driver helps the computer send a print job.','Драйвер помогает передать документ на принтер.'],
['A viewer can read a shared document but may need permission to edit.','Читатель видит документ, а для правок ему нужно разрешение.'],
['Compare the recovered draft against your saved copy before overwriting it.','Сравни восстановленный черновик с файлом перед заменой.'],
['Your laptop can reach the router even if the provider has an outage.','Ноутбук может видеть роутер, даже когда у провайдера авария.'],
['Your phone sends a request through the router to leave the home network.','Чтобы выйти в интернет из домашней сети, телефон передаёт запрос роутеру.'],
['192.0.2.9 is a sample address used in documentation.','192.0.2.9 — пример адреса для документации.'],
['Think of a contact list. You choose a name and get a number. DNS can turn campus.example into an IP address.','В контактах ты выбираешь имя и получаешь номер. Так и DNS может найти IP-адрес по имени campus.example.'],
['A call can lag even with fast downloads because every reply takes time.','Даже при быстром скачивании собеседник может слышать тебя с опозданием.'],
['Opening a link makes your browser request a page.','Когда ты открываешь ссылку, браузер запрашивает страницу.'],
['A shop server can ask the database for prices before responding.','Сервер магазина может запросить цены из базы перед ответом.'],
['HTTPS keeps a message private in transit, even if the site itself is dishonest.','HTTPS защищает передаваемые данные, даже если сам сайт создан мошенниками.'],
['404 means the requested resource was not found. 500 points to a server error. 200 means success.','404 — ресурс не найден. 500 — ошибка на стороне сервера. 200 — запрос выполнен успешно.'],
['An old logo can appear because your browser reused a saved image.','Браузер может показать прежний логотип из сохранённой копии.'],
['Imagine a class register with one student per row.','Представь классный журнал, где каждому ученику отведена строка.'],
['A single row could be 103, Alex, archived.','Одна строка может выглядеть так — 103, Алекс, в архиве.'],
['The name column contains names for all students.','Столбец name содержит имена всех студентов.'],
['Two students may be called Alex. Their unique IDs tell them apart.','Двух студентов могут звать Алекс. Различить их помогут уникальные номера.'],
['SELECT name FROM students WHERE id = 103 returns only the matching name.','SELECT name FROM students WHERE id = 103 вернёт только имя студента с номером 103.'],
['A fake message might demand an urgent transfer. Call a known number to check.','Мошенник может требовать срочный перевод. Проверь просьбу по известному номеру.'],
['In hello@campus.example, the domain is campus.example.','В адресе hello@campus.example домен — campus.example.'],
['If one password leaks, unique passwords protect your other accounts.','Если один пароль утечёт, разные пароли защитят остальные аккаунты.'],
['Deny a login prompt you did not initiate. Never share the code.','Отклони неожиданное подтверждение входа. Никому не передавай код.'],
['If you gave away a password, contact security and reset it on the official site.','Если ты передала пароль посторонним, сообщи службе безопасности и смени его на официальном сайте.']
]
const terms=(course,i)=>course[Math.floor(i/5)].terms[i%5]
const tokens=s=>[...new Set((s.toLowerCase().replaceAll('ё','е').match(/[a-zа-я0-9]+/g)||[]).filter(x=>x.length>1&&!('how what why difference between the and is for tell this does can you explain please when my чем как что это мне где для такое чем объясни разница между или почему пример про на не от из какой работает дай такое проще за что делать').split(' ').includes(x)).map(x=>/[а-я]/.test(x)?x.slice(0,5):x))]
const corpus=aliases.map((a,i)=>tokens([a,...terms(englishCourse,i),...terms(russianCourse,i),...examples[i]].join(' ')))
const weight=new Map(corpus.flat().map(w=>[w,Math.log(41/(1+corpus.filter(d=>d.includes(w)).length))+1]))
function rank(q){
 const words=tokens(q)
 return corpus.map((doc,i)=>{
 const head=tokens(aliases[i]+' '+terms(englishCourse,i)[0]+' '+terms(russianCourse,i)[0])
 const score=words.reduce((n,w)=>n+(doc.includes(w)?weight.get(w)*(head.includes(w)?4:1):0),0)
 return {i,score}
 }).sort((a,b)=>b.score-a.score)
}
let focusId=null,turn=0,previous='',roundQ=null
const tutor=document.querySelector('#tutor')
function openTutor(){
 focusId=null
 previous='';turn++;roundQ=null;chat=[]
 tutor.innerHTML=`<div class="line"><small>Schaltwerk / ${tr('Study assistant','Помощник')}</small><button class="round" aria-label="${tr('Close','Закрыть')}" data-t="close">×</button></div>
 <div class="talk" aria-live="polite"></div>
 <div class="chips" hidden><button data-t="simple">${tr('Explain simply','Объясни проще')}</button><button data-t="practice">${tr('Quiz me','Дай задание')}</button><button data-t="example">${tr('Show an example','Пример')}</button></div>
 <form id="ask"><input maxlength="1400" required autocomplete="off" aria-label="${tr('Question','Вопрос')}" placeholder="${tr('Your question…','Твой вопрос…')}"><button aria-label="${tr('Send','Спросить')}" class="round">↑</button></form>
 <p class="fine">${tr('Cloudflare AI receives your question and up to 3 previous exchanges. Keep personal data private.','Cloudflare AI получает вопрос и до трёх предыдущих пар сообщений. Не отправляй личные данные.')}</p>`
 tutor.showModal();fitChat()
 say(tr('Hi! How can I help?', 'Привет! Чем могу помочь?'))
}
function smallTalk(q){
 const text=q.toLowerCase().replace(/[^a-zа-яё0-9]+/gu,' ').trim()
 if(/^(привет(ик)?|здравствуй(те)?|добрый (день|вечер)|доброе утро|приветствую)( как (у тебя )?дела| как ты)?$/.test(text)||/^(как (у тебя )?дела|как ты)$/.test(text))
  return text.includes('как')?'Спасибо, всё хорошо! А у тебя как дела?':'Привет! Чем могу помочь?'
 if(/^(hi|hello|hey|good morning|good afternoon|good evening)( how are you( doing)?)?$|^how are you( doing)?$/.test(text))
  return text.includes('how')?'Doing well, thanks! How are you?':'Hi! How can I help?'
 if(/^(спасибо|большое спасибо|спасибо большое)$/.test(text))return 'Пожалуйста!'
 if(/^(thanks|thank you)$/.test(text))return 'You’re welcome!'
 return ''
}
function say(message,mine=false){
 const feed=tutor.querySelector('.talk'),el=document.createElement('div')
 el.className=mine?'mine':'reply';el.textContent=message;feed.append(el);feed.scrollTop=feed.scrollHeight;return el
}
function practice(){
 const lesson=topics[Math.floor(focusId/5)]
 const pool=[...lesson.cases,...lesson.quiz]
 const a=pool.sort((a,b)=>score(b)-score(a))
 function score(q){const target=tokens(aliases[focusId]);return tokens(q.join(' ')).filter(w=>target.includes(w)).length}
 roundQ=a.find(q=>q[0]!==previous)||a[0];previous=roundQ[0]
 const el=say(roundQ[0])
 for(const i of mix([1,2])){
  const btn=document.createElement('button');btn.textContent=roundQ[i];btn.dataset.t='choice'+i;el.append(btn)
 }
 el.scrollIntoView({block:'nearest'})
}
function localAnswer(q){
 if(page==='terminal'){
  const key=q.toLowerCase().split(/[^a-z]+/).find(w=>Object.hasOwn(commandsList,w))||[
   [/copy|копир/,'cp'],[/rename|move|перемест|переимен/,'mv'],[/read|прочит/,'cat'],[/созда.*пап|create.*folder/,'mkdir'],[/созда.*файл|create.*file/,'touch'],[/где я|where am/,'pwd'],[/список|list/,'ls'],[/перейти|сменить|change directory/,'cd'],[/найти|искать|search/,'find'],[/права|permission/,'chmod']
  ].find(([pattern])=>pattern.test(q.toLowerCase()))?.[1]
  if(key)return say(key+' — '+tr(...commandsList[key])+'\n'+tr('Example','Пример')+' → '+usage[key]+(key==='cd'?tr('\nA successful cd normally prints nothing. Look at the path before $.','\nПри успехе cd обычно ничего не выводит. Посмотри на путь перед $.'):''))
 }
 const hits=rank(q),context=/проще|пример|подробнее|ещё|explain simply|example|more detail|simpler/i.test(q)
 const quiz=/quiz|practi|задани|проверь|упражнен|задач/i.test(q)
 if(hits[0].score>=6)focusId=hits[0].i
 else if(!context&&!quiz)focusId=null
 if(focusId===null)return say(tr('I couldn’t find a matching lesson. What topic would you like help with?','В курсе не нашлось точного совпадения. По какой теме тебе нужна помощь?'))
 if(quiz)return practice()
 const ids=[focusId]
 if(hits[1].score>=10&&hits[1].i!==focusId&&/\bvs\b|difference|compare|отлич|разниц|сравни|между| и | and /i.test(q))ids.push(hits[1].i)
 const content=ids.map(i=>terms(topics,i).join(' — ')+'\n'+examples[i][lang==='ru'?1:0]).join('\n\n')
 const src=tr('Course','Курс')+' · '+ids.map(i=>terms(topics,i)[0]).join(' / ')
 const fallback=()=>say(src+'\n'+(context&&ids.length===1?examples[focusId][lang==='ru'?1:0]:content))

 fallback()
}
let chat=[],requestController
async function answerTutor(q){
 if(requestController)return
 say(q,true)
 const greeting=smallTalk(q)
 if(greeting)return say(greeting)
 const chips=tutor.querySelector('.chips')
 if(!chat.length&&/^(дай задание|пример|объясни проще|quiz me|show an example|explain simply)[.!?]*$/i.test(q))return say(tr('Which topic do you have in mind?','По какой теме?'))
 const id=++turn,control=requestController=new AbortController()
 const wait=say(tr('Thinking…','Готовлю ответ…'))
 const controls=tutor.querySelectorAll('#ask button,.chips button')
 controls.forEach(b=>b.disabled=true)
 const timer=setTimeout(()=>control.abort(),35000)
 try{
  const res=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,history:chat,lang}),signal:control.signal})
  if(!res.ok)throw Error(String(res.status))
  const {answer}=await res.json()
  if(!answer)throw Error()
  if(id!==turn)return
  chat=[...chat,{role:'user',content:q},{role:'assistant',content:answer.slice(0,1500)}].slice(-6)
  say(answer)
  chips.hidden=false
 }catch(e){
  if(id!==turn)return
  say((e.message==='429'?tr('Daily limit reached. ','Дневной лимит исчерпан. '):tr('Cloud AI unavailable. ','Облачный ИИ недоступен. '))+tr('Switching to local course notes.','Поищу ответ в материалах курса.'))
  localAnswer(q)
 }finally{
  clearTimeout(timer);wait.remove()
  if(requestController===control)requestController=null
  controls.forEach(b=>b.disabled=false)
 }
}
tutor.onsubmit=e=>{e.preventDefault();const box=tutor.querySelector('input'),q=box.value.trim();if(!q||requestController)return;box.value='';answerTutor(q)}
tutor.onclick=e=>{
 const cmd=e.target.dataset.t
 if(!cmd)return
 if(cmd==='close')return tutor.close()
 if(cmd.startsWith('choice')){
  if(!roundQ)return
  const ok=cmd==='choice1';say(e.target.textContent,true)
  say((ok?tr('Correct. ','Верно. '):tr('Correct answer — ','Верный ответ — ')+roundQ[1]+'. ')+roundQ[3]);roundQ=null
 }else{
  const q=e.target.textContent
  answerTutor(q)
 }
 tutor.querySelectorAll('[data-t^=choice]').forEach(btn=>btn.disabled=!roundQ||btn.parentElement.textContent.indexOf(roundQ[0])!==0)
}
tutor.onclose=()=>{turn++;requestController?.abort();requestController=null;chat=[]}

// Mobile browsers can shrink the visible area without resizing the layout viewport.
function fitChat(){
 if(!tutor.open)return
 const view=window.visualViewport
 const height=view?.height||innerHeight
 const feed=tutor.querySelector('.talk')
 const pinned=feed.scrollHeight-feed.scrollTop-feed.clientHeight<24
 tutor.style.setProperty('--chat-h',Math.floor(height)+'px')
 tutor.style.setProperty('--chat-top',Math.max(0,view?.offsetTop||0)+'px')
 tutor.classList.toggle('compact',height<500)
 if(pinned)feed.scrollTop=feed.scrollHeight
}
if(typeof window!=='undefined'){
 window.visualViewport?.addEventListener('resize',fitChat)
 window.visualViewport?.addEventListener('scroll',fitChat)
 window.addEventListener('resize',fitChat)
}
