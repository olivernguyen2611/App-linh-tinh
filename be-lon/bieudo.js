/* Biểu đồ: tính ra danh sách nét vẽ, rồi vẽ bằng SVG (màn hình) hoặc canvas (PDF, ảnh). */
const SO=(x,n=1)=>x==null?'–':x.toFixed(n).replace('.',',');
const DAU=z=>z==null?'–':(z>0?'+':z<0?'−':'')+SO(Math.abs(z),2);
const TRUC={nang:{t:'Cân nặng theo tuổi',dv:'kg',x:'tuổi (tháng)'},dai:{t:'Chiều dài, chiều cao theo tuổi',dv:'cm',x:'tuổi (tháng)'},nd:{t:'Cân nặng theo chiều dài',dv:'kg',x:'chiều dài (cm)'},dau:{t:'Vòng đầu theo tuổi',dv:'cm',x:'tuổi (tháng)'}};
const MAUSANG={nen:'#fff',ke:'#e3eaee',chu:'#486174',dam:'#1f3a4d',s0:'#2f8a62',s1:'#8aa0ae',s2:'#d07a1e',s3:'#c8473a',vung:'#e9f6ee',bé:'#3b5bdb'};
const MAUTOI={nen:'#1e2d3d',ke:'#31455a',chu:'#a9bccb',dam:'#eaf2f8',s0:'#6fd3a2',s1:'#7d93a5',s2:'#f0a95a',s3:'#ff8d7f',vung:'#22403a',bé:'#9db4ff'};
/* o: {c, W, H, den (tháng), chon (id), co (cỡ chữ), m (bảng màu)} */
function bieuDo(be,o){
  const{c,W,H}=o,m=o.m||MAUSANG,co=o.co||12,g=be.gioi=='trai'?1:2,N=[],diem=[];
  const ds=be.do.map(d=>({d,k:T.cham(be,d)})).filter(e=>!e.k.lyDo);
  let bang,x0,x1,cx,buoc;
  if(c=='nd'){
    const cuoi=ds.filter(e=>e.d.nang&&e.k.dai).pop(),cao=cuoi&&cuoi.k.tuoi.dung>=731;bang=cao?'nc':'nd';
    for(const e of ds)if(e.d.nang&&e.k.dai&&(e.k.tuoi.dung>=731)==!!cao)diem.push({x:e.k.dai,y:e.d.nang,e});
    const xs=diem.map(p=>p.x),a=cao?65:45,b=cao?120:110;
    x0=Math.max(a,Math.floor((Math.min(...xs,cao?84:50)-3)/5)*5);x1=Math.min(b,Math.max(x0+20,Math.ceil((Math.max(...xs,cao?95:65)+4)/5)*5));cx=v=>Math.round(v*10);buoc=x1-x0>35?10:5;
  }else{
    bang=c;const kh={nang:'nang',dai:'dai',dau:'dau'}[c];
    for(const e of ds){const y=c=='dai'?e.k.dai:e.d[kh];if(y)diem.push({x:e.k.tuoi.dung/30.4375,y,e})}
    x0=0;x1=o.den||12;cx=v=>Math.min(1826,Math.round(v*30.4375));buoc=x1<=6?1:x1<=12?2:x1<=24?3:12;
  }
  const trong=diem.filter(p=>p.x>=x0-.01&&p.x<=x1+.01);
  const duong=n=>{const r=[];for(let i=0;i<=60;i++){const x=x0+(x1-x0)*i/60,p=T.lms(bang,g,cx(x));if(p)r.push([x,T.sd(p,n)])}return r};
  const L=[-3,-2,-1,0,1,2,3].map(n=>[n,duong(n)]);
  let y0=Math.min(...L[0][1].map(p=>p[1]),...trong.map(p=>p.y)),y1=Math.max(...L[6][1].map(p=>p[1]),...trong.map(p=>p.y));
  const sp=y1-y0,by=[.5,1,2,5,10,20].find(s=>sp/s<=(H<220?5:8))||20;y0=Math.floor((y0-sp*.02)/by)*by;y1=Math.ceil((y1+sp*.02)/by)*by;
  const l=co*2.5,r=co*2.3,t=co*1.9,b=co*2.9,X=v=>l+(v-x0)/(x1-x0)*(W-l-r),Y=v=>H-b-(v-y0)/(y1-y0)*(H-t-b);
  N.push({k:'da',p:[...L[1][1],...L[5][1].slice().reverse()].map(p=>[X(p[0]),Y(p[1])]),f:m.vung});
  for(let v=y0;v<=y1+1e-9;v+=by){N.push({k:'l',p:[[l,Y(v)],[W-r,Y(v)]],m:m.ke,d:1});N.push({k:'t',x:l-co*.45,y:Y(v)+co*.35,s:SO(v,by<1?1:0),m:m.chu,c:co,a:'end'})}
  for(let v=x0;v<=x1+1e-9;v+=buoc){N.push({k:'l',p:[[X(v),t],[X(v),H-b]],m:m.ke,d:1});N.push({k:'t',x:X(v),y:H-b+co*1.25,s:String(v),m:m.chu,c:co,a:'middle'})}
  N.push({k:'t',x:l-co*.45,y:co,s:TRUC[c].dv,m:m.chu,c:co,a:'end'});
  N.push({k:'t',x:W-r,y:H-co*.35,s:c=='nd'&&bang=='nc'?'chiều cao (cm)':TRUC[c].x+(ds.some(e=>e.k.tuoi.loai=='hc')&&c!='nd'?', hiệu chỉnh':''),m:m.chu,c:co,a:'end'});
  for(const[n,p]of L){const a=Math.abs(n),e=p[p.length-1];
    /* in đen trắng vẫn phân biệt được nhờ kiểu nét và nhãn số */
    N.push({k:'l',p:p.map(q=>[X(q[0]),Y(q[1])]),m:m['s'+a],d:a?1.4:2.2,n:[[],[1.5,3.5],[7,4],[]][a]});
    N.push({k:'t',x:W-r+co*.35,y:Y(e[1])+co*.35,s:n>0?'+'+n:n<0?'−'+a:'0',m:m['s'+a],c:co,b:1})}
  if(trong.length>1)N.push({k:'l',p:trong.map(p=>[X(p.x),Y(p.y)]),m:m.bé,d:2.6,n:[]});
  for(const p of trong)N.push({k:'c',x:X(p.x),y:Y(p.y),r:p.e.d.id==o.chon?6.5:4.2,f:m.bé,v:m.nen,id:p.e.d.id,nhan:`${T.ngayVN(p.e.d.ngay)}: ${SO(p.y,c=='nang'||c=='nd'?2:1)} ${TRUC[c].dv}`});
  return{N,W,H,so:trong.length,an:diem.length-trong.length};
}
const X_=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function veSVG(b,nhan){const f=v=>v.toFixed(1);
  return`<svg viewBox="0 0 ${b.W} ${b.H}" role="group" aria-label="${X_(nhan)}">`+b.N.map(e=>e.k=='l'?`<path d="M${e.p.map(p=>f(p[0])+' '+f(p[1])).join('L')}" fill="none" stroke="${e.m}" stroke-width="${e.d}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${(e.n||[]).join(' ')||'none'}"/>`
  :e.k=='da'?`<path d="M${e.p.map(p=>f(p[0])+' '+f(p[1])).join('L')}Z" fill="${e.f}"/>`
  :e.k=='t'?`<text x="${f(e.x)}" y="${f(e.y)}" fill="${e.m}" font-size="${e.c}" text-anchor="${e.a||'start'}"${e.b?' font-weight="600"':''}>${X_(e.s)}</text>`
  :`<g data-a="chon" data-x="${X_(e.id)}" role="button" tabindex="0" aria-label="${X_(e.nhan)}"><circle cx="${f(e.x)}" cy="${f(e.y)}" r="18" fill="transparent"/><circle cx="${f(e.x)}" cy="${f(e.y)}" r="${e.r}" fill="${e.f}" stroke="${e.v}" stroke-width="2"/></g>`).join('')+'</svg>'}
