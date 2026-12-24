"use strict";
const $=s=>document.querySelector(s),app=$('#app');
const SUB={ct:{n:'Nền tảng chấn thương chỉnh hình',d:CTCH},noi:{n:'Nội khoa',d:NOI}};
const LES={},ORDER=[];
for(const s in SUB)for(const l of SUB[s].d)if(l.id){l.s=s;LES[l.id]=l;ORDER.push(l.id)}
const QS={};ORDER.forEach(id=>LES[id].q.forEach((q,i)=>QS[id+':'+i]={k:id+':'+i,l:LES[id],q:q[0],o:q[1],x:q[2]}));

const VO=[];for(let i=1;i<=128;i++){const v=VD[i],l={...v,id:'v'+i,s:'v'};VO.push(l);l.q.forEach((q,j)=>QS[l.id+':'+j]={k:l.id+':'+j,l,q:q[0],o:q[1],x:q[2],d:q[3]=='d'})}
const lk=l=>l.s=='v'?`#/vd/${l.n}`:`#/bai/${l.id}`,BY={};ORDER.forEach(i=>BY[i]=LES[i]);VO.forEach(l=>BY[l.id]=l);
/* Lưu trên máy. db.c[khóa] = {b: hộp Leitner, d: ngày đến hạn, r: đúng, w: sai} */
const KEY='on-y-khoa-v1',STEP=[0,1,3,7,16,35,90];
const CS={},CO_=[];for(const c of CA.filter(c=>c.id).sort((a,b)=>a.lv-b.lv||!!b.real-!!a.real)){CS[c.id]=c;CO_.push(c.id)}
const tag=c=>`${AT[c.at]}, ${c.real?'ca thật':'ca mô phỏng'}`;let F={at:'',real:false};
const EM=()=>({c:{},done:{},ca:{},yl:{},vd:{},truc:[],trucL:[],thi:[],last:[],mk:null});let db=EM(),mem=false;
/* Chỉ nhận đúng kiểu dữ liệu, phần lạ bị bỏ, để tệp nhập hỏng không làm trắng trang */
function clean(x){const N=Number.isFinite,O=v=>v&&typeof v=='object'&&!Array.isArray(v)?Object.entries(v):[],A=v=>Array.isArray(v)?v:[],o=EM(),pc=v=>Math.min(100,Math.max(0,v));x=x&&typeof x=='object'?x:{};
  O(x.c).forEach(([k,c])=>{if(QS[k]&&c&&['b','d','r','w'].every(f=>N(c[f]))&&STEP[c.b]!==undefined)o.c[k]={b:c.b,d:c.d,r:c.r,w:c.w}});
  O(x.done).forEach(([k])=>{if(LES[k])o.done[k]=1});O(x.ca).forEach(([k,v])=>{if(CS[k]&&v&&N(v.s))o.ca[k]={s:pc(v.s),d:N(v.d)?v.d:0}});
  O(x.yl).forEach(([k,v])=>{if(YL[k]&&N(v))o.yl[k]=Math.min(4,Math.max(0,v))});O(x.vd).forEach(([k,v])=>{if(VD[k]&&N(v))o.vd[k]=v});
  o.truc=A(x.truc).filter(N).map(pc);o.trucL=A(x.trucL).filter(v=>typeof v=='string');o.last=A(x.last).filter(k=>QS[k]);
  o.thi=A(x.thi).filter(t=>t&&[t.d,t.n,t.s].every(N)).map(t=>({d:t.d,n:t.n,s:pc(t.s)}));
  const m=x.mk,n=A(m&&m.k).length;if(n&&m.k.every(k=>QS[k])&&[m.o,m.a,m.f].every(v=>A(v).length==n)&&m.o.every(p=>A(p).length==4&&[0,1,2,3].every(q=>p.includes(q)))&&m.a.every(a=>[-1,0,1,2,3].includes(a)))
    o.mk={k:m.k,o:m.o,a:m.a,f:m.f.map(f=>f?1:0),i:N(m.i)&&m.k[m.i]?m.i:0,r:N(m.r)?m.r:N(m.t)?Math.max(60,(m.t-Date.now())/1e3):n*77};
  return o}
