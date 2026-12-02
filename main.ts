import{mkdirSync as M,readdirSync as D,readFileSync as F,writeFileSync as W}from'node:fs';
import{solve}from'./sheet.ts';
// One workbook in, one values.txt out, for every instance directory.
let e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
for(let i of D(I).sort()){M(O+'/'+i,{recursive:true});W(O+'/'+i+'/values.txt',solve(F(I+'/'+i+'/workbook.txt','utf8')))}
