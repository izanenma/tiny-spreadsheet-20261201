import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},Y={e:'#CIRC!'};
const X=v=>v!==null&&typeof v=='object';
const E=e=>{throw e};
const Q=f=>{try{return f()}catch(e){return e}};
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|.))/y;
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const AC={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
const S=t=>{
const K=[],F=[];
const n=w=>{if(typeof w!='string')return+w||0;const m=NT.exec(w);return m?m[2]?+m[1]/100:+m[1]:E(V)};
const J=w=>typeof w!='number'?typeof w=='string'?w:w===null?'':X(w)?w:w?'TRUE':'FALSE':''+(+w.toPrecision(15));
const b=w=>typeof w=='boolean'?w:w===null?false:typeof w=='number'?w!==0:({TRUE:true,FALSE:false})[w.toUpperCase()]??E(V);
const k=w=>({number:0,string:1})[typeof w]??2;
const c=(a,w)=>{a=a===null?[0,'',false][k(w)]:a;w=w===null?[0,'',false][k(a)]:w;return k(a)-k(w)||(k(a)===1?(a=a.toLowerCase(),w=w.toLowerCase(),a<w?-1:a>w?1:0):a<w?-1:a>w?1:0)};
const z=x=>isFinite(x)?x:E(U);
const gi=x=>Math.trunc(n(x()));
const rp=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const v=(c,r)=>{const x=K[r*32+c];if(!x)return null;if(x.z)throw Y;return!x.a?x.v:x.v===undefined?x.v=x.a[0]()??0:x.v};
const h=j=>{const o=[];for(let r=j[1];r<=j[3];r++)for(let c=j[0];c<=j[2];c++)o.push(Q(()=>v(c,r)));return o};
const m=a=>{const o=[];for(const x of a)for(const w2 of x.g?h(x.g):[x()]){const u=x.g?w2:n(w2);if(X(u))throw u;if(typeof u=='number')o.push(u)}return o};
const l=(w,a,j)=>{let d=-1,i=0;for(const x of a){if(x!==null&&!X(x)&&k(x)===k(w)){const o=c(x,w);if(j===0){if(o===0)return i}else if(j*o<=0)d=i;else break}i++}return d};
const ag=(a,f)=>f(m(a));
const pk=(j,r2,c2)=>r2<1||c2<1?E(V):r2>j[3]-j[1]+1||c2>j[2]-j[0]+1?E(R):v(j[0]+c2-1,j[1]+r2-1);
const y=(a,l2)=>{const p=J(a[0]());const u=gi(a[1]||(()=>1));if(u<0)throw V;return l2?p.slice(0,u):p.slice(p.length-u)};
const x=(a,j)=>{const u=gi(a[0]);if(u<61||u>2958465)throw U;const d=new Date((u-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][j]};
const F2=w=>typeof w!='number'?typeof w=='string'?JSON.stringify(w):w===null?'0':X(w)?w.e:w?'TRUE':'FALSE':''+w;
const H={
SUM:a=>ag(a,x=>z(x.reduce((p,w2)=>p+w2,0))),
AVERAGE:a=>ag(a,x=>z(x.reduce((p,w2)=>p+w2,0)/(x.length||E(D)))),
MIN:a=>ag(a,x=>x.length?x.reduce((p,w2)=>w2<p?w2:p):0),
MAX:a=>ag(a,x=>x.length?x.reduce((p,w2)=>w2>p?w2:p):0),
COUNT:a=>{let j=0;for(const x of a)for(const w2 of x.g?h(x.g):[Q(x)])if(x.g?typeof w2=='number':w2!==null&&!X(w2)&&(typeof w2!=='string'||!X(Q(()=>n(w2)))))j++;return j},
IF:a=>b(a[0]())?a[1]():a.length===3?a[2]():false,
VLOOKUP:a=>{const d=a[0]();if(d===null)throw A;const j=a[1].g;if(!j)throw V;const u=gi(a[2]);const p=a.length===4?b(a[3]()):1;if(u<1)throw V;if(u>j[2]-j[0]+1)throw R;const q=l(d,h([j[0],j[1],j[0],j[3]]),p?1:0);return q<0?E(A):pk(j,q+1,u)},
INDEX:a=>{const j=a[0].g;if(!j)throw V;let u=gi(a[1]),p=a.length===3?gi(a[2]):1;if(a.length!==3&&j[1]===j[3]&&j[2]>j[0])p=u,u=1;return pk(j,u,p)},
MATCH:a=>{const d=a[0]();if(d===null)throw A;const j=a[1].g;if(!j)throw V;let u=Math.sign(a.length===3?gi(a[2]):1);if(j[1]!==j[3]&&j[0]!==j[2])throw A;const q=l(d,h(j),u);return q<0?E(A):q+1},
CONCAT:a=>{let s='';for(const x of a)for(const w2 of x.g?h(x.g):[x()]){const p=J(w2);if(X(p))throw p;s+=p}return s},
LEFT:a=>y(a,1),
RIGHT:a=>y(a,0),
LEN:a=>J(a[0]()).length,
DATE:a=>{const[o,m2,d]=a.map(x=>gi(x));if(o<1900||o>9999)throw U;const s=Date.UTC(o,m2-1,d)/864e5+25569;return s!==s||s<61||s>2958465?E(U):s},
YEAR:a=>x(a,0),
MONTH:a=>x(a,1),
DAY:a=>x(a,2),
};
const B=(o,a,w2)=>{
if(o==='&')return J(a)+J(w2);
if('=<>'.includes(o[0])){const j=c(a,w2);return j===0?o.includes('='):j<0?o.includes('<'):o.includes('>')}
const x=n(a),y=n(w2);
if(o==='^'){if(x===0&&y<=0)throw y?D:U;return z(x**y)}
if(o==='/')return y===0?E(D):z(x/y);
return z(o==='+'?x+y:o==='-'?x-y:x*y);
};
function P(s){
const t=[],G2=[];
let i=0,m;
while(i<s.length){
if(!s.slice(i).trim())break;
T.lastIndex=i;
m=T.exec(s);
if(!m)throw 0;
i=T.lastIndex;
t.push(m[1]?['v',+m[1]]:m[2]?['v',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);
}
let j=0;
const o=w2=>t[j]?.[0]==='o'&&w2.includes(t[j][1]);
const O=[['=','<>','<','>','<=','>='],'&','+-','*/','^'];
const E2=k=>{let a=k===4?C():E2(k+1);while(o(O[k])){const q=t[j++][1],l2=a,r2=k===4?C():E2(k+1);a=()=>B(q,l2(),r2())}return a};
const C=()=>{let a=u();while(o('%')){j++;const a2=a;a=()=>n(a2())/100}return a};
const u=()=>{if(o('-')){j++;const a2=u();return()=>0-n(a2())}if(o('+')){j++;return u()}return r()};
const r=()=>{const x=t[j++];if(!x)throw 0;if(x[0]==='v')return()=>x[1];if(x[0]==='r'){const[q,z]=x[1].split(':');const[a,b]=rp(q);if(!z){G2.push([a,b,a,b]);return()=>v(a,b)}const[c,d]=rp(z),g=[Math.min(a,c),Math.min(b,d),Math.max(a,c),Math.max(b,d)];G2.push(g);return Object.assign(()=>E(V),{g})}if(x[0]==='w'){if(o('(')){j++;const a=[];if(!o(')'))do{a.push(E2(0))}while(o(',')&&j++);if(!o(')'))throw 0;j++;const w2=H[x[1]];if(!w2)return()=>E(N);const ac=AC[x[1]];if(ac&&(a.length<(ac/10|0)||a.length>ac%10))return()=>E(V);return()=>w2(a)}return()=>x[1]==='TRUE'?true:x[1]==='FALSE'?false:E(N)}if(x[1]==='('){const e=E2(0);if(!o(')'))throw 0;j++;return e}throw 0};
const e=E2(0);
if(t[j]!==undefined)throw 0;
return[e,G2];
}
for(const l of t.split('\n')){
if(!l)continue;
const[w2,s]=l.split('\t');
const[c,r]=rp(w2);
const x={c,r,t:w2};
if(s[0]==='='){x.a=P(s.slice(1));F.push(x)}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
K[x.r*32+x.c]=x;
}
for(const x of F)x.d=new Set(F.filter(y=>x.a[1].some(q=>y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3])));
for(const x of F){
const s=[x],k=[...x.d];
while(k.length){const w2=k.pop();if(w2===x){x.z=1;break}if(!s.includes(w2)){s.push(w2);k.push(...w2.d)}}
}
return F.map(x=>x.t+'\t'+F2(Q(()=>v(x.c,x.r)))+'\n').join('');
}
for(const i of fs.readdirSync(I)){const d=O+'/'+i;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',S(fs.readFileSync(I+'/'+i+'/workbook.txt','utf8')))}
