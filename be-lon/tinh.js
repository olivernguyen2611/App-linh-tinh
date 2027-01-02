/* Phần tính toán. Không đụng giao diện để chạy test được bằng: node test/test.js */
(function(g){
const WHO=g.WHO||require('./who.js');
/* ---- Quy tắc của app, WHO không đưa ra con số cụ thể. Chờ bác sĩ nhi duyệt. ---- */
const QT={
  cachToiThieu:28,      // ngày, khoảng cách tối thiểu giữa hai lần đo để so xu hướng
  nhinLai:190,          // ngày, chỉ so với các lần đo trong khoảng này
  doiToiThieu:0.5,      // đổi ít nhất chừng này SD kèm cắt đường mới nhắc, để bớt báo nhầm do sai số đo
  tutManh:1,            // tụt từ 1 SD trở lên thì nhắc dù chưa cắt đường
  boQuaDauDoi:14,       // ngày tuổi, không so với số đo trước mốc này
  hieuChinhDen:731,     // ngày tuổi hiệu chỉnh, sau mốc này dùng tuổi thật
  nonThang:259,         // 37 tuần
  pmaWHO:280,           // từ 40 tuần mới đối chiếu chuẩn WHO
  pmaCanhBao:448        // từ 64 tuần mới tự nhắc theo đường cong
};
const NG=864e5;
const utc=s=>{const[y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)};
const soNgay=(a,b)=>Math.round((utc(b)-utc(a))/NG);
const homNay=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const congNgay=(s,n)=>new Date(utc(s)+n*NG).toISOString().slice(0,10);
const ngayHopLe=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&!isNaN(utc(s))&&new Date(utc(s)).toISOString().slice(0,10)==s;
/* tuổi theo lịch: đủ bao nhiêu tháng và lẻ bao nhiêu ngày */
function thangNgay(sinh,ngay){
  const[y,m,d]=sinh.split('-').map(Number),[Y,M,D]=ngay.split('-').map(Number);
  let t=(Y-y)*12+M-m;if(D<d&&!(D==new Date(Date.UTC(Y,M,0)).getUTCDate()))t--;
  const k=m-1+t,y2=y+Math.floor(k/12),m2=((k%12)+12)%12,cuoi=new Date(Date.UTC(y2,m2+1,0)).getUTCDate();
  const moc=Date.UTC(y2,m2,Math.min(d,cuoi));
  return{thang:t,ngay:Math.round((utc(ngay)-moc)/NG)};
}
const tuoiThaiNgay=be=>be.tuan?be.tuan*7+(be.ngayThai||0):null;
const laNon=be=>{const t=tuoiThaiNgay(be);return t!=null&&t<QT.nonThang};
/* tuổi dùng để tra chuẩn */
function tuoi(be,ngay){
  const that=soNgay(be.sinh,ngay);
  if(!laNon(be))return{that,dung:that,hieuChinh:null,loai:'that'};
  const hc=that-(280-tuoiThaiNgay(be)),pma=that+tuoiThaiNgay(be);
  return hc<QT.hieuChinhDen?{that,dung:hc,hieuChinh:hc,loai:'hc',pma}:{that,dung:that,hieuChinh:hc,loai:'that',pma};
}
function lms(bang,gioi,x){
  const t=WHO[bang][gioi],i=x-t.dau;
  return i<0||i>=t.L.length||i!=Math.floor(i)?null:{L:t.L[i]/1e4,M:t.M[i]/1e4,S:t.S[i]/1e5};
}
const sd=(p,n)=>p.L==0?p.M*Math.exp(p.S*n):p.M*Math.pow(1+p.L*p.S*n,1/p.L);
function zTho(y,p,dieuChinh){
  let z=p.L==0?Math.log(y/p.M)/p.S:(Math.pow(y/p.M,p.L)-1)/(p.S*p.L);
  if(dieuChinh&&z>3)z=3+(y-sd(p,3))/(sd(p,3)-sd(p,2));
  if(dieuChinh&&z<-3)z=-3+(y-sd(p,-3))/(sd(p,-2)-sd(p,-3));
  return z;
}
const tron2=z=>{const r=Math.sign(z)*Math.round(Math.abs(z)*100+1e-9)/100;return r==0?0:r};
/* z-score của một lần đo. d: {ngay, nang, dai, tu:'nam'|'dung', dau} */
function cham(be,d){
  const t=tuoi(be,d.ngay),k={tuoi:t,z:{},dai:d.dai||null,doi:0,lyDo:null};
  if(t.loai=='hc'&&t.pma<QT.pmaWHO){k.lyDo='Bé chưa đủ 40 tuần tuổi thai, chưa đối chiếu chuẩn WHO';return k}
  const a=t.dung;
  if(a<0){k.lyDo='Ngày đo trước ngày sinh';return k}
  if(a>1826){k.lyDo='Chuẩn này chỉ dùng cho bé dưới 5 tuổi';return k}
  if(d.dai){
    if(a<731&&d.tu=='dung')k.doi=0.7;
    if(a>=731&&d.tu=='nam')k.doi=-0.7;
    k.dai=Math.round((d.dai+k.doi)*10)/10;
  }
  const g=be.gioi=='trai'?1:2,f=(b,x,y,dc)=>{const p=lms(b,g,x);return p?tron2(zTho(y,p,dc)):null};
  if(d.nang)k.z.nang=f('nang',a,d.nang,true);
  if(k.dai)k.z.dai=f('dai',a,k.dai,false);
  if(d.dau)k.z.dau=f('dau',a,d.dau,false);
  if(d.nang&&k.dai)k.z.nd=f(a<731?'nd':'nc',Math.round(k.dai*10),d.nang,true);
  for(const c in k.z)if(k.z[c]==null)delete k.z[c];
  return k;
}
/* số đo có vẻ nhập nhầm theo giới hạn của WHO */
const voLy=z=>{const r=[];
  if(z.nang!=null&&(z.nang<-6||z.nang>5))r.push('nang');
  if(z.dai!=null&&Math.abs(z.dai)>6)r.push('dai');
  if(z.dau!=null&&Math.abs(z.dau)>5)r.push('dau');
  if(z.nd!=null&&Math.abs(z.nd)>5)r.push('nd');return r};
/* mức: 0 chưa thấy điểm cần lưu ý, 1 nên hỏi bác sĩ, 2 nên đi khám sớm */
function phanLoai(c,z){
  if(z==null)return null;
  if(c=='dai')return z<-3?{muc:2,bs:'Thấp còi nặng'}:z<-2?{muc:1,bs:'Thấp còi'}:{muc:0,bs:z>3?'Rất cao':''};
  if(c=='nang')return z<-3?{muc:2,bs:'Nhẹ cân nặng'}:z<-2?{muc:1,bs:'Nhẹ cân'}:{muc:0,bs:z>1?'Xem cân nặng/chiều dài':''};
  if(c=='nd')return z<-3?{muc:2,bs:'Gầy còm nặng'}:z<-2?{muc:1,bs:'Gầy còm'}:z>3?{muc:1,bs:'Béo phì'}:z>2?{muc:1,bs:'Thừa cân'}:z>1?{muc:0,bs:'Nguy cơ thừa cân'}:{muc:0,bs:''};
  return z<-2||z>2?{muc:1,bs:'Ngoài ±2 SD, cần đánh giá'}:{muc:0,bs:''};
}
const TEN={nang:'cân nặng theo tuổi',dai:'chiều dài theo tuổi',dau:'vòng đầu theo tuổi',nd:'cân nặng theo chiều dài'};
/* nhận xét lần đo i trong danh sách đã xếp theo ngày */
function nhanXet(be,ds,i){
  const d=ds[i],k=cham(be,d),y=[];
  const them=(muc,ma,chu)=>{if(!y.some(x=>x.ma==ma))y.push({muc,ma,chu})};
  const choCanhBao=!(k.tuoi.loai=='hc'&&k.tuoi.pma<QT.pmaCanhBao),laLucSinh=k.tuoi.that<=QT.boQuaDauDoi;
  if(laLucSinh)return{k,y,muc:0,lucSinh:true};
  if(k.lyDo)them(0,'kotinh',k.lyDo);
  else if(!choCanhBao)them(1,'non','Bác sĩ cần đọc số đo này trên biểu đồ dành cho trẻ sinh non. App không tự nhắc theo đường cong ở giai đoạn này.');
  if(choCanhBao)for(const c in k.z){const p=phanLoai(c,k.z[c]),t=TEN[c][0].toUpperCase()+TEN[c].slice(1);
    if(p.muc)them(p.muc,'nguong-'+c,c=='dau'?`${t} nằm ngoài khoảng ±2 SD.`:`${t} nằm ${k.z[c]<0?'dưới đường −'+(p.muc==2?3:2):'trên đường +'+(k.z[c]>3?3:2)}.`)}
  const truoc=[];
  for(let j=0;j<i;j++){const o=ds[j],cach=soNgay(o.ngay,d.ngay);if(soNgay(be.sinh,o.ngay)>QT.boQuaDauDoi&&cach>0&&cach<=QT.nhinLai)truoc.push({o,cach,k:cham(be,o)})}
  const xa=truoc.filter(t=>t.cach>=QT.cachToiThieu);
  if(choCanhBao)for(const c of['nang','dai','dau','nd']){
    const b=k.z[c];if(b==null)continue;
    for(const t of xa){const a=t.k.z[c];if(a==null||(t.k.tuoi.loai=='hc'&&t.k.tuoi.pma<QT.pmaCanhBao)||t.k.tuoi.loai!=k.tuoi.loai)continue;
      const giam=a-b,T=TEN[c];
      if((giam>=QT.doiToiThieu&&[-1,-2,-3].some(n=>a>=n&&b<n))||(giam>=QT.tutManh&&a<=2))them(1,'tut-'+c,`Đường ${T} đang đi xuống so với ngày ${ngayVN(t.o.ngay)}.`);
      if((c=='nd'||c=='dau')&&((-giam>=QT.doiToiThieu&&[1,2,3].some(n=>a<=n&&b>n))||(c=='dau'&&-giam>=QT.tutManh&&b>0)))them(1,'tang-'+c,`Đường ${T} đang đi lên nhanh so với ngày ${ngayVN(t.o.ngay)}.`);
    }}
  /* số đo đứng yên hoặc giảm */
  if(d.nang){
    const n=truoc.filter(t=>t.o.nang),x=n.filter(t=>t.cach>=QT.cachToiThieu);
    if(x.length){const t=x[x.length-1];
      if(k.tuoi.that<183?d.nang<=t.o.nang:d.nang<t.o.nang)them(1,'nang-dung',`Cân nặng chưa tăng so với ngày ${ngayVN(t.o.ngay)}.`)}
    if(n.length){const t=n[n.length-1];if(d.nang<=t.o.nang*.95)them(1,'nang-giam',`Cân nặng giảm hơn 5% so với ngày ${ngayVN(t.o.ngay)}.`)}
  }
  if(k.dai&&k.tuoi.that<366){const x=truoc.filter(t=>t.k.dai&&t.cach>=56);if(x.length&&k.dai<=x[x.length-1].k.dai)them(1,'dai-dung',`Chiều dài chưa tăng so với ngày ${ngayVN(x[x.length-1].o.ngay)}.`)}
  if(y.some(e=>/^(tut|tang|nang|dai)-/.test(e.ma))&&truoc.length&&truoc[truoc.length-1].o.noi!=d.noi)them(0,'khac-can','Hai lần đo ở hai nơi khác nhau, cân và thước có thể lệch. Nên đo lại bằng cùng một cân.');
  const voly=voLy(k.z);if(voly.length)them(0,'voly','Có số đo rất khác thường, mẹ kiểm tra lại xem có gõ nhầm không.');
  return{k,y:y.sort((a,b)=>b.muc-a.muc),muc:Math.max(0,...y.map(e=>e.muc))};
}
const ngayVN=s=>{const[y,m,d]=s.split('-');return `${+d}/${+m}/${y}`};
/* ngưỡng thở nhanh theo tuổi thật (ngày) */
const thoNhanh=(sinh,ngay)=>{const t=thangNgay(sinh,ngay).thang;return t<2?60:t<12?50:40};
/* ước tính sữa công thức theo AAP: 75 ml cho mỗi 453 g, tối đa 960 ml */
const sua=kg=>Math.min(960,Math.round(kg*1000/453*75/10)*10);
const T={QT,soNgay,homNay,congNgay,ngayHopLe,thangNgay,tuoi,laNon,lms,sd,zTho,tron2,cham,voLy,phanLoai,nhanXet,ngayVN,thoNhanh,sua,TEN};
g.T=T;if(typeof module!='undefined')module.exports=T;
})(typeof self!='undefined'?self:globalThis);