function veCanvas(c,b,x,y){c.save();c.translate(x,y);
  for(const e of b.N){c.beginPath();
    if(e.k=='l'||e.k=='da'){e.p.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));if(e.k=='da'){c.fillStyle=e.f;c.fill()}else{c.setLineDash(e.n||[]);c.lineJoin=c.lineCap='round';c.strokeStyle=e.m;c.lineWidth=e.d;c.stroke();c.setLineDash([])}}
    else if(e.k=='t'){c.fillStyle=e.m;c.font=`${e.b?600:400} ${e.c}px BeVN,sans-serif`;c.textAlign={end:'right',middle:'center'}[e.a]||'left';c.fillText(e.s,e.x,e.y)}
    else{c.arc(e.x,e.y,e.r,0,7);c.fillStyle=e.f;c.fill();c.lineWidth=2;c.strokeStyle=e.v;c.stroke()}}
  c.restore()}
/* ---- Tờ đưa bác sĩ: mỗi trang A4 là một canvas, chữ vẽ bằng phông có đủ dấu ---- */
async function toBacSi(be,ngay){
  await Promise.all(['400 16px BeVN','600 16px BeVN','700 16px Baloo'].map(f=>document.fonts.load(f,'Bé ắ ộ ữ 12')));
  const W=794,H=1123,K=2,L=44,R=W-44,trang=[];let c,y;
  const moi=()=>{const v=document.createElement('canvas');v.width=W*K;v.height=H*K;c=v.getContext('2d');c.scale(K,K);c.fillStyle='#fff';c.fillRect(0,0,W,H);trang.push(v);y=48};
  const chu=(s,x,yy,{b,co=13,m='#1f2d38',a='left'}={})=>{c.font=`${b?600:400} ${co}px BeVN,sans-serif`;c.fillStyle=m;c.textAlign=a;c.fillText(s,x,yy)};
  const gay=(s,rong,co,b)=>{c.font=`${b?600:400} ${co}px BeVN,sans-serif`;const r=[];for(const p of String(s).split('\n')){let h='';for(let w of p.split(/\s+/)){while(c.measureText(w).width>rong){let i=w.length;while(i>1&&c.measureText(w.slice(0,i)).width>rong)i--;if(h){r.push(h);h=''}r.push(w.slice(0,i));w=w.slice(i)}const u=h?h+' '+w:w;if(h&&c.measureText(u).width>rong){r.push(h);h=w}else h=u}r.push(h)}return r};
  const can=h=>{if(y+h>H-62)moi()};
  const doan=(s,o={})=>{for(const d of gay(s,R-L-(o.x||0),o.co||13,o.b)){can(18);chu(d,L+(o.x||0),y,o);y+=(o.co||13)*1.45}};
  const muc=s=>{can(54);y+=12;chu(s,L,y,{b:1,co:15});y+=7;c.fillStyle='#9fb0bb';c.fillRect(L,y,R-L,1);y+=19};
  const bang=(cot,hang)=>{const dau=()=>{c.fillStyle='#eef3f5';c.fillRect(L,y-14,R-L,21);cot.forEach(k=>chu(k[0],L+k[1],y,{b:1,co:11}));y+=21};can(44);dau();
    for(const h of hang){const o=h.map((s,i)=>gay(s,(cot[i+1]?cot[i+1][1]:R-L)-cot[i][1]-6,11.5)),n=Math.max(...o.map(q=>q.length));if(y+n*15>H-62){moi();dau()}o.forEach((q,i)=>q.forEach((s,j)=>chu(s,L+cot[i][1],y+j*15,{co:11.5})));y+=n*15+3;c.fillStyle='#dfe6ea';c.fillRect(L,y-12,R-L,1);y+=5}y+=4};
  const B=baoCao(be,ngay);moi();
  chu('Theo dõi tăng trưởng của bé',L,y,{b:1,co:20});chu('Ngày in: '+T.ngayVN(ngay),R,y,{co:12,a:'right'});y+=27;
  for(const[a,b]of B.than){can(20);chu(a,L,y,{co:12.5,m:'#4d606c'});const d=gay(b,R-L-180,12.5,1);d.forEach((s,i)=>chu(s,L+180,y+i*18,{b:1,co:12.5}));y+=d.length*18+2}
  muc('Lần đo gần nhất'+(B.moi?' ('+T.ngayVN(B.moi.ngay)+')':''));
  if(B.bang.length)bang([['Chỉ số',0],['Số đo',200],['Z-score',300],['So với lần trước',380],['Phân loại WHO',520]],B.bang);else doan('Chưa có số đo.');
  for(const s of B.luuY)doan('• '+s,{co:12});
  if(B.hoi){muc('Điều gia đình muốn hỏi');doan(B.hoi)}
  for(const[a,b]of B.them){muc(a);b.forEach(s=>doan(s,{co:12.5}))}
  muc('Toàn bộ số đo');
  bang([['Ngày',0],['Tuổi',78],['Nặng (kg)',176],['Dài (cm)',242],['Đầu (cm)',340],['Z: nặng / dài / đầu / nặng-dài',402],['Nơi đo, ghi chú',588]],B.hang);
  moi();chu('Biểu đồ theo chuẩn WHO 2006, '+(be.gioi=='trai'?'bé trai':'bé gái'),L,y,{b:1,co:15});y+=16;
  const w=346,h=440;['nang','dai','nd','dau'].forEach((k,i)=>{const x=L+(i%2)*(w+14),yy=y+Math.floor(i/2)*(h+42);chu(TRUC[k].t,x,yy+14,{b:1,co:12.5});veCanvas(c,bieuDo(be,{c:k,W:w,H:h,den:B.den,co:10.5}),x,yy+20)});
  chu('Đường 0 là trung vị; ±1, ±2, ±3 là độ lệch chuẩn (SD).',L,y+2*(h+42)+18,{co:11,m:'#4d606c'});
  trang.forEach((v,i)=>{c=v.getContext('2d');gay(B.chan,R-L-50,9.5).forEach((s,j)=>chu(s,L,H-38+j*13,{co:9.5,m:'#4d606c'}));chu(`${i+1}/${trang.length}`,R,H-38,{co:10,a:'right',m:'#4d606c'})});
  return trang}
