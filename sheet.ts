const E=e=>({e}),Z=v=>(typeof v)[0],R=v=>v!=null&&Z(v)=='o',A=Array.isArray,F=isFinite,Q=/^[+-]?(\d+(\.\d+)?|\.\d+)(e[+-]?\d+)?%?$/i,[V,G,J,U,W,X,Y]='#VALUE! #N/A #NUM! #REF! #DIV/0! #NAME? #CIRC!'.split(' ').map(E),{min:mn,max:mx}=Math,RC=(c,r)=>String.fromCharCode(64+c)+r,H=v=>{if(R(v))throw v;return v},
N=v=>{H(v);if(Z(v)=='n')return v;if(Z(v)=='b')return v?1:0;if(v==null)return 0;let s;if(!Q.test(s=v.trim()))throw V;let n=+s.replace('%','')/(s.at(-1)=='%'?100:1);if(!F(n))throw J;return n},
T=v=>{H(v);return Z(v)=='s'?v:v==null?'':Z(v)=='b'?v?'TRUE':'FALSE':''+Number(v.toPrecision(15))},
B=v=>{H(v);if(Z(v)=='b')return v;if(Z(v)=='n')return v!==0;if(v==null)return false;let s=v.toUpperCase();if(s=='TRUE')return true;if(s=='FALSE')return false;throw V},
I=v=>Math.trunc(N(v)),C=(a,b)=>{if(a==null&&b==null)return 0;if(a==null)a=Z(b)=='n'?0:Z(b)=='s'?'':false;if(b==null)b=Z(a)=='n'?0:Z(a)=='s'?'':false;let x='nsb'.indexOf(Z(a)),y='nsb'.indexOf(Z(b));if(x!=y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0},
L=(vs,t,ty)=>{let f=-1;for(let[i,v]of vs.entries()){if(v==null||R(v)||Z(v)!=Z(t))continue;let c=C(v,t);if(ty==0){if(c==0)return i}else if(ty>0){if(c>0)break;f=i}else{if(c<0)break;f=i}}return f},
K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([\w.]+)|(<>|<=|>=|.))/y,
P=s=>{let t=[],m,i=0;K.lastIndex=0;while(m=K.exec(s))t.push(m);let o=()=>t[i]?.[5],lv=(n,p)=>()=>{let a=n();while(p.includes(o())){let x=o();i++;a=['b',x,a,n()]}return a},
pr=()=>{let x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){let p=x[3].replaceAll('$','').split(':').map(z=>[z.charCodeAt(0)-64,+z.slice(1)]),[a,b=a]=p;return['r',mn(a[0],b[0]),mn(a[1],b[1]),mx(a[0],b[0]),mx(a[1],b[1]),p.length>1]}if(x[4]){if(o()!='(')return['l',x[4]=='TRUE'?true:x[4]=='FALSE'?false:X];i++;let a=[];if(o()!=')'){a.push(cm());while(o()==','){i++;a.push(cm())}}i++;return['f',x[4].toUpperCase(),a]}let e=cm();i++;return e},
sg=()=>o()=='-'||o()=='+'?['u',t[i++][5],sg()]:pr(),pc=()=>{let a=sg();while(o()=='%'){i++;a=['u','%',a]}return a},
cm=lv(lv(lv(lv(lv(pc,'^'),'*/'),'+-'),'&'),'= <> < > <= >='.split(' '));return cm()};
export let solve=s=>{let cs=new Map,fs=[];
for(let l of s.split('\n')){if(!l)continue;let[q,c]=l.split('\t');if(c[0]=='='){cs.set(q,P(c.slice(1)));fs.push(q)}else cs.set(q,c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c)}
let dp=new Map,ci=new Set,cl=(n,o)=>{let k=n[0];if(k=='r'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){let q=RC(c,r);if(A(cs.get(q)))o.add(q)}}else if(k=='f')n[2].forEach(a=>cl(a,o));else if(k!='l'){cl(n[2],o);if(k=='b')cl(n[3],o)}};
for(let q of fs){let o=new Set;cl(cs.get(q),o);dp.set(q,o)}
for(let q of fs){let sn=new Set,st=[...dp.get(q)];while(st.length){let x=st.pop();if(x==q){ci.add(q);break}if(!sn.has(x)){sn.add(x);st.push(...dp.get(x))}}}
let mm=new Map,br=q=>{let c=cs.get(q);if(c==null)return null;if(!A(c))return c;if(ci.has(q))return Y;if(!mm.has(q)){try{mm.set(q,e(c))}catch(e){if(!R(e))throw e;mm.set(q,e)}}return mm.get(q)},
cv=(c,r)=>br(RC(c,r)),rv=n=>{let o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(cv(c,r));return o},
e=n=>{let k=n[0];if(k=='l')return n[1];if(k=='r'){if(n[5])throw V;return cv(n[1],n[2])}if(k=='u'){if(n[1]=='+')return e(n[2]);let x=N(e(n[2]));return n[1]=='-'?-x+0:x/100}if(k=='f')return call(n[1],n[2]);let o=n[1];
if(o=='&')return T(e(n[2]))+T(e(n[3]));
if('+-*/^'.includes(o)){let a=N(e(n[2])),b=N(e(n[3]));if(o=='/'&&b==0)throw W;if(o=='^'&&a==0){if(b==0)throw J;if(b<0)throw W;return 0}let v=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?a/b:Math.pow(a,b);if(!F(v))throw J;return v}
let c=C(H(e(n[2])),H(e(n[3])));return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0},
agg=(f,a)=>{let s=0,b=0,x=null,t='',tk=y=>{s+=y;b++;x=x==null?y:f==2?mn(x,y):mx(x,y)};
for(let g of a){if(g[0]=='r'){for(let v of rv(g)){if(f==4){if(Z(v)=='n')b++}else if(f==5)t+=T(v);else if(R(v))throw v;else if(Z(v)=='n')tk(v)}}
else if(f==4){let v;try{v=e(g)}catch(e){continue}if('nb'.includes(Z(v))||Z(v)=='s'&&Q.test(v.trim()))b++}
else if(f==5)t+=T(e(g));else tk(N(e(g)))}
if(f==4)return b;if(f==5)return t;if(f==2||f==3)return x==null?0:x;if(!F(s))throw J;if(f==0)return s;if(b==0)throw W;return s/b},
FN='SUM AVERAGE MIN MAX COUNT CONCAT IF VLOOKUP MATCH INDEX LEFT RIGHT LEN DATE YEAR MONTH DAY'.split(' '),
call=(n,a)=>{let f=FN.indexOf(n),l=a.length;if(f<0)throw X;if(l<'11111123221113111'[f]||f>5&&l>'34332213111'[f-6])throw V;if(f<6)return agg(f,a);
if(f==6){let c=B(e(a[0]));return c?e(a[1]):a[2]?e(a[2]):false}
if(f<9){let g=H(e(a[0]));if(g==null)throw G;let t=a[1];if(t[0]!='r')throw V;let w=t[3]-t[1]+1;
if(f==8){let y=a[2]?I(e(a[2])):1;if(t[4]>t[2]&&w>1)throw G;let z=L(rv(t),g,Math.sign(y));if(z<0)throw G;return z+1}
let c=I(e(a[2])),p=a[3]?B(e(a[3])):true;if(c<1)throw V;if(c>w)throw U;let z=L(rv([0,t[1],t[2],t[1],t[4]]),g,p?1:0);if(z<0)throw G;return cv(t[1]+c-1,t[2]+z)}
if(f==9){let t=a[0];if(t[0]!='r')throw V;let i=I(e(a[1])),r,c,h=t[4]-t[2]+1,w=t[3]-t[1]+1;if(a[2]){r=i;c=I(e(a[2]))}else if(h==1&&w>1){r=1;c=i}else{r=i;c=1}if(r<1||c<1)throw V;if(r>h||c>w)throw U;return cv(t[1]+c-1,t[2]+r-1)}
if(f<13){let t=T(e(a[0]));if(f==12)return t.length;let n=a[1]?I(e(a[1])):1;if(n<0)throw V;return f==10?t.slice(0,n):n==0?'':t.slice(-n)}
if(f==13){let p=a.map(a=>I(e(a)));if(p[0]<1900||p[0]>9999)throw J;let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;if(s<61||s>2958465)throw J;return s}
let s=Math.floor(N(e(a[0])));if(s<61||s>2958465)throw J;let d=new Date((s-25569)*864e5);return f==14?d.getUTCFullYear():f==15?d.getUTCMonth()+1:d.getUTCDate()};
return fs.map(q=>{let v=br(q),sh=v==null?'0':R(v)?v.e:Z(v)=='s'?JSON.stringify(v):Z(v)=='b'?v?'TRUE':'FALSE':F(v)?''+v:J.e;return q+'\t'+sh+'\n'}).join('')};