const isDb=x=>!!x&&typeof x=='object'&&!!x.c&&typeof x.c=='object'&&!!x.done&&typeof x.done=='object';
try{const x=JSON.parse(localStorage.getItem(KEY));if(x)db=clean(x)}catch(e){}
addEventListener('storage',e=>{if(e.key==KEY&&e.newValue)try{db=clean(JSON.parse(e.newValue));nav()}catch(_){}});
function save(){try{localStorage.setItem(KEY,JSON.stringify(db));mem=false}catch(e){mem=true}nav()}
const day=()=>{const n=new Date();return Math.floor((n-n.getTimezoneOffset()*6e4)/864e5)};
const due=()=>Object.keys(db.c).filter(k=>QS[k]&&db.c[k].d<=day());
function grade(k,ok){const c=db.c[k]||{b:0,d:0,r:0,w:0},early=c.d>day();
  if(ok){c.r++;if(!early){c.b=Math.min(c.b+1,STEP.length-1);c.d=day()+STEP[c.b]}}else{c.w++;c.b=0;c.d=day()}
  db.c[k]=c;save()}
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>s.replace(/<(?=[\s\d])/g,'&lt;');
function nav(){const n=due().length;$('#nav-on').innerHTML='Ôn'+(n?`<span class="n">${n}</span>`:'')}

function mount(el,m){const v={};m.c.forEach(c=>v[c.id]=c.val);
  el.innerHTML='<div class="v"></div><dl class="read"></dl><p class="note" aria-live="polite"></p><div class="ctl"></div>'+(m.fix?`<p class="src">${m.fix}</p>`:'');
  const ctl=el.querySelector('.ctl'),fmt=c=>String(v[c.id]).replace('.',',').replace('-','−')+(c.unit||'');
  const draw=()=>{const r=m.d(v);el.querySelector('.v').innerHTML=r.svg;el.querySelector('.read').innerHTML=r.read.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    const n=el.querySelector('.note');n.className='note '+(r.tone||'');n.innerHTML=esc(r.note)};
  m.c.forEach(c=>{let e;
    if(c.k=='num'){e=document.createElement('label');e.innerHTML=`<span>${c.label}</span><output>${fmt(c)}</output><input type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.val}">`;
      e.querySelector('input').oninput=x=>{v[c.id]=+x.target.value;e.querySelector('output').textContent=fmt(c);draw()}}
    else if(c.k=='chk'){e=document.createElement('label');e.className='chk';e.innerHTML=`<input type="checkbox" ${c.val?'checked':''}><span>${esc(c.label)}</span>`;e.querySelector('input').onchange=x=>{v[c.id]=x.target.checked;draw()}}
    else{e=document.createElement('fieldset');e.className='seg';e.innerHTML=`<legend>${c.label}</legend>`;c.opts.forEach(([k,t])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',k===c.val);
      b.onclick=()=>{v[c.id]=k;e.querySelectorAll('button').forEach(z=>z.setAttribute('aria-pressed',z===b));draw()};e.append(b)})}
    ctl.append(e)});draw()}