const anh=(v,loai,q)=>new Promise((k,l)=>v.toBlob(b=>b?k(b):l(Error('Không tạo được ảnh')),loai,q));
/* PDF tối giản: mỗi trang một ảnh JPEG */
async function taoPDF(trang){
  const e=new TextEncoder(),ph=[],vt=[];let n=0;const ghi=x=>{const u=typeof x=='string'?e.encode(x):x;ph.push(u);n+=u.length};
  const vat=(i,f)=>{vt[i]=n;ghi(i+' 0 obj\n');f();ghi('\nendobj\n')};
  ghi('%PDF-1.4\n');ghi(new Uint8Array([37,226,227,207,211,10]));
  vat(1,()=>ghi('<</Type/Catalog/Pages 2 0 R/Lang(vi)>>'));
  vat(2,()=>ghi(`<</Type/Pages/Count ${trang.length}/Kids[${trang.map((_,i)=>3+i*3+' 0 R').join(' ')}]>>`));
  for(let i=0;i<trang.length;i++){const a=3+i*3,v=trang[i],j=new Uint8Array(await(await anh(v,'image/jpeg',.9)).arrayBuffer()),s='q 595.28 0 0 841.89 0 0 cm /I Do Q';
    vat(a,()=>ghi(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</I ${a+1} 0 R>>>>/Contents ${a+2} 0 R>>`));
    vat(a+1,()=>{ghi(`<</Type/XObject/Subtype/Image/Width ${v.width}/Height ${v.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n`);ghi(j);ghi('\nendstream')});
    vat(a+2,()=>ghi(`<</Length ${s.length}>>stream\n${s}\nendstream`))}
  const x=n;ghi(`xref\n0 ${vt.length}\n0000000000 65535 f \n`+vt.slice(1).map(v=>String(v).padStart(10,'0')+' 00000 n \n').join('')+`trailer<</Size ${vt.length}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
  return new Blob(ph,{type:'application/pdf'})}
async function taoAnh(trang){const v=document.createElement('canvas'),K=.7;v.width=trang[0].width*K;v.height=trang.reduce((s,t)=>s+t.height*K,0);const c=v.getContext('2d');let y=0;for(const t of trang){c.drawImage(t,0,y,v.width,t.height*K);y+=t.height*K}return anh(v,'image/png')}
