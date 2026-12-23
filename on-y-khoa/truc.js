"use strict";
/* Trực đêm: 3 giường, một đồng hồ. Mọi giường có chung danh sách việc để không lộ gợi ý.
   ACT: id: [nhóm, tên, phút tốn của bạn, phút chờ kết quả, kết quả mặc định] */
const GR=['Hỏi','Khám','Xét nghiệm','Xử trí','Gọi'];
const ACT={
hx:[0,'Diễn tiến triệu chứng',1,0,'Không khai thác thêm được gì đặc biệt.'],
pmh:[0,'Tiền căn, dị ứng',1,0,'Không có bệnh nền, không dị ứng.'],
med:[0,'Thuốc đang dùng, y lệnh hôm nay',1,0,'Paracetamol, kháng sinh dự phòng đã xong, enoxaparin 40 mg mỗi ngày.'],
hl:[1,'Tim, phổi, tĩnh mạch cổ',1,0,'Tim đều, phổi trong, tĩnh mạch cổ không nổi.'],
abd:[1,'Bụng, cầu bàng quang, trực tràng',1,0,'Bụng mềm, không cầu bàng quang.'],
limb:[1,'Chi bệnh, vết mổ, dẫn lưu',2,0,'Vết mổ khô, chi ấm, mạch rõ, khoang mềm, vận động và cảm giác bình thường.'],
neu:[1,'Tri giác, thần kinh định vị',1,0,'Tỉnh, định hướng đúng, không dấu định vị.'],
skin:[1,'Da, niêm, họng',1,0,'Da niêm hồng, không ban, họng bình thường.'],
glu:[2,'Đường huyết mao mạch',1,0,'6,4 mmol/L.'],
ecg:[2,'ECG',2,0,'Nhịp xoang, không thay đổi ST-T.'],
abg:[2,'Khí máu có lactate, K⁺',2,4,'pH 7,40; PaCO₂ 38; PaO₂ 88; lactate 1,2; K⁺ 4,0.'],
cbc:[2,'Công thức máu, đông máu, nhóm máu',1,12,'Hb 112, bạch cầu 9, tiểu cầu 240, INR 1,0.'],
bio:[2,'Creatinin, điện giải, troponin',1,15,'Creatinin 78, Na 138, K 4,1, troponin âm.'],
us:[2,'Siêu âm tại giường (tim, phổi, bụng, tĩnh mạch đùi)',4,0,'Thất phải không giãn, không dịch bụng, phổi trượt tốt, tĩnh mạch đùi ép xẹp.'],
cxr:[2,'X quang ngực tại giường',1,10,'Không tràn khí, không thâm nhiễm.'],
ctpa:[2,'CT mạch phổi',3,18,'Không thấy huyết khối.'],
cth:[2,'CT sọ',3,18,'Không chảy máu, không tổn thương chiếm chỗ.'],
o2:[3,'Thở oxy',1,0,'Đã cho oxy.'],
fl:[3,'Truyền nhanh 500 mL tinh thể',1,0,'Đã truyền.'],
epi:[3,'Adrenalin 0,5 mg tiêm bắp',1,0,'Đã tiêm: hồi hộp, run tay, không cải thiện.'],
g:[3,'Glucose tĩnh mạch',1,0,'Đã truyền, không thay đổi.'],
ca:[3,'Calci gluconat, rồi insulin + glucose',2,0,'Đã cho, không thay đổi rõ.'],
abx:[3,'Cấy máu rồi kháng sinh phổ rộng',2,0,'Đã cho.'],
bl:[3,'Truyền hồng cầu',2,0,'Đã truyền 1 đơn vị.'],
ppi:[3,'PPI tĩnh mạch',1,0,'Đã cho.'],
fo:[3,'Đặt thông tiểu',2,0,'Ra 150 mL nước tiểu vàng trong.'],
cast:[3,'Xẻ bột, tháo hết băng tới da',2,0,'Đã tháo, không thay đổi.'],
ac:[3,'Kháng đông liều điều trị',1,0,'Đã tiêm.'],
mor:[3,'Morphin tĩnh mạch',1,0,'Bệnh nhân đỡ đau, buồn ngủ hơn.'],
hal:[3,'Haloperidol cho nằm yên',1,0,'Bệnh nhân nằm yên hơn. Nguyên nhân vẫn còn đó.'],
fur:[3,'Furosemid tĩnh mạch',1,0,'Đi tiểu thêm 300 mL.'],
stop:[3,'Ngừng thuốc nghi gây hại',1,0,'Đã rà lại y lệnh.'],
icu:[4,'Báo động hồi sức',1,0,'Hồi sức nghe báo cáo, hẹn gọi lại nếu xấu hơn.'],
or:[4,'Gọi phẫu thuật viên chính, phòng mổ',1,0,'"Chưa thấy chỉ định mổ. Có gì mới báo lại."'],
gi:[4,'Gọi nội soi tiêu hóa',1,0,'"Chưa có chỉ định nội soi cấp cứu."']};
/* key: việc phải làm; fix: làm đủ thì ngừng xấu đi; harm: việc gây hại và lý do; dl: phút bắt đầu xấu; end: phút phải có đội khác tiếp quản */
const BN=[
{id:'pe',who:'Nữ 54 tuổi, ngày 5 sau mổ mâm chày',cc:'"Tự nhiên em hụt hơi khi ngồi dậy."',v:['106/68','118','89% khí trời','26','37,6°C'],dx:'Thuyên tắc phổi',
 r:{hx:'Khó thở đột ngột 20 phút trước, đau ngực khi hít sâu.',med:'Enoxaparin có trong y lệnh, nhưng phiếu ghi "chưa thực hiện, hết thuốc" 3 ngày nay.',hl:'Phổi trong, tĩnh mạch cổ nổi nhẹ.',limb:'Bắp chân bên mổ to hơn 4 cm, ấn đau.',ecg:'Nhịp nhanh xoang, T âm V1–V4.',abg:'pH 7,48; PaCO₂ 29; PaO₂ 56; lactate 2,2; K⁺ 3,9.',us:'Thất phải giãn, tĩnh mạch đùi không ép xẹp.',ctpa:'Huyết khối hai động mạch phổi chính.',bio:'Creatinin 70, troponin tăng nhẹ.',o2:'SpO₂ lên 94%.',ac:'Đã tiêm heparin liều điều trị, có báo phẫu thuật viên về nguy cơ chảy máu vết mổ.',icu:'Hồi sức nhận theo dõi, dặn gọi lại ngay nếu tụt áp.'},
 key:['o2','ac','icu'],any:['us','ctpa'],fix:['o2','ac'],harm:{fur:'Giảm tiền tải thất phải khi thuyên tắc phổi có thể gây sốc.',mor:'Ức chế hô hấp khi đang thiếu oxy.'},dl:25,end:50,w:{v:['78/46','138','80%','34','lơ mơ'],s:'Bệnh nhân ngất, huyết áp tụt.'},note:'Mổ ngày 5 không phải chống chỉ định của heparin. Phiếu thuốc bị bỏ trống mới là lỗi hệ thống cần báo cáo.'},
{id:'hypo',who:'Nam 71 tuổi, chờ mổ gãy liên mấu chuyển',cc:'Điều dưỡng: "Bác ngủ say, gọi không dậy."',v:['148/84','98','97%','16','36,2°C'],dx:'Hạ đường huyết',
 r:{hx:'Nhịn ăn từ 20 giờ vì mổ sáng mai. Tối vẫn ăn rất ít.',pmh:'Đái tháo đường, suy thận mạn.',med:'Gliclazid 60 mg vẫn được phát lúc chiều.',neu:'Chỉ đáp ứng đau, yếu nhẹ nửa người phải.',skin:'Da lạnh, vã mồ hôi.',glu:'1,9 mmol/L.',g:'Sau 3 phút mở mắt, nói chuyện được, hết yếu tay phải. Đo lại 7,8.',stop:'Đã ngừng gliclazid, ghi theo dõi đường huyết mỗi giờ.',bio:'Creatinin 190, Na 139, K 4,6.'},
 key:['glu','g','stop'],fix:['g'],harm:{hal:'An thần người đang hôn mê.',mor:'Thuốc ức chế ở người đang hôn mê.'},dl:12,end:30,w:{v:['170/95','120','90%','10','co giật'],s:'Bệnh nhân co giật toàn thân.'},note:'Hạ đường huyết có thể gây yếu nửa người giống đột quỵ. Đo đường huyết trước khi gọi CT.'},
{id:'comp',who:'Nam 24 tuổi, bó bột cẳng chân chiều nay',cc:'"Đau chịu không nổi, chích thuốc rồi vẫn đau."',v:['118/62','108','99%','20','37,1°C'],dx:'Chèn ép khoang',
 r:{hx:'Đau tăng dần 3 giờ, tê mu chân.',med:'Đã tiêm giảm đau 3 lần từ tối.',limb:'Ngón chân căng. Kéo gập ngón cái thụ động đau thét. Giảm cảm giác kẽ ngón 1–2. Mạch mu chân còn rõ.',cast:'Đã tháo tới da, đau giảm rất ít, khoang trước căng cứng.',or:'"Chuẩn bị phòng mổ, mở cân bốn khoang. Tôi tới trong 20 phút."',mor:'Đỡ đau một chút. Bạn vừa làm mờ dấu hiệu quan trọng nhất.'},
 key:['limb','cast','or'],fix:['cast','or'],harm:{hal:'Không điều trị được đau do thiếu máu cơ.'},dl:22,end:45,w:{v:['118/62','116','99%','22','liệt gấp mu chân'],s:'Bệnh nhân không còn nhấc được bàn chân.'},note:'Tháo tới da thì đỡ một phần. Không hết trong thời gian ngắn thì mở cân, còn mạch không loại trừ.'},
{id:'bleed',who:'Nữ 33 tuổi, 6 giờ sau kết hợp xương ổ cối',cc:'"Em chóng mặt, khát nước quá."',v:['94/58','126','98%','22','36,0°C'],dx:'Chảy máu sau mổ',
 r:{hx:'Chóng mặt tăng dần 1 giờ nay.',limb:'Băng thấm máu ít. Dẫn lưu 850 mL trong 6 giờ, đùi và mông căng.',skin:'Niêm nhợt, chi lạnh, thời gian đổ đầy 4 giây.',abd:'Đau tức hạ vị, không phản ứng.',abg:'pH 7,29; lactate 4,6; Hb 71; K⁺ 4,2.',cbc:'Hb 68 (trước mổ 121), tiểu cầu 130, INR 1,4.',us:'Tĩnh mạch chủ xẹp, khối máu tụ lớn vùng chậu.',fl:'Huyết áp nhích lên 98 rồi tụt lại.',bl:'Đã kích hoạt truyền máu. Huyết áp 102/60.',or:'"Chuẩn bị mổ lại hoặc nút mạch. Tôi lên ngay."',stop:'Đã giữ lại liều enoxaparin tối nay.',icu:'Hồi sức nhận, chuẩn bị truyền máu khối lượng lớn.'},
 key:['limb','bl','or'],fix:['bl','or'],harm:{ac:'Kháng đông khi đang chảy máu.',fur:'Lợi tiểu khi đang sốc mất máu.',mor:'Có thể làm tụt áp thêm.'},dl:18,end:38,w:{v:['64/38','148','92%','32','lơ mơ'],s:'Sốc mất máu nặng.'},note:'Băng khô không có nghĩa là không chảy: máu tụ sâu và dẫn lưu mới kể sự thật.'},
{id:'ret',who:'Nam 78 tuổi, ngày 1 sau mổ khớp háng',cc:'Người nhà: "Ông la hét, đòi về, giật dây."',v:['158/90','104','96%','20','37,2°C'],dx:'Bí tiểu gây sảng',
 r:{hx:'Tối nay bứt rứt dần. Từ chiều chưa tiểu.',pmh:'Phì đại tuyến tiền liệt.',med:'Morphin và một thuốc kháng histamin để ngủ.',neu:'Mất chú ý, không dấu định vị.',abd:'Cầu bàng quang tới rốn, ấn vào ông rất khó chịu.',us:'Bàng quang căng, ước 900 mL.',fo:'Ra 950 mL. Mười phút sau ông nằm yên, nhận ra con trai.',stop:'Đã ngừng thuốc kháng histamin, giảm opioid.',hal:'Ông ngủ gà, bàng quang vẫn căng.'},
 key:['abd','fo','stop'],fix:[],harm:{hal:'An thần che mất nguyên nhân và tăng nguy cơ té, sặc.',mor:'Làm bí tiểu và sảng nặng thêm.'},dl:999,end:999,note:'Sảng: tìm bí tiểu, đau, thiếu oxy, nhiễm trùng, điện giải, thuốc, táo bón trước khi dùng an thần.'},
{id:'ana',who:'Nữ 41 tuổi, vừa bắt đầu truyền kháng sinh',cc:'"Ngứa quá, nghẹn cổ."',v:['82/48','132','90%','30','36,8°C'],dx:'Phản vệ',
 r:{hx:'Bắt đầu 5 phút sau khi truyền.',pmh:'Từng nổi mày đay với một loại kháng sinh, không nhớ tên.',med:'Cefazolin đang chảy.',hl:'Ran rít hai phổi.',skin:'Mày đay toàn thân, phù môi, khàn tiếng.',epi:'Sau 5 phút: 104/64, thở dễ hơn, bớt khàn.',fl:'Huyết áp nhích lên.',o2:'SpO₂ 95%.',stop:'Đã khóa cefazolin, thay dây truyền.',icu:'Hồi sức nhận theo dõi phản ứng hai pha.'},
 key:['epi','stop','fl','o2'],fix:['epi','stop'],harm:{abx:'Thêm một kháng sinh khi đang phản vệ.',mor:'Giải phóng histamin, tụt áp thêm.'},dl:7,end:18,w:{v:['50/–','150','74%','38','tím, thở rít'],s:'Phù thanh quản nặng dần.'},note:'Kháng histamin và corticoid là thuốc thêm, không có trong danh sách vì không được phép làm chậm adrenalin.'},
{id:'sep',who:'Nam 66 tuổi, ngày 6 sau mổ thay khớp gối',cc:'"Lạnh run từ chiều."',v:['92/52','122','93%','26','39,2°C'],dx:'Nhiễm khuẩn huyết',
 r:{hx:'Đau gối tăng 2 ngày, vết mổ rỉ dịch đục.',pmh:'Đái tháo đường.',limb:'Vết mổ đỏ, nóng, rỉ mủ, gối căng.',neu:'Hơi chậm chạp, định hướng còn đúng.',skin:'Chi nóng, đổ mồ hôi.',abg:'pH 7,33; lactate 4,1; K⁺ 4,4.',cbc:'Bạch cầu 21, tiểu cầu 128, INR 1,3.',bio:'Creatinin 148 (nền 80), Na 134, K 4,5.',abx:'Đã cấy máu, cấy dịch vết mổ và cho kháng sinh trong vòng vài phút.',fl:'Sau 1 lít: 100/58.',or:'"Mổ rửa khớp, cắt lọc sáng sớm nay, hồi sức trước."',icu:'Hồi sức nhận, chuẩn bị noradrenalin.'},
 key:['limb','abx','fl','or'],fix:['abx','fl'],harm:{fur:'Lợi tiểu khi sốc nhiễm khuẩn.',ac:'Không có chỉ định, sắp mổ.'},dl:25,end:50,w:{v:['70/38','140','88%','34','lú lẫn'],s:'Sốc nhiễm khuẩn, lơ mơ dần.'},note:'Khớp nhân tạo nhiễm: lấy cấy trước kháng sinh nếu không làm chậm, và phải kiểm soát ổ nhiễm.'},
{id:'hk',who:'Nữ 73 tuổi, ngày 4 sau mổ cột sống thắt lưng',cc:'"Người yếu xìu, không nhấc nổi chân."',v:['112/64','44','96%','18','36,5°C'],dx:'Tăng kali máu',
 r:{hx:'Yếu dần từ sáng, tiểu rất ít 2 ngày.',pmh:'Tăng huyết áp, bệnh thận mạn.',med:'Perindopril, spironolacton, và diclofenac 3 ngày nay.',neu:'Yếu đều bốn chi, phản xạ giảm, cảm giác bình thường.',limb:'Vết mổ khô. Yếu cả tay, không chỉ hai chân.',ecg:'Nhịp 44, mất P, QRS giãn, T cao nhọn.',abg:'pH 7,22; HCO₃⁻ 14; K⁺ 7,9.',bio:'Creatinin 410, Na 131, K 7,8.',ca:'QRS hẹp lại, nhịp lên 72. Kali còn 6,6 sau 30 phút.',stop:'Đã ngừng perindopril, spironolacton, diclofenac.',fo:'Chỉ ra 60 mL nước tiểu sậm.',icu:'Hồi sức nhận, gọi lọc máu.'},
 key:['ecg','ca','stop','icu'],fix:['ca'],harm:{mor:'Ứ thuốc khi suy thận.',bl:'Hồng cầu lưu trữ thêm kali.'},dl:16,end:34,w:{v:['70/40','28','88%','10','lơ mơ'],s:'QRS rộng dạng hình sin.'},note:'Yếu chân sau mổ cột sống dễ bị gán cho máu tụ chèn tủy. Yếu cả tay và mạch chậm hướng tới kali.'},
{id:'gib',who:'Nam 62 tuổi, ngày 5 sau mổ cổ xương đùi',cc:'"Đi cầu đen, xây xẩm."',v:['98/60','116','97%','20','36,6°C'],dx:'Xuất huyết tiêu hóa',
 r:{hx:'Đi phân đen 3 lần từ trưa, tối nay thêm một lần.',pmh:'Loét dạ dày 5 năm trước.',med:'Meloxicam, prednisolon tự mua, enoxaparin.',abd:'Ấn đau nhẹ thượng vị. Thăm trực tràng: phân đen hôi.',skin:'Niêm nhợt.',abg:'pH 7,36; lactate 2,8; Hb 69.',cbc:'Hb 66 (hôm trước 104), tiểu cầu 210, INR 1,1.',bio:'Creatinin 88, urê 17.',limb:'Vết mổ khô, đùi mềm, dẫn lưu đã rút.',bl:'Đã truyền, huyết áp 108/66.',fl:'Huyết áp nhích lên 102.',ppi:'Đã cho PPI liều cao.',gi:'"Hồi sức tiếp, tôi soi trong đêm nay, chậm nhất 24 giờ."',stop:'Đã ngừng meloxicam, giữ lại enoxaparin; ghi chú nguy cơ suy thượng thận nếu ngừng prednisolon đột ngột.'},
 key:['abd','bl','gi','stop'],fix:['bl','stop'],harm:{ac:'Kháng đông khi đang chảy máu.',fur:'Lợi tiểu khi thiếu thể tích.'},dl:26,end:52,w:{v:['74/42','140','94%','28','nôn máu đỏ'],s:'Nôn máu đỏ lượng nhiều.'},note:'Vết mổ khô mà Hb tụt: thăm trực tràng.'}
];
const DXS=[...BN.map(b=>b.dx),'Nhồi máu cơ tim','Đột quỵ','Máu tụ chèn ép tủy','Hoảng loạn'].sort((a,b)=>a.localeCompare(b,'vi'));

