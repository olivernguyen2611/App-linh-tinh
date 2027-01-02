/* Bé Lớn Từng Ngày. Dữ liệu chỉ nằm trong IndexedDB "be-lon" trên máy này. */
const $=(s,g=document)=>g.querySelector(s),A=$('#app'),HOP=$('#hop');
const h=X_,uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const HN=()=>T.homNay();
/* ---------- lưu trữ ---------- */
const PHIEN=1;
const moiTinh=()=>({v:PHIEN,be:[],chon:null,saoLuu:null,doi:false,caiBoQua:false});
let S=moiTinh(),DB=null,loiLuu='';
const moDB=()=>new Promise((k,l)=>{const r=indexedDB.open('be-lon',1);r.onupgradeneeded=()=>r.result.createObjectStore('kho');r.onsuccess=()=>k(r.result);r.onerror=()=>l(r.error)});
const docDB=()=>new Promise((k,l)=>{const r=DB.transaction('kho').objectStore('kho').get('du-lieu');r.onsuccess=()=>k(r.result);r.onerror=()=>l(r.error)});
const ghiDB=d=>new Promise((k,l)=>{const t=DB.transaction('kho','readwrite');t.objectStore('kho').put(d,'du-lieu');t.oncomplete=k;t.onerror=t.onabort=()=>l(t.error)});
const kenh='BroadcastChannel'in window?new BroadcastChannel('be-lon'):null;
if(kenh)kenh.onmessage=async()=>{const d=await docDB().catch(()=>null);if(d){S=nangCap(d);if(!/^#\/(do|be)/.test(location.hash))ve()}};
async function luu(doi=true){if(doi)S.doi=true;try{await ghiDB(JSON.parse(JSON.stringify(S)));loiLuu='';kenh&&kenh.postMessage(1);return true}catch(e){loiLuu='Chưa lưu được vào máy. Mẹ kiểm tra bộ nhớ điện thoại, rồi xuất tệp sao lưu ngay.';bao(loiLuu);return false}}
/* Đổi cấu trúc dữ liệu thì tăng PHIEN và thêm bước ở đây, không xóa dữ liệu cũ */
function nangCap(d){return lamSach(d)}
const so=(v,a,b)=>typeof v=='number'&&isFinite(v)&&v>=a&&v<=b?v:null,chuoi=(v,n)=>typeof v=='string'?v.slice(0,n):'';
const ngayDung=v=>typeof v=='string'&&T.ngayHopLe(v);
function lamSach(d){
  if(!d||typeof d!='object'||!Array.isArray(d.be))throw Error('Tệp này không phải tệp sao lưu của app.');
  if(d.v>PHIEN)throw Error('Tệp này tạo từ bản app mới hơn. Mẹ cập nhật app rồi thử lại.');
  const k=moiTinh();k.saoLuu=ngayDung(d.saoLuu)?d.saoLuu:null;k.doi=!!d.doi;k.caiBoQua=!!d.caiBoQua;
  for(const b of d.be){if(!b||!ngayDung(b.sinh)||!['trai','gai'].includes(b.gioi))throw Error('Tệp bị hỏng: thiếu ngày sinh hoặc giới tính của bé.');
    const o={id:chuoi(b.id,40)||uid(),ten:chuoi(b.ten,40),gioi:b.gioi,sinh:b.sinh,tuan:so(b.tuan,22,44),ngayThai:so(b.ngayThai,0,6)||0,nuoi:['me','ct','ca'].includes(b.nuoi)?b.nuoi:null,hoi:chuoi(b.hoi,2000),mat:chuoi(b.mat,500),sapTu:so(b.sapTu,0,9e15),do:[],nhat:{},moc:{},tiem:{}};
    for(const x of Array.isArray(b.do)?b.do:[]){if(!x||!ngayDung(x.ngay))continue;const y={id:chuoi(x.id,40)||uid(),ngay:x.ngay,nang:so(x.nang,.3,60),dai:so(x.dai,20,140),dau:so(x.dau,15,65),tu:x.tu=='dung'?'dung':'nam',noi:x.noi=='yte'?'yte':'nha',ghi:chuoi(x.ghi,300),sua:so(x.sua,0,9e15)||0};if(y.nang||y.dai||y.dau)o.do.push(y)}
    for(const n in b.nhat||{})if(ngayDung(n)){const x=b.nhat[n]||{};o.nhat[n]={bu:so(x.bu,0,60)||0,ta:so(x.ta,0,40)||0,sap:so(x.sap,0,600)||0}}
    for(const n in b.moc||{})if(/^\d+-\d-\d+$/.test(n)&&['co','chua','ko'].includes(b.moc[n]))o.moc[n]=b.moc[n];
    for(const n in b.tiem||{})if(/^[\w-]{1,20}$/.test(n)&&(b.tiem[n]=='x'||ngayDung(b.tiem[n])))o.tiem[n]=b.tiem[n];
    xep(o);k.be.push(o)}
  k.chon=k.be.some(b=>b.id==d.chon)?d.chon:(k.be[0]||{}).id||null;return k}
const xep=b=>b.do.sort((a,c)=>a.ngay<c.ngay?-1:a.ngay>c.ngay?1:(a.sua||0)-(c.sua||0));
const BE=()=>S.be.find(b=>b.id==S.chon)||S.be[0];
/* ---------- tiện ích ---------- */
let hen;function bao(s,nut,lam){const t=$('#toast');t.innerHTML=`<span>${h(s)}</span>${nut?`<button>${h(nut)}</button>`:''}`;t.className='hien';if(nut)$('button',t).onclick=()=>{t.className='';lam()};clearTimeout(hen);hen=setTimeout(()=>t.className='',nut?9000:3800)}
function hop(html){HOP.innerHTML=html;if(!HOP.open)HOP.showModal();HOP.scrollTop=0}
HOP.addEventListener('click',e=>{if(e.target==HOP)HOP.close()});
const hoi=(t,s,ok)=>new Promise(k=>{hop(`<h2>${h(t)}</h2><p>${h(s)}</p><div class="hang2"><button class="phu" value="0">Quay lại</button><button class="chinh" value="1">${h(ok)}</button></div>`);HOP.querySelectorAll('button').forEach(b=>b.onclick=()=>{k(b.value=='1');HOP.close()});HOP.addEventListener('close',()=>k(false),{once:true})});
const tuoiChu=(be,ng=HN())=>{const t=T.thangNgay(be.sinh,ng);return t.thang<1?`${t.ngay} ngày`:t.thang<24?`${t.thang} tháng${t.ngay?` ${t.ngay} ngày`:''}`:`${Math.floor(t.thang/12)} tuổi${t.thang%12?` ${t.thang%12} tháng`:''}`};
const thangTuoi=(be,ng=HN())=>T.thangNgay(be.sinh,ng).thang;
const hcChu=(be,ng=HN())=>{const t=T.tuoi(be,ng);return t.hieuChinh==null?'':t.hieuChinh<0?`chưa đủ 40 tuần (còn ${-t.hieuChinh} ngày)`:tuoiChu({sinh:T.congNgay(be.sinh,t.that-t.hieuChinh)},ng)};
const n$=(...m)=>`<button class="nguon" data-a="nguon" data-x="${m.flat().join(',')}">Nguồn</button>`;
const V={nha:'M4 11.500 12 5l8 6.500V20H4z',cong:'M12 5v14M5 12h14',sau:'M14 6l-6 6 6 6',caidat:'M5 7h9M18 7h1M5 12h2M11 12h8M5 17h8M17 17h2M14 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M7 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M13 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
binh:'M9 3h6M10 3v3l-2 3v11h8V9l-2-3V3M8 13h3M8 16.500h3',tu:'M6 3h12v18H6zM6 10h12M9 6v1.500M9 13v3',nang:'M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400',ngu:'M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500',sap:'M3 17h18M5 17c0-4 4-5 8-5M16.500 7.500a2.700 2.700 0 1 0 0 5.400 2.700 2.700 0 1 0 0-5.400M14 17v-3',bat:'M3.500 11h17a8.500 8.500 0 0 1-17 0zM8 7c0-1.500 1.500-1.500 1.500-3M13 7c0-1.500 1.500-1.500 1.500-3',cam:'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 1 0 0-17M6 6l12 12',
tim:'M5 11c3-3 5-1.500 7-1.500S16 8 19 11c-2 5-12 5-14 0zM5 11h14',tho:'M12 4v8M12 12c-2-3-7 0-7 5 0 3 5 3 6 0M12 12c2-3 7 0 7 5 0 3-5 3-6 0',li:'M5 9c1.500 1.500 3.500 1.500 5 0M14 9c1.500 1.500 3.500 1.500 5 0M10 16h4',giat:'M13 3 6 13h5l-1 8 8-11h-5z',ban:'M12 4a8 8 0 1 0 0 16 8 8 0 1 0 0-16M9 9h.01M14 8h.01M15 13h.01M10 14h.01M12.500 11h.01',co:'M9 4a3 3 0 0 0 0 7v3M15 4a3 3 0 0 1 0 7v3M5 20c0-4 3-6 7-6s7 2 7 6',bu:'M9 3h6M10 3v3l-2 3v11h8V9l-2-3V3M4 4l16 16',non:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11zM9.500 14l5 0',nuoc:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z',sot:'M10 4a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0zM12 9v7',
sua:'M5 19l1-4L16 5l3 3L9 18z',xoa:'M5 7h14M9 7V4.500h6V7M7 7l1 13h8l1-13',to:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${V[n]}"/></svg>`;
const dau=(t,ve,phai='')=>`<header class="dau">${ve!=null?`<a class="tron" href="#/${ve}" aria-label="Quay lại">${ic('sau')}</a>`:''}<h1>${h(t)}</h1>${phai}</header>`;
const doan=(ten,ds,chon)=>`<div class="doan" role="group" aria-label="${h(ten)}">${ds.map(([k,t])=>`<a href="#/${k}"${k==chon?' aria-current="true"':''}>${h(t)}</a>`).join('')}</div>`;
const chonNut=(ten,nhan,ds,gt)=>`<fieldset><legend>${h(nhan)}</legend><div class="doan">${ds.map(([k,t])=>`<label><input type="radio" name="${ten}" value="${k}"${k==gt?' checked':''}><span>${h(t)}</span></label>`).join('')}</div></fieldset>`;
const MUC=['Chưa thấy điểm cần lưu ý ở số đo này','Nên hỏi bác sĩ','Nên đi khám sớm'];
const thu=n=>{const d=new Date(n+'T12:00');return['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'][d.getDay()]};
/* ---------- cài ra màn hình chính ---------- */
const daCai=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1);
const TRONGAPP=/Zalo|FBAN|FBAV|FB_IAB|Instagram|Line\//i.test(navigator.userAgent);
let moiCai=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();moiCai=e;if(!S.be.length)ve()});
const mocCai=()=>TRONGAPP?`<p><b>Mẹ đang mở trong một app khác.</b> Bấm nút ba chấm, chọn mở bằng ${IOS?'Safari':'Chrome'}, rồi làm tiếp. Nhập ở đây thì số đo có thể mất.</p>`
:IOS?`<ol class="buoc"><li>Bấm nút <b>Chia sẻ</b> <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M6 11H5v10h14V11h-1"/></svg> của Safari.</li><li>Chọn <b>Thêm vào MH chính</b>.</li><li>Mở app từ biểu tượng mới, rồi nhập số đo ở đó.</li></ol><p class="nho">Safari có thể xóa dữ liệu của trang web sau 7 ngày không dùng. App trên màn hình chính không bị vậy, nhưng có chỗ lưu riêng, không thấy số đo mẹ đã nhập trong Safari.</p>`
:moiCai?`<button class="chinh rong" data-a="cai">Cài app vào máy</button>`:`<p>Mở menu của trình duyệt, chọn <b>Thêm vào màn hình chính</b> hoặc <b>Cài đặt ứng dụng</b>.</p>`;
/* ---------- các trang ---------- */
const TR={};let vuon=null,khoaDong=0,chonDo=null,bd={c:'nang',den:null},tep=null;
const chim=`<svg viewBox="0 0 120 110" aria-hidden="true"><path d="M60 26v-9" stroke="#5a9e5c" stroke-width="3" fill="none"/><ellipse cx="51" cy="14" rx="9" ry="5" fill="#7cc576" transform="rotate(20 51 14)"/><ellipse cx="69" cy="14" rx="9" ry="5" fill="#7cc576" transform="rotate(-20 69 14)"/><path d="M48 97v7M72 97v7" stroke="#f2935c" stroke-width="5" stroke-linecap="round"/><ellipse cx="60" cy="62" rx="40" ry="37" fill="#ffe08a"/><ellipse cx="60" cy="72" rx="28" ry="25" fill="#fff6dc"/><ellipse cx="21" cy="66" rx="7" ry="16" fill="#f7cb5f" transform="rotate(14 21 66)"/><ellipse cx="99" cy="66" rx="7" ry="16" fill="#f7cb5f" transform="rotate(-14 99 66)"/><circle cx="46" cy="53" r="4" fill="#2b3a4a"/><circle cx="74" cy="53" r="4" fill="#2b3a4a"/><ellipse cx="37" cy="63" rx="5" ry="3.500" fill="#ffb3a1"/><ellipse cx="83" cy="63" rx="5" ry="3.500" fill="#ffb3a1"/><path d="M54 60h12l-6 8z" fill="#f2935c"/></svg>`;
const vuonSVG=(t,hoa)=>{const c=40+70*(1-Math.exp(-t/20)),n=Math.round(4+Math.min(t,36)*.3);let l='';for(let i=0;i<n;i++){const y=168-c*(.3+.7*(i+1)/n),s=i%2?1:-1;l+=`<ellipse cx="${118+s*14}" cy="${y}" rx="14" ry="6.500" fill="${i%3?'#67b56b':'#86cb74'}" transform="rotate(${s*-22} ${118+s*14} ${y})"/>`}
  let f='';for(let i=0;i<Math.min(7,hoa);i++){const x=[60,84,146,40,166,190,300][i],y=[186,198,200,180,186,202,190][i],m=['#ffa9b8','#ffd166','#c9b6ff','#fff','#ffb38a','#a9d8ff','#ffc2dd'][i];f+=`<path d="M${x} ${y}v-16" stroke="#5ea568" stroke-width="2.500"/>`+[0,72,144,216,288].map(a=>`<circle cx="${x+5*Math.cos(a/57.3)}" cy="${y-18+5*Math.sin(a/57.3)}" r="4" fill="${m}"/>`).join('')+`<circle cx="${x}" cy="${y-18}" r="3" fill="#ffb84d"/>`}
  return`<svg viewBox="0 0 360 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><ellipse cx="60" cy="235" rx="200" ry="75" fill="#79b97a"/><ellipse cx="310" cy="238" rx="200" ry="80" fill="#86c487"/><ellipse cx="180" cy="262" rx="290" ry="98" fill="#8fca86"/><ellipse cx="118" cy="170" rx="20" ry="6" fill="#9b7357"/><path d="M118 170q4 ${-c/2} 0 ${-c}" stroke="#5a9e5c" stroke-width="5" fill="none"/>${l}${f}<g transform="translate(192 100) scale(.85)">${chim.replace(/<svg[^>]*>|<\/svg>/g,'')}</g></svg>`};
const soHoa=be=>{let n=0;for(let i=0;i<7;i++){const x=T.congNgay(HN(),-i);if(be.nhat[x]||be.do.some(d=>d.ngay==x))n++}return n};
function theMoi(be){
  const i=be.do.length-1;if(i<0)return`<section class="the"><h2>Chưa có số đo</h2><p>Nhập lần cân đo gần nhất trong sổ khám để bắt đầu. Có thêm các lần cũ thì đường cong sẽ rõ hơn.</p></section>`;
  const d=be.do[i],x=T.nhanXet(be,be.do,i);
  return`<section class="the"><div class="hang"><h2>Lần đo gần nhất</h2><a href="#/do/${d.id}">${T.ngayVN(d.ngay)}</a></div>
  <dl class="ba"><div><dt>Cân nặng</dt><dd>${SO(d.nang,2)}<small>kg</small></dd></div><div><dt>${d.tu=='dung'?'Chiều cao':'Chiều dài'}</dt><dd>${SO(d.dai)}<small>cm</small></dd></div><div><dt>Vòng đầu</dt><dd>${SO(d.dau)}<small>cm</small></dd></div></dl>${nhanXetHTML(x)}</section>`}
function nhanXetHTML(x){
  if(x.lucSinh)return`<p class="nx m0">Số đo những ngày đầu chỉ dùng để vẽ biểu đồ và cho bác sĩ xem.</p>`;
  const li=a=>`<ul>${a.map(e=>`<li>${h(e.chu)}</li>`).join('')}</ul>`,it=x.y.length>4?3:4;
  return`<div class="nx m${x.muc}"><b>${MUC[x.muc]}</b>${x.muc==2?'<p>Mẹ đưa bé đi khám sớm và cho bác sĩ xem tab Đi khám. Bé bỏ bú, li bì hoặc khó thở thì đi ngay.</p>':x.muc?'<p>Đo lại một lần cho chắc, rồi đưa bác sĩ xem tab Đi khám.</p>':''}${x.y.length?li(x.y.slice(0,it)):''}${x.y.length>it?`<details><summary>Xem thêm ${x.y.length-it} điều</summary>${li(x.y.slice(it))}</details>`:''}</div><div class="hang nho"><span>Thấy bé không ổn thì cứ đi khám, không cần chờ app báo.</span>${n$('who','doc','cdcwho','app')}</div>`}
TR['']=()=>{const be=BE(),t=thangTuoi(be),nh=be.nhat[HN()]||{bu:0,ta:0},hc=hcChu(be),gio=new Date().getHours(),dem=gio>=18||gio<5;
  const cuoi=be.do.filter(d=>d.nang).pop();let lan='';
  if(cuoi){const c=t<6?30:t<12?61:91,k=T.congNgay(cuoi.ngay,c);lan=k>HN()?`Lần cân tới: khoảng ${T.ngayVN(k)}. Không cần cân dày hơn.`:'Đã đến lúc cân đo lại.'}
  const nhac=S.doi&&be.do.length&&(!S.saoLuu||T.soNgay(S.saoLuu,HN())>30);
  return{html:`<div class="vuon ${dem?'dem':''}"><div class="canh" id="canh">${vuonSVG(t,soHoa(be))}</div><div class="ten"><div><h1>${h(be.ten||'Bé')}</h1><p>${tuoiChu(be)}${hc?`<br>Tuổi hiệu chỉnh: ${hc}`:''}</p></div><a class="tron" href="#/cai-dat" aria-label="Cài đặt">${ic('caidat')}</a></div></div>
  <div class="trang"><a class="chinh rong to" href="#/do/moi">${ic('cong')}Đo hôm nay</a>${lan?`<p class="nho giua">${lan}</p>`:''}
  <a class="nguy" href="#/nguy-hiem">${ic('sot')}<span>Dấu hiệu cần đi khám ngay</span></a>
  ${loiLuu?`<p class="nx m2">${h(loiLuu)}</p>`:''}
  ${t<3?`<p class="nx m1"><b>App soạn cho bé từ 3 tháng.</b> Bé nhỏ hơn cần theo lời dặn riêng của bác sĩ. Sốt từ 38°C là đi khám ngay.</p>`:''}${t>=60?'<p class="nx m1">Chuẩn trong app chỉ dùng cho bé dưới 5 tuổi.</p>':''}
  ${theMoi(be)}
  <section class="the"><div class="hang"><h2>Hôm nay</h2><a href="#/nhat-ky/ngay">Xem nhật ký</a></div>${dem2(nh)}</section>
  ${nhac?`<section class="the"><h2>Sao lưu số đo của bé</h2><p>${S.saoLuu?'Lần sao lưu trước đã hơn 30 ngày.':'Số đo chỉ nằm trên máy này. Mất máy là mất số đo.'}</p><button class="phu" data-a="xuat">Tạo tệp sao lưu</button></section>`:''}
  ${DUYET?'':'<p class="nho giua">Bản thử nghiệm. Nội dung chưa được bác sĩ nhi duyệt.</p>'}</div>`,
  sau:()=>bat3D(t,soHoa(be),dem)}};
const dem2=nh=>`<div class="dem2">${[['bu','Cữ bú'],['ta','Tã ướt']].map(([k,t])=>`<div><span>${t}</span><div><button class="tron" data-a="bot" data-x="${k}" aria-label="Bớt một, ${t}">−</button><output id="o-${k}">${nh[k]||0}</output><button class="tron" data-a="them" data-x="${k}" aria-label="Thêm một, ${t}">+</button></div></div>`).join('')}</div>`;
async function bat3D(t,hoa,dem){const k=khoaDong,c=$('#canh');try{const w=document.createElement('canvas');if(!(w.getContext('webgl2')))return;await new Promise(r=>setTimeout(r,120));const m=await import('./vuon.js?v=1');if(k!=khoaDong||!c.isConnected)return;
  const v=m.moVuon(c,{thang:t,hoa,dem,giam:matchMedia('(prefers-reduced-motion: reduce)').matches});if(v){vuon=v;c.classList.add('co3d');c.addEventListener('mat3d',()=>{c.classList.remove('co3d');vuon=null},{once:true})}}catch(e){}}
/* biểu đồ */
const KHOANG=[[6,'6 tháng'],[12,'12 tháng'],[24,'2 tuổi'],[60,'5 tuổi']];
const denTu=be=>{const d=be.do[be.do.length-1],t=Math.max(0,T.tuoi(be,d?d.ngay:HN()).dung)/30.4375;return(KHOANG.find(k=>t<=k[0]-.3)||KHOANG[3])[0]};
const toi=()=>matchMedia('(prefers-color-scheme: dark)').matches;
TR['bieu-do']=()=>{const be=BE(),den=bd.den||denTu(be),c=bd.c,W=Math.min(600,innerWidth)-28,b=bieuDo(be,{c,W,H:Math.round(Math.min(440,Math.max(320,innerHeight*.5))),den,chon:chonDo,m:toi()?MAUTOI:MAUSANG});
  const i=be.do.findIndex(d=>d.id==chonDo),d=be.do[i];
  return{html:`${dau('Biểu đồ')}<div class="trang"><div class="doan bon" role="group" aria-label="Chọn biểu đồ">${[['nang','Cân nặng'],['dai','Chiều dài'],['nd','Nặng/dài'],['dau','Vòng đầu']].map(([k,t])=>`<button data-a="bd" data-x="${k}" aria-pressed="${k==c}">${t}</button>`).join('')}</div>
  <section class="the bd"><div class="hang"><h2>${TRUC[c].t}</h2><button class="tron" data-a="to" aria-label="Phóng to, xoay ngang">${ic('to')}</button></div>${veSVG(b,TRUC[c].t)}
  ${c=='nd'?'':`<div class="doan nhoN" role="group" aria-label="Khoảng tuổi">${KHOANG.map(([k,t])=>`<button data-a="den" data-x="${k}" aria-pressed="${k==den}">${t}</button>`).join('')}</div>`}</section>
  ${d?chiTiet(be,i):`<p class="nho giua">${b.so?'Chạm vào một điểm để xem số đo.':'Chưa có số đo cho biểu đồ này.'}</p>`}
  <details class="the"><summary>Đọc biểu đồ thế nào</summary><ul><li>Đường <b>0</b> là mức giữa của trẻ khỏe mạnh cùng tuổi, cùng giới. Bé không cần nằm đúng đường này.</li><li>Nhìn hướng đi qua nhiều lần đo. Đường của bé nên đi lên gần song song với các đường chuẩn.</li><li>Nên hỏi bác sĩ khi đường đi ngang, dốc xuống, hoặc bé nằm dưới <b>−2</b>.</li></ul>${n$('who','doc')}</details></div>`}};
function chiTiet(be,i){const d=be.do[i],x=T.nhanXet(be,be.do,i),z=x.k.z,dg=(t,v,dv,m)=>v?`<tr><th>${t}</th><td>${v} ${dv}</td><td>${m==null?'':DAU(m)+' SD'}</td></tr>`:'';
  return`<section class="the"><div class="hang"><h2>${T.ngayVN(d.ngay)}</h2><a href="#/do/${d.id}">Sửa</a></div><p class="nho">${tuoiChu(be,d.ngay)}${x.k.tuoi.loai=='hc'?', hiệu chỉnh '+hcChu(be,d.ngay):''} · đo ở ${d.noi=='yte'?'cơ sở y tế':'nhà'}</p>
  <table class="so">${dg('Cân nặng',d.nang&&SO(d.nang,2),'kg',z.nang)}${dg(d.tu=='dung'?'Chiều cao':'Chiều dài',d.dai&&SO(d.dai),'cm',z.dai)}${dg('Vòng đầu',d.dau&&SO(d.dau),'cm',z.dau)}${z.nd!=null?`<tr><th>Nặng theo dài</th><td></td><td>${DAU(z.nd)} SD</td></tr>`:''}</table>
  ${x.k.doi?`<p class="nho">Đo ${d.tu=='dung'?'đứng':'nằm'} ở tuổi này nên app tính theo ${SO(x.k.dai)} cm (${x.k.doi>0?'cộng':'trừ'} 0,7 cm theo WHO).</p>`:''}${nhanXetHTML(x)}${d.ghi?`<p class="nho">Ghi chú: ${h(d.ghi)}</p>`:''}</section>`}
function phongTo(){const doc=innerHeight>innerWidth,a=(doc?innerHeight:innerWidth)-90,b=(doc?innerWidth:innerHeight)-24,be=BE(),x=bieuDo(be,{c:bd.c,W:a,H:b,den:bd.den||denTu(be),co:13,m:toi()?MAUTOI:MAUSANG});
  const e=document.createElement('div');e.id='lon';e.setAttribute('role','dialog');e.setAttribute('aria-label',TRUC[bd.c].t);e.innerHTML=`<div${doc?' class="xoay"':''} style="width:${a}px;height:${b}px">${veSVG(x,TRUC[bd.c].t)}</div><button class="tron" aria-label="Đóng">✕</button>`;
  const dong=()=>{e.remove();removeEventListener('resize',dong);removeEventListener('keydown',p);removeEventListener('hashchange',dong)},p=k=>{if(k.key=='Escape')dong()};$('button',e).onclick=dong;addEventListener('resize',dong);addEventListener('keydown',p);addEventListener('hashchange',dong);document.body.append(e);$('button',e).focus()}
/* nhật ký */
const NK=[['nhat-ky','Số đo'],['nhat-ky/ngay','Hằng ngày'],['nhat-ky/moc','Mốc']];
TR['nhat-ky']=p=>{const be=BE();let y='';
  if(p=='ngay'){const n=be.nhat[HN()]||{bu:0,ta:0,sap:0},ds=Object.keys(be.nhat).filter(x=>x!=HN()).sort().reverse().slice(0,30);
    y=`<section class="the"><h2>Hôm nay, ${T.ngayVN(HN())}</h2>${dem2(n)}${bamSap(be,n)}</section><p class="nho">Không bắt buộc ghi. So với thói quen của chính bé: bú hoặc tã ướt giảm hẳn thì <a href="#/nguy-hiem">xem dấu hiệu nguy hiểm</a>.</p>${ds.length?`<section class="the"><h2>Những ngày trước</h2><table class="so"><tr><th>Ngày</th><th>Cữ bú</th><th>Tã ướt</th><th>Nằm sấp</th></tr>${ds.map(x=>`<tr><td>${T.ngayVN(x)}</td><td>${be.nhat[x].bu}</td><td>${be.nhat[x].ta}</td><td>${be.nhat[x].sap} phút</td></tr>`).join('')}</table></section>`:''}`}
  else if(p&&p.startsWith('moc'))y=trangMoc(be,p.split('/')[1]);
  else y=`<a class="chinh rong" href="#/do/moi">${ic('cong')}Thêm số đo</a>${be.do.length?`<ul class="ds">${be.do.map((d,i)=>{const x=T.nhanXet(be,be.do,i);return`<li><a href="#/do/${d.id}"><span><b>${T.ngayVN(d.ngay)}</b><small>${tuoiChu(be,d.ngay)} </small></span><span>${[d.nang&&SO(d.nang,2)+' kg',d.dai&&SO(d.dai)+' cm'].filter(Boolean).join(' · ')}<small>${[d.dau&&'đầu '+SO(d.dau)+' cm',d.noi=='yte'?'cơ sở y tế':'nhà'].filter(Boolean).join(' · ')}</small>${x.muc?`<small class="m${x.muc}">${MUC[x.muc]}</small>`:''}</span></a></li>`}).reverse().join('')}</ul>`:`<div class="trong">${chim}<p>Chưa có số đo nào. Mẹ có thể nhập cả các lần cân cũ trong sổ khám.</p></div>`}`;
  return{html:`${dau('Nhật ký')}<div class="trang">${doan('Nhật ký',NK,'nhat-ky'+(p?'/'+p.split('/')[0]:''))}${y}</div>`,sau:chaySap}};
const bamSap=(be,n)=>`<div class="sap">${ic('sap')}<span>Nằm sấp: <b>${n.sap||0} phút</b><small>mỗi ngày ít nhất 30 phút, chia nhiều lần, luôn có người trông</small></span><button class="phu" data-a="sap">${be.sapTu?'Dừng <span id="dh"></span>':'Bắt đầu'}</button></div>`;
function chaySap(){const k=khoaDong,f=()=>{const o=$('#dh'),be=BE();if(k!=khoaDong||!o||!be.sapTu)return;const s=Math.max(0,Math.floor((Date.now()-be.sapTu)/1e3));o.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');setTimeout(f,500)};f()}
function trangMoc(be,ch){const t=T.tuoi(be,HN()).dung/30.4375,i=MOC.findIndex(m=>m[0]>t),toiI=i<0?MOC.length-1:i,m=MOC.find(x=>x[0]==ch)||MOC[toiI],qua=m[0]<=t;
  const chua=Object.keys(be.moc).filter(k=>+k.split('-')[0]==m[0]&&be.moc[k]=='chua').length;
  return`<div class="cuon" role="group" aria-label="Chọn mốc">${MOC.map(x=>`<a href="#/nhat-ky/moc/${x[0]}"${x==m?' aria-current="true"':''}>${x[1]}</a>`).join('')}</div>
  <p class="nho">${qua?'Mốc này đã qua. Mẹ rà lại một lượt.':m==MOC[toiI]?'Mốc sắp tới. Bé có thể chưa làm được hết.':'Mốc của những tháng sau, xem trước cho biết.'}${T.laNon(be)?' Bé sinh non: app tính theo tuổi hiệu chỉnh.':''}</p>
  ${qua&&chua?`<p class="nx m1"><b>Nên hỏi bác sĩ</b> Có ${chua} điều bé chưa làm được ở mốc đã qua.</p>`:''}
  ${NHOM.map((g,a)=>m[2][a]?`<section class="the"><h2>${g}</h2>${m[2][a].map((s,b)=>{const k=`${m[0]}-${a}-${b}`,v=be.moc[k];return`<div class="moc"><span>${h(s)}</span><div role="group" aria-label="${h(s)}">${[['co','Được'],['chua','Chưa'],['ko','Chưa chắc']].map(([q,w])=>`<button data-a="moc" data-x="${k}:${q}" aria-pressed="${v==q}">${w}</button>`).join('')}</div></div>`}).join('')}</section>`:'').join('')}
  <section class="the"><h2>Bé mất kỹ năng đã có</h2><p>Trước làm được, nay không làm nữa: đưa bé đi khám sớm.</p><label class="o">Ghi lại điều mẹ thấy<textarea id="mat" rows="2" maxlength="500">${h(be.mat)}</textarea></label></section>
  <div class="hang nho"><span>Danh sách này không dùng để chẩn đoán.</span>${n$('moc')}</div>`}
/* nhập số đo */
TR.do=id=>{const be=BE(),d=be.do.find(x=>x.id==id),t=T.soNgay(be.sinh,d?d.ngay:HN()),tr=be.do[be.do.length-1],v=(x,n)=>x?SO(x,n):'';
  if(!d&&id!='moi')return{di:'nhat-ky'};
  return{html:`${dau(d?'Sửa số đo':'Thêm số đo',d?'nhat-ky':'')}<form class="trang" id="fdo" novalidate autocomplete="off">
  <label class="o">Ngày đo<input type="date" name="ngay" value="${d?d.ngay:HN()}" min="${be.sinh}" max="${HN()}" required></label>
  ${[['nang','Cân nặng','kg',2,'6,20'],['dai','Chiều dài, chiều cao','cm',1,'60,5'],['dau','Vòng đầu','cm',1,'40,0']].map(([k,n,dv,s,g])=>`<label class="o so1">${n}<span><input name="${k}" inputmode="decimal" value="${d?v(d[k],s):''}" placeholder="${tr&&tr[k]&&!d?'lần trước '+SO(tr[k],s):'ví dụ '+g}"><i>${dv}</i></span></label>`).join('')}
  ${chonNut('tu','Đo chiều dài khi bé',[['nam','Nằm'],['dung','Đứng']],d?d.tu:t<731?'nam':'dung')}
  ${chonNut('noi','Đo ở đâu',[['nha','Ở nhà'],['yte','Cơ sở y tế']],d?d.noi:tr?tr.noi:'nha')}
  <label class="o">Ghi chú<input name="ghi" maxlength="300" value="${h(d?d.ghi:'')}"></label><p class="loi" role="alert"></p>
  <button class="chinh rong to">Lưu</button>${d?`<button type="button" class="chu do" data-a="xoado" data-x="${d.id}">${ic('xoa')}Xóa lần đo này</button>`:''}<a class="nho giua" href="#/cham-soc/do">Cách cân đo cho đúng</a></form>`,
  sau:()=>{$('#fdo').onsubmit=async e=>{e.preventDefault();await luuDo(e.target,d)}}}};
const docSo=s=>{s=s.trim().replace(/\s/g,'').replace(',','.');return s==''?null:/^\d+(\.\d+)?$/.test(s)?+s:NaN};
async function luuDo(f,cu){const be=BE(),loi=(s,o)=>{$('.loi',f).textContent=s;if(o)f.elements[o].focus()},x={ngay:f.ngay.value,tu:f.tu.value,noi:f.noi.value,ghi:f.ghi.value.trim(),sua:Date.now()};
  if(!T.ngayHopLe(x.ngay)||x.ngay<be.sinh||x.ngay>HN())return loi('Ngày đo phải từ ngày sinh đến hôm nay.','ngay');
  for(const[k,a,b,t]of[['nang',.3,60,'Cân nặng tính bằng kg, ví dụ 6,20.'],['dai',20,140,'Chiều dài tính bằng cm, ví dụ 60,5.'],['dau',15,65,'Vòng đầu tính bằng cm, ví dụ 40,0.']]){const v=docSo(f[k].value);if(v!=null&&!(v>=a&&v<=b))return loi(t,k);x[k]=v==null?null:k=='nang'?Math.round(v*1000)/1000:Math.round(v*10)/10}
  if(!x.nang&&!x.dai&&!x.dau)return loi('Nhập ít nhất một số đo.','nang');
  const vl=T.voLy(T.cham(be,x).z);if(vl.length&&!await hoi('Số này đúng không?',`${vl.map(k=>({nang:`Cân nặng ${SO(x.nang,2)} kg`,dai:`Chiều dài ${SO(x.dai)} cm`,dau:`Vòng đầu ${SO(x.dau)} cm`,nd:`Cân nặng ${SO(x.nang,2)} kg với chiều dài ${SO(x.dai)} cm`})[k]).join('; ')} rất khác thường với tuổi của bé. Mẹ xem lại giúp nhé.`,'Đúng, cứ lưu'))return;
  x.id=cu?cu.id:uid();be.do=be.do.filter(d=>d.id!=x.id);be.do.push(x);xep(be);chonDo=x.id;if(!await luu())return;if(!cu&&be.do.length==1)xinGiu();
  bd={c:x.nang?'nang':x.dai?'dai':'dau',den:null};di('bieu-do');bao('Đã lưu số đo')}
/* dấu hiệu nguy hiểm */
TR['nguy-hiem']=()=>({html:`${dau('Cần đi khám ngay','')}<div class="trang"><a class="goi" href="tel:115">Gọi 115</a>${NGUY.map(g=>`<section class="the ${g.cap?'gap':''}"><h2>${g.t}</h2><ul class="dh">${g.y.map(([i,s])=>`<li>${ic(i)}<span>${h(s)}</span></li>`).join('')}</ul>${g.ghi?`<p class="nho">${h(g.ghi)}</p>`:''}${n$(g.n)}</section>`).join('')}
  <section class="the"><h2>Đếm nhịp thở</h2><p>Khi bé ho hoặc sốt. Đếm lúc bé nằm yên, không khóc, không đang bú.</p><a class="phu rong" href="#/dem-tho">Bắt đầu đếm 1 phút</a></section><p class="giua"><b>Mẹ thấy lo thì cứ đưa bé đi khám, không cần chờ app báo.</b></p></div>`});
TR['dem-tho']=()=>{const be=BE(),ng=be?T.thoNhanh(be.sinh,HN()):50;return{html:`${dau('Đếm nhịp thở','nguy-hiem')}<div class="trang giua"><p>Chạm vào vòng tròn mỗi lần bụng bé phồng lên.</p><button id="tho"><b>0</b><span>Chạm để bắt đầu</span></button><div id="kq" role="status"></div></div>`,
  sau:()=>{let n=0,t0=0,xong=false;const k=khoaDong,o=$('#tho'),s=$('span',o);const lap=()=>{if(k!=khoaDong||xong)return;const c=60-(Date.now()-t0)/1e3;if(c<=0){xong=true;s.textContent='nhịp trong 1 phút';o.disabled=true;if(navigator.vibrate)navigator.vibrate(300);
      $('#kq').innerHTML=`<div class="nx ${n>=ng?'m2':'m0'}">${n>=ng?`<b>Thở nhanh</b><p>Từ ${ng} nhịp mỗi phút là thở nhanh ở tuổi của bé. Bé đang ho hoặc sốt thì đưa đi khám ngay. Nếu bé vừa khóc hoặc vừa bú, chờ bé yên rồi đếm lại.</p>`:`<b>Dưới ngưỡng thở nhanh (${ng} nhịp mỗi phút)</b><p>Vẫn đi khám ngay nếu bé khó thở, rút lõm lồng ngực, tím tái, bỏ bú hoặc li bì.</p>`}</div><div class="hang2"><button class="phu" id="lai">Đếm lại</button></div>${n$('tho')}`;$('#lai').onclick=ve;return}
      s.textContent=`còn ${Math.ceil(c)} giây`;setTimeout(lap,200)};
    o.onclick=()=>{if(xong)return;if(!t0){t0=Date.now();lap()}n++;$('b',o).textContent=n}}}};
/* chăm sóc */
const CS=[['cham-soc','Theo tuổi'],['cham-soc/tiem','Tiêm chủng'],['cham-soc/do','Cân đo']];
TR['cham-soc']=p=>{const be=BE(),[a,b]=(p||'').split('/');let y='';
  if(a=='tiem')y=trangTiem(be);
  else if(a=='do')y=`${DO_HD.map(([t,s],i)=>`<section class="the">${hinhDo(i)}<h2>${t}</h2><p>${h(s)}</p></section>`).join('')}<section class="the"><h2>Theo dõi tại nhà</h2><table class="so lich">${LICH.map(([x,z])=>`<tr><th>${x}</th><td>${z}</td></tr>`).join('')}</table><p>Cân tối đa mỗi tháng một lần đến 6 tháng, 2 tháng một lần đến 12 tháng, sau đó 3 tháng một lần. Cân dày hơn dễ lo mà không rõ hơn.</p>${n$('can')}</section><section class="the"><h2>Khám định kỳ</h2><p>Trẻ dưới 6 tuổi cần khám sức khỏe ít nhất mỗi năm một lần. Bé nhỏ nên khám theo lịch bác sĩ hẹn.</p>${n$('kham')}</section>`;
  else{const t=thangTuoi(be),g=t<6?3:t<9?6:t<12?9:12,c=CHAM[a]?+a:g,w=be.do.filter(d=>d.nang).pop();
    y=`<div class="cuon" role="group" aria-label="Chọn tuổi">${Object.keys(CHAM).map(k=>`<a href="#/cham-soc/${k}"${k==c?' aria-current="true"':''}>${CHAM[k].ten}</a>`).join('')}</div>
    ${c!=g?'<p class="nho">Xem trước. Bé chưa ở giai đoạn này hoặc đã qua.</p>':''}${T.laNon(be)?'<p class="nx m1">Bé sinh non: hỏi bác sĩ về vitamin, sắt và thời điểm bắt đầu ăn bổ sung.</p>':''}
    <div class="hang nuoi"><span>Bé đang bú</span><div class="doan" role="group" aria-label="Cách nuôi">${[['me','Sữa mẹ'],['ct','Công thức'],['ca','Cả hai']].map(([k,s])=>`<button data-a="nuoi" data-x="${k}" aria-pressed="${be.nuoi==k}">${s}</button>`).join('')}</div></div>
    ${CHAM[c].the.filter(x=>!x.cho||!be.nuoi||x.cho.includes(be.nuoi)).map(x=>`<section class="the cs"><h2>${ic(x.i)}${x.t}</h2><ul>${x.y.map(s=>`<li>${h(s)}</li>`).join('')}</ul>${x.sua&&be.nuoi=='ct'&&w?uocSua(be,w):''}${x.sap&&c==g?bamSap(be,be.nhat[HN()]||{}):''}${n$(x.n)}</section>`).join('')}`}
  return{html:`${dau('Chăm sóc')}<div class="trang">${doan('Chăm sóc',CS,a=='tiem'||a=='do'?'cham-soc/'+a:'cham-soc')}${y}<p class="nho giua">Kiểm tra lần cuối: ${T.ngayVN(PB.kiem)}.${T.soNgay(PB.kiem,HN())>183?' Đã hơn 6 tháng, nên hỏi lại cơ sở y tế.':''}</p></div>`,sau:chaySap}};
/* không hiện cho bé sinh non, bé bú mẹ, hoặc đang có điều cần hỏi bác sĩ */
function uocSua(be,w){const x=T.nhanXet(be,be.do,be.do.length-1);if(T.laNon(be)||x.muc||T.soNgay(w.ngay,HN())>45||thangTuoi(be)>=6)return'';return`<p class="uoc">Với cân nặng ${SO(w.nang,2)} kg: trung bình khoảng <b>${T.sua(w.nang)} ml</b> trong 24 giờ. Đây là mức trung bình, không phải chỉ tiêu phải đạt.</p>`}
const daQua=(be,n)=>T.soNgay(T.congNgay(be.sinh,Math.round(n*30.4375)),HN())>=0;
function trangTiem(be){const t=thangTuoi(be),nhom=[...new Set(TIEM.map(x=>x[0]))],o=([m,ten,gc])=>`<li><label class="tich"><input type="checkbox" data-t="${m}"${be.tiem[m]?' checked':''}><span>${h(ten)}${gc?`<small>${h(gc)}</small>`:''}</span></label>${be.tiem[m]?`<label class="ngt">Ngày tiêm, nếu nhớ<input type="date" data-tn="${m}" value="${be.tiem[m]=='x'?'':be.tiem[m]}" min="${be.sinh}" max="${HN()}"></label>`:''}</li>`;
  const qua=TIEM.filter(x=>x[0]<t&&!be.tiem[x[1]]).length;
  return`${qua?`<p class="nx m1"><b>Có ${qua} mũi đã đến tuổi mà chưa đánh dấu.</b> Đã tiêm thì mẹ tích vào. Chưa tiêm thì hỏi trạm y tế để tiêm bù sớm.</p>`:''}
  ${nhom.map(n=>`<section class="the ${n==t?'nay':''}"><h2>${n} tháng${n==t?'<em>tháng này</em>':''}</h2><ul class="tiem">${TIEM.filter(x=>x[0]==n).map(x=>o(x.slice(1))).join('')}</ul></section>`).join('')}
  <section class="the"><h2>Phế cầu, miễn phí từ 12/2026</h2><p>Cho bé sinh từ 1/1/2026, tại Thái Nguyên, Lạng Sơn, Tuyên Quang, Lào Cai, Cao Bằng, Sơn La, Quảng Ngãi, Lâm Đồng, và một phần Đà Nẵng (Quảng Nam cũ), Cần Thơ (Hậu Giang, Sóc Trăng cũ). Nơi khác hỏi tiêm dịch vụ.</p><p>Bé từ 3 tháng chưa tiêm: mũi 1 càng sớm càng tốt, cách mũi 5 trong 1 ít nhất 7 ngày.</p><ul class="tiem">${PCV.map(o).join('')}</ul>${n$('phecau')}</section>
  <section class="the"><h2>${SAUTIEM.t}</h2><ul>${SAUTIEM.y.map(s=>`<li>${h(s)}</li>`).join('')}</ul>${n$(SAUTIEM.n)}</section><div class="hang nho"><span>Lịch trạm y tế hẹn mới là lịch chính thức.</span>${n$('tiem')}</div>`}
const hinhDo=i=>`<svg class="hinh" viewBox="0 0 300 120" aria-hidden="true">${[
`<rect x="70" y="84" width="160" height="22" rx="8" fill="var(--nhat)"/><rect x="128" y="89" width="44" height="12" rx="3" fill="var(--mat)"/><path d="M62 84q88 22 176 0" fill="none" stroke="var(--chinh)" stroke-width="4"/><circle cx="106" cy="66" r="17" fill="#f6cfae"/><ellipse cx="152" cy="72" rx="32" ry="15" fill="#ffd98a"/><path d="M180 72q20-10 30 2M180 78q16 6 28 2M140 62q-4-14-16-14M160 60q8-12 18-10" stroke="#f6cfae" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M99 66q3 3 6 0M110 66q3 3 6 0" stroke="#4b3a30" stroke-width="2" fill="none" stroke-linecap="round"/>`,
`<path d="M30 20v86h240" stroke="var(--phu)" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="82" r="20" fill="#f6cfae"/><rect x="74" y="68" width="80" height="28" rx="14" fill="#ffd98a"/><path d="M150 76h82M150 88h82" stroke="#f6cfae" stroke-width="11" stroke-linecap="round"/><path d="M238 68v28" stroke="#f6cfae" stroke-width="10" stroke-linecap="round"/><path d="M246 44v62" stroke="var(--chinh)" stroke-width="5" stroke-linecap="round"/><path d="M34 34h210M34 28v12M244 28v12" stroke="var(--chinh)" stroke-width="3"/>`,
`<path d="M120 104q-4-14-10-22-14-4-10-16-8-2-4-10l6-8q0-38 48-38t48 40q0 24-22 34l4 22z" fill="#f6cfae"/><path d="M98 40q50 14 100 2" stroke="var(--chinh)" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M108 56q5-4 9 0" stroke="#4b3a30" stroke-width="2.500" fill="none"/><path d="M152 60q10-6 12 4t-10 10" stroke="#d9a27f" stroke-width="3" fill="none"/><path d="M104 78q5 3 9 0" stroke="#c76f5c" stroke-width="2.500" fill="none"/>`][i]}</svg>`;
/* đi khám */
function baoCao(be,ngay){
  const i=be.do.length-1,d=be.do[i],x=d&&T.nhanXet(be,be.do,i),k=x&&x.k,tr=i>0?be.do[i-1]:null,kt=tr&&T.cham(be,tr),t=T.tuoi(be,ngay),s=be.do.find(e=>e.ngay==be.sinh);
  const than=[['Tên gọi, giới',`${be.ten||'(không ghi)'}, ${be.gioi=='trai'?'trai':'gái'}`],['Ngày sinh, tuổi',`${T.ngayVN(be.sinh)}, ${tuoiChu(be,ngay)}`]];
  if(t.hieuChinh!=null)than.push(['Tuổi hiệu chỉnh',hcChu(be,ngay)]);
  than.push(['Tuổi thai lúc sinh',be.tuan?`${be.tuan} tuần${be.ngayThai?' '+be.ngayThai+' ngày':''}`:'từ 37 tuần, theo lời gia đình']);
  if(s)than.push(['Lúc sinh',[s.nang&&SO(s.nang,2)+' kg',s.dai&&SO(s.dai)+' cm',s.dau&&'vòng đầu '+SO(s.dau)+' cm'].filter(Boolean).join(', ')]);
  than.push(['Cách nuôi',{me:'Sữa mẹ',ct:'Sữa công thức',ca:'Sữa mẹ và sữa công thức'}[be.nuoi]||'chưa ghi']);
  const bang=[];if(d){const lech=(a,b,n,dv)=>a&&b?`${a>=b?'+':'−'}${SO(Math.abs(a-b),n)} ${dv} / ${T.soNgay(tr.ngay,d.ngay)} ngày`:'–',pl=c=>{if(k.z[c]==null)return'–';const p=T.phanLoai(c,k.z[c]);return k.tuoi.loai=='hc'&&k.tuoi.pma<T.QT.pmaCanhBao?'Đọc trên biểu đồ sinh non':p.bs||'Trong ±2 SD'};
    if(d.nang)bang.push(['Cân nặng/tuổi',SO(d.nang,2)+' kg',DAU(k.z.nang),tr?lech(d.nang,tr.nang,2,'kg'):'–',pl('nang')]);
    if(d.dai)bang.push([(d.tu=='dung'?'Chiều cao':'Chiều dài')+'/tuổi',SO(d.dai)+' cm',DAU(k.z.dai),tr?lech(d.dai,tr.dai,1,'cm'):'–',pl('dai')]);
    if(k.z.nd!=null)bang.push(['Cân nặng/chiều dài','',DAU(k.z.nd),kt&&kt.z.nd!=null?'z trước: '+DAU(kt.z.nd):'–',pl('nd')]);
    if(d.dau)bang.push(['Vòng đầu/tuổi',SO(d.dau)+' cm',DAU(k.z.dau),tr?lech(d.dau,tr.dau,1,'cm'):'–',pl('dau')])}
  const luuY=x?x.y.filter(e=>!/^nguong/.test(e.ma)).map(e=>e.chu):[];if(k&&k.doi)luuY.push(`Đo ${d.tu=='dung'?'đứng':'nằm'}, đã quy đổi thành ${SO(k.dai)} cm theo WHO.`);
  const them=[],tt=t.dung/30.4375,mc=[];for(const[m,ten,g]of MOC)if(m<=tt)g.forEach((q,a)=>q.forEach((c,b)=>{if(be.moc[`${m}-${a}-${b}`]=='chua')mc.push(`${ten}: chưa ${c[0].toLowerCase()+c.slice(1)}`)}));
  if(be.mat)mc.unshift('Gia đình ghi bé mất kỹ năng: '+be.mat);if(mc.length)them.push(['Phát triển, theo mốc CDC',mc]);
  const n7=Object.keys(be.nhat).filter(n=>n<=ngay&&T.soNgay(n,ngay)<7&&(be.nhat[n].bu||be.nhat[n].ta)),tb=c=>{const a=n7.map(n=>be.nhat[n][c]).filter(Boolean);return a.length?SO(a.reduce((p,q)=>p+q,0)/a.length)+` lần/ngày (${a.length} ngày có ghi)`:'chưa ghi'};
  if(n7.length)them.push(['Bú và tã, 7 ngày gần đây',[`Cữ bú: ${tb('bu')}`,`Tã ướt: ${tb('ta')}`]]);
  const tc=[...TIEM.map(x=>x.slice(1)),...PCV].filter(x=>be.tiem[x[0]]).map(x=>`${x[1]}: ${be.tiem[x[0]]=='x'?'chưa ghi ngày':T.ngayVN(be.tiem[x[0]])}`);them.push(['Đã tiêm',tc.length?[tc.join(';  ')]:['Chưa ghi trong app.']]);
  const hang=be.do.map(e=>{const c=T.cham(be,e),z=c.z;return[T.ngayVN(e.ngay),tuoiChu(be,e.ngay).replace(' tháng',' th').replace(' ngày',' ng'),SO(e.nang,2),e.dai?`${SO(e.dai)} ${e.tu=='dung'?'(đứng)':'(nằm)'}`:'–',SO(e.dau),c.lyDo?'chưa đối chiếu':['nang','dai','dau','nd'].map(q=>DAU(z[q])).join(' / '),[e.noi=='yte'?'Cơ sở y tế':'Nhà',e.ghi].filter(Boolean).join('. ')]}).reverse();
  return{than,moi:d,bang,luuY,hoi:be.hoi,them,hang,den:denTu(be),chan:`Số liệu do gia đình nhập, chưa được kiểm chứng. Chuẩn WHO 2006${t.loai=='hc'?', tính theo tuổi hiệu chỉnh':''}. Bé Lớn Từng Ngày bản ${PB.so}.`}}
TR['di-kham']=()=>{const be=BE(),B=baoCao(be,HN()),W=Math.min(600,innerWidth)-56;tep=null;
  return{html:`${dau('Đi khám')}<div class="trang"><label class="o">Điều mẹ muốn hỏi bác sĩ<textarea id="hoi" rows="3" maxlength="2000" placeholder="Ví dụ: có cần bổ sung sắt không?">${h(be.hoi)}</textarea></label>
  <div id="xuatbs"><button class="chinh rong" data-a="pdf">Tạo PDF và ảnh cho bác sĩ</button></div>
  <section class="bs"><h2>Theo dõi tăng trưởng</h2><table class="so">${B.than.map(([a,b])=>`<tr><th>${a}</th><td>${h(b)}</td></tr>`).join('')}</table>
  <h3>Lần đo gần nhất${B.moi?', '+T.ngayVN(B.moi.ngay):''}</h3>${B.bang.length?`<div class="tran"><table class="so k"><tr><th>Chỉ số</th><th>Đo</th><th>Z</th><th>So lần trước</th><th>Phân loại</th></tr>${B.bang.map(r=>`<tr>${r.map(c=>`<td>${h(c)}</td>`).join('')}</tr>`).join('')}</table></div>`:'<p>Chưa có số đo.</p>'}${B.luuY.length?`<ul>${B.luuY.map(s=>`<li>${h(s)}</li>`).join('')}</ul>`:''}
  ${B.them.map(([a,b])=>`<h3>${a}</h3>${b.map(s=>`<p>${h(s)}</p>`).join('')}`).join('')}
  ${be.do.length?['nang','dai','nd','dau'].map(c=>`<h3>${TRUC[c].t}</h3>${veSVG(bieuDo(be,{c,W,H:300,den:B.den,co:11}),TRUC[c].t).replace(/ data-a="chon"| role="button"| tabindex="0"/g,'')}`).join('')+`<h3>Toàn bộ số đo</h3><div class="tran"><table class="so k"><tr><th>Ngày</th><th>Tuổi</th><th>Nặng</th><th>Dài</th><th>Đầu</th><th>Z: nặng / dài / đầu / nặng-dài</th><th>Nơi đo</th></tr>${B.hang.map(r=>`<tr>${r.map(c=>`<td>${h(c)}</td>`).join('')}</tr>`).join('')}</table></div>`:''}<p class="nho">${B.chan}</p></section></div>`}};
async function taoTep(nut){nut.disabled=true;nut.textContent='Đang tạo…';try{await luuHoi();const tr=await toBacSi(BE(),HN()),ten='be-lon-'+HN();tep=[new File([await taoPDF(tr)],ten+'.pdf',{type:'application/pdf'}),new File([await taoAnh(tr)],ten+'.png',{type:'image/png'})];
  const c=t=>navigator.canShare&&navigator.canShare({files:[t]});const o=$('#xuatbs');if(!o)return;
  o.innerHTML=`<div class="hang2">${tep.map((t,i)=>`<button class="${i?'phu':'chinh'}" data-a="${c(t)?'chiase':'tai'}" data-x="${i}">${c(t)?'Chia sẻ':'Tải'} ${i?'ảnh':'PDF'}</button>`).join('')}</div>${c(tep[0])?'<button class="chu" data-a="tai" data-x="0">Tải PDF về máy</button>':''}<p class="nho giua">Tệp có thông tin của bé. Chỉ gửi cho người mẹ tin tưởng.</p>`}catch(e){nut.disabled=false;nut.textContent='Thử lại';bao('Chưa tạo được tệp. Mẹ vẫn có thể đưa bác sĩ xem ngay trên màn hình này.')}}
function taiVe(t){const a=document.createElement('a'),u=URL.createObjectURL(t);a.href=u;a.download=t.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)}
/* hồ sơ bé */
TR.be=id=>{const b=S.be.find(x=>x.id==id),dau1=!S.be.length,s=b&&b.do.find(d=>d.ngay==b.sinh);
  return{html:`${dau(b?'Hồ sơ của bé':'Bé của mẹ',dau1?'':'cai-dat')}<form class="trang" id="fbe" novalidate autocomplete="off"><label class="o">Tên gọi ở nhà<input name="ten" maxlength="40" value="${h(b?b.ten:'')}" placeholder="ví dụ Bông"></label>
  ${chonNut('gioi','Giới tính',[['gai','Bé gái'],['trai','Bé trai']],b?b.gioi:'')}
  <label class="o">Ngày sinh<input type="date" name="sinh" value="${b?b.sinh:''}" max="${HN()}" required></label>
  ${chonNut('non','Bé có sinh trước 37 tuần không?',[['0','Không'],['1','Có, sinh non']],b&&T.laNon(b)?'1':'0')}
  <div id="thai" hidden><div class="doi"><label class="o">Tuần<input name="tuan" inputmode="numeric" value="${b&&b.tuan||''}" placeholder="34"></label><label class="o">Ngày lẻ<input name="ngayThai" inputmode="numeric" value="${b&&b.ngayThai||''}" placeholder="0"></label></div></div>
  ${s?'':`<details class="the"><summary>Số đo lúc sinh, không bắt buộc</summary><div class="doi ba3">${[['nang','Nặng (kg)','3,20'],['dai','Dài (cm)','50'],['dau','Đầu (cm)','34']].map(([k,t,g])=>`<label class="o">${t}<input name="${k}" inputmode="decimal" placeholder="${g}"></label>`).join('')}</div></details>`}
  <p class="loi" role="alert"></p><button class="chinh rong to">${b?'Lưu':'Bắt đầu'}</button>${b?`<button type="button" class="chu do" data-a="xoabe" data-x="${b.id}">${ic('xoa')}Xóa hồ sơ bé này</button>`:''}</form>`,
  sau:()=>{const f=$('#fbe'),u=()=>$('#thai').hidden=f.non.value!='1';f.addEventListener('change',u);u();f.onsubmit=async e=>{e.preventDefault();const loi=(s,o)=>{$('.loi',f).textContent=s;if(o)f.elements[o].focus()};
    if(!f.gioi.value)return loi('Mẹ chọn giới tính, vì chuẩn của bé trai và bé gái khác nhau.');
    const si=f.sinh.value;if(!T.ngayHopLe(si)||si>HN())return loi('Mẹ nhập ngày sinh của bé.','sinh');if(T.soNgay(si,HN())>1826)return loi('App chỉ dùng cho bé dưới 5 tuổi.','sinh');
    if(b&&b.do.some(d=>d.ngay<si))return loi('Có số đo trước ngày sinh này. Mẹ kiểm tra lại.','sinh');
    let tuan=null,nt=0;if(f.non.value=='1'){tuan=docSo(f.tuan.value);nt=docSo(f.ngayThai.value)||0;if(!Number.isInteger(tuan)||tuan<22||tuan>36)return loi('Tuổi thai khi sinh non từ 22 đến 36 tuần.','tuan');if(!Number.isInteger(nt)||nt>6)return loi('Số ngày lẻ từ 0 đến 6.','ngayThai')}
    const ls={};if(!s)for(const[k,a,z,t]of[['nang',.3,7,'Cân nặng lúc sinh tính bằng kg, ví dụ 3,20.'],['dai',20,65,'Chiều dài lúc sinh tính bằng cm.'],['dau',15,45,'Vòng đầu lúc sinh tính bằng cm.']]){const v=docSo(f[k].value);if(v!=null&&!(v>=a&&v<=z)){$('details',f).open=true;return loi(t,k)}ls[k]=v}
    const o=b||{id:uid(),nuoi:null,hoi:'',mat:'',sapTu:null,do:[],nhat:{},moc:{},tiem:{}};Object.assign(o,{ten:f.ten.value.trim(),gioi:f.gioi.value,sinh:si,tuan,ngayThai:nt});
    if(ls.nang||ls.dai||ls.dau){o.do.push({id:uid(),ngay:si,...ls,tu:'nam',noi:'yte',ghi:'Lúc sinh',sua:Date.now()});xep(o)}
    if(!b){S.be.push(o);S.chon=o.id}if(!await luu())return;xinGiu();di(dau1?'':'cai-dat');if(!b)bao('Đã tạo hồ sơ. Giờ nhập lần đo gần nhất nhé.')}}}};
/* cài đặt, nguồn */
let giu=null;async function xinGiu(){try{if(navigator.storage&&navigator.storage.persist)giu=await navigator.storage.persisted()||await navigator.storage.persist()}catch(e){}}
TR['cai-dat']=()=>({html:`${dau('Cài đặt','')}<div class="trang"><section class="the"><h2>Hồ sơ</h2><ul class="ds phang">${S.be.map(b=>`<li><div class="hang"><label class="tich"><input type="radio" name="chonbe" value="${b.id}"${b.id==S.chon?' checked':''}><span>${h(b.ten||'Bé')}<small>${tuoiChu(b)}</small></span></label><a href="#/be/${b.id}">Sửa</a></div></li>`).join('')}</ul><a class="phu" href="#/be/moi">Thêm bé</a></section>
  <section class="the"><h2>Sao lưu</h2><p>${S.saoLuu?'Lần gần nhất: '+T.ngayVN(S.saoLuu)+'.':'Chưa sao lưu lần nào.'} Tệp chứa thông tin riêng của bé, mẹ cất ở nơi an toàn.</p><div class="hang2"><button class="chinh" data-a="xuat">Tạo tệp</button><label class="phu">Mở tệp<input type="file" id="nhap" accept=".json,application/json" hidden></label></div></section>
  <section class="the"><h2>Nơi lưu số đo</h2><p>Chỉ trên máy này. App không có tài khoản, không gửi số đo đi đâu.</p><p id="tt">${daCai?'Đang mở từ màn hình chính.':'Đang mở trong trình duyệt.'}</p>${daCai?'':`<details><summary>Thêm vào màn hình chính</summary>${mocCai()}</details>`}</section>
  <section class="the"><h2>Nội dung y khoa</h2><p>Bản ${PB.so}, kiểm tra ngày ${T.ngayVN(PB.kiem)}. ${DUYET?'':'Chưa được bác sĩ nhi duyệt.'}</p><a class="phu" href="#/nguon">Nguồn và quy tắc của app</a><details><summary>Có gì mới</summary>${PB.moi.map(m=>`<p><b>${m[0]}, ${m[1]}</b><br>${h(m[2])}</p>`).join('')}</details></section></div>`,
  sau:async()=>{const k=khoaDong;try{giu=await navigator.storage.persisted()}catch(e){}if(k==khoaDong&&$('#tt'))$('#tt').textContent+=giu?' Trình duyệt đã nhận giữ dữ liệu lâu dài.':' Trình duyệt chưa cam kết giữ lâu dài, nên mẹ nhớ sao lưu.'}});
const nguonHTML=k=>{const[a,b,u,g]=NGUON[k];return`<li><b>${h(a)}</b><br>${u?`<a href="${h(u)}" target="_blank" rel="noopener noreferrer">${h(b)}</a>`:h(b)}${g?`<small>${h(g)}</small>`:''}${k=='app'?'<br><a href="#/nguon">Xem quy tắc</a>':''}</li>`};
TR.nguon=()=>({html:`${dau('Nguồn','cai-dat')}<div class="trang"><section class="the"><h2>Quy tắc do app đặt ra</h2><p>WHO coi đường đi ngang, dốc xuống, hoặc cắt đường chuẩn theo hướng xa mức giữa là điều cần chú ý, nhưng không đưa ra con số cụ thể. App dùng các con số sau, cần bác sĩ nhi duyệt:</p><ul><li>Chỉ so hai lần đo cách nhau từ ${T.QT.cachToiThieu} ngày, trong vòng khoảng 6 tháng.</li><li>Nhắc khi đường của bé tụt ít nhất 0,5 SD và cắt đường −1, −2 hoặc −3; hoặc tụt từ 1 SD.</li><li>Nhắc khi cân nặng theo chiều dài hoặc vòng đầu tăng ít nhất 0,5 SD và cắt đường +1, +2 hoặc +3.</li><li>Nhắc khi bé dưới 6 tháng không tăng cân sau ${T.QT.cachToiThieu} ngày, hoặc khi sụt từ 5% cân nặng.</li><li>Không so với số đo trong ${T.QT.boQuaDauDoi} ngày đầu đời.</li><li>Bé sinh non: dùng tuổi hiệu chỉnh đến 24 tháng; không tự nhắc theo đường cong trước 64 tuần tuổi thai.</li></ul></section><section class="the"><h2>Tài liệu</h2><ul class="ng">${Object.keys(NGUON).filter(k=>k!='app').map(nguonHTML).join('')}</ul><p class="nho">Số liệu chuẩn thuộc WHO. WHO và các cơ quan trên không bảo trợ app này.</p></section></div>`});
/* chào lần đầu */
TR.chao=()=>({html:`<div class="chao"><div class="chaoH">${chim}</div><h1>Bé Lớn Từng Ngày</h1><p>Ghi số đo của bé, xem đường tăng trưởng theo chuẩn WHO, đưa bác sĩ xem khi đi khám. Số đo chỉ nằm trên máy của mẹ.</p>
  ${!daCai&&!S.caiBoQua?`<section class="the"><h2>Thêm vào màn hình chính trước</h2>${mocCai()}</section><button class="phu rong" data-a="boqua">Dùng luôn trong trình duyệt</button>`:`<a class="chinh rong to" href="#/be/moi">Tạo hồ sơ cho bé</a>`}
  <label class="chu">Tôi có tệp sao lưu<input type="file" id="nhap" accept=".json,application/json" hidden></label><a class="chu" href="#/nguy-hiem">Dấu hiệu cần đi khám ngay</a>${DUYET?'':'<p class="nho">Bản thử nghiệm. Nội dung chưa được bác sĩ nhi duyệt. App không thay bác sĩ.</p>'}</div>`});
/* ---------- sao lưu ---------- */
async function xuat(){const t=new File([JSON.stringify({app:'be-lon',luc:new Date().toISOString(),...S,doi:false,saoLuu:HN()})],`sao-luu-be-lon-${HN()}.json`,{type:'application/json'});
  try{if(navigator.canShare&&navigator.canShare({files:[t]})&&(IOS||/Android/.test(navigator.userAgent)))await navigator.share({files:[t]});else taiVe(t)}catch(e){if(e.name=='AbortError')return;taiVe(t)}
  S.saoLuu=HN();S.doi=false;await luu(false);ve();bao('Đã tạo tệp sao lưu')}
async function nhap(f){let k;try{if(f.size>2e7)throw Error('Tệp quá lớn.');let d;try{d=JSON.parse(await f.text())}catch(e){throw Error('Không đọc được tệp này.')}if(d.app!='be-lon')throw Error('Tệp này không phải tệp sao lưu của app.');k=lamSach(d)}catch(e){return bao(e.message)}
  const n=k.be.reduce((s,b)=>s+b.do.length,0);k.caiBoQua=S.caiBoQua;
  if(!S.be.length){S=k;if(await luu(false))di('');return bao(`Đã mở ${k.be.length} hồ sơ, ${n} lần đo`)}
  hop(`<h2>Mở tệp sao lưu</h2><p>Tệp có ${k.be.length} hồ sơ, ${n} lần đo.</p><button class="chinh rong" id="gop">Gộp với số đo đang có</button><button class="phu rong" id="thay">Thay hết số đo đang có</button><button class="chu" id="thoi">Quay lại</button>`);
  $('#thoi').onclick=()=>HOP.close();
  $('#gop').onclick=async()=>{HOP.close();const cu=JSON.parse(JSON.stringify(S));for(const b of k.be){const o=S.be.find(x=>x.id==b.id);if(!o){S.be.push(b);continue}for(const d of b.do){const i=o.do.findIndex(x=>x.id==d.id);if(i<0)o.do.push(d);else if((d.sua||0)>(o.do[i].sua||0))o.do[i]=d}o.nhat={...b.nhat,...o.nhat};o.moc={...b.moc,...o.moc};o.tiem={...b.tiem,...o.tiem};o.hoi=o.hoi||b.hoi;o.mat=o.mat||b.mat;o.nuoi=o.nuoi||b.nuoi;xep(o)}await luu();ve();bao('Đã gộp','Hoàn tác',async()=>{S=cu;await luu();ve()})};
  $('#thay').onclick=async()=>{const cu=S;S=k;HOP.close();await luu(false);ve();bao('Đã thay số đo','Hoàn tác',async()=>{S=cu;await luu();ve()})}}
/* ---------- điều khiển ---------- */
const di=p=>{const u='#/'+p;if(location.hash==u)ve();else location.hash=u};
async function luuHoi(){const be=BE(),a=$('#hoi'),b=$('#mat');let c=false;if(be&&a&&a.value.trim()!=be.hoi){be.hoi=a.value.trim();c=true}if(be&&b&&b.value.trim()!=be.mat){be.mat=b.value.trim();c=true}if(c)await luu()}
let trangCu=null;
function ve(){const u=decodeURI(location.hash.replace(/^#\/?/,'')),[a,...b]=u.split('/');let k=a,p=b.join('/');
  if(!S.be.length&&!['be','nguon','nguy-hiem','dem-tho'].includes(k))k='chao';if(!Object.hasOwn(TR,k)){k=S.be.length?'':'chao'}
  const cuon=trangCu==location.hash?scrollY:0;khoaDong++;if(vuon){vuon.huy();vuon=null}
  const r=TR[k](p);if(r.di!=null)return di(r.di);A.innerHTML=r.html;document.body.dataset.t=k||'nha';
  const nv=$('#nav');nv.hidden=!S.be.length||['do','be','dem-tho'].includes(k);nv.querySelectorAll('a').forEach(x=>x.dataset.k==k?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
  scrollTo(0,cuon);if(trangCu!=null&&trangCu!=location.hash)A.focus({preventScroll:true});trangCu=location.hash;if(r.sau)r.sau()}
addEventListener('hashchange',()=>{if(HOP.open)HOP.close();if(!/^#\/bieu-do/.test(location.hash))chonDo=null;ve()});
const LAM={
  nguon:x=>hop(`<h2>Nguồn</h2><ul class="ng">${x.split(',').map(nguonHTML).join('')}</ul><button class="phu rong" data-dong>Đóng</button>`),
  cai:async()=>{if(moiCai){moiCai.prompt();await moiCai.userChoice;moiCai=null;ve()}},boqua:async()=>{S.caiBoQua=true;await luu(false);ve()},
  bd:x=>{bd.c=x;ve()},den:x=>{bd.den=+x;ve()},chon:x=>{chonDo=x;ve()},to:phongTo,
  them:x=>dem3(x,1),bot:x=>dem3(x,-1),
  sap:async()=>{const be=BE();if(be.sapTu){const m=Math.min(60,Math.round((Date.now()-be.sapTu)/6e4)),n=be.nhat[HN()]=be.nhat[HN()]||{bu:0,ta:0,sap:0};n.sap=Math.min(600,(n.sap||0)+m);be.sapTu=null;bao(m?`Đã ghi ${m} phút nằm sấp`:'Chưa đủ 1 phút nên không ghi')}else be.sapTu=Date.now();await luu();ve()},
  moc:async x=>{const be=BE(),[k,v]=x.split(':');if(be.moc[k]==v)delete be.moc[k];else be.moc[k]=v;await luuHoi();await luu();ve()},
  nuoi:async x=>{BE().nuoi=x;await luu();ve()},
  xoado:async x=>{const be=BE(),d=be.do.find(e=>e.id==x);be.do=be.do.filter(e=>e.id!=x);await luu();di('nhat-ky');bao('Đã xóa lần đo ngày '+T.ngayVN(d.ngay),'Hoàn tác',async()=>{be.do.push(d);xep(be);await luu();ve()})},
  xoabe:async x=>{const b=S.be.find(e=>e.id==x);if(!await hoi('Xóa hồ sơ này?',`Mọi số đo của ${b.ten||'bé'} trên máy này sẽ mất. Nên tạo tệp sao lưu trước.`,'Xóa'))return;const cu=[...S.be];S.be=S.be.filter(e=>e.id!=x);S.chon=(S.be[0]||{}).id||null;await luu();di('');bao('Đã xóa hồ sơ','Hoàn tác',async()=>{S.be=cu;S.chon=x;await luu();ve()})},
  pdf:(x,e)=>taoTep(e),chiase:async x=>{try{await navigator.share({files:[tep[x]]})}catch(e){if(e.name!='AbortError')taiVe(tep[x])}},tai:x=>taiVe(tep[x]),xuat};
async function dem3(k,n){const be=BE(),o=be.nhat[HN()]=be.nhat[HN()]||{bu:0,ta:0,sap:0};o[k]=Math.max(0,Math.min(40,(o[k]||0)+n));if(!o.bu&&!o.ta&&!o.sap)delete be.nhat[HN()];$('#o-'+k).textContent=o[k];await luu()}
document.addEventListener('click',e=>{if(HOP.open&&e.target.closest('[data-dong],#hop a'))HOP.close();const b=e.target.closest('[data-a]');if(b&&!b.disabled&&LAM[b.dataset.a])LAM[b.dataset.a](b.dataset.x,b)});
document.addEventListener('keydown',e=>{if((e.key=='Enter'||e.key==' ')&&e.target.matches&&e.target.matches('g[data-a]')){e.preventDefault();LAM.chon(e.target.dataset.x)}});
document.addEventListener('change',async e=>{const t=e.target,be=BE();
  if(t.id=='nhap'&&t.files[0]){const f=t.files[0];t.value='';return nhap(f)}
  if(t.id=='hoi'||t.id=='mat')return luuHoi();
  if(t.name=='chonbe'){S.chon=t.value;bd.den=null;await luu(false);return ve()}
  if(t.dataset.t){if(t.checked)be.tiem[t.dataset.t]='x';else delete be.tiem[t.dataset.t];await luu();ve()}
  if(t.dataset.tn&&(!t.value||T.ngayHopLe(t.value)&&t.value>=be.sinh&&t.value<=HN())){be.tiem[t.dataset.tn]=t.value||'x';await luu()}});
addEventListener('pagehide',luuHoi);document.addEventListener('visibilitychange',()=>{if(document.hidden)luuHoi();else if(ngayMo!=HN()){ngayMo=HN();if(!/^#\/(do|be)/.test(location.hash))ve()}});let ngayMo=HN();
let rong=innerWidth;addEventListener('resize',()=>{if(innerWidth!=rong){rong=innerWidth;if(/^(bieu-do|di-kham)$/.test(document.body.dataset.t)&&document.activeElement.tagName!='TEXTAREA')ve()}});
(async()=>{try{DB=await moDB();DB.onversionchange=()=>DB.close();const d=await docDB();if(d)S=nangCap(d)}catch(e){loiLuu='Trình duyệt này không cho lưu dữ liệu (có thể đang ở chế độ ẩn danh). Số đo nhập vào sẽ mất khi đóng trang.'}
  ve();if('serviceWorker'in navigator&&location.protocol!='file:')navigator.serviceWorker.register('sw.js').catch(()=>{})})();
