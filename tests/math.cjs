'use strict';const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');const root=path.resolve(__dirname,'..');const files=["01-linear-algebra.md","02-calculus.md","03-probability.md","04-statistics.md","05-optimization.md"];assert.equal(files.length,5);for(const p of files){const s=fs.readFileSync(path.join(root,'math',p),'utf8');for(const section of ['## Mục tiêu','## Nội dung học','## Bài tập thực hành','## Lời giải kiểm chứng','## Câu hỏi mở rộng','## Nguồn gốc'])assert.ok(s.includes(section),p+': '+section);assert.match(s,/https:\/\//);assert.ok(s.length>3200,p+': chapter too brief');assert.ok((s.match(/### /g)||[]).length>=7,p+': missing advanced sections');}const js=fs.readFileSync(path.join(root,'math/reader.js'),'utf8');new Function(js);assert.doesNotMatch(js,/innerHTML/);assert.ok(fs.readFileSync(path.join(root,'index.html'),'utf8').includes('./math/index.html'));console.log('PASS: five sourced math chapters and reader');
const models = require("../math/labs.js");
const close = (a,b) => assert.ok(Math.abs(a-b)<1e-7, a+" differs from "+b);
const results = (id,x) => Object.values(models[id-1].run(x));
for (const model of models) {
  const [min,max,step]=model.range;
  for(let n=0;n<=(max-min)/step;n++){
    assert.ok(Object.values(model.run(min+step*n)).every(Number.isFinite));
  }
}
for(const k of [-2,0,2]) {
  const [l,small,sigma,a,b]=results(1,k);
  close(l+small,1+k*k); close(sigma**2,2*l);
  close(a*a+b*b,1); close(a+k*b,l*a); close(k*a+k*k*b,l*b);
}
for (const t of [4,5,6]) {
  const [,dw,dv,nw,nv]=results(2,t);
  close(dw,nw); close(dv,nv); close(dw,6*(6-t));
}
for (let n=0;n<=25;n++){
  const [normal,fault]=results(3,n);
  close(normal+fault,1); close(fault,0.4+0.6/2**n);
}
const [lo,hi,width]=results(4,1);
close(lo,2-2.776/Math.sqrt(5));close(hi+lo,4);close(results(4,2)[2],2*width);
for (const b of [0.25,1,2,3,4,5]) {
  const [x,lambda,p,d]=results(5,b);
  assert.ok(x>=0 && x<=b && lambda>=0); close(lambda*(x-b),0);
  close(2*(x-3)+lambda,0);close(p,d);
}
console.log("PASS five numerical labs, boundary values and independent invariants");