function truc(){const past=db.truc||[];
  app.innerHTML=`<h1>Trực đêm khoa chấn thương</h1><p>Ba bệnh nhân gọi bạn cùng lúc, đồng hồ chạy chung cho cả ba. Không có đáp án gợi ý: bạn tự chọn hỏi gì, khám gì, làm gì, gọi ai. Bệnh nhân bị để lâu sẽ xấu đi.</p>
  <ul><li>Mỗi việc tốn vài phút. Xét nghiệm và phim phải chờ mới có kết quả.</li><li>Xử trí được phép đi trước chẩn đoán.</li><li>Xong giường nào thì chốt chẩn đoán giường đó.</li></ul>
  <div class="row"><button class="btn">Nhận ca trực</button></div>${past.length?`<p class="soft">Các ca trực gần đây: ${past.slice(-5).map(x=>x+'%').join(', ')}</p>`:''}`;
  app.querySelector('button').onclick=shift}
function shift(){let t=0,cur=0,g=1;
  const last=db.trucL||[],pool=shuf(BN).sort((a,b)=>last.includes(a.id)-last.includes(b.id)).slice(0,3);
  const beds=shuf(pool).map(b=>({b,did:{},log:[{t:0,s:b.cc}],v:b.v,st:'chờ',pend:[],bad:false}));db.trucL=pool.map(b=>b.id);
  const ck=m=>{const x=22*60+m;return String((x/60|0)%24).padStart(2,'0')+':'+String(x%60).padStart(2,'0')};
  const fixed=B=>B.b.fix.length&&B.b.fix.every(k=>B.did[k]!==undefined);
  function tick(m){t+=m;beds.forEach(B=>{if(B.st=='xong')return;
    B.pend=B.pend.filter(p=>p.at<=t?(B.log.unshift({t:p.at,s:`<b>${p.n}:</b> ${p.r}`}),false):true);
    if(!fixed(B)&&!B.bad&&t>=B.b.dl){B.bad=true;B.v=B.b.w.v;B.log.unshift({t,s:`<b class="al">Xấu đi:</b> ${B.b.w.s}`})}
    if(!fixed(B)&&t>=B.b.end){B.st='xong';B.lost=true;B.log.unshift({t,s:'<b class="al">Hồi sức phải tiếp quản khẩn cấp vì chưa có điều trị cần thiết.</b>'})}});
    if(beds.every(B=>B.st=='xong'))return end();draw()}
  function act(k){const B=beds[cur],[,n,m,w,df]=ACT[k],r=B.b.r[k]||df;B.did[k]=t;if(B.st=='chờ')B.st='đang xử trí';
    if(w)B.pend.push({at:t+m+w,n,r});else B.log.unshift({t:t+m,s:`<b>${n}:</b> ${r}`});
    if(B.bad&&fixed(B)){B.bad=false;B.v=B.b.v;B.log.unshift({t:t+m,s:'Sinh hiệu cải thiện sau xử trí.'})}
    tick(m)}
  function draw(){const B=beds[cur];
    app.innerHTML=`<div class="clock"><b>${ck(t)}</b><button class="btn alt sm" id="wait">Chờ 5 phút</button></div>
    <div class="beds" role="group" aria-label="Giường bệnh">${beds.map((x,i)=>`<button type="button" aria-pressed="${i==cur}" class="${x.bad?'al':''}"><b>Giường ${i+1}</b><span>${x.lost?'đã bàn giao':x.bad?'đang xấu đi':x.st}${x.pend.length?`, chờ ${x.pend.length} kết quả`:''}</span></button>`).join('')}</div>
    <h2>${B.b.who}</h2>${vit(B.v)}<div class="log" aria-live="polite">${B.log.map(l=>`<p><small>${ck(l.t)}</small> ${esc(l.s)}</p>`).join('')}${B.pend.map(p=>`<p class="soft"><small>${ck(p.at)}</small> Đang chờ: ${p.n}</p>`).join('')}</div>`+
    (B.st=='xong'?'<p class="note">Giường này đã xong. Chuyển sang giường khác.</p>':`<div class="seg" id="gr" role="group" aria-label="Nhóm việc">${GR.map((n,i)=>`<button type="button" aria-pressed="${i==g}">${n}</button>`).join('')}</div>
    <div class="acts">${Object.entries(ACT).filter(([,a])=>a[0]==g).map(([k,a])=>`<button type="button" class="opt" data-k="${k}" ${B.did[k]!==undefined?'disabled':''}>${a[1]}<small>${B.did[k]!==undefined?'đã làm':a[2]+' phút'+(a[3]?`, chờ ${a[3]}`:'')}</small></button>`).join('')}</div>
    <div class="fin"><label for="dx">Chẩn đoán chính</label><select id="dx"><option value="">Chọn khi đã đủ chắc</option>${DXS.map(d=>`<option>${d}</option>`).join('')}</select><button class="btn" id="fin" disabled>Chốt giường này</button></div>`);
    $('#wait').onclick=()=>tick(5);
    app.querySelectorAll('.beds button').forEach((b,i)=>b.onclick=()=>{cur=i;draw()});
    app.querySelectorAll('#gr button').forEach((b,i)=>b.onclick=()=>{g=i;draw()});
    app.querySelectorAll('.acts button').forEach(b=>b.onclick=()=>act(b.dataset.k));
    const d=$('#dx');if(d){d.onchange=()=>$('#fin').disabled=!d.value;$('#fin').onclick=()=>{B.ans=d.value;B.st='xong';B.tEnd=t;const n=beds.findIndex(x=>x.st!='xong');if(n<0)return end();cur=n;draw();scrollTo(0,0)}}}
  function end(){let tot=0;const out=beds.map((B,i)=>{const b=B.b,need=[...b.key.map(k=>[ACT[k][1],B.did[k]!==undefined])];if(b.any)need.push([b.any.map(k=>ACT[k][1]).join(' hoặc '),b.any.some(k=>B.did[k]!==undefined)]);
      const harm=Object.keys(b.harm).filter(k=>ACT[k]&&B.did[k]!==undefined),ok=B.ans==b.dx,late=b.fix.length&&(!fixed(B)||b.fix.some(k=>B.did[k]>=b.dl));
      const s=Math.max(0,Math.round((ok?30:0)+50*need.filter(n=>n[1]).length/need.length+(late?0:20)-15*harm.length));tot+=s;
      return `<section class="subj"><h2>Giường ${i+1}: ${b.dx}, ${s}%</h2><p>${b.who}. Bạn chốt: ${B.ans||'chưa kịp chốt'}${ok?' (đúng)':''}.</p><ul>${need.map(([n,d])=>`<li>${d?'Đã làm':'<b>Bỏ sót</b>'}: ${n}</li>`).join('')}${harm.map(k=>`<li><b>Có hại:</b> ${ACT[k][1]}. ${b.harm[k]}</li>`).join('')}${late?'<li><b>Trễ:</b> xử trí then chốt chưa đủ trước khi bệnh nhân xấu đi.</li>':''}</ul><p class="key">${esc(b.note)}</p></section>`});
    const sc=Math.round(tot/3);db.truc=[...(db.truc||[]),sc].slice(-20);save();
    app.innerHTML=`<h1>Giao ban: ${sc}%</h1><p>Ca trực kết thúc lúc ${ck(t)}. Điểm gồm việc cần làm (50), chẩn đoán (30), kịp giờ (20), trừ việc gây hại. Bệnh nhân ở đây là ca mô phỏng.</p>${out.join('')}<div class="row"><button class="btn">Trực ca khác</button><a class="btn alt" href="#/">Về trang chính</a></div>`;
    app.querySelector('button').onclick=()=>{scrollTo(0,0);shift()};scrollTo(0,0)}
  draw()}
