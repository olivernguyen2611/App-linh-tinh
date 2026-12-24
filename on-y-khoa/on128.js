"use strict";
/* Ôn theo 128 vấn đề: bản đồ đề, trang vấn đề, thi thử theo trọng số, kê y lệnh */
let tick=0;
const XD=new Date(2027,2,27),RD=new Date(2027,0,30),SPQ=360*60/280;
const left=d=>{const n=new Date();return Math.round((d-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5)};
const gOf=n=>VG.findIndex(g=>n>=g[4]&&n<=g[5]),gV=i=>VO.slice(VG[i][4]-1,VG[i][5]),gP=i=>gV(i).reduce((a,l)=>a+prog(l),0)/gV(i).length;
const NG={ecg:6,hf:6,af:6,bp:6,copd:7,curb:7,abg:7,sepsis:14,hypona:9,hyperk:9,aki:9,dka:12,gbs:8,child:8};
const grp=k=>{const l=QS[k]&&QS[k].l;return!l?undefined:l.s=='v'?gOf(l.n):NG[l.id]};
const QD='https://hoidongykhoaquocgia.vn/tai-lieu',KH='https://hoidongykhoaquocgia.vn/tin-tuc/chi-tiet/thong-tin-ve-ky-kiem-tra-danh-gia-nang-luc-hanh-nghe-kham-benh-chua-benh-dot-1-nam-2027',NT='https://hoidongykhoaquocgia.vn/tin-tuc/chi-tiet/thong-nhat-phuong-an-kiem-tra-danh-gia-nang-luc-hanh-nghe-doi-voi-bac-si-noi-tru-huong-toi-chuan-hoa-chat-luong-tu-nam-2027';
/* vấn đề nên học kế: nhóm còn thiếu nhiều điểm nhất trong đề, vấn đề chưa nắm đầu tiên của nhóm */
function nextV(){let b=-1,w=0;VG.forEach((g,i)=>{const x=g[3]*(100-gP(i));if(x>w){w=x;b=i}});return b<0?VO[0]:gV(b).find(l=>!db.c[l.id+':0'])||gV(b).find(l=>prog(l)<100)}
const known=()=>VO.filter(l=>prog(l)==100).length;
const seen=l=>l.q.some((_,i)=>db.c[l.id+':'+i]),perDay=()=>Math.ceil(VO.filter(l=>!seen(l)).length/Math.max(1,left(XD)-14));
/* Ba việc của hôm nay: ôn câu đến hạn, vấn đề mới, đề thử mỗi tuần */
function banner128(){const d=left(XD),n=due().length,t=Object.values(db.vd).filter(x=>x==day()).length,k=Math.max(t,Math.max(1,perDay()+t)),v=nextV(),h=db.thi[db.thi.length-1],w=h?day()-h.d:99,all=VO.every(seen);
  const row=(ok,a,b,u)=>`<li class="${ok?'ok':''}"><a href="${u}"><b>${a}</b><span>${b}</span></a></li>`;
  return `<section class="duty x128"><div><h1>${d>0?`Còn ${d} ngày tới kỳ thi 128 vấn đề`:'Ôn theo 128 vấn đề'}</h1><ul class="plan">`+
  row(!n,n?`Ôn ${n} câu đến hạn`:'Đã hết câu đến hạn',n?`Khoảng ${Math.max(1,Math.round(n*.7))} phút`:'Câu cũ sẽ quay lại đúng ngày','#/on')+
  (all?row(true,'Đã gặp đủ 128 vấn đề',`Nắm chắc ${known()}/128`,'#/128'):row(t>=k&&t>0,`Vấn đề mới hôm nay: ${t}/${k}`,`Tiếp theo: ${v.t}`,'#/vd/'+v.n))+
  row(w<7,db.mk?'Làm tiếp đề đang dở':w<7?`Đề thử gần nhất: ${h.s}%`:'Đến lúc làm một đề thử',db.mk?`Còn ${Math.ceil(db.mk.r/60)} phút`:w<7?`Làm đề mới sau ${7-w} ngày`:'Nên làm mỗi tuần một đề 50 câu',db.mk?'#/de':'#/thi')+
  `</ul></div><a class="btn alt" href="#/128">Xem bản đồ đề</a></section>`}
function groupStats(){const R=VG.map((g,i)=>{let r=0,w=0;Object.keys(db.c).forEach(k=>{if(grp(k)==i){r+=db.c[k].r;w+=db.c[k].w}});return[g,r,r+w]}).filter(x=>x[2]);
  return R.length?`<h2>Tỉ lệ đúng theo nhóm đề</h2><table>${R.sort((a,b)=>a[1]/a[2]-b[1]/b[2]).map(([g,r,n])=>`<tr><td>${g[0]}</td><td>${Math.round(r/n*100)}% <span class="soft">(${n} lượt)</span></td></tr>`).join('')}</table>`:''}
function hub128(){const d=left(XD),r=left(RD),k=known(),v=nextV();
  const cells=VG.map((g,i)=>{const f=Math.round(gP(i)/100*g[3]);return Array.from({length:g[3]},(_,j)=>`<i class="${j<f?'on':''}${i%2?' b':''}" data-g="${i}"></i>`).join('')}).join('');
  app.innerHTML=`<h1>128 vấn đề</h1><p>${d>0?`Bác sĩ y khoa thi ngày 27 và 28/3/2027, còn <b>${d} ngày</b>. ${r>=0?`Đăng ký trực tuyến từ 1/1 đến hết 30/1/2027 (${r>30?'chưa mở':'đang mở, còn '+r+' ngày'}).`:'Đã hết hạn đăng ký đợt 1.'}`:'Đợt 1 năm 2027 đã qua.'}</p>
  <div class="note warn"><b>Bác sĩ nội trú trúng tuyển trước 1/1/2027 có phương án riêng.</b> Hội đồng Y khoa Quốc gia thông báo nhóm này được đánh giá chuyển tiếp, không theo cùng cách với bác sĩ y khoa thông thường. Hỏi phòng sau đại học của trường trước khi đăng ký. <a href="${NT}" target="_blank" rel="noopener">Đọc thông báo</a></div>
  <section class="mapw"><h2>Bản đồ đề thi</h2><p>Mỗi ô là 1% số câu trong đề. Ô xanh lục là phần bạn đã nắm. Chạm một ô để tới nhóm đó.</p><div class="map" aria-hidden="true">${cells}</div>
  <p>Đã nắm ${k}/128 vấn đề. ${perDay()&&d>14?`Học ${perDay()} vấn đề mới mỗi ngày là gặp đủ trước kỳ thi 2 tuần.`:''}</p>
  <div class="row"><a class="btn" href="#/vd/${v.n}">Học tiếp: ${v.t}</a><a class="btn alt" href="#/thi">Thi thử</a><a class="btn alt" href="#/ylenh">Luyện kê y lệnh</a></div></section>
  <label class="find">Tìm vấn đề<input type="search" placeholder="Ví dụ: co giật, thai, natri"></label>
  <div id="gs">${VG.map((g,i)=>`<details class="grp" id="g${i}"><summary><b>${g[0]}</b><span>${g[1].toString().replace('.',',')} đến ${g[2].toString().replace('.',',')}% đề, nắm ${gV(i).filter(l=>prog(l)==100).length}/${gV(i).length}</span></summary>${gV(i).map(l=>`<a class="les" href="#/vd/${l.n}"><i class="dot" style="--p:${prog(l)}%"></i><span><b>${l.n}. ${l.t}</b></span></a>`).join('')}</details>`).join('')}</div>
  <p class="src">Danh mục và trọng số chép theo <a href="${QD}" target="_blank" rel="noopener">Quyết định 22/QĐ-HĐYKQG ngày 21/4/2026</a>; trọng số có thể đổi theo từng kỳ. Lịch thi theo <a href="${KH}" target="_blank" rel="noopener">Kế hoạch 15/KH-HĐYKQG ngày 22/12/2026</a>. Thẻ học và câu hỏi do web tự soạn, không phải câu hỏi của Hội đồng và chưa có bác sĩ duyệt; gặp liều thuốc hãy đối chiếu phác đồ. Phần Dengue theo Quyết định 3848/QĐ-BYT (8/12/2026), phản vệ theo Thông tư 51/2017/TT-BYT.</p>`;
  app.querySelector('.map').onclick=e=>{const g=e.target.dataset.g;if(g){const x=$('#g'+g);x.open=true;x.scrollIntoView({block:'start'})}};
  const nz=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase();
  app.querySelector('.find input').oninput=e=>{const q=nz(e.target.value.trim());app.querySelectorAll('.grp').forEach(g=>{let n=0;g.querySelectorAll('.les').forEach(a=>{const l=VD[+a.href.split('/').pop()],h=!q||nz(l.t+' '+l.ng+' '+l.co).includes(q);a.hidden=!h;n+=h});g.hidden=!n;g.open=!!q})}}
function vdPage(n){const l=VO[n-1];if(!l)return hub128();const g=gOf(n),nx=VO[n]||VO[0];
  app.innerHTML=`<a class="crumb" href="#/128">128 vấn đề, ${VG[g][0].toLowerCase()}</a><h1>${l.t}</h1><p class="soft">Vấn đề ${n}/128. Nhóm này chiếm khoảng ${VG[g][3]}% đề.</p>
  <section class="quiz first"><h2>Thử sức trước</h2><p>Làm câu tình huống khi chưa đọc thẻ giúp nhớ lâu hơn. Sai không sao.</p><div class="row"><button class="btn">Làm ${l.q.length>1?l.q.length+' câu':'câu này'}</button></div></section>
  <dl class="card"><div class="red"><dt>Cờ đỏ</dt><dd>${esc(l.co)}</dd></div><div><dt>Nghĩ đến</dt><dd>${esc(l.ng)}</dd></div><div><dt>Làm trước</dt><dd>${esc(l.la)}</dd></div><div><dt>Bẫy đề</dt><dd>${esc(l.ba)}</dd></div></dl>
  ${l.lk?`<h2>Học sâu hơn</h2><ul>${l.lk.split(' ').map(x=>{const[a,b]=x.split(':');return a=='ca'?`<li><a href="#/ca/${b}">Ca: ${CS[b].t}</a></li>`:`<li><a href="#/bai/${b}">Bài: ${LES[b].t}</a></li>`}).join('')}</ul>`:''}
  <div class="row"><a class="btn alt" href="#/vd/${nx.n}">Vấn đề ${nx.n}: ${nx.t}</a></div>`;
  const q=app.querySelector('.quiz');q.querySelector('button').onclick=()=>quiz(q,l.q.map((_,i)=>l.id+':'+i),{mode:'lesson',end(){if(!db.vd[n]){db.vd[n]=day();save()}},nxt:`<a class="btn" href="#/vd/${nextV().n==n?nx.n:nextV().n}">Vấn đề nên học tiếp</a>`})}

/* Thi thử: chia câu theo trọng số, phần dư lớn nhất được thêm câu */
function mockPick(n){const w=VG.map(g=>g[3]*n/100),k=w.map(Math.floor);let r=n-k.reduce((a,b)=>a+b);w.map((x,i)=>[x-k[i]+Math.random()/1e3,i]).sort((a,b)=>b[0]-a[0]).slice(0,r).forEach(x=>k[x[1]]++);
  /* ưu tiên câu chưa gặp, tránh câu của đề vừa làm; giữ khoảng một nửa là câu chẩn đoán như ma trận năng lực */
  const age=q=>(db.last.includes(q)?2:0)+(db.c[q]?1:0);let want=Math.round(n*.5);const out=[];
  VG.map((_,i)=>i).sort((a,b)=>k[a]-k[b]).forEach((i,x)=>{const P=shuf(Object.keys(QS).filter(q=>grp(q)===i)).sort((a,b)=>age(a)-age(b)),D=P.filter(q=>QS[q].d),X=P.filter(q=>!QS[q].d);
    for(let j=0;j<k[i];j++){const w=want>0&&D.length&&(j%2==0||!X.length)||!X.length;out.push((w?D:X).shift());if(w)want--}});
  return shuf(out)}
function mockMenu(){const h=db.thi;return `<div class="row">${db.mk?'<a class="btn" href="#/de">Làm tiếp bài dở</a>':''}${[20,50,140].map(n=>`<button class="btn${db.mk?' alt':''}" data-n="${n}">${n} câu, ${Math.round(n*SPQ/60)} phút${n==140?' (một buổi thi)':''}</button>`).join('')}</div>${h.length?`<p class="soft">Các lần gần đây: ${h.slice(-5).map(x=>`${x.s}% (${x.n} câu)`).join(', ')}.</p>`:''}`}
function mockBind(){app.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{if(db.mk&&!confirm('Bài đang làm dở sẽ bị bỏ. Bắt đầu bài mới?'))return;const n=+b.dataset.n,k=mockPick(n);
  db.mk={k,o:k.map(()=>shuf([0,1,2,3])),a:k.map(()=>-1),f:k.map(()=>0),i:0,r:n*SPQ};save();location.hash='#/de'})}
