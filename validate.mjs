export function validate(s){
 let num=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max
 let list=(a,max)=>Array.isArray(a)&&a.length<=max+1&&new Set(a).size===a.length&&a.every(x=>num(x,max))
 if(s.version!==1||!num(s.last,7)||typeof s.name!=='string'||s.name.length>40||typeof s.sound!=='boolean'||!num(s.exam,16)||!list(s.stars,39)||(s.terminal!==undefined&&!list(s.terminal,11))||!list(s.labs,3)||!Array.isArray(s.lessons)||s.lessons.length!==8||!s.lessons.every(l=>num(l.step,8)&&list(l.seen,4)&&list(l.cases,2)&&num(l.best,5)&&typeof l.won==='boolean'&&Array.isArray(l.answers)&&l.answers.length<=5&&l.answers.every(a=>typeof a==='boolean')))throw Error()
 return s
}
