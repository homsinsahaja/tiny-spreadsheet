import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[D,V,R,N,A,U,C]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(x=>({e:x}));
const $=v=>v?.e;
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function P(s){const t=[...s.matchAll(TR)];let i=0;const o=v=>t[i]?.[5]==v;
const B=(n,w)=>()=>{let a=n();while(w.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const f=()=>{const x=t[i++];if(!x)throw 0;
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const g=v=>[v.charCodeAt(0)-64,+v.slice(1)],y=x[3].replaceAll('$','').split(':'),h=g(y[0]),k=y[1]&&g(y[1]);return k?['g',Math.min(h[0],k[0]),Math.min(h[1],k[1]),Math.max(h[0],k[0]),Math.max(h[1],k[1])]:['r',h[0],h[1]]}
if(x[4]){const w=x[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')')){a.push(j());while(o(',')){i++;a.push(j())}}if(!o(')'))throw 0;i++;return['f',w,a]}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['n',w]}
if(x[5]!='(')throw 0;const z=j();if(!o(')'))throw 0;i++;return z};
const u=()=>o('-')||o('+')?['u',t[i++][5],u()]:f();
const p=()=>{let a=u();while(o('%')){i++;a=['p',a]}return a};
const y=B(p,['^']),w=B(y,['*','/']),v=B(w,['+','-']),k=B(v,['&']),j=B(k,['=','<>','<','>','<=','>=']);
return j()}
function W(s){
const at=new Map(),F=[];
for(const l of s.split('\n')){if(!l)continue;const[f,v]=l.split('\t'),x={f,c:f.charCodeAt(0)-64,w:+f.slice(1)};
if(v[0]=='=')x.a=P(v.slice(1)),F.push(x);else x.v=v[0]=="'"?v.slice(1):v=='TRUE'||v=='FALSE'?v=='TRUE':/^-?\d+(\.\d+)?$/.test(v)?+v:v;
at.set(x.w*32+x.c,x)}
for(const f of F){const o=new Set();(function n(z){const k=z[0];if(k=='r'){const g=at.get(z[2]*32+z[1]);if(g&&g.a)o.add(g)}else if(k=='g'){for(const g of F)if(g.c>=z[1]&&g.c<=z[3]&&g.w>=z[2]&&g.w<=z[4])o.add(g)}else if(k=='f')z[2].forEach(n);else if(k=='b'){n(z[2]);n(z[3])}else if(k=='u'||k=='p')n(z[k=='p'?1:2])})(f.a);f.d=o}
const ci=new Set();
for(const f of F){const s=new Set();(function n(x){for(const d of x.d)if(!s.has(d)){s.add(d);n(d)}})(f);if(s.has(f))ci.add(f)}
const cv=(c,w)=>{const x=at.get(w*32+c);if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return C;x.v??=ev(x.a)??0;return x.v};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const nn=v=>typeof v=='number',ns=v=>typeof v=='string',nb=v=>typeof v=='boolean';
const tn=v=>{if(nn(v))return v;if(v===null)return 0;if($(v))return v;if(nb(v))return v?1:0;const m=NR.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:V};
const nt=n=>n===0?'0':''+(+n.toPrecision(15));
const tt=v=>ns(v)?v:v==null?'':$(v)?v:nb(v)?v?'TRUE':'FALSE':nt(v);
const tb=v=>{if(nb(v)||$(v))return v;if(v===null)return false;if(nn(v))return v!==0;const u=v.toUpperCase();return u=='TRUE'||u=='FALSE'?u=='TRUE':V};
const rk=v=>nn(v)?0:ns(v)?1:2;
const K=(a,b)=>{a===null&&(a=nn(b)?0:ns(b)?'':false);b===null&&(b=nn(a)?0:ns(a)?'':false);
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const cl=q=>{const o=[];for(let w=q[2],c;w<=q[4];w++)for(c=q[1];c<=q[3];c++)o.push(cv(c,w));return o};
const nu=a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q?cl(q):[tn(ev(n))]){if($(v))return v;if(nn(v))o.push(v)}}return o};
const wh=v=>$(v)?v:Math.trunc(v);
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||$(x)||rk(x)!==rk(v))continue;const o=K(x,v);if(!t){if(!o)return k}else if(o*t<=0)f=k;else break}return f};
const G=x=>isFinite(x)?x:U;
const ct=(a,l,h)=>a.length>=l&&a.length<=h;
const Y=(a,i)=>wh(tn(ev(a[i])));
const S=(a,f)=>{const x=nu(a);return $(x)?x:f(x)};
const sd=(a,l)=>{if(!ct(a,1,2))return V;const t=tt(ev(a[0]));if($(t))return t;const n=a.length==2?Y(a,1):1;if($(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(!ct(a,1,1))return V;let n=tn(ev(a[0]));if($(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const H={
SUM:a=>S(a,x=>G(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>S(a,x=>x.length?G(x.reduce((s,y)=>s+y,0)/x.length):D),
MIN:a=>S(a,x=>x.length?Math.min(...x):0),
MAX:a=>S(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cl(q))n+=nn(v);continue}const v=ev(x);n+=nn(v)||nb(v)||ns(v)&&NR.test(v)}return n},
IF:a=>{if(!ct(a,2,3))return V;const c=tb(ev(a[0]));if($(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(!ct(a,3,4))return V;const v=ev(a[0]);if($(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const c=Y(a,2);if($(c))return c;const p=a.length==4?tb(ev(a[3])):true;if($(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;const k=lk(v,cl([0,q[1],q[2],q[1],q[4]]),p?1:0);return k<0?A:cv(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!ct(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=Y(a,1);if($(r))return r;let c=1;if(a.length==3){c=Y(a,2);if($(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return cv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!ct(a,2,3))return V;const v=ev(a[0]);if($(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length==3){t=Y(a,2);if($(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=lk(v,cl(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cl(q):[ev(x)]){const t=tt(v);if($(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!ct(a,1,1))return V;const t=tt(ev(a[0]));return $(t)?t:t.length},
DATE:a=>{if(!ct(a,3,3))return V;const y=Y(a,0),m=Y(a,1),d=Y(a,2);if($(y))return y;if($(m))return m;if($(d))return d;if(y<1900||y>9999)return U;const o=y*12+m-1,g=Math.floor(o/12),D2=new Date(0);D2.setUTCFullYear(g,o-g*12,1);const s=D2/864e5+25569+d-1;return s>=61&&s<=2958465?s:U},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function Z(p,a,b){
if(p=='&'){const s=tt(a);if($(s))return s;const t=tt(b);return $(t)?t:s+t}
if('+-*/^'.includes(p)){const x=tn(a);if($(x))return x;const y=tn(b);if($(y))return y;if(p=='+')return G(x+y);if(p=='-')return G(x-y);if(p=='*')return G(x*y);if(p=='/')return y==0?D:G(x/y);if(x==0&&y==0)return U;if(x==0&&y<0)return D;const w=Math.pow(x,y);return w!==w?U:G(w)}
if($(a))return a;if($(b))return b;const o=K(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[p]}
function ev(n){switch(n[0]){
case'l':return n[1];
case'r':return cv(n[1],n[2]);
case'g':return V;
case'n':return N;
case'u':{if(n[1]=='+')return ev(n[2]);const x=tn(ev(n[2]));return $(x)?x:-x||0}
case'p':{const x=tn(ev(n[1]));return $(x)?x:x/100}
case'f':{const f=H[n[1]];return f?f(n[2]):N}
default:return Z(n[1],ev(n[2]),ev(n[3]))}}
const fm=v=>$(v)?v.e:nb(v)?v?'TRUE':'FALSE':ns(v)?JSON.stringify(v):''+(v||0);
return F.map(x=>x.f+'\t'+fm(cv(x.c,x.w))+'\n').join('')}
for(const id of fs.readdirSync(I)){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt')+''))}