const bug=Q=>`<p class="src"><a href="https://github.com/olivernguyen2611/App-linh-tinh/issues/new?title=${encodeURIComponent('Ôn Y Khoa: xem lại câu '+Q.k+' ('+Q.l.t+')')}&body=${encodeURIComponent(Q.q+'\n\nĐáp án trên web: '+Q.o[0]+'\n\nĐiểm cần sửa và nguồn:\n')}" target="_blank" rel="noopener">Thấy câu này sai? Ghi lại trên GitHub</a></p>`;
/* mode: 'learn' sai thì hỏi lại cuối lượt; 'exam' chấm một lần */
function quiz(el,keys,{mode='learn',end,nxt}){const total=keys.length;let list=[...keys],i=0,right=0;const first={};
  function show(){if(i>=list.length)return finish();const Q=QS[list[i]],os=shuf(Q.o.map((t,j)=>[t,j==0]));let done=false;
    el.innerHTML=`<small class="soft">Câu ${Math.min(i+1,list.length)}/${list.length}, ${Q.l.t}</small><div class="bar"><i style="width:${i/list.length*100}%"></i></div><p class="q">${esc(Q.q)}</p><div class="os"></div><div class="ex" aria-live="polite"></div>`;
    const bs=os.map(([t,ok])=>{const b=document.createElement('button');b.className='opt';b.textContent=t;b.onclick=()=>{if(done)return;done=true;
      if(!(Q.k in first)){first[Q.k]=ok;if(ok)right++;grade(Q.k,ok)}
      if(!ok&&mode=='learn')list.push(Q.k);
      bs.forEach((z,j)=>{z.disabled=true;if(os[j][1])z.classList.add('r')});if(!ok)b.classList.add('w');
      el.querySelector('.ex').innerHTML=`<p><b>${ok?'Đúng.':'Chưa đúng.'}</b> ${esc(Q.x)}</p><div class="row"><button class="btn">${i+1<list.length?'Câu tiếp theo':'Xem kết quả'}</button>${mode!='lesson'?`<a href="${lk(Q.l)}">Mở ${Q.l.t}</a>`:''}</div>`;
      el.querySelector('.ex').insertAdjacentHTML('beforeend',bug(Q));const n=el.querySelector('.ex button');n.onclick=()=>{i++;show()};n.focus({preventScroll:true});n.scrollIntoView({block:'nearest'})};el.querySelector('.os').append(b);return b})}
  function finish(){const bad=Object.keys(first).filter(k=>!first[k]);end&&end(right,total,bad);
    el.innerHTML=`<h2>Đúng ${right}/${total} câu ngay lần đầu</h2><p>${bad.length?'Các câu sai sẽ quay lại trong mục Ôn hôm nay.':'Các câu này sẽ quay lại sau vài ngày để kiểm tra trí nhớ.'}</p>`+
     (bad.length?`<ul>${[...new Set(bad.map(k=>QS[k].l.id))].map(id=>`<li><a href="${lk(BY[id])}">${BY[id].t}</a></li>`).join('')}</ul>`:'')+`<div class="row next"></div>`;
    const nx=el.querySelector('.next'),id=el.dataset.id,j=ORDER.indexOf(id),n=id&&ORDER[j+1];
    nx.innerHTML=nxt||(n?`<a class="btn" href="#/bai/${n}">Bài tiếp: ${LES[n].t}</a>`:'')+'<a class="btn alt" href="#/">Về danh sách bài</a>'}
  show()}

const prog=l=>{const a=l.q.filter((_,i)=>(db.c[l.id+':'+i]||{b:0}).b>0).length;return a/l.q.length*100};
const vit=v=>`<dl class="vit">${['HA','Mạch','SpO₂','Nhịp thở','Khác'].map((n,i)=>`<div><dt>${n}</dt><dd>${v[i]}</dd></div>`).join('')}</dl>`;
function caseList(){const L=CO_.map(i=>CS[i]).filter(c=>(!F.at||c.at==F.at)&&(!F.real||c.real));
  return [1,2,3].map(n=>{const g=L.filter(c=>c.lv==n);return g.length?`<h3>${LV[n]}</h3><p class="soft"><small>${LVN[n]} Đã làm ${g.filter(c=>db.ca[c.id]).length}/${g.length}.</small></p><div class="grid">`+g.map(c=>{const r=db.ca[c.id];
    return `<a class="les" href="#/ca/${c.id}"><i class="dot" style="--p:${r?r.s:0}%"></i><span><b>${c.t}</b><span>${c.hook}</span><span class="at${c.real?' real':''}">${tag(c)}</span></span><em>${r?r.s+'%':c.min+' phút'}</em></a>`}).join('')+'</div>':''}).join('')||'<p>Chưa có ca nào khớp bộ lọc. Chọn bối cảnh khác.</p>'}
function filters(){const el=$('#flt');el.innerHTML='';const add=(t,on,f)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',on);b.onclick=()=>{f();filters();$('#cl').innerHTML=caseList()};el.append(b)};
  add('Tất cả',!F.at,()=>F.at='');for(const k in AT)add(AT[k],F.at==k,()=>F.at=k);add('Chỉ ca thật',F.real,()=>F.real=!F.real)}
