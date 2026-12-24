/* Ôn cột sống. Tiến độ chỉ lưu trên máy đang dùng (localStorage 'ocs'). */
const $=(s,r=document)=>r.querySelector(s),app=$('#app'),QM=Object.fromEntries(Q.map(q=>[q.i,q])),NGAY=864e5;
const doc=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v&&typeof v=='object'?v:d}catch{return d}};
const ghi=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}};
/* mỗi câu: b = bậc nhớ, t = ngày ôn lại, s = số lần sai, r = lần cuối đúng (1) hay sai (0), f = đánh dấu */
let TD=doc('ocs',{});
const td=i=>TD[i]||{},luu=()=>ghi('ocs',TD),HEN=[0,1,2,4,8,16];
function cham(i,dung){const x=TD[i]=TD[i]||{b:0,s:0};x.r=dung?1:0;if(dung){x.b=Math.min((x.b||0)+1,5);x.t=Date.now()+HEN[x.b]*NGAY-36e5*4}else{x.b=0;x.s=(x.s||0)+1;x.t=Date.now()}luu()}
const thuoc=q=>td(q.i).r===1,cua=d=>Q.filter(q=>q.d===d);
const canOn=()=>Q.filter(q=>{const x=td(q.i);return x.r===0||(x.r===1&&x.t<=Date.now())}).sort((a,b)=>(td(a.i).r-td(b.i).r)||(td(b.i).s||0)-(td(a.i).s||0));
const E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const B=s=>E(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const BAY=/(ngoại trừ|đâu không phải|không phải|không có chỉ định|không cần thiết)/i;
const hoi=q=>E(q.q).replace(BAY,'<u>$1</u>');
const ten=q=>`Bộ ${q.i[0]=='A'?50:60}, câu ${q.n.join(' và ')}`;
const tron=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const IC={lui:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',sao:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4z"/></svg>'};
let dong=null; /* dọn dẹp khi rời trang (đồng hồ thi, phím tắt) */

/* ---------- cột sống ---------- */
const LOAI=c=>c=='Cùng'?'S':c=='Cụt'?'X':c[0];
const KT={C:[30,27,48,22],D:[37,31,50,26],L:[48,38,56,24],S:[44,46,64,10],X:[17,28,50,0]}; /* rộng, cao, chiều cao hàng, mỏm gai */
function hinhDot(l){const[w,h,,s]=KT[l],a=w/2,b=h/2;
  if(l=='S')return`M${-a} ${-b}Q0 ${-b+2} ${a-4} ${-b+4}L${a-12} ${b-2}Q0 ${b+3} ${-a+20} ${b}Q${-a+4} 0 ${-a} ${-b}Z`;
  if(l=='X')return`M${-a} ${-b}H${a}Q${a-2} ${b-8} ${-a} ${b}Q${-a-5} ${b-2} ${-a} ${-b}Z`;
  const d=l=='D'?11:l=='C'?5:1;
  return`M${-a} ${-b}Q0 ${-b+3} ${a} ${-b}L${a-1} ${-b*.55}h7l3 ${-b*.5} 6 1 1 ${b*.6}q${s*.6} ${d*.35} ${s} ${d}q3 4 -1 ${7}q-${s*.6} -2 -${s+1} ${-d*.25}l-3 ${b*.55} -7 0 -1 ${-b*.5}h-6Q${a-4} ${b*.4} ${a} ${b}Q0 ${b-3} ${-a} ${b}Q${-a+4} 0 ${-a} ${-b}Z`}
function tam(){let y=0;const n=DOT.length;return DOT.map(([c],i)=>{const l=LOAI(c),h=KT[l][2],m=y+h/2;y+=h;
  /* ưỡn cổ, gù ngực, ưỡn thắt lưng, rồi cùng cụt gập ra trước */
  const X=[44,40,37,36,37,40,45,51,57,62,66,68,69,69,67,64,60,56,51,46,42,40,41,46,56,60];return{c,l,h,y:m,x:X[i]}})}
function veCot(ke){const T=tam(),H=T.reduce((a,t)=>a+t.h,0);let s='';
  T.forEach((t,i)=>{const p=T[i-1]||t,n=T[i+1]||t;t.g=-Math.atan2(n.x-p.x,n.y-p.y)*180/Math.PI*.9});
  T.forEach((t,i)=>{const n=T[i+1];if(!n||t.l=='S')return;const w=(KT[t.l][0]+KT[n.l=='S'?'L':n.l][0])/2-4,ya=t.y+KT[t.l][1]/2,yb=n.y-KT[n.l][1]/2;s+=`<rect class="dsx" x="${-w/2}" y="${-(yb-ya+5)/2}" width="${w}" height="${yb-ya+5}" rx="6" transform="translate(${(t.x+n.x)/2} ${(ya+yb)/2}) rotate(${(t.g+n.g)/2})"/>`});
  T.forEach((t,i)=>{const q=cua(t.c),f=q.filter(thuoc).length/q.length,[w,h]=KT[t.l],d=hinhDot(t.l);
   s+=`<g transform="translate(${t.x} ${t.y}) rotate(${t.g})"><path class="dsv" d="${d}"/>${f?`<clipPath id="k${i}"><rect x="-70" y="${f==1?-h:h/2-h*f}" width="160" height="${h*2}"/></clipPath><path class="dsd" clip-path="url(#k${i})" d="${d}"/>`:''}<text class="${f>=.6?'co':''}" y="4" transform="rotate(${-t.g})">${t.l=='S'?'S':t.l=='X'?'':t.c}</text></g>`});
  return`<div class="cs"><svg viewBox="0 0 136 ${H}" preserveAspectRatio="none" aria-hidden="true">${s}</svg><ol>${T.map((t,i)=>{const q=cua(t.c),k=q.filter(thuoc).length;return`<li><a style="--h:${t.h}px" class="${t.c==ke?'ke':''}" href="#/hoc/${i}" aria-label="${t.c}: ${DOT[i][1]}, đã thuộc ${k} trên ${q.length} câu"><b>${DOT[i][1]}</b><span>${k==q.length?'Đã thuộc cả '+k+' câu':k?`Thuộc ${k} trên ${q.length} câu`:q.length+' câu'}</span></a></li>`}).join('')}</ol></div>`}

/* ---------- câu hỏi và lời giải ---------- */
function dapAn(q,chonn){return`<ul class="da">${q.o.map((o,i)=>{const d=i===q.a,s=i===chonn&&!d;return`<li><div class="${d?'dung':s?'sai':''}"><span class="ch">${'ABCD'[i]}</span><span>${E(o)}</span>${d||s?`<span class="kqd">${d?(chonn===i?'Bạn chọn đúng':'Đáp án của đề'):'Bạn chọn'}</span>`:''}${d&&q.w[i]=='Đúng.'?'':`<span class="ly">${B(q.w[i])}</span>`}</div></li>`}).join('')}</ul>`}
function giai(q){const n=el(`<section class="giai"><p class="loi"><span>${B(q.k)}</span></p>${q.l?`<p class="luu"><b>Lưu ý.</b> ${B(q.l)}</p>`:''}<div class="cho"></div>${q.m.length?`<div><h3>Học thêm từ câu này</h3><ul class="mr">${q.m.map(x=>`<li>${B(x)}</li>`).join('')}</ul></div>`:''}${q.t?`<p class="meo">${B(q.t)}</p>`:''}${q.s?`<p class="nguon">Đọc thêm: ${q.s.map(k=>`<a href="${NGUON[k][1]}" target="_blank" rel="noopener">${E(NGUON[k][0])}</a>`).join('')}</p>`:''}</section>`);
  const c=n.querySelector('.cho');if(q.f&&HINH[q.f]){c.append(el(`<h3>${HINH[q.f].ten}</h3>`),HINH[q.f].ve(SAN[q.i]))}else c.remove();return n}
const nutSao=q=>`<button class="sao" type="button" aria-pressed="${!!td(q.i).f}" aria-label="Đánh dấu câu này">${IC.sao}</button>`;
function batSao(r,q){const b=$('.sao',r);b.onclick=()=>{const x=TD[q.i]=TD[q.i]||{b:0,s:0};x.f=x.f?0:1;luu();b.setAttribute('aria-pressed',!!x.f)}}

/* ---------- học ---------- */
function phien(ds,tieude,ve,dot){ /* câu sai được hỏi lại ở cuối cho tới khi đúng */
  let hang=ds.map(q=>q.i),lan1={},vt=0;const goc0=hang.length;let truoc=dot?ds.filter(thuoc).length/ds.length:0;
  document.body.classList.add('dang');
  const hien=()=>{const q=QM[hang[vt]],lai=vt>=goc0;
    app.innerHTML=`<div class="tren"><button class="lui" type="button" aria-label="Thoát">${IC.lui}</button><div class="giua"><b>${E(tieude)}</b><div class="vach" role="img" aria-label="Câu ${vt+1} trên ${hang.length}">${hang.map((i,j)=>`<i class="${j==vt?'n':j<vt?(j<goc0?(lan1[i]?'d':'s'):'d'):''}"></i>`).join('')}</div></div>${nutSao(q)}</div><p class="phu">${ten(q)}${lai?', làm lại':''}</p><h2 class="cau">${hoi(q)}</h2><div class="vung"><ul class="da">${q.o.map((o,i)=>`<li><button type="button" data-i="${i}"><span class="ch">${'ABCD'[i]}</span><span>${E(o)}</span></button></li>`).join('')}</ul></div>`;
    batSao(app,q);$('.lui').onclick=()=>location.hash=ve;scrollTo(0,0);app.focus({preventScroll:true});let xong=false;
    const tra=i=>{if(xong)return;xong=true;const d=i===q.a;if(!(q.i in lan1)){lan1[q.i]=d;cham(q.i,d)}else if(d){const x=TD[q.i];x.r=1;x.b=Math.max(x.b,1);x.t=Date.now()+NGAY/2;luu()}
      if(!d)hang.push(q.i);const v=$('.vung');v.innerHTML=dapAn(q,i);v.append(giai(q));
      $('.vach').lastElementChild&&(app.querySelectorAll('.vach i')[vt].className=d?'d':'s');
      const b=el(`<div class="day"><button class="nut" type="button">${vt+1<hang.length?(vt+1==goc0||(vt+1>goc0)?'Làm lại câu sai':'Câu tiếp'):'Xong'}</button></div>`);app.append(b);b.firstChild.onclick=tiep};
    const tiep=()=>{if(!xong)return;vt++;vt<hang.length?hien():tong()};
    $('.vung').onclick=e=>{const b=e.target.closest('button[data-i]');if(b)tra(+b.dataset.i)};
    phim=e=>{if(e.metaKey||e.ctrlKey||e.altKey||/INPUT|SELECT/.test(e.target.tagName))return;const i='1234'.indexOf(e.key)>=0?'1234'.indexOf(e.key):'abcd'.indexOf(e.key.toLowerCase());if(i>=0&&e.key.length==1)tra(i);else if(e.key=='Enter'&&xong&&e.target.tagName!='BUTTON'&&e.target.tagName!='A'){e.preventDefault();tiep()}}};
  const tong=()=>{phim=null;const dg=ds.filter(q=>lan1[q.i]).length,j=dot?DOT.findIndex(d=>d[0]==dot):-1,kt=keTiep();
    const f=dot?ds.filter(thuoc).length/ds.length:1,l=dot?LOAI(dot):'L',[w,h]=KT[l],p=hinhDot(l);
    document.body.classList.remove('dang');
    app.innerHTML=`<div style="text-align:center;padding:1.2rem 0 .6rem"><svg class="dsv2" width="200" height="150" viewBox="-45 -38 108 76" aria-hidden="true"><path class="dsv" d="${p}"/><clipPath id="kc"><rect class="day2" x="-80" y="${-h/2-9}" width="180" height="${h+18}" style="transform:scaleY(${truoc})"/></clipPath><path class="dsd" clip-path="url(#kc)" d="${p}"/></svg><h1>${dot?`Xong ${dot}`:'Xong lượt ôn'}</h1><p>Đúng ngay lần đầu ${dg} trên ${ds.length} câu.</p></div><div class="viec">${dot&&kt?`<a class="nut" href="#/hoc/${kt[1]}">Học tiếp ${kt[0]}: ${DOT[kt[1]][1]}</a>`:''}<a class="nut nhe" href="#/">Về cột sống</a></div>${dg<ds.length?`<h2 style="margin:1.4rem 0 .2rem">Câu sai lần đầu</h2><div class="ds">${ds.filter(q=>!lan1[q.i]).map(dong1).join('')}</div>`:''}`;
    moDs(app);nav('');scrollTo(0,0);requestAnimationFrame(()=>requestAnimationFrame(()=>{const r=$('.day2');if(r)r.style.transform=`scaleY(${f})`}))};
  hien()}
let phim=null;addEventListener('keydown',e=>phim&&phim(e));
const keTiep=()=>{const i=DOT.findIndex(([c])=>cua(c).some(q=>!thuoc(q)));return i<0?null:[DOT[i][0],i]};

/* ---------- trang chủ ---------- */
function trangChu(){const k=keTiep(),on=canOn(),t=Q.filter(thuoc).length;
  app.innerHTML=`<header class="dau"><h1>Ôn cột sống</h1><span class="so">${t} / ${Q.length} câu thuộc</span></header><div class="viec">${k?`<a class="nut" href="#/hoc/${k[1]}">${t?'Học tiếp':'Bắt đầu'} ${k[0]}: ${DOT[k[1]][1]}</a>`:`<a class="nut" href="#/thi">Thuộc hết rồi, thi thử</a>`}${on.length?`<a class="nut nhe" href="#/on">Ôn lại ${on.length} câu sai hoặc tới hẹn</a>`:''}</div>${t?'':`<p class="phu" style="margin-bottom:.6rem">Mỗi đốt sống là 3–6 câu cùng chủ đề. Trả lời đúng thì đốt được tô đầy.</p>`}${veCot(k&&k[0])}<div class="cuoi phu"><p>Câu hỏi và đáp án lấy từ file NHCH cột sống. Lời giải soạn lại từ bài giảng và y văn, có dẫn nguồn. Chỗ nào đáp án của đề lệch y văn đều có ghi lưu ý. Dùng để ôn thi, không thay hướng dẫn điều trị.</p>${t?'<button type="button" id="xoa">Xóa tiến độ, học lại từ đầu</button>':''}</div>`;
  const x=$('#xoa');if(x)x.onclick=()=>{if(confirm('Xóa toàn bộ tiến độ trên máy này?')){TD={};luu();trangChu()}}}

/* ---------- thi thử ---------- */
let TH=doc('ocs-thi',null);
const luuT=()=>ghi('ocs-thi',TH);
function trangThi(){if(TH&&TH.q&&TH.q.every(i=>QM[i]))return TH.xong?ketQua():lamBai();TH=null;let bo='AB',n='40';
  app.innerHTML=`<h1 style="margin-bottom:1rem">Thi thử</h1><fieldset><legend>Lấy câu từ</legend>${chon([['AB','Cả hai bộ'],['A','Bộ 50 câu'],['B','Bộ 60 câu']],bo,'Lấy câu từ')}</fieldset><fieldset><legend>Số câu</legend>${chon([['10','10'],['20','20'],['40','40'],['0','Tất cả']],n,'Số câu')}</fieldset><label class="tich"><input type="checkbox" id="gio" checked> Tính giờ, 1 phút mỗi câu</label><label class="tich" style="margin-bottom:1rem"><input type="checkbox" id="tr" checked> Trộn thứ tự đáp án để khỏi nhớ theo chữ cái</label><button class="nut" type="button" id="di">Bắt đầu làm bài</button><p class="phu" style="margin-top:.8rem">Nộp bài xong mới hiện đáp án và lời giải. Câu sai tự vào danh sách ôn lại.</p>`;
  const c=app.querySelectorAll('.chon');batChon(c[0],k=>bo=k);batChon(c[1],k=>n=k);
  $('#di').onclick=()=>{let d=tron(Q.filter(q=>bo.includes(q.i[0])));if(+n)d=d.slice(0,+n);TH={q:d.map(q=>q.i),v:d.map(q=>$('#tr').checked&&!q.x?tron([0,1,2,3]):[0,1,2,3]),a:{},n:0,h:$('#gio').checked?Date.now()+d.length*6e4:0,bd:Date.now()};luuT();lamBai()}}
function lamBai(){document.body.classList.add('dang');
  const nop=()=>{TH.xong=Date.now();TH.q.forEach(i=>cham(i,TH.a[i]===QM[i].a));luuT();dong&&dong();dong=null;phim=null;ketQua()};
  const hien=()=>{const i=TH.q[TH.n],q=QM[i],v=TH.v[TH.n],xg=Object.keys(TH.a).length;
    app.innerHTML=`<div class="tren"><button class="lui" type="button" aria-label="Thoát, bài làm được giữ lại">${IC.lui}</button><div class="giua"><b>Câu ${TH.n+1} trên ${TH.q.length}</b></div><span class="dem" role="timer"></span></div><h2 class="cau">${hoi(q)}</h2><ul class="da">${v.map((o,j)=>`<li><button type="button" data-i="${o}" aria-pressed="${TH.a[i]===o}" class="${TH.a[i]===o?'chonn':''}"><span class="ch">${'ABCD'[j]}</span><span>${E(q.o[o])}</span></button></li>`).join('')}</ul><div class="luoi">${TH.q.map((x,j)=>`<button type="button" data-n="${j}" class="${x in TH.a?'co':''} ${j==TH.n?'nay':''}" aria-label="Câu ${j+1}${x in TH.a?', đã làm':''}">${j+1}</button>`).join('')}</div><div class="day hai"><button class="nut nhe" type="button" id="nop">Nộp bài</button><button class="nut" type="button" id="sau">${TH.n+1<TH.q.length?'Câu sau':'Về câu 1'}</button></div>`;
    gio();$('.lui').onclick=()=>location.hash='#/';
    $('.da').onclick=e=>{const b=e.target.closest('button');if(b){TH.a[i]=+b.dataset.i;luuT();app.querySelectorAll('.da button').forEach(x=>{const y=x===b;x.classList.toggle('chonn',y);x.setAttribute('aria-pressed',y)});$('.luoi .nay').classList.add('co')}};
    $('.luoi').onclick=e=>{const b=e.target.closest('button');if(b){TH.n=+b.dataset.n;luuT();hien();scrollTo(0,0)}};
    const sau=()=>{TH.n=(TH.n+1)%TH.q.length;luuT();hien();scrollTo(0,0)};$('#sau').onclick=sau;
    $('#nop').onclick=()=>{const c=TH.q.length-Object.keys(TH.a).length;if(confirm(c?`Còn ${c} câu chưa làm. Nộp bài?`:'Nộp bài?'))nop()};
    phim=e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const j='1234'.indexOf(e.key);if(j>=0)app.querySelectorAll('.da button')[j].click();else if(e.key=='ArrowRight')sau();else if(e.key=='ArrowLeft'&&TH.n){TH.n--;luuT();hien()}}};
  const gio=()=>{const d=$('.dem');if(!d||!TH.h)return;const s=Math.round((TH.h-Date.now())/1e3);if(s<=0){nop();return}d.textContent=`${s/60|0}:${String(s%60).padStart(2,'0')}`};
  const h=setInterval(gio,1e3);dong=()=>clearInterval(h);hien()}
