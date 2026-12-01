import fs from'node:fs';
const I='/input',O='/output';
const Q='#VALUE!',W='#DIV/0!',Y='#NUM!',U='#REF!',K='#N/A',H='#NAME?';
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const X=v=>v&&v.e;
const E=c=>({e:c});
function parse(src){
 const ts=[];let m;TOK.lastIndex=0;
 while(m=TOK.exec(src))ts.push(m);
 let i=0;
 const op=v=>ts[i]&&ts[i][5]===v;
 const xp=v=>{if(!op(v))throw 0;i++};
 const bin=(n,o)=>()=>{let a=n();while(o.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,n()];return a};
 function prim(){
  const t=ts[i++];
  if(t[1]!==undefined)return['l',+t[1]];
  if(t[2]!==undefined)return['l',t[2].slice(1,-1).replaceAll('""','"')];
  if(t[3]!==undefined){const p=t[3].replaceAll('$','').split(':').map(at),q=p[1]||p[0];return['g',Math.min(p[0][0],q[0]),Math.min(p[0][1],q[1]),Math.max(p[0][0],q[0]),Math.max(p[0][1],q[1]),p[1]?0:1]}
  if(t[4]!==undefined){const w=t[4].toUpperCase();if(op('(')){i++;const a=[];if(!op(')')){a.push(cmp());while(op(',')){i++;a.push(cmp())}}xp(')');return['f',w,a]}return{TRUE:['l',true],FALSE:['l',false]}[w]||['n',w]}
  const e=cmp();xp(')');return e;
 }
 const pc=()=>{let a=op('-')||op('+')?['u',ts[i++][5],pc()]:prim();while(op('%')){i++;a=['p',a]}return a};
 const cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);
 return cmp();
}
function wb(text){
 const M=new Map(),OR=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r};
  if(s[0]==='='){x.a=parse(s.slice(1));OR.push(ref)}
  else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  M.set(r*32+c,x);
 }
 const FS=[...M.values()].filter(x=>x.a);
 const DP=new Map();
 const nm=(n,R)=>{if(Array.isArray(n))n[0]==='g'?R.push(n):n.forEach(x=>nm(x,R))};
 for(const f of FS){
  const S=[];nm(f.a,S);const o=new Set();
  for(const q of S){
   if(q[5]){const g=M.get(q[2]*32+q[1]);if(g?.a)o.add(g)}
   else for(const g of FS)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.add(g);
  }
  DP.set(f,[...o]);
 }
 const CI=new Set();
 for(const f of FS){const vs=new Set();const w=g=>g===f||!vs.has(g)&&(vs.add(g),DP.get(g).some(w));if(DP.get(f).some(w))CI.add(f)}
 const get=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(x.a){if(CI.has(x))return E('#CIRC!');if(x.v===undefined&&(x.v=ev(x.a))===null)x.v=0}return x.v};
 const fin=x=>isFinite(x)?x:E(Y);
 const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
 const N=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(X(v))return v;if(typeof v==='boolean')return v?1:0;const m=NT.exec(v);return m===null?E(Q):m[2]==='%'?+m[1]/100:+m[1]};
 const T=v=>typeof v==='string'?v:v===null?'':X(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+(+v.toPrecision(15));
 const B=v=>typeof v==='boolean'?v:X(v)?v:v===null?false:typeof v==='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??E(Q);
 const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
 const D=(a,b)=>{const r=rk(a)-rk(b);if(r)return r<0?-1:1;if(rk(a)===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return a<b?-1:a>b?1:0};
 const R=n=>n[0]==='g'?[n[1],n[2],n[3],n[4]]:null;
 const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
 const G=a=>{const o=[];for(const x of a){const q=R(x);if(q)for(const v of A(q)){if(X(v))return v;if(typeof v==='number')o.push(v)}else{const v=N(ev(x));if(X(v))return v;o.push(v)}}return o};
 const L=(v,l,t)=>{let f=-1;const rv=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||rk(x)!==rv)continue;const o=D(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
 const w=v=>X(v)?v:Math.trunc(v);
 const ac=(a,l,h)=>a.length<l||a.length>h;
 const ix=(a,i)=>w(N(ev(a[i])));
 const ext=(a,h)=>{const x=G(a);if(X(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
 const FN={
  SUM:a=>{const x=G(a);return X(x)?x:fin(x.reduce((s,y)=>s+y,0))},
  AVERAGE:a=>{const x=G(a);if(X(x))return x;return x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):E(W)},
  MIN:a=>ext(a,0),MAX:a=>ext(a,1),
  COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of A(q))n+=typeof v==='number';continue}const v=ev(x);n+=+(typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&!X(N(v)))}return n},
  IF:a=>{if(ac(a,2,3))return E(Q);const c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
  VLOOKUP:a=>{if(ac(a,3,4))return E(Q);const v=ev(a[0]);if(X(v))return v;if(v===null)return E(K);const q=R(a[1]);if(!q)return E(Q);const col=ix(a,2);if(X(col))return col;const ap=a.length===4?B(ev(a[3])):true;if(X(ap))return ap;if(col<1)return E(Q);if(col>q[2]-q[0]+1)return E(U);const k=L(v,A([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?E(K):get(q[0]+col-1,q[1]+k)},
  INDEX:a=>{if(ac(a,2,3))return E(Q);const q=R(a[0]);if(!q)return E(Q);let row=ix(a,1);if(X(row))return row;let col=1;if(a.length===3){col=ix(a,2);if(X(col))return col}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return E(Q);if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return E(U);return get(q[0]+col-1,q[1]+row-1)},
  MATCH:a=>{if(ac(a,2,3))return E(Q);const v=ev(a[0]);if(X(v))return v;if(v===null)return E(K);const q=R(a[1]);if(!q)return E(Q);let t=1;if(a.length===3){t=ix(a,2);if(X(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return E(K);const k=L(v,A(q),t);return k<0?E(K):k+1},
  CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q?A(q):[ev(x)]){const t=T(v);if(X(t))return t;s+=t}}return s},
  LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
  LEN:a=>{if(ac(a,1,1))return E(Q);const t=T(ev(a[0]));return X(t)?t:t.length},
  DATE:a=>{if(ac(a,3,3))return E(Q);const p=[];for(let i=0;i<3;i++){const v=ix(a,i);if(X(v))return v;p.push(v)}if(p[0]<1900||p[0]>9999)return E(Y);const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s>=61&&s<=2958465?s:E(Y)},
  YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2),
 };
 function side(a,l){if(ac(a,1,2))return E(Q);const t=T(ev(a[0]));if(X(t))return t;const n=a.length===2?ix(a,1):1;if(X(n))return n;if(n<0)return E(Q);return l?t.slice(0,n):n===0?'':t.slice(-n)}
 function part(a,k){if(ac(a,1,1))return E(Q);const n=N(ev(a[0]));if(X(n))return n;const m=Math.floor(n);if(m<61||m>2958465)return E(Y);const d=new Date((m-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
 function ev(n){
  const k=n[0];
  if(k==='l')return n[1];
  if(k==='g')return n[5]?get(n[1],n[2]):E(Q);
  if(k==='n')return E(H);
  if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return X(x)?x:x===0?0:-x}
  if(k==='p'){const x=N(ev(n[1]));return X(x)?x:x/100}
  if(k==='f'){const f=FN[n[1]];return f?f(n[2]):E(H)}
  const op=n[1];let a=ev(n[2]),b=ev(n[3]);
  if(op==='&'){const s=T(a);if(X(s))return s;const t=T(b);return X(t)?t:s+t}
  if('=<>'.includes(op[0])){if(X(a))return a;if(X(b))return b;if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;const o=D(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
  const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
  if(op==='/')return y===0?E(W):fin(x/y);
  if(op==='^'){if(x===0&&y===0)return E(Y);if(x===0&&y<0)return E(W);const p=Math.pow(x,y);return Number.isNaN(p)?E(Y):fin(p)}
  return fin({'+':x+y,'-':x-y,'*':x*y}[op]);
 }
 const fmt=v=>X(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v===null?'0':String(v||0);
 return OR.map(ref=>ref+'\t'+fmt(get(...at(ref)))+'\n').join('');
}
for(const id of fs.readdirSync(I)){
 const t=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');
 const r=t.match(/^[A-Z]\d+(?=\t=)/gm)||[];
 fs.mkdirSync(O+'/'+id,{recursive:true});
 let o;try{o=wb(t)}catch{o=r.map(x=>x+'\t0\n').join('')}
 fs.writeFileSync(O+'/'+id+'/values.txt',o);
}
