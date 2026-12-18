// In-memory model only. No host filesystem, network or shell execution.
const baseDir='/home/student'
const commandsList={
 pwd:['Show your current directory','Показать текущую папку'],
 ls:['List files. Use ls -l for permissions or ls -a for hidden names.','Список файлов. ls -l покажет права, ls -a — скрытые имена.'],
 cd:['Change folders. cd .. goes up, cd returns home.','Сменить папку. cd .. — выше, cd — домой.'],
 mkdir:['Create a directory','Создать папку'],
 touch:['Create an empty file','Создать пустой файл'],
 cat:['Read a text file','Прочитать файл'],
 cp:['Copy a file, keeping the original','Скопировать файл, сохранив оригинал'],
 mv:['Move or rename a file','Переместить или переименовать файл'],
 find:['Find a name under a directory','Найти имя внутри папки'],
 chmod:['Change file permissions. 600 gives only the owner read and write access.','Изменить права. 600 даёт только владельцу чтение и запись.'],
 whoami:['Show your username','Показать имя пользователя'],
 ps:['List simulated processes with ps aux','Показать учебные процессы командой ps aux'],
 df:['Show disk usage','Проверить место на диске'],
 free:['Show working memory usage','Проверить оперативную память'],
 clear:['Clear the display, keeping files','Очистить экран, оставив файлы'],
 help:['Show available commands','Показать доступные команды']
}
const usage={pwd:'pwd',ls:'ls -l University',cd:'cd University',mkdir:'mkdir Notes',touch:'touch log.txt',cat:'cat Documents/brief.txt',cp:'cp Documents/brief.txt Downloads/',mv:'mv Downloads/brief.txt Downloads/copy.txt',find:'find . -name brief.txt',chmod:'chmod 600 Documents/brief.txt',whoami:'whoami',ps:'ps aux',df:'df -h',free:'free -h',clear:'clear',help:'help'}
function initShell(){
 const files=new Map()
 const dir=path=>files.set(path,{dir:true,mode:'755'})
 for(const path of ['/','/home',baseDir])dir(path)
 for(const path of ['Documents','Downloads','Projects','University','University/Students','University/Teachers','University/Reports','University/Archive'])dir(baseDir+'/'+path)
 for(const [path,body] of Object.entries({
 'Documents/brief.txt':'Campus IT • Room 204 • 09:30',
 'Documents/notes.txt':'DNS • campus.example → 192.0.2.9',
 'University/Archive/exams.txt':'Final exams • Friday • 10:00 • Room 204',
 'University/Students/grades.csv':'ID,Score\n101,85\n102,91',
 'University/Teachers/agenda.txt':'09:30 • Staff meeting',
 'Projects/status.log':'09:20  GET /agenda 404\n09:21  GET /schedule 200',
 'Downloads/.receipt':'SW-424'
 }))files.set(baseDir+'/'+path,{body,mode:'644'})
 return {files,cwd:baseDir,history:[],lines:[],draft:'',seen:new Set(),index:0,hint:false,done:false}
}
function pathOf(cwd,name){
 if(name==='~'||name.startsWith('~/'))name=baseDir+name.slice(1)
 const parts=name.startsWith('/')?[]:cwd.split('/').filter(Boolean)
 for(const part of name.split('/')){
  if(part==='..')parts.pop()
  else if(part&&part!=='.')parts.push(part)
 }
 return '/'+parts.join('/')
}
const parentDir=p=>p.slice(0,p.lastIndexOf('/'))||'/'
const basename=p=>p.slice(p.lastIndexOf('/')+1)
function executeShell(s,line){
 const fail=text=>({ok:false,text})
 const words=line.trim().split(/\s+/),cmd=words.shift()
 if(!Object.hasOwn(commandsList,cmd))return fail(tr('Unknown command. Type help to see the supported commands.','Неизвестная команда. Введи help, чтобы увидеть доступные команды.'))
 const syntax=()=>fail(tr('Example: ','Пример: ')+usage[cmd])
 if(line.length>200||/[;&|<>$`\\]/.test(line))return fail(tr('Use one command at a time. Do not copy the prompt.','Вводи по одной команде. Приветствие и знак $ копировать не нужно.'))
 const path=x=>pathOf(s.cwd,x),f=s.files
 const missing=p=>fail(p+' — '+tr('not found. Check spelling and capital letters with ls.','не найдено. Проверь написание и регистр букв с помощью ls.'))
 const writable=p=>p.startsWith(baseDir+'/')&&f.get(parentDir(p))?.dir
 const refused=()=>fail(tr('Only files in your home folder can be changed. Check the destination directory.','Изменять файлы можно только в домашней папке. Проверь папку назначения.'))
 const success=(text='',p='')=>{s.seen.add(cmd+' '+p);return {ok:true,text,cmd,p}}
 if(['pwd','clear','whoami','help'].includes(cmd)&&words.length)return syntax()
 if(cmd==='pwd')return success(s.cwd,s.cwd)
 if(cmd==='whoami')return success('student')
 if(cmd==='clear')return {ok:true,clear:true}
 if(cmd==='help')return success(Object.entries(commandsList).map(([c,v])=>c.padEnd(8)+tr(...v)).join('\n'))
 if(cmd==='ps')return words.join(' ')==='aux'?success('USER      PID   %CPU   %MEM   COMMAND\nstudent   218    4.0    9.2   browser\nstudent   326   88.0   32.1   export\nstudent   401    1.0    2.0   notes'):syntax()
 if(cmd==='df'||cmd==='free'){
  if(words.join(' ')!=='-h')return syntax()
  return success(cmd==='df'?'Filesystem   Size   Used  Avail  Use%  Mounted on\n/dev/vda1     40G    32G     8G   80%  /':'      total    used   free   shared   buff/cache   available\nMem:   8Gi     4Gi    2Gi     0Gi        2Gi         4Gi')
 }
 if(cmd==='find'){
  if(words.length!==3||words[1]!=='-name')return syntax()
  const p=path(words[0]);if(!f.has(p))return missing(p)
  const matches=[...f.keys()].filter(k=>(k===p||k.startsWith(p==='/'?'/':p+'/'))&&basename(k)===words[2])
  return success(matches.join('\n'),p)
 }
 if(cmd==='ls'){
  const flags=words.filter(w=>w.startsWith('-')),args=words.filter(w=>!w.startsWith('-'))
  if(flags.some(x=>!/^-[al]+$/.test(x))||args.length>1)return syntax()
  const a=flags.join('').includes('a'),l=flags.join('').includes('l'),p=path(args[0]||'.')
  if(!f.has(p))return missing(p)
  const children=f.get(p).dir?[...f.keys()].filter(k=>k!=='/'&&parentDir(k)===p&&(a||!basename(k).startsWith('.'))).sort():[p]
  const entries=children.map(k=>[basename(k),k])
  if(a&&f.get(p).dir)entries.unshift(['.',p],['..',parentDir(p)])
  if(l)for(const k of children)s.seen.add('stat '+k)
  return success(entries.map(([name,k])=>{
   const item=f.get(k),bits=[...item.mode].map(n=>['---','--x','-w-','-wx','r--','r-x','rw-','rwx'][n]).join('')
   return (l?(item.dir?'d':'-')+bits+'  '+(k.startsWith(baseDir)?'student':'root')+'  ':'')+name+(item.dir?'/':'')
  }).join(l?'\n':'  '),p)
 }
 if(cmd==='cd'){
  if(words.length>1)return syntax()
  const p=path(words[0]||'~')
  if(!f.has(p))return missing(p)
  if(!f.get(p).dir)return fail(tr('This is a file. Read it with cat.','Это файл. Прочитать его можно командой cat.'))
  s.cwd=p;return success('',p)
 }
 if(words.length!==(['cp','mv','chmod'].includes(cmd)?2:1))return syntax()
 const p=path(cmd==='chmod'?words[1]:words[0]),node=f.get(p)
 if(p.length>240||f.size>180&&['touch','mkdir','cp'].includes(cmd))return fail(tr('Simulation limit reached. Reset to start over.','Достигнут лимит тренажёра. Начни заново.'))
 if(cmd==='touch'||cmd==='mkdir'){
  if(!writable(p))return refused()
  if(node)return cmd==='touch'&&!node.dir?success('',p):fail(tr('Already exists.','Уже существует.'))
  f.set(p,cmd==='mkdir'?{dir:true,mode:'755'}:{body:'',mode:'644'})
  return success('',p)
 }
 if(!node)return missing(p)
 if(node.dir)return fail(tr('Choose a file. Use ls to see inside this folder.','Укажи файл. Список содержимого папки покажет ls.'))
 if(cmd==='cat'){
  if(!(Number(node.mode[0])&4))return fail(tr('Permission denied. Check ls -l.','Чтение запрещено. Проверь права через ls -l.'))
  return success(node.body,p)
 }
 if(cmd==='chmod'){
  if(!/^[0-7]{3}$/.test(words[0]))return syntax()
  node.mode=words[0];s.seen.delete('stat '+p);return success('',p)
 }
 let dest=path(words[1])
 if(f.get(dest)?.dir)dest=pathOf(dest,basename(p))
 else if(words[1].endsWith('/'))return missing(dest)
 if(!writable(dest)||dest.length>240)return refused()
 if(f.has(dest))return fail(tr('Destination exists. Overwriting is disabled here.','Файл уже существует. В тренажёре перезапись отключена.'))
 if(cmd==='cp'&&!(Number(node.mode[0])&4))return fail(tr('No read permission.','Нет права на чтение.'))
 f.set(dest,{...node})
 if(cmd==='mv')f.delete(p)
 return success('',dest)
}