function ketQua(){document.body.classList.remove('dang');nav('thi');const d=TH.q.filter(i=>TH.a[i]===QM[i].a).length,n=TH.q.length,p=Math.round((TH.xong-TH.bd)/6e4);
  const nh=[['C','Cổ: cơ chế, phân loại, TLICS'],['D','Ngực: thần kinh, hình ảnh, sơ cứu'],['L','Thắt lưng: mổ và tai biến'],['S','Cùng cụt: chăm sóc lâu dài']].map(([k,t])=>{const x=TH.q.filter(i=>{const l=LOAI(QM[i].d);return l==k||(k=='S'&&l=='X')});return[t,x.filter(i=>TH.a[i]===QM[i].a).length,x.length]}).filter(x=>x[2]);
  const sai=TH.q.filter(i=>TH.a[i]!==QM[i].a);
  app.innerHTML=`<h1>Kết quả</h1><div class="diem"><span class="so">${(d/n*10).toFixed(1).replace('.',',').replace(',0','')} điểm</span><p>Đúng ${d} trên ${n} câu, làm trong ${Math.max(p,1)} phút.</p></div>${nh.map(([t,a,b])=>`<div class="thanh"><span>${t}</span><b>${a}/${b}</b><i style="--p:${a/b*100}%"></i></div>`).join('')}<div class="viec" style="margin:1.3rem 0"><button class="nut" type="button" id="moi">Làm đề khác</button></div>${sai.length?`<h2>Xem lại ${sai.length} câu chưa đúng</h2><p class="phu">Đáp án xếp theo thứ tự gốc trong đề.</p><div class="ds">${sai.map(i=>dong1(QM[i],TH.a[i]??-1)).join('')}</div>`:'<p>Không sai câu nào.</p>'}`;
  moDs(app,TH.a);$('#moi').onclick=()=>{TH=null;luuT();trangThi();scrollTo(0,0)};scrollTo(0,0)}

