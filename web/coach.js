// Evaluate the lesson against the simulated filesystem, including alternate paths.
function guideSteps(s,i){
 const home=baseDir+'/',u=home+'University',g=u+'/Students/grades.csv'
 const seen=(cmd,p='')=>s.seen.has(cmd+' '+p)
 const copy=sameFile(s,'Documents/brief.txt','Downloads/brief.txt')
 const backup=sameFile(s,'Documents/brief.txt','Downloads/backup.txt')
 return [
 [[seen('pwd',baseDir),tr('Print your home path','Покажи путь к домашней папке')]],
 [[seen('ls',baseDir),tr('List your home folder','Посмотри содержимое домашней папки')],
 [seen('cd',u),tr('Enter University','Перейди в University')],
 [seen('ls',u),tr('List the folders inside University','Выведи список папок внутри University')]],
 [[s.files.get(home+'Notes')?.dir,tr('Create Notes at home','Создай папку Notes дома')],
 [s.files.get(home+'Notes/day1.txt')?.body==='',tr('Create day1.txt inside Notes','Создай day1.txt внутри Notes')]],
 [[copy||backup,tr('Copy brief.txt into Downloads','Скопируй brief.txt из Documents в Downloads')],
 [backup,tr('Name the copy backup.txt','Дай копии имя backup.txt')]],
 [[seen('cat',home+'Projects/status.log'),tr('Read the log','Прочитай журнал')]],
 [[s.files.get(g)?.mode==='600',tr('Set owner-only access','Оставь доступ только владельцу')],
 [privateFile(s,'University/Students/grades.csv'),tr('Check the new permissions','Проверь новые права доступа')]],
 [[seen('ps'),tr('Show the processes','Выведи список процессов')]],
 [[seen('df'),tr('Check free disk space','Проверь место на диске')],[seen('free'),tr('Check available RAM','Проверь доступную оперативную память')]]
 ][i]
}
function nextGuide(s,i){
 const steps=guideSteps(s,i),n=steps.findIndex(([ok])=>!ok)
 if(n<0)return null
 const [_,label]=steps[n],home=baseDir+'/',u=home+'University'
 let cmd=shellCourses()[i][2][n],target=baseDir
 if(i===1&&n===2)target=u
 if(i===2&&n===1&&s.cwd===home+'Notes')return [label,'touch day1.txt']
 if(i===3){
  const original=home+'Documents/brief.txt'
  if(!s.files.has(original)){
   const src=[...s.files].find(([p,file])=>file.body===initShell().files.get(original).body)
   if(src)return [tr('The original was moved. Copy it back to Documents.','Оригинал перемещён. Верни его копию в Documents.'),'cp '+src[0]+' '+original]
  }
  if(!n&&s.files.has(home+'Downloads/brief.txt'))cmd='cp Documents/brief.txt Downloads/backup.txt'
  if(s.files.has(home+'Downloads/backup.txt')||!s.files.get(original)?.body)return [tr('A different file is in the way. Rename it or reset this task.','На месте нужного файла другой файл. Переименуй его или сбрось это задание.'),'']
 }
 if(i<6&&s.cwd!==target){
  if(target===u&&s.cwd===baseDir)return [tr('Return to University to list its contents.','Вернись в University, чтобы посмотреть содержимое.'),'cd University']
  const up=parentDir(s.cwd)===baseDir
  return [tr('You’re in '+s.cwd+'. Return home for the next step.','Ты в '+s.cwd+'. Для следующего шага вернись в домашнюю папку.'),up?'cd ..':'cd']
 }
 return [label,cmd]
}
function previewShell(s,line){
 const copy={...s,files:new Map([...s.files].map(([k,v])=>[k,{...v}])),seen:new Set(s.seen)}
 return [executeShell(copy,line),copy]
}
function coachTip(s,draft){
 const line=draft.trim(),guide=mode==='guide'&&!s.done
 const next=guide?nextGuide(s,level):null
 const [label='',suggest='']=next||[]
 const prev=s.lines.at(-1)
 const failed=!line&&prev&&!prev[3]
 const raw=line||(failed?prev[1]:'')
 const [cmd,...args]=raw.split(/\s+/)
 const file=x=>pathOf(s.cwd,x)
 if(raw){
  if(/^cd\s*\.\s+\.$/.test(raw)||raw==='cd..')return [tr('To go up one folder, put one space after cd and keep the dots together.','Чтобы подняться на папку выше, поставь пробел после cd. Две точки пиши слитно.'),'cd ..']
  if(raw.includes('$'))return [tr('Only type what comes after $.','Введи только то, что идёт после $. '),suggest]
  if(!Object.hasOwn(commandsList,cmd)){
   const match=Object.keys(commandsList).find(k=>k.startsWith(cmd.toLowerCase()))
   return match&&!args.length&&!failed?[tr(...commandsList[match]),suggest.startsWith(match)?suggest:match]:
    [tr('Unknown command. Check the spelling or open the command guide.','Такой команды нет. Проверь написание или открой справочник.'),suggest||'help']
  }
  const [r,copy]=previewShell(s,raw)
  if(!r.ok&&s.cwd!==baseDir&&args.some(a=>!s.files.has(file(a))&&s.files.has(pathOf(baseDir,a)))){
   return [tr('You’re in '+s.cwd+'. That path starts at home. Return home, then retry.','Ты в '+s.cwd+'. Этот путь начинается в домашней папке. Вернись домой и повтори команду.'),parentDir(s.cwd)===baseDir?'cd ..':'cd']
  }
  if(guide&&level===3&&cmd==='mv'&&args[0]){
   const from=file(args[0])
   if(from===baseDir+'/Downloads/brief.txt'&&!s.files.has(from))
    return [tr('There is no copy in Downloads yet. First use cp. The original stays in Documents.','В Downloads ещё нет копии. Сначала создай её через cp. Оригинал останется в Documents.'),suggest]
   if(from===baseDir+'/Documents/brief.txt')return [tr('mv would move the original. Use cp to keep it.','Так mv переместит оригинал. Для задания нужно сохранить его. Используй cp для копирования.'),suggest]
  }
  if(!r.ok){
   if(['cp','mv'].includes(cmd)&&args.length<2&&(!args.length||s.files.has(file(args[0])))){
    const tip=args.length?tr('Add a space, then the destination folder or new filename.','После пробела укажи папку назначения или новое имя файла.'):
    cmd==='cp'?tr('cp needs the original file, then the destination.','После cp укажи исходный файл, затем через пробел — куда его скопировать.'):tr('mv needs the current path, then the new path.','После mv укажи текущий путь, затем через пробел — новый путь.')
    return [tip,suggest||usage[cmd]]
   }
   if(!failed&&suggest&&suggest.startsWith(raw))return [label,suggest]
   for(const a of args){
    const p=file(a),match=[...s.files.keys()].find(k=>k!==p&&k.toLowerCase()===p.toLowerCase())
    if(match&&!s.files.has(p))return [tr('Capitalization matters. Use '+basename(match)+'.','Важен регистр букв. Проверь путь '+match+'.'),[cmd,...args.map(x=>x===a?match:x)].join(' ')]
   }
   return [r.text,suggest||'ls']
  }
  if(next&&copy.cwd!==s.cwd&&nextGuide(copy,level)?.[1]?.startsWith('cd')&&cmd==='cd'&&raw!==suggest&&!guideSteps(copy,level).some(([ok],j)=>ok&&!guideSteps(s,level)[j][0]))
   return [tr('This takes you to '+copy.cwd+'. For this step use the suggestion below.','Ты перейдёшь в '+copy.cwd+'. Для текущего шага подойдёт команда ниже.'),suggest]
  const advances=next&&guideSteps(copy,level).some(([ok],j)=>ok&&!guideSteps(s,level)[j][0])
  if(next&&!advances&&raw!==suggest&&['mkdir','touch','mv','cp','chmod'].includes(cmd))
   return [tr('Valid command, but it won’t complete this step. ','Команда сработает, но этот шаг не выполнит. ')+label,suggest]
  return [tr('Enter to run. ','Нажми Enter. ')+tr(...commandsList[cmd]),'']
 }
 if(!next)return ['','']
 let note=''
 if(prev?.[3]&&!prev[2]){
  const [last,a]=prev[1].trim().split(/\s+/)
  if(last==='mkdir')note=tr('Created folder '+a+'. ','Папка '+a+' создана. ')
  if(last==='cp')note=tr('Copy created. ','Копия создана. ')
  if(last==='cd'&&!label.includes(s.cwd))note=tr('Now in ','Сейчас ты в ')+s.cwd+'. '
  if(last==='chmod')note=tr('Permissions updated. ','Права изменены. ')
 }
 return [note+label,suggest]
}
function drawTip(){
 const box=document.querySelector('#live'),input=document.querySelector('#cmdInput')
 const [msg,cmd]=coachTip(terminal,input.value)
 box.innerHTML=msg?`<span>${escapeText(msg)}</span>${cmd?`<button data-paste="${escapeText(cmd)}">${tr('Insert','Вставить')} <code>${escapeText(cmd)}</code> ↗</button>`:''}`:''
}
