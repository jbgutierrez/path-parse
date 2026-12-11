const p=require('./index.js'), n=require('path');
const alpha='ab./\\C:$_ ';
let bad=0;
for(let i=0;i<4000;i++){
  let s=''; const len=Math.floor(Math.random()*10);
  for(let j=0;j<len;j++) s+=alpha[Math.floor(Math.random()*alpha.length)];
  const a=JSON.stringify(p.posix(s)), b=JSON.stringify(n.posix.parse(s));
  if(a!==b){ if(bad<8)console.log('P',JSON.stringify(s),a,b); bad++; }
  const c=JSON.stringify(p.win32(s)), d=JSON.stringify(n.win32.parse(s));
  if(c!==d){ if(bad<8)console.log('W',JSON.stringify(s),c,d); bad++; }
}
console.log(bad?bad+' mismatches':'all match');