/* ---------- đọc nhanh ---------- */
const dong1=(q)=>`<details data-q="${q.i}"><summary>${hoi(q)}<span class="dn">${'ABCD'[q.a]}. ${E(q.o[q.a])}</span></summary><div class="trong"></div></details>`;
function moDs(r,tl){r.querySelectorAll('.ds details').forEach(d=>d.addEventListener('toggle',()=>{const t=$('.trong',d);if(d.open&&!t.firstChild){const q=QM[d.dataset.q];t.innerHTML=`<p class="phu" style="margin-bottom:.5rem">${ten(q)}</p>`+dapAn(q,tl&&q.i in tl?tl[q.i]:undefined);t.append(giai(q))}}))}
const khongDau=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
let loc={t:'',d:'',che:false},chiMuc=null;
function trangDoc(){chiMuc=chiMuc||Object.fromEntries(Q.map(q=>[q.i,khongDau([q.q,...q.o,q.k,...q.m,q.t||''].join(' '))]));
  app.innerHTML=`<h1>Đọc nhanh</h1><div class="loc"><input type="search" placeholder="Tìm, ví dụ: soc tuy, TLICS" aria-label="Tìm câu hỏi" value="${E(loc.t).replace(/"/g,'&quot;')}"><select aria-label="Chọn chủ đề"><option value="">Tất cả 98 câu</option><option value="*">Câu đã đánh dấu</option><option value="!">Câu từng sai</option><option value="?">Câu có đáp án cần lưu ý</option>${DOT.map(([c,t])=>`<option value="${c}">${c}: ${t}</option>`).join('')}</select><label class="tich"><input type="checkbox" ${loc.che?'checked':''}> Che đáp án để tự nhớ</label></div><div class="ds"></div>`;
  const s=$('select'),i=$('input[type=search]'),c=$('input[type=checkbox]'),ds=$('.ds');s.value=loc.d;
  const ve=()=>{const w=khongDau(loc.t).split(/\s+/).filter(Boolean);const x=Q.filter(q=>(!loc.d||(loc.d=='*'?td(q.i).f:loc.d=='!'?td(q.i).s:loc.d=='?'?q.l:q.d==loc.d))&&w.every(k=>chiMuc[q.i].includes(k)));let g='';
    ds.innerHTML=x.length?x.map(q=>(q.d!=g?`<h2>${g=q.d}: ${DOT.find(d=>d[0]==q.d)[1]}</h2>`:'')+dong1(q)).join(''):`<p class="phu" style="padding:1.5rem 0">${loc.d=='*'?'Chưa đánh dấu câu nào. Bấm biểu tượng dấu trang ở góc phải khi làm bài.':loc.d=='!'?'Chưa sai câu nào.':'Không có câu nào khớp. Thử từ ngắn hơn hoặc bỏ chọn chủ đề.'}</p>`;ds.classList.toggle('chee',loc.che);ds.innerHTML=`<div class="${loc.che?'che':''}">${ds.innerHTML}</div>`;moDs(app)};
  i.oninput=()=>{loc.t=i.value;ve()};s.onchange=()=>{loc.d=s.value;ve()};c.onchange=()=>{loc.che=c.checked;ve()};ve()}

