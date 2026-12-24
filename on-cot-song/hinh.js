/* Hình và bảng tương tác. Mọi hình là sơ đồ tự vẽ, giản lược, không đúng tỉ lệ. */
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const chon=(ds,cur,ten)=>`<div class="chon" role="group" aria-label="${ten}">${ds.map(([k,t])=>`<button type="button" data-k="${k}" aria-pressed="${k===cur}">${t}</button>`).join('')}</div>`;
const batChon=(g,f)=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));f(b.dataset.k)});
const bang=(dau,ds)=>`<div class="cuon"><table><thead><tr>${dau.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${ds.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;

const HINH={
denis:{ten:'Ba cột của Denis',ve(o){
  let s=o||[0,0,0];
  const kq={
   '000':['Chạm vào cột để đánh dấu bị hỏng','Cột trước: dây chằng dọc trước, phần trước thân đốt và đĩa. Cột giữa: phần sau thân đốt, dây chằng dọc sau. Cột sau: cuống, mấu khớp, bản sống, mỏm gai và các dây chằng sau.'],
   '100':['Gãy lún, vững','Tường sau còn nguyên. Ngoại lệ: lún trên 50% chiều cao thì nghi đứt dây chằng sau.'],
   '010':['Hỏng cột giữa, mất vững','Theo Denis, cột giữa là chìa khóa của độ vững. Hiếm khi hỏng một mình.'],
   '001':['Hỏng cột sau đơn độc, vững','Gãy mỏm gai, mỏm ngang, bản sống. Không cần mổ.'],
   '110':['Gãy nổ, không vững','Nén dọc trục. Mảnh sau trên có thể lùi vào ống sống.'],
   '011':['Gãy dây đai (Chance), không vững','Gập kèm căng. Nhớ tìm tổn thương tạng bụng.'],
   '101':['Hỏng 2 trong 3 cột, không vững','Gặp khi lún nặng kèm đứt dây chằng sau.'],
   '111':['Gãy trật, mất vững nặng nhất','Xoay hoặc cắt ngang, hay liệt tủy. Phải mổ cố định.']};
  const n=el(`<div class="hinh"><svg viewBox="0 0 330 190" role="img" aria-label="Đốt sống nhìn nghiêng chia ba cột">
   <g class="cot" data-c="0"><rect class="nen" x="22" y="8" width="84" height="158" rx="6"/></g><g class="cot" data-c="1"><rect class="nen" x="108" y="8" width="62" height="158" rx="6"/></g><g class="cot" data-c="2"><rect class="nen" x="172" y="8" width="146" height="158" rx="6"/></g>
   <g class="im"><path class="v-dia" d="M34 14h128v24H34zM34 136h128v24H34z"/>
   <path class="v-xuong" d="M32 42Q98 48 166 42 159 88 166 132 98 126 32 132 39 88 32 42Z"/>
   <path class="v-xuong" d="M164 52h36q6-14 14-14t8 14l4 14q34 8 74 40 6 8-4 10-46-2-78-22-14 34-22 34t-6-14l4-28h-32Z"/>
   <path class="v-duong" d="M29 10v154M170 10v32M170 132v32"/><path class="v-dc" d="M232 26q24 4 52 30M236 118q22 10 44 18"/></g>
   <path class="ngan" d="M107 6v162M171 6v162"/>
   <text x="64" y="183">Trước</text><text x="139" y="183">Giữa</text><text x="245" y="183">Sau</text></svg>
   <div class="chon">${['Cột trước','Cột giữa','Cột sau'].map((t,i)=>`<button type="button" data-c="${i}">${t}</button>`).join('')}</div><p class="kq" aria-live="polite"></p></div>`);
  const v=()=>{n.querySelectorAll('[data-c]').forEach(x=>{const h=!!s[+x.dataset.c];x.tagName==='BUTTON'?x.setAttribute('aria-pressed',h):x.classList.toggle('hong',h)});const k=kq[s.map(x=>x?1:0).join('')];n.querySelector('.kq').innerHTML=`<b>${k[0]}</b> ${k[1]}`};
  s=[...s];n.addEventListener('click',e=>{const c=e.target.closest('[data-c]');if(c){s[+c.dataset.c]^=1;v()}});v();return n}},

tlics:{ten:'Máy tính TLICS',ve(o){
  const s=o?[...o]:[2,0,0];
  const g=[['Hình thái',[['1','Lún'],['2','Nổ'],['3','Xoay, tịnh tiến'],['4','Căng dãn']]],['Dây chằng sau (PLC)',[['0','Còn'],['2','Nghi ngờ'],['3','Rách']]],['Thần kinh',[['0','Bình thường'],['2','Rễ'],['2h','Tủy hoàn toàn'],['3','Tủy không hoàn toàn'],['3d','Đuôi ngựa']]]];
  const n=el(`<div class="hinh">${g.map(([t,d],i)=>`<h4>${t}</h4>${chon(d.map(([k,x])=>[k,`${x} <i>${parseInt(k)}</i>`]),String(s[i]),t)}`).join('')}<p class="kq" aria-live="polite"></p></div>`);
  const v=()=>{const d=s.reduce((a,b)=>a+parseInt(b),0);n.querySelector('.kq').innerHTML=`<b class="to">${d} điểm</b>${d<=3?'Bảo tồn.':d==4?'Vùng xám: mổ hoặc bảo tồn tùy ca.':'Nên phẫu thuật.'}`};
  n.querySelectorAll('.chon').forEach((c,i)=>batChon(c,k=>{s[i]=k;v()}));v();return n}},

tuy:{ten:'Các hội chứng tủy',ve(o){
  const D={
   tt:['Tủy trung tâm','<ellipse cx="170" cy="92" rx="66" ry="40"/>','Yếu cả hai bên, tay nặng hơn chân','Mất ít hoặc không đều','Mất ở tay, vai theo kiểu áo choàng','Người lớn tuổi, cổ ưỡn trên nền hẹp ống sống. Hay gặp nhất, tiên lượng khá.'],
   bs:['Brown-Séquard','<rect x="50" y="0" width="120" height="190"/>','Mất cùng bên tổn thương','Mất cùng bên tổn thương','Mất <b>đối bên</b>, dưới 1–2 đốt','Vết thương xuyên. Tiên lượng vận động tốt nhất.'],
   tr:['Tủy trước','<path d="M50 72Q170 118 290 72V190H50Z"/>','Mất hai bên','<b>Còn</b>','Mất hai bên','Gập mạnh, mảnh xương hoặc tắc động mạch tủy trước. Tiên lượng xấu nhất.'],
   sa:['Tủy sau','<path d="M128 0H212L188 82H152Z"/>','Còn','<b>Mất</b>, đi loạng choạng','Còn','Hiếm gặp.'],
   cn:['Cắt ngang','<rect x="50" y="0" width="240" height="190"/>','Mất hết dưới tổn thương','Mất','Mất','AIS A nếu S4–S5 không còn gì.']};
  let k=o||'tt';
  const n=el(`<div class="hinh">${chon(Object.entries(D).map(([a,b])=>[a,b[0]]),k,'Hội chứng')}<svg viewBox="0 0 340 196" role="img" aria-label="Mặt cắt ngang tủy sống, phía trên là phía sau"><defs><clipPath id="ctuy"><ellipse cx="170" cy="94" rx="112" ry="78"/></clipPath></defs>
   <ellipse class="v-tuy" cx="170" cy="94" rx="112" ry="78"/>
   <g clip-path="url(#ctuy)"><path class="v-xam" d="M138 34q-10 30 8 48-34 12-40 38 16 14 40-6 12-10 24-10t24 10q24 20 40 6-6-26-40-38 18-18 8-48-14 18-16 40-8 8-16 8t-16-8q-2-22-16-40Z"/>
   <path class="v-bo b1" d="M150 14H190L183 70H157Z"/><ellipse class="v-bo b2" cx="98" cy="76" rx="24" ry="18"/><ellipse class="v-bo b2" cx="242" cy="76" rx="24" ry="18"/><ellipse class="v-bo b3" cx="104" cy="136" rx="26" ry="13"/><ellipse class="v-bo b3" cx="236" cy="136" rx="26" ry="13"/><g class="v-hong"></g></g>
   <text x="170" y="12">Phía sau</text><text x="170" y="191">Phía trước</text><text class="nho" x="98" y="80">Vận động</text><text class="nho" x="242" y="80">Vận động</text><text class="nho" x="104" y="140">Đau, nhiệt</text><text class="nho" x="236" y="140">Đau, nhiệt</text><text class="nho" x="170" y="40">Sâu</text></svg><div class="o"></div></div>`);
  const v=()=>{const d=D[k];n.querySelector('.v-hong').innerHTML=d[1];n.querySelector('.o').innerHTML=bang(['','Dưới mức tổn thương'],[['Vận động',d[2]],['Cảm giác sâu',d[3]],['Đau, nhiệt',d[4]]])+`<p class="kq">${d[5]}</p>`};
  batChon(n.querySelector('.chon'),x=>{k=x;v()});v();return n}},

dinhkhu:{ten:'Đốt sống nào, đoạn tủy nào',ve(o){
  const V=['C1','C2','C3','C4','C5','C6','C7',...Array.from({length:12},(_,i)=>'D'+(i+1)),'L1','L2','L3','L4','L5'];
  const T=v=>{const c=v[0],n=+v.slice(1);if(c=='C')return n==1?'C1–C2':'C'+(n+1);if(c=='D')return n<=6?'D'+(n+2):n<=9?'D'+(n+3):n==10?'L1–L2':n==11?'L3–L4':'L5–S1';return n==1?'S2–S5 (nón tủy)':'';};
  const DA={C3:'dưới cằm',C4:'hõm trên đòn',C5:'mặt ngoài cánh tay',C6:'ngón cái',C7:'ngón giữa',C8:'ngón út',D3:'khoang liên sườn 3',D4:'núm vú',D5:'dưới núm vú, liên sườn 5',D6:'trên mũi ức',D7:'mũi ức',D8:'dưới mũi ức',D10:'rốn',D11:'dưới rốn',D12:'trên xương mu','L1–L2':'nếp bẹn và mặt trước đùi','L3–L4':'gối và mặt trong cẳng chân','L5–S1':'mu chân và bờ ngoài bàn chân','S2–S5 (nón tủy)':'vùng yên ngựa, quanh hậu môn'};
  let i=V.indexOf(o||'D3');const y=j=>12+j*11.2;
  const n=el(`<div class="hinh doi"><svg viewBox="0 0 190 292" role="img" aria-label="Cột sống bên trái, tủy sống bên phải">
   ${V.map((v,j)=>`<rect class="v-xuong dk" data-j="${j}" x="${62-(j<7?11:j<19?13:16)}" y="${y(j)-4.4}" width="${j<7?22:j<19?26:32}" height="8.8" rx="2"/><text class="nho" x="22" y="${y(j)+3}">${v}</text>`).join('')}
   <path class="v-tuyd" d="M122 6V${y(17)}Q124 ${y(19)} 130 ${y(20)} 136 ${y(19)} 138 ${y(17)}V6Z"/><path class="v-re" d="M127 ${y(19.4)}Q120 ${y(22)} 118 284M130 ${y(20)}V286M133 ${y(19.4)}Q140 ${y(22)} 142 284"/><path class="noi"/><text class="doan" x="150"></text></svg>
   <div><label>Đốt sống bị gãy <input type="range" min="0" max="${V.length-1}" value="${i}"></label><p class="kq" aria-live="polite"></p><p class="phu">Cổ cộng 1. D1–D6 cộng 2. D7–D9 cộng 3. D10 ngang L1–L2, D11 ngang L3–L4, D12–L1 ngang tủy cùng.</p></div></div>`);
  const v=()=>{const d=V[i],t=T(d);n.querySelectorAll('.dk').forEach((r,j)=>r.classList.toggle('dang',j==i));n.querySelector('.noi').setAttribute('d',`M80 ${y(i)}H146`);const x=n.querySelector('.doan');x.setAttribute('y',y(i)+4);x.textContent=t?t.replace(/ \(.*/,''):'rễ';
   n.querySelector('.kq').innerHTML=t?`<b>Đốt ${d} ngang đoạn tủy ${t}</b> ${DA[t]?'Khoanh da của đoạn này: '+DA[t]+'.':''}`:`<b>Đốt ${d} chỉ còn đuôi ngựa</b> Tủy đã hết ở L1–L2. Tổn thương ở đây là tổn thương rễ: liệt mềm, teo cơ.`};
  n.querySelector('input').addEventListener('input',e=>{i=+e.target.value;v()});n.addEventListener('click',e=>{const r=e.target.closest('.dk');if(r){i=+r.dataset.j;n.querySelector('input').value=i;v()}});v();return n}},

soc:{ten:'Ba loại sốc dễ lẫn',ve(){return el(`<div class="hinh">${bang(['','Sốc mất máu','Sốc thần kinh','Sốc tủy'],[['Bản chất','Thiếu thể tích','Mất giao cảm, giãn mạch','Tủy ngưng hoạt động tạm thời'],['Mạch','Nhanh','<b>Chậm</b>','Không dùng để phân biệt'],['Huyết áp','Hạ','Hạ','Không dùng để phân biệt'],['Da','Lạnh, ẩm','<b>Ấm, khô</b>','Không dùng để phân biệt'],['Phản xạ','Còn','Tùy tổn thương','<b>Mất hết</b>, liệt mềm'],['Mức tổn thương','Bất kỳ','Thường từ D6 trở lên','Mọi đoạn tủy'],['Kéo dài','Tới khi bù đủ máu','Vài ngày đến vài tuần','Vài ngày đến 6 tuần'],['Kết thúc','Cầm máu, truyền máu','Truyền dịch, vận mạch','Phản xạ hành – hang trở lại']])}<p class="phu">Trong bộ 60 câu, chữ "sốc tủy" được dùng cho cả hai cột bên phải.</p></div>`)}},

duongmo:{ten:'Các đường vào đĩa đệm thắt lưng',ve(o){
  const D={
   ALIF:['M150 8Q150 40 162 78','Từ trước, sau phúc mạc','L5–S1 tốt nhất, L4–L5 khó hơn vì mạch','Đặt cage to, tạo ưỡn tốt, không đụng cơ lưng','Rách tĩnh mạch chậu, xuất tinh ngược, liệt ruột'],
   OLIF:['M292 22L222 88','Chéo trước bên, khe giữa mạch và cơ thắt lưng chậu','L2–L5','Không xẻ cơ, ít chạm đám rối','Mạch máu, chuỗi giao cảm, niệu quản'],
   LLIF:['M336 116H236','Từ bên, xuyên cơ thắt lưng chậu (XLIF, DLIF)','L1–L4, khó ở L4–L5, không làm L5–S1','Cage rộng, chỉnh vẹo tốt, tránh mạch lớn','Yếu gấp háng, tê đùi, đám rối thắt lưng'],
   TLIF:['M252 292L207 160','Từ sau bên, cắt diện khớp một bên','L1–S1','Ít kéo màng cứng hơn PLIF','Rễ thoát ra, rách màng cứng'],
   PLIF:['M192 292L189 160','Từ sau, hai bên bao màng cứng','L3–S1','Giải ép trực tiếp','Kéo rễ và màng cứng, xơ dính'],
   Wiltse:['M233 292L216 198','Khe giữa cơ nhiều thùy và cơ dài','L3–S1','Giữ cơ, thẳng tới diện khớp và cuống','Không giải ép được trung tâm']};
  let k=o||'OLIF';
  const n=el(`<div class="hinh">${chon(Object.keys(D).map(x=>[x,x]),k,'Đường mổ')}<svg viewBox="0 0 340 300" role="img" aria-label="Mặt cắt ngang tầng L4–L5, phía trên là bụng"><defs><marker id="mt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5 0 10Z" class="dau"/></marker></defs>
   <ellipse class="v-co" cx="72" cy="126" rx="30" ry="38"/><ellipse class="v-co" cx="268" cy="126" rx="30" ry="38"/><ellipse class="v-co" cx="146" cy="238" rx="22" ry="32"/><ellipse class="v-co" cx="196" cy="238" rx="22" ry="32"/><ellipse class="v-co" cx="94" cy="234" rx="25" ry="30"/><ellipse class="v-co" cx="248" cy="234" rx="25" ry="30"/>
   <path class="v-xuong" d="M122 164q-20 8-22 30t24 18q26 4 40 12v46q7 6 14 0v-46q14-8 40-12 22 4 24-18t-22-30q-4 26-26 36-24 6-46 0-22-10-26-36Z"/>
   <ellipse class="v-dia" cx="171" cy="118" rx="64" ry="42"/><ellipse class="v-tkn" cx="171" cy="180" rx="17" ry="12"/>
   <circle class="v-tinh" cx="138" cy="60" r="16"/><circle class="v-dong" cx="196" cy="58" r="13"/><circle class="v-tk" cx="74" cy="146" r="5"/><circle class="v-tk" cx="266" cy="146" r="5"/><circle class="v-tk" cx="56" cy="138" r="3.5"/><circle class="v-tk" cx="284" cy="138" r="3.5"/>
   <text class="nho" x="171" y="121">Đĩa L4–L5</text><text class="nho" x="138" y="64">TM</text><text class="nho" x="196" y="62">ĐM</text><text class="nho" x="66" y="116">Cơ TLC</text><text class="nho" x="272" y="116">Cơ TLC</text><text class="nho" x="144" y="252">Nhiều</text><text class="nho" x="144" y="262">thùy</text><text class="nho" x="90" y="238">Dài</text>
   <path class="lo" marker-end="url(#mt)"/></svg><div class="o"></div><p class="phu">TM: tĩnh mạch. ĐM: động mạch. Cơ TLC: cơ thắt lưng chậu. Chấm vàng: đám rối thắt lưng. Bên phải hình là bên trái bệnh nhân.</p></div>`);
  const v=()=>{const d=D[k];n.querySelector('.lo').setAttribute('d',d[0]);n.querySelector('.o').innerHTML=bang(['',k],[['Đường vào',d[1]],['Tầng',d[2]],['Lợi',d[3]],['Rủi ro',d[4]]])};
  batChon(n.querySelector('.chon'),x=>{k=x;v()});v();return n}},

cotruoc:{ten:'Mặt cắt ngang cổ ở C6',ve(o){
  const D={sr:['Smith-Robinson','Đi giữa bao cảnh (ngoài) và khí quản – thực quản (trong), tới mặt trước thân đốt. Lưỡi vén đặt dưới cơ dài cổ.'],
   rln:['Dây quặt ngược','Bên trái chạy thẳng trong rãnh khí – thực quản. Bên phải vòng dưới động mạch dưới đòn, đi chếch từ ngoài vào nên nằm ngoài và trước hơn ở cổ thấp.'],
   vit:['Vít khối bên','Mũi khoan phải hướng ra ngoài và lên trên. Hướng thẳng ra trước là chạm động mạch đốt sống.']};
  let k=o||'sr';
  const n=el(`<div class="hinh">${chon(Object.entries(D).map(([a,b])=>[a,b[0]]),k,'Xem')}<svg viewBox="0 0 340 262" role="img" aria-label="Mặt cắt ngang cổ ngang C6, phía trên là phía trước, bên trái hình là bên phải bệnh nhân">
   <ellipse class="v-co" cx="66" cy="86" rx="34" ry="17" transform="rotate(-38 66 86)"/><ellipse class="v-co" cx="274" cy="86" rx="34" ry="17" transform="rotate(38 274 86)"/><ellipse class="v-co" cx="140" cy="142" rx="14" ry="8"/><ellipse class="v-co" cx="200" cy="142" rx="14" ry="8"/>
   <path class="v-xuong" d="M124 170Q124 146 170 146T216 170L244 176Q262 184 258 206T232 226L196 236 178 252H162L144 236 108 226Q86 222 82 206T96 176Z"/><circle class="v-lo" cx="107" cy="186" r="9"/><circle class="v-lo" cx="233" cy="186" r="9"/><circle class="v-dong" cx="107" cy="186" r="5.5"/><circle class="v-dong" cx="233" cy="186" r="5.5"/>
   <path class="v-lo" d="M138 200Q170 186 202 200 198 226 170 228 142 226 138 200Z"/><ellipse class="v-tkn" cx="170" cy="208" rx="23" ry="11"/>
   <circle class="v-kq" cx="170" cy="82" r="22"/><ellipse class="v-tq" cx="177" cy="117" rx="21" ry="9"/>
   <circle class="v-dong" cx="112" cy="116" r="10"/><circle class="v-tinh" cx="92" cy="104" r="12"/><circle class="v-tk" cx="98" cy="121" r="4"/><circle class="v-dong" cx="228" cy="116" r="10"/><circle class="v-tinh" cx="248" cy="104" r="12"/><circle class="v-tk" cx="242" cy="121" r="4"/>
   <circle class="v-tk rl" cx="141" cy="99" r="4.5"/><circle class="v-tk rl" cx="196" cy="102" r="4.5"/>
   <text class="nho" x="170" y="86">Khí quản</text><text class="nho" x="178" y="121">Thực quản</text><text class="nho" x="170" y="172">Thân C6</text><text class="nho" x="170" y="212">Tủy</text><text class="nho" x="50" y="60">Ức đòn chũm</text><text class="nho" x="36" y="128">Bao cảnh</text><text class="nho" x="50" y="190">ĐM đốt sống</text>
   <g class="lop" data-k="sr"><path class="lo" d="M106 34Q126 84 134 108T150 142" marker-end="url(#mt2)"/></g>
   <g class="lop" data-k="rln"><circle class="vong" cx="141" cy="99" r="11"/><circle class="vong" cx="196" cy="102" r="11"/><text class="nho dam" x="122" y="62">Phải</text><text class="nho dam" x="212" y="62">Trái</text></g>
   <g class="lop" data-k="vit"><path class="lo" d="M224 244L250 202" marker-end="url(#mt2)"/><path class="lo sai" d="M104 248L107 200"/><text class="nho dam" x="262" y="252">Đúng</text><text class="nho dam" x="86" y="254">Sai</text></g>
   <defs><marker id="mt2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5 0 10Z" class="dau"/></marker></defs></svg><p class="kq"></p></div>`);
  const v=()=>{n.querySelectorAll('.lop').forEach(g=>g.style.display=g.dataset.k==k?'':'none');n.querySelector('.kq').innerHTML=`<b>${D[k][0]}</b> ${D[k][1]}`};
  batChon(n.querySelector('.chon'),x=>{k=x;v()});v();return n}},

rang:{ten:'Gãy mỏm nha theo Anderson & D’Alonzo',ve(){return el(`<div class="hinh"><svg viewBox="0 0 362 180" role="img" aria-label="Đốt C2 nhìn trước với ba đường gãy"><path class="v-xuong" d="M82 30Q90 8 98 30L102 78Q106 92 134 96 158 100 160 118 158 134 136 136 126 172 90 172T44 136Q22 134 20 118 22 100 46 96 74 92 78 78Z"/><path class="gay" d="M74 36L108 28M70 84L112 80M44 112Q90 128 136 110"/><text class="trai" x="178" y="36"><tspan class="dam">Kiểu I</tspan> chóp, hiếm, thường vững</text><text class="trai" x="178" y="86"><tspan class="dam">Kiểu II</tspan> eo, khó liền nhất</text><text class="trai" x="178" y="118"><tspan class="dam">Kiểu III</tspan> vào thân, dễ liền</text><path class="dan" d="M112 30H172M116 81H172M142 113H172"/></svg></div>`)}},

asia:{ten:'Thang AIS (ASIA)',ve(){return el(`<div class="hinh">${bang(['Độ','S4–S5','Vận động dưới tổn thương'],[['A','Mất hết','Mất (hoàn toàn)'],['B','Còn cảm giác','Mất'],['C','Còn','Còn, dưới một nửa cơ chính đạt bậc 3'],['D','Còn','Còn, từ một nửa cơ chính trở lên đạt bậc 3'],['E','Bình thường','Bình thường (từng có tổn thương)']])}<p class="phu">Chỉ xếp độ khi đã hết sốc tủy.</p></div>`)}},

duoingua:{ten:'Đuôi ngựa theo bài giảng',ve(){return el(`<div class="hinh">${bang(['','Hoàn toàn','Không hoàn toàn'],[['Vận động','Liệt ngoại vi hai chân','Liệt không hoàn toàn, <b>còn gập đùi vào bụng</b>'],['Teo cơ','<b>Teo nhanh</b>','Không nêu'],['Mất cảm giác','Đáy chậu và <b>nếp bẹn</b>','Đáy chậu, <b>hậu môn, sinh dục</b>']])}<p class="phu">Lâm sàng quốc tế chia khác: chưa bí tiểu (CES-I) và đã bí tiểu (CES-R). Chưa bí tiểu mà mổ kịp thì hồi phục tốt hơn.</p></div>`)}},

moc:{ten:'Mốc bề mặt và đốt sống',ve(){return el(`<div class="hinh">${bang(['Mốc','Ngang mức'],[['Xương móng','C3'],['Sụn giáp','C4–C5'],['<b>Sụn nhẫn</b>','<b>C6</b>'],['Mỏm gai lồi rõ ở gáy','C7'],['Hõm ức','D2–D3'],['Gai vai','D3'],['Góc ức (Louis)','D4–D5'],['Góc dưới xương vai','D7'],['Mũi ức','D9'],['Rốn (khi nằm)','L3–L4'],['Hai mào chậu','L4'],['Gai chậu sau trên','S2']])}<p class="phu">Đây là mức <b>đốt sống</b>. Khoanh da thì khác: núm vú D4, rốn D10, nếp bẹn L1.</p></div>`)}}
};
/* trạng thái mở sẵn cho từng câu */
const SAN={A50:[1,1,0],A34:[0,1,1],B34:[1,1,0],B40:[1,1,0],B28:[1,0,0],B29:[1,1,1],B35:[1,0,1],B36:[1,1,0],A28:[0,0,0],B45:[0,1,0],B46:[0,0,1],A30:['1','0','0'],A8:['2','3','0'],A23:['2','2','3'],A39:['2','0','0'],A15:'tt',A36:'bs',A16:'L1',B21:'D3',B24:'D3',B48:'D7',A2:'OLIF',A48:'LLIF',A20:'Wiltse',A9:'ALIF',A35:'LLIF',A38:'sr',A3:'rln',A12:'rln',A31:'vit'};
