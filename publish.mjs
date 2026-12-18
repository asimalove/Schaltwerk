import {spawnSync} from 'node:child_process'
import {existsSync,writeFileSync,readFileSync} from 'node:fs'
import {randomBytes} from 'node:crypto'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
if(Number(process.versions.node.split('.')[0])<22)throw Error('Install Node.js 24 LTS or newer')
const run=(args,read=false)=>{
 const result=spawnSync(process.execPath,['node_modules/wrangler/bin/wrangler.js',...args],{stdio:read?['inherit','pipe','inherit']:'inherit',encoding:'utf8'})
 if(result.status!==0)throw Error('Wrangler failed: '+args.join(' '))
 if(read)return JSON.parse(result.stdout)
}
if(!existsSync('wrangler.json')){
 const name='schaltwerk-'+randomBytes(3).toString('hex')
 const database_name=name+'-profiles'
 run(['login'])
 run(['d1','create',database_name])
 const info=run(['d1','info',database_name,'--json'],true)
 const database_id=info.uuid||info.id||info.database_id
 if(!database_id)throw Error('Cannot read database ID. Keep the output for '+database_name)
 writeFileSync('wrangler.json',JSON.stringify({name,main:'worker.mjs',compatibility_date:'2026-01-01',workers_dev:true,preview_urls:false,assets:{directory:'./web',binding:'ASSETS',run_worker_first:['/api/*']},ai:{binding:'AI'},d1_databases:[{binding:'DB',database_name,database_id}]},null,2))
}
run(['deploy'])
const cfg=JSON.parse(readFileSync('wrangler.json'))
console.log('Published '+cfg.name+'. Keep this folder for future updates. Open the workers.dev URL above.')

