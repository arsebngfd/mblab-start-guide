const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const html=read('index.html');
const logic=html.slice(html.indexOf('function count('),html.indexOf('function refresh('));
const count=vm.runInNewContext('('+logic+')');
let n=0;
for(const line of read('cases.csv').trim().split(/\r?\n/).slice(1)){
 let row=line.split(','),v=count(row.slice(0,6).map(Number));
 if(row[6]==='error')assert.equal(typeof v,'string');
 else assert.deepEqual(Array.from(v),row.slice(6).map(Number));
 n++;
}
console.log(n+' tests passed');