function home(){const id=CO_.find(i=>!db.ca[i])||CO_.reduce((a,b)=>db.ca[b].s<db.ca[a].s?b:a),c=CS[id],any=Object.keys(db.ca).length;
  app.innerHTML=banner128()+`<section class="hero"><div><h2 class="big">${c.t}</h2><p>${c.hook}</p><p class="soft"><small>Mức ${LV[c.lv].toLowerCase()}. ${tag(c)}.</small></p><div class="row"><a class="btn" href="#/ca/${id}">${any?'Vào ca tiếp theo':'Vào ca này'}</a></div></div><div class="model"><p>${esc(c.st[0].s)}</p>${vit(c.st[0].v)}</div></section>
  <section class="duty"><div><h2>Trực đêm: ba giường gọi cùng lúc</h2><p>Tự hỏi, tự khám, tự ra y lệnh, không có đáp án để chọn. Đồng hồ vẫn chạy.</p></div><a class="btn" href="#/truc">Nhận ca trực</a></section><section class="subj"><h2>Tình huống lâm sàng</h2><p class="soft">${CO_.length} ca, xếp từ dễ đến khó. ${CO_.filter(i=>CS[i].real).length} ca dựng từ báo cáo ca thật đăng miễn phí, có link bài gốc.</p><div class="seg" id="flt" role="group" aria-label="Lọc ca"></div><div id="cl">${caseList()}</div></section>`+
  Object.entries(SUB).map(([s,o])=>`<section class="subj ${s}"><h2>${o.n}</h2><p class="soft">Bài nền tảng có mô hình tương tác. Đã học ${o.d.filter(l=>l.id&&db.done[l.id]).length}/${o.d.filter(l=>l.id).length} bài.</p><div class="grid">${secs(o.d)}</div></section>`).join('');filters()}
function casePage(id){const c=CS[id];if(!c)return home();let i=0,got=0;const log=[];
  app.innerHTML=`<a class="crumb" href="#/">Tất cả ca và bài</a><h1>${c.t}</h1><p class="soft">Mức ${LV[c.lv].toLowerCase()}. ${tag(c)}.${c.real?' Số liệu lấy từ bài gốc, dấu – là bài không ghi. Câu hỏi và nhận xét do web soạn.':''}</p><div class="case"></div>`;const el=app.querySelector('.case');
  function step(){const s=c.st[i];el.innerHTML=`<small class="soft">Bước ${i+1}/${c.st.length}</small><div class="bar"><i style="width:${i/c.st.length*100}%"></i></div>${vit(s.v)}<p class="story">${esc(s.s)}</p><p class="q">${s.q}</p><div class="os"></div><div class="ex" aria-live="polite"></div>`;
    const os=el.querySelector('.os'),opts=shuf(s.o),bs=[];let sel=new Set(),done=false;
    opts.forEach(([t],j)=>{const b=document.createElement('button');b.className='opt';b.textContent=t;if(s.pick)b.setAttribute('aria-pressed',false);
      b.onclick=()=>{if(done)return;if(!s.pick){sel=new Set([j]);return reveal()}
        sel.has(j)?sel.delete(j):sel.size<s.pick&&sel.add(j);bs.forEach((z,k)=>z.setAttribute('aria-pressed',sel.has(k)));ok.disabled=sel.size!=s.pick;ok.textContent=`Chốt (${sel.size}/${s.pick})`};bs.push(b);os.append(b)});
    let ok;if(s.pick){ok=document.createElement('button');ok.className='btn';ok.disabled=true;ok.textContent=`Chốt (0/${s.pick})`;ok.onclick=()=>reveal();os.append(ok)}
    function reveal(){done=true;ok&&ok.remove();const mx=s.pick?1:2,p=[...sel].reduce((a,j)=>a+opts[j][1],0)/(s.pick||2);got+=p;log.push([s.q,p]);
      bs.forEach((b,j)=>{const g=opts[j][1],lab=s.pick?(g?'Nên làm':'Chưa phải lúc hoặc có hại'):['Có hại hoặc chậm trễ','Chấp nhận được','Hợp lý nhất'][g];b.disabled=true;b.classList.add(g==mx?'r':g?'m':sel.has(j)?'w':'z');
        b.innerHTML=`<span>${sel.has(j)?'<b>Bạn chọn.</b> ':''}${opts[j][0].replace(/</g,'&lt;')}</span><span class="fb"><b>${lab}.</b> ${esc(opts[j][2])}</span>`});
      const last=i+1>=c.st.length;el.querySelector('.ex').innerHTML=`<button class="btn">${last?'Nhìn lại ca này':'Diễn biến tiếp theo'}</button>`;el.querySelector('.ex button').onclick=()=>{i++;last?end():step();app.scrollIntoView()};
      (bs[[...sel][0]]).scrollIntoView({block:'nearest'})}}
  function end(){const sc=Math.round(got/c.st.length*100);db.ca[id]={s:sc,d:day()};save();const nx=CO_[CO_.indexOf(id)+1];
    el.innerHTML=`<h2>Nhìn lại ca này: ${sc}%</h2><table>${log.map(([q,p])=>`<tr><td>${q}</td><td>${p==1?'Hợp lý nhất':p>=.5?'Được một phần':'Cần xem lại'}</td></tr>`).join('')}</table>
    ${c.real?`<h3>Diễn biến thật</h3><p>${esc(c.real.out)}</p><p><a href="${c.real.u}" target="_blank" rel="noopener">Đọc bài gốc: ${c.real.t}</a></p>`:''}<h3>Mang về</h3><ul>${c.sum.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3>Chỗ còn tranh luận</h3><p>${esc(c.deb)}</p><h3>Bài nền tảng liên quan</h3><ul>${c.bg.map(b=>`<li><a href="#/bai/${b}">${LES[b].t}</a></li>`).join('')}</ul><p class="src">Nguồn: ${c.src}</p>
    <div class="row">${nx?`<a class="btn" href="#/ca/${nx}">Ca tiếp: ${CS[nx].t}</a>`:''}<button class="btn alt">Làm lại ca</button></div>`;el.querySelector('button').onclick=()=>casePage(id)}
  step()}