function mockRun(){const m=db.mk;if(!m)return exam();let at=Date.now(),ti=0;
  app.innerHTML=`<h1 class="vh">Thi thử</h1><div class="clock"><b role="timer"></b><button class="btn sm">Nộp bài</button></div><div class="mq"></div><p class="soft"><small>Đồng hồ dừng khi bạn rời trang này. Bài tự lưu.</small></p><div class="pal" role="group" aria-label="Danh sách câu"></div>`;const el=app.querySelector('.mq'),pl=app.querySelector('.pal'),ck=app.querySelector('.clock b');
  const time=()=>{const now=Date.now();if(!document.hidden)m.r-=Math.min(3,(now-at)/1e3);at=now;if(++ti%10==0)save();const s=Math.max(0,Math.ceil(m.r));ck.textContent=`${s/60|0}:${String(s%60).padStart(2,'0')}`;ck.classList.toggle('al',s<300);if(!s)done()};
  function show(){const Q=QS[m.k[m.i]],n=m.k.length;el.innerHTML=`<small class="soft">Câu ${m.i+1}/${n}</small><p class="q">${esc(Q.q)}</p><div class="os"></div><div class="row nx"><button class="btn alt" ${m.i?'':'disabled'}>Câu trước</button><button class="btn alt" aria-pressed="${!!m.f[m.i]}">${m.f[m.i]?'Bỏ dấu':'Đánh dấu'}</button><button class="btn">${m.i+1<n?'Câu sau':'Xem lại'}</button></div>`;
    const bs=m.o[m.i].map((j,x)=>{const b=document.createElement('button');b.className='opt';b.textContent='ABCD'[x]+'. '+Q.o[j];b.setAttribute('aria-pressed',m.a[m.i]==j);b.onclick=()=>{m.a[m.i]=j;save();bs.forEach((z,y)=>z.setAttribute('aria-pressed',y==x));pal()};el.querySelector('.os').append(b);return b});
    const[p,f,x]=el.querySelectorAll('.row button');p.onclick=()=>go(m.i-1);f.onclick=()=>{m.f[m.i]^=1;save();show()};x.onclick=()=>m.i+1<n?go(m.i+1):pl.scrollIntoView();pal()}
  function go(i){m.i=i;save();show();scrollTo(0,0)}
  function pal(){pl.innerHTML=m.k.map((_,i)=>`<button data-i="${i}" class="${m.a[i]>=0?'d':''}${m.f[i]?' f':''}" ${i==m.i?'aria-current="true"':''} aria-label="Câu ${i+1}${m.a[i]>=0?', đã trả lời':''}${m.f[i]?', đánh dấu':''}">${i+1}</button>`).join('')}
  pl.onclick=e=>{const i=e.target.dataset.i;if(i)go(+i)};
  app.querySelector('.clock button').onclick=()=>{const u=m.a.filter(a=>a<0).length;if(confirm(u?`Còn ${u} câu chưa trả lời. Nộp bài?`:'Nộp bài?'))done()};
  function done(){clearInterval(tick);const n=m.k.length,ok=m.a.map(a=>a===0),R=ok.filter(Boolean).length,s=Math.round(R/n*100),B={};
    m.k.forEach((k,i)=>{const g=grp(k);(B[g]=B[g]||[0,0])[1]++;if(ok[i])B[g][0]++;if(m.a[i]>=0)grade(k,ok[i])});db.thi=[...db.thi,{d:day(),n,s}].slice(-30);db.last=m.k;db.mk=null;save();
    app.innerHTML=`<h1>Đúng ${R}/${n} câu, ${s}%</h1><p>Hội đồng chưa công bố điểm đạt trong các văn bản web này đọc được, nên đừng coi con số này là đậu hay rớt. Câu sai đã vào mục Ôn.</p><h2>Theo nhóm</h2><table>${Object.keys(B).sort((a,b)=>B[a][0]/B[a][1]-B[b][0]/B[b][1]).map(g=>`<tr><td>${VG[g][0]}</td><td>${B[g][0]}/${B[g][1]}</td></tr>`).join('')}</table>
    <h2>Câu sai</h2>${m.k.map((k,i)=>ok[i]?'':(Q=>`<details class="grp"><summary><b>${Q.l.t}</b><span>${m.a[i]<0?'Chưa trả lời':'Sai'}</span></summary><p>${esc(Q.q)}</p>${m.a[i]>0?`<p>Bạn chọn: ${esc(Q.o[m.a[i]])}</p>`:''}<p><b>Đáp án: ${esc(Q.o[0])}</b></p><p>${esc(Q.x)} <a href="${lk(Q.l)}">Mở thẻ</a></p>${bug(Q)}</details>`)(QS[k])).join('')||'<p>Không sai câu nào.</p>'}<div class="row"><a class="btn" href="#/128">Về bản đồ đề</a><a class="btn alt" href="#/on">Ôn câu sai</a></div>`;scrollTo(0,0)}
  show();tick=setInterval(time,1e3);time()}

