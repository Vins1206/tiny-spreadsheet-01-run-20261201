const fs=require('fs');
const E=c=>({e:c}),X=v=>v&&v.e;
let m,s='',i=0;
const B=Date.UTC(1899,11,30);
const N=v=>typeof v=='number'?v:v==null?0:X(v)?v:typeof v=='boolean'?+v:(m=String(v).trim()).endsWith('%')?+m.slice(0,-1)/100:isNaN(+m)?E('#VALUE!'):+m;
const S=v=>typeof v=='string'?v:v==null?'':X(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const O=v=>X(v)?v:typeof v=='boolean'?v:v==null?false:typeof v=='number'?v!=0:v=='TRUE'?true:v=='FALSE'?false:E('#VALUE!');
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Q=(a,b)=>{a=a??0;b=b??0;const x=R(a),y=R(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const Y=(a,o,b)=>{if(o=='&'){a=S(a);if(X(a))return a;b=S(b);return X(b)?b:a+b}if('<=<>='.includes(o)){if(X(a))return a;if(X(b))return b;const c=Q(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}a=N(a);if(X(a))return a;b=N(b);if(X(b))return b;if(o=='+')return a+b;if(o=='-')return a-b;if(o=='*')return a*b;if(o=='/')return b==0?E('#DIV/0!'):a/b;if(a==0&&b<=0)return E(b?'#DIV/0!':'#NUM!');const p=a**b;return p!=p?E('#NUM!'):p};
const C=new Map(),V=new Map();
const L=t=>t[0]=="'"?t.slice(1):t=='TRUE'?true:t=='FALSE'?false:(m=+t)==m?m:t;
const CIRC=E('#CIRC!');
const g=r=>{
 const v=V.get(r);
 if(v!==undefined)return v;
 const t=C.get(r);
 if(t===undefined)return null;
 if(t[0]!='=')return L(t);
 V.set(r,CIRC);
 const w=J(t.slice(1));
 V.set(r,w);
 return w;
};
const H=(c,r)=>g(String.fromCharCode(64+c)+r);
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(H(c,r));return o};
const U=a=>{const o=[];for(const x of a){if(Array.isArray(x)){let e=0;for(const v of A(x)){if(X(v)){if(v.e=='#CIRC!')return v;e=e||v}else if(typeof v=='number')o.push(v)}if(e)return e}else{const v=N(x);if(X(v))return v;o.push(v)}}return o};
const K=(v,l,t)=>{const y=R(v);let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||X(x)||R(x)-y)continue;const o=Q(x,v);if(!t){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const D=(a,l)=>{const t=S(a[0]);if(X(t))return t;const n=a.length>1?N(a[1]):1;if(X(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)};
const Yp=(a,k)=>{let n=N(a[0]);if(X(n))return n;n=Math.floor(n);if(n<61|n>2958465)return E('#NUM!');const d=new Date(B+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const G2=a=>{const x=U(a);if(X(x))return x;let s=0;for(const v of x)s+=v;return[s,x.length]};
const W2=(a,f)=>{const x=U(a);if(X(x))return x;let z=x.length?x[0]:0;for(const v of x)if(f?v<z:v>z)z=v;return z};
const F={
SUM:a=>{const y=G2(a);return X(y)?y:y[0]},
AVERAGE:a=>{const y=G2(a);return X(y)?y:y[1]?y[0]/y[1]:E('#DIV/0!')},
MIN:a=>W2(a,1),
MAX:a=>W2(a,0),
COUNT:a=>{let n=0;for(const x of a){if(Array.isArray(x)){for(const v of A(x))if(typeof v=='number')n++}else if(typeof x!='object'&&!X(N(x)))n++}return n},
IF:a=>{const c=O(a[0]);if(X(c))return c;return c?a[1]:a.length>2?a[2]:false},
VLOOKUP:a=>{const v=a[0];if(X(v))return v;if(v==null)return E('#N/A');const q=a[1];if(!Array.isArray(q))return E('#VALUE!');let c=N(a[2]);if(X(c))return c;const p=a.length>3?O(a[3]):true;if(X(p))return p;if(c<1)return E('#VALUE!');if(c>q[2]-q[0]+1)return E('#REF!');const k=K(v,A([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return E('#N/A');return H(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=a[0];if(!Array.isArray(q))return E('#VALUE!');let r=N(a[1]);if(X(r))return r;let c=1;if(a.length>2){c=N(a[2]);if(X(c))return c}if(r<1||c<1)return E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return H(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=a[0];if(X(v))return v;if(v==null)return E('#N/A');const q=a[1];if(!Array.isArray(q))return E('#VALUE!');let t=1;if(a.length>2){t=N(a[2]);if(X(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return E('#N/A');const k=K(v,A(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a)for(const v of Array.isArray(x)?A(x):[x]){const t=S(v);if(X(t))return t;s+=t}return s},
LEFT:a=>D(a,1),
RIGHT:a=>D(a,0),
LEN:a=>{const t=S(a[0]);return X(t)?t:t.length},
DATE:a=>{const p=a.map(N),e=p.find(X);if(e)return e;if(p[0]<1900|p[0]>9999)return E('#NUM!');const n=(Date.UTC(p[0],p[1]-1,p[2])-B)/864e5;return n>=61&&n<=2958465?n:E('#NUM!')},
YEAR:a=>Yp(a,0),
MONTH:a=>Yp(a,1),
DAY:a=>Yp(a,2)};
const Z=o=>'<=<>='.includes(o)?0:o=='&'?1:'+-'.includes(o)?2:'*/'.includes(o)?3:4;
const R1=/(\d+(?:\.\d+)?|"(?:[^"]*)"|\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?|[A-Za-z]+|.)/y;
const R2=/(<=|>=|<>|[=<>&+\-*/^])/y;
const J=x=>{const a=s,b=i;s=x;i=0;const v=E1(0);s=a;i=b;return v};
const E1=p=>{
 let v=U1();
 for(;;){
  R2.lastIndex=i;
  m=R2.exec(s);
  if(!m)break;
  const o=m[0],z=Z(o);
  if(z<p)break;
  i+=o.length;
  v=Y(v,o,E1(z+1));
 }
 return v;
};
const U1=()=>{let v;if(s[i]=='-'){i++;const n=N(U1());return X(n)?n:-n}v=T1();while(s[i]=='%'){i++;const n=N(v);if(X(n))return n;v=n/100}return v};
const T1=()=>{R1.lastIndex=i;const t=R1.exec(s)[0];i+=t.length;if(t=='('){const v=E1(0);i++;return v}if(t[0]=='"')return t.slice(1,-1);if(t[0]>='0'&&t[0]<='9')return+t;if(t.includes(':')){const a=t.split(':');const u=a[0].replaceAll('$',''),w=a[1].replaceAll('$','');const c1=u.charCodeAt(0)-64,r1=+u.slice(1),c2=w.charCodeAt(0)-64,r2=+w.slice(1);return[Math.min(c1,c2),Math.min(r1,r2),Math.max(c1,c2),Math.max(r1,r2)]}const u=t.replaceAll('$','');if(/^[A-Z]\d+$/.test(u))return H(u.charCodeAt(0)-64,+u.slice(1));if(t=='TRUE')return true;if(t=='FALSE')return false;if(s[i]=='('){i++;const a=[];if(s[i]!=')'){a.push(E1(0));while(s[i]==','){i++;a.push(E1(0))}}i++;return F[t]?F[t](a):E('#NAME?')}return E('#NAME?')};
const W=v=>X(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v??0);
for(const d of fs.readdirSync('/input')){C.clear();V.clear();const t=fs.readFileSync('/input/'+d+'/workbook.txt','utf8');const o=[];for(const ln of t.split('\n')){if(!ln)continue;const b=ln.indexOf('\t'),c=ln.slice(b+1),r=ln.slice(0,b);C.set(r,c);if(c[0]=='=')o.push(r)}fs.mkdirSync('/output/'+d,{recursive:true});fs.writeFileSync('/output/'+d+'/values.txt',o.map(r=>r+'\t'+W(g(r))).join('\n')+'\n')}