/* ---------- bảng nhớ ---------- */
const ROI=[[5,'Nắn cố định tổn thương xương','Có thể là đáp án cho câu "việc không cần làm khi sơ cứu" (giống câu 44), hoặc một ý trong mục tiêu điều trị.'],[6,'Bao gồm gãy lún thân đốt sống','Đặc điểm của gãy vững.'],[7,'Mất vững thần kinh học','Mất vững độ II theo Denis.'],[8,'Mất vững cơ – thần kinh học','Mất vững độ III theo Denis.'],[9,'Gãy kín','Không đủ dữ kiện để đoán câu hỏi. Đa số gãy cột sống là gãy kín, gãy hở gặp do hỏa khí hoặc vật nhọn.'],[10,'Gãy nhiều mảnh chèn ép tủy','Gãy không vững, có chỉ định mổ.'],[11,'Biến chứng do liệt ruột cơ năng','Bụng chướng trong tổn thương D11–L1, dễ nhầm bụng ngoại khoa.'],[12,'Thực tế khám CTCS là khám tổn thương ở đốt sống…','Bài giảng ghi tiếp: đốt sống, <b>đĩa đệm, dây chằng</b>.']];
const VT=[['PLC','Phức hợp dây chằng sau: trên gai, liên gai, dây chằng vàng, bao khớp'],['ACDF','Lấy đĩa đệm cổ đường trước và hàn xương'],['ALIF, OLIF, LLIF','Hàn liên thân đốt đường trước, chéo trước bên, bên (XLIF, DLIF)'],['TLIF, PLIF','Hàn liên thân đốt qua lỗ liên hợp, đường sau'],['TLICS, SLIC','Thang điểm chấn thương ngực – thắt lưng, cổ thấp'],['AIS, ISNCSCI','Thang ASIA và bộ tiêu chuẩn khám thần kinh tủy'],['HO','Cốt hóa lạc chỗ'],['CIC','Thông tiểu ngắt quãng sạch'],['STIR','Chuỗi xung MRI xóa mỡ, thấy rõ phù'],['D và T','Cùng chỉ đốt sống ngực: D8 là T8'],['CTCS','Chấn thương cột sống']];
function trangBang(mo){const m=['denis','tlics','dinhkhu','tuy','soc','duongmo','cotruoc','asia','duoingua','rang','moc'],lu=Q.filter(q=>q.l);
  app.innerHTML=`<h1 style="margin-bottom:.3rem">Bảng nhớ</h1><p class="phu" style="margin-bottom:.9rem">Xem lướt trước khi vào phòng thi.</p><div class="muc"><details id="m-luu"><summary>${lu.length} câu có đáp án cần dè chừng</summary><div class="trong"><dl>${lu.map(q=>`<div><dt>${ten(q)}: ${E(q.q)}</dt><dd>Chọn <b>${'ABCD'[q.a]}</b> khi thi. ${B(q.l)}</dd></div>`).join('')}</dl></div></details>${m.map(k=>`<details id="m-${k}"><summary>${HINH[k].ten}</summary><div class="trong"></div></details>`).join('')}<details id="m-roi"><summary>8 câu trong đề chỉ có một dòng</summary><div class="trong"><p class="phu" style="margin-bottom:.8rem">Câu 5 đến 12 của bộ 60 không có đáp án A, B, C, D, có vẻ là đáp án ai đó nhớ lại. Phần gợi ý dưới đây suy ra từ bài giảng, không có trong đề.</p><dl>${ROI.map(([n,a,b])=>`<div><dt>Câu ${n}. ${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></details><details id="m-vt"><summary>Chữ viết tắt</summary><div class="trong"><dl>${VT.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></details></div>`;
  m.forEach(k=>{const d=$('#m-'+k);d.addEventListener('toggle',()=>{const t=$('.trong',d);if(d.open&&!t.firstChild)t.append(HINH[k].ve())})});
  if(mo&&$('#m-'+mo))$('#m-'+mo).open=true}

/* ---------- điều hướng ---------- */
function nav(k){document.querySelectorAll('nav a').forEach(a=>a.dataset.k==k?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
function di(){dong&&dong();dong=null;phim=null;document.body.classList.remove('dang');const[,a='',b]=location.hash.split('/');
  nav({thi:'thi',doc:'doc',bang:'bang'}[a]||'');scrollTo(0,0);
  if(a=='hoc'&&DOT[+b])return phien(cua(DOT[+b][0]),`${DOT[+b][0]}: ${DOT[+b][1]}`,'#/',DOT[+b][0]);
  if(a=='on'){const d=canOn().slice(0,20);return d.length?phien(d,'Ôn lại','#/'):(location.hash='#/')}
  if(a=='thi')return trangThi();if(a=='doc')return trangDoc();if(a=='bang')return trangBang(b);trangChu()}
addEventListener('hashchange',di);di();
if('serviceWorker'in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