/* Kê y lệnh */
const YN=['Thuốc','Liều','Đường dùng','Việc tiếp theo'];
function ylPage(i){const S=db.yl;if(!YL[i]){app.innerHTML=`<a class="crumb" href="#/128">128 vấn đề</a><h1>Kê y lệnh cấp cứu</h1><p>Mỗi ca tự ghép đủ bốn phần: thuốc, liều, đường dùng và việc tiếp theo. Đúng thuốc mà sai đường vẫn hại người bệnh.</p>${YL.map((y,j)=>`<a class="les" href="#/ylenh/${j}"><i class="dot" style="--p:${(S[j]||0)*25}%"></i><span><b>${y[0]}</b></span><em>${j in S?S[j]+'/4':'Chưa làm'}</em></a>`).join('')}<p class="src">Liều dành cho luyện thi, đối chiếu phác đồ bệnh viện trước khi dùng thật.</p>`;return}
  i=+i;const y=YL[i],sel=[-1,-1,-1,-1];app.innerHTML=`<a class="crumb" href="#/ylenh">Kê y lệnh cấp cứu</a><h1>${y[0]}</h1><p class="story">${esc(y[1])}</p><form class="rx">${YN.map((t,k)=>`<fieldset><legend>${t}</legend></fieldset>`).join('')}<button class="btn" disabled>Ký y lệnh</button></form><div class="ex" aria-live="polite"></div>`;
  const f=app.querySelector('.rx'),go=f.querySelector('.btn');let end=false;const all=[...f.querySelectorAll('fieldset')].map((fs,k)=>shuf(y[k+2].map((t,j)=>[t,j])).map(([t,j])=>{const b=document.createElement('button');b.type='button';b.className='opt';b.textContent=t;b.setAttribute('aria-pressed',false);b.onclick=()=>{if(end)return;sel[k]=j;all[k].forEach(([z,h])=>z.setAttribute('aria-pressed',h==j));go.disabled=sel.includes(-1)};fs.append(b);return[b,j]}));
  f.onsubmit=e=>{e.preventDefault();if(end||sel.includes(-1))return;end=true;go.remove();const s=sel.filter(x=>!x).length;db.yl={...S,[i]:Math.max(s,S[i]||0)};save();all.forEach((g,k)=>g.forEach(([b,j])=>{b.disabled=true;if(!j)b.classList.add('r');else if(j==sel[k])b.classList.add('w')}));
    const n=i+1<YL.length?`<a class="btn" href="#/ylenh/${i+1}">Ca tiếp: ${YL[i+1][0]}</a>`:'<a class="btn" href="#/ylenh">Về danh sách</a>',x=app.querySelector('.ex');x.innerHTML=`<p><b>Đúng ${s}/4 phần.</b> ${esc(y[6])}</p><div class="row">${n}</div>`;x.scrollIntoView({block:'nearest'})}}