function secs(d){const g=[];d.forEach(l=>l.sec?g.push([l.sec,[]]):g[g.length-1][1].push(l));
  return g.map(([t,ls])=>`<div><h3>${t}</h3>${ls.map(l=>`<a class="les" href="#/bai/${l.id}"><i class="dot" style="--p:${prog(l)}%" title="Nhớ ${Math.round(prog(l))}%"></i><span><b>${l.t}</b><span>${l.goal}</span></span><em>${l.min} phút</em></a>`).join('')}</div>`).join('')}
function lesson(id){const l=LES[id];if(!l)return home();
  app.innerHTML=`<div class="${l.s}"><a class="crumb" href="#/">Tất cả bài</a><h1>${l.t}</h1><p class="soft">${l.en}. ${l.goal}</p><div class="lesson"><div>${esc(l.b)}<p class="key">${esc(l.key)}</p><p class="src">Nguồn: ${l.src}</p></div><div class="model"></div></div>
  <section class="quiz" data-id="${id}"><h2>Tự kiểm tra</h2><p>${l.q.length} câu, trả lời xong có giải thích.</p><button class="btn">Làm bài</button></section></div>`;
  const m=app.querySelector('.model');mount(m,M[l.m]);m.insertAdjacentHTML('afterbegin',`<p><b>Thử:</b> ${esc(l.try)}</p>`);
  const q=app.querySelector('.quiz');q.querySelector('button').onclick=()=>quiz(q,shuf(l.q.map((_,i)=>id+':'+i)),{end(){db.done[id]=1;save()}})}
function review(){const k=shuf(due()).slice(0,30);
  if(!k.length){const nd=Object.values(db.c).map(c=>c.d).sort((a,b)=>a-b)[0];app.innerHTML=`<h1>Hôm nay không còn câu nào đến hạn</h1><p>${nd?`Lượt ôn kế tiếp sau ${nd-day()} ngày.`:'Làm phần tự kiểm tra của một bài, các câu đó sẽ được xếp lịch ôn ở đây.'}</p><div class="row"><a class="btn" href="#/">Chọn bài học</a><a class="btn alt" href="#/thi">Thi thử</a></div>`;return}
  app.innerHTML='<h1>Ôn hôm nay</h1><div class="quiz" style="margin-top:12px"></div>';quiz(app.querySelector('.quiz'),k,{})}
function exam(){app.innerHTML=`<h1>Thi thử</h1><h2>Theo cấu trúc đề 128 vấn đề</h2><p>Chia câu theo trọng số 17 nhóm của Hội đồng Y khoa Quốc gia, tốc độ 77 giây mỗi câu như đề thật (280 câu, 360 phút). Nộp bài mới có đáp án.</p>${mockMenu()}<h2 style="margin-top:36px">Ôn trộn bài nền tảng</h2><p>Câu hỏi ngẫu nhiên, có giải thích ngay sau mỗi câu.</p><div class="quiz" style="margin-top:12px"><div class="row"><button class="btn" data-s="ct">20 câu chấn thương</button><button class="btn" data-s="noi">20 câu nội khoa</button><button class="btn alt" data-s="">30 câu cả hai</button></div></div>`;
  mockBind();const q=app.querySelector('.quiz');q.querySelectorAll('button').forEach(b=>b.onclick=()=>{const s=b.dataset.s;quiz(q,shuf(Object.keys(QS).filter(k=>s?QS[k].l.s==s:QS[k].l.s!='v')).slice(0,s?20:30),{mode:'exam'})})}
