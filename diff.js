const p = require('./index.js');
const nodePath = require('path');
const posixIn = ['','/','//','///','/foo','/foo/','/foo/bar','/foo/bar/','foo','foo/','foo/bar','foo/bar/','foo//bar//','/foo//bar///','.','./','..','../','a.','a.b','a.b/','/a/b.c/','/','a//','/a/'];
const winIn = ['','\\','\\\\','C:','C:\\','C:/','C:\\\\','C:\\foo','C:\\foo\\','C:\\foo\\bar','C:\\foo\\bar\\','foo\\bar\\','\\foo\\bar\\','\\\\server\\share','\\\\server\\share\\','\\\\server\\share\\file.txt','\\\\?\\UNC\\server\\share','\\\\?\\UNC\\server\\share\\'];
let bad=0;
for (const s of posixIn) {
  const a=JSON.stringify(p.posix(s)), b=JSON.stringify(nodePath.posix.parse(s));
  if (a!==b){bad++;console.log('POSIX',JSON.stringify(s),'\n got',a,'\n exp',b);}
}
for (const s of winIn) {
  const a=JSON.stringify(p.win32(s)), b=JSON.stringify(nodePath.win32.parse(s));
  if (a!==b){bad++;console.log('WIN',JSON.stringify(s),'\n got',a,'\n exp',b);}
}
console.log(bad?`${bad} mismatches`:'all match');