function stats(){const cs=Object.entries(db.c).filter(([k])=>QS[k]),r=cs.reduce((a,[,c])=>a+c.r,0),w=cs.reduce((a,[,c])=>a+c.w,0);
  const weak=Object.keys(BY).map(id=>{const c=BY[id].q.map((_,i)=>db.c[id+':'+i]).filter(Boolean),R=c.reduce((a,x)=>a+x.r,0),W=c.reduce((a,x)=>a+x.w,0);return[id,W,R+W]}).filter(x=>x[1]).sort((a,b)=>b[1]/b[2]-a[1]/a[2]).slice(0,8);
  app.innerHTML=`<h1>Tiến độ</h1><p>Đã làm ${Object.keys(db.ca).filter(i=>CS[i]).length}/${CO_.length} ca, học ${ORDER.filter(i=>db.done[i]).length}/${ORDER.length} bài, nắm ${VO.filter(l=>prog(l)==100).length}/128 vấn đề, đã gặp ${cs.length}/${Object.keys(QS).length} câu${r+w?`, trả lời đúng ${Math.round(r/(r+w)*100)}%`:''}.</p>`+
  (weak.length?`<h2>Bài hay sai nhất</h2><table>${weak.map(([id,W,T])=>`<tr><td><a href="${lk(BY[id])}">${BY[id].t}</a></td><td>sai ${W}/${T} lượt</td></tr>`).join('')}</table>`:'')+
  groupStats()+`<h2>Chuyển sang máy khác</h2><p>Tiến độ chỉ nằm trong trình duyệt này. Muốn học tiếp trên iPad hay máy tính, tải tệp rồi nạp ở máy kia. Trên iPhone và iPad, web mở từ biểu tượng ngoài màn hình chính lưu tiến độ riêng với Safari, nên hãy chọn một nơi để học.</p>${mem?'<p class="note bad">Trình duyệt đang chặn lưu trữ, tiến độ sẽ mất khi đóng trang. Tắt chế độ ẩn danh để lưu.</p>':''}
  <div class="row"><button class="btn" id="ex">Tải tệp tiến độ</button><button class="btn alt" id="im">Nạp tệp tiến độ</button><input type="file" id="fi" accept=".json,application/json" hidden></div><p id="msg" aria-live="polite"></p>`;
  $('#ex').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));a.download='on-y-khoa-tien-do.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)};
  $('#im').onclick=()=>$('#fi').click();
  $('#fi').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const x=JSON.parse(await f.text());if(!isDb(x))throw 0;if(Object.keys(db.c).length&&!confirm('Nạp tệp sẽ thay tiến độ hiện có trên máy này. Tiếp tục?'))return;db=clean(x);save();stats();$('#msg').textContent='Đã nạp tiến độ.'}catch(_){$('#msg').textContent='Tệp không đúng định dạng. Chọn tệp on-y-khoa-tien-do.json đã tải từ trang này.'}}}
function route(){clearInterval(tick);const[,p,id]=location.hash.split('/');({bai:()=>lesson(id),ca:()=>casePage(id),truc,on:review,thi:exam,128:hub128,vd:()=>vdPage(+id),de:mockRun,ylenh:()=>ylPage(id),'tien-do':stats}[p]||home)();nav();scrollTo(0,0);
  document.title=(p=='bai'&&LES[id]?LES[id].t+' | ':p=='ca'&&CS[id]?CS[id].t+' | ':p=='vd'&&VD[id]?VD[id].t+' | ':'')+'Ôn Y Khoa'}
addEventListener('hashchange',()=>{route();app.focus({preventScroll:true})});route();
/* Phím 1–4 chọn đáp án */
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||!/^[1-4]$/.test(e.key))return;const b=app.querySelectorAll('.quiz .opt,.mq .opt')[e.key-1];if(b&&!b.disabled)b.click()});
if('serviceWorker'in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
