/* Chạy: node be-lon/test/test.js */
const T=require('../tinh.js'),WHO=require('../who.js'),A=require('assert');
let n=0;const ok=(t,f)=>{try{f();n++}catch(e){console.error('✗',t,'\n ',e.message);process.exitCode=1}};
const gan=(a,b,e=.0101)=>A(Math.abs(a-b)<=e,`${a} khác ${b}`);
const be=(gioi,x={})=>({gioi,sinh:'2026-01-10',...x});
/* giá trị tính độc lập bằng Python từ bảng gốc của WHO */
[['trai',0,3.3,50,34.5,-.10,.06,.03,-.09],['gai',0,2.3,46,32.5,-2.25,-1.69,-1.16,-1.53],['trai',183,7.9,67.5,43.3,-.04,-.07,-.03,.07],
['gai',183,5.5,62,41,-2.35,-1.65,-.93,-1.66],['trai',365,7,72,45,-2.90,-1.57,-.83,-2.99],['gai',365,13,74,45,2.93,0,.08,3.96],['gai',548,10.2,80.5,46.2,-.03,-.07,-.03,.01]]
.forEach(([g,d,w,l,h,...z])=>ok('z '+g+d,()=>{const k=T.cham(be(g),{ngay:T.congNgay('2026-01-10',d),nang:w,dai:l,tu:'nam',dau:h}).z;[k.nang,k.dai,k.dau,k.nd].forEach((v,i)=>gan(v,z[i]))}));
ok('bảng đủ dòng',()=>{for(const g of[1,2]){A.equal(WHO.nang[g].L.length,1827);A.equal(WHO.nd[g].dau,450);A.equal(WHO.nd[g].L.length,651);A.equal(WHO.nc[g].dau,650);A.equal(WHO.nc[g].L.length,551)}});
ok('số gốc',()=>{A.deepEqual(T.lms('nang',1,0),{L:.3487,M:3.3464,S:.14602});A.deepEqual(T.lms('nang',2,365),{L:-.2022,M:8.9462,S:.12267})});
ok('quy đổi nằm/đứng quanh 731 ngày',()=>{const b=be('trai'),f=(d,tu)=>T.cham(b,{ngay:T.congNgay(b.sinh,d),dai:87,tu}).dai;
  A.equal(f(730,'nam'),87);A.equal(f(730,'dung'),87.7);A.equal(f(731,'dung'),87);A.equal(f(731,'nam'),86.3)});
ok('ranh giới thuộc nhóm nhẹ hơn',()=>{A.equal(T.phanLoai('nang',-2).muc,0);A.equal(T.phanLoai('nang',-2.01).muc,1);A.equal(T.phanLoai('nang',-3).muc,1);A.equal(T.phanLoai('nang',-3.01).muc,2);A.equal(T.phanLoai('nd',2).muc,0);A.equal(T.phanLoai('nd',2.01).muc,1)});
ok('năm nhuận và tuổi lịch',()=>{A.equal(T.soNgay('2028-02-28','2028-03-01'),2);A.equal(T.soNgay('2027-02-28','2027-03-01'),1);A.deepEqual(T.thangNgay('2026-10-02','2027-01-02'),{thang:3,ngay:0});A.deepEqual(T.thangNgay('2026-10-02','2027-01-01'),{thang:2,ngay:30});A.deepEqual(T.thangNgay('2026-08-31','2027-02-28'),{thang:6,ngay:0});A.deepEqual(T.thangNgay('2026-08-31','2026-09-30'),{thang:1,ngay:0});A(!T.ngayHopLe('2027-02-29'))});
ok('tuổi lịch không âm trong 3 năm',()=>{for(const s of['2026-01-31','2026-03-31','2028-02-29','2026-12-15'])for(let i=0,c=-1;i<1100;i++){const r=T.thangNgay(s,T.congNgay(s,i));A(r.ngay>=0&&r.ngay<=31,s+i);A(r.thang>=c);c=r.thang}});
ok('sinh non',()=>{const b=be('gai',{tuan:32,ngayThai:0});A.equal(T.tuoi(b,T.congNgay(b.sinh,90)).dung,34);
  A(T.cham(b,{ngay:T.congNgay(b.sinh,40),nang:2.5}).lyDo);const x=[{ngay:T.congNgay(b.sinh,90),nang:2.6}];
  A.equal(T.nhanXet(b,x,0).y.some(e=>/^nguong/.test(e.ma)),false);A.equal(T.laNon(be('gai',{tuan:37,ngayThai:0})),false)});
const ds=(b,a)=>a.map(([d,nang,dai,noi])=>({ngay:T.congNgay(b.sinh,d),nang,dai,tu:'nam',noi:noi||'nha'}));
const ma=(b,a)=>{const x=ds(b,a);return T.nhanXet(b,x,x.length-1).y.map(e=>e.ma)};
ok('tăng đều thì im lặng',()=>A.deepEqual(ma(be('trai'),[[0,3.3],[30,4.4],[60,5.5],[91,6.3]]),[]));
ok('sụt cân đầu đời không báo',()=>{A.deepEqual(ma(be('trai'),[[0,3.4],[5,3.15]]),[]);A.deepEqual(ma(be('trai'),[[5,4.4],[40,4.6]]),[])});
ok('đứng cân dưới 6 tháng',()=>A(ma(be('trai'),[[60,5.5],[90,5.5]]).includes('nang-dung')));
ok('chưa đủ 28 ngày thì chưa báo đứng cân',()=>A(!ma(be('trai'),[[60,5.5],[80,5.5]]).includes('nang-dung')));
ok('tụt dần qua nhiều tháng vẫn thấy',()=>A(ma(be('trai'),[[60,5.3],[90,5.85],[120,6.2],[150,6.45]]).includes('tut-nang')));
ok('bé thừa cân về gần trung vị không báo',()=>A(!ma(be('trai'),[[300,13.2],[400,13.3]]).some(m=>/^tut/.test(m))));
ok('hai cân khác nhau',()=>A(ma(be('trai'),[[60,5.5,null,'nha'],[90,5.5,null,'yte']]).includes('khac-can')));
ok('gầy còm nặng là mức 2',()=>{const b=be('trai'),x=ds(b,[[365,6.9,72]]);A.equal(T.nhanXet(b,x,0).muc,2)});
ok('gõ nhầm',()=>A.deepEqual(T.voLy(T.cham(be('trai'),{ngay:'2026-04-10',nang:16}).z),['nang']));
ok('thở nhanh',()=>{A.equal(T.thoNhanh('2026-10-02','2027-01-02'),50);A.equal(T.thoNhanh('2026-12-02','2027-01-02'),60);A.equal(T.thoNhanh('2026-01-02','2027-01-02'),40)});
ok('sữa',()=>{A.equal(T.sua(4.53),750);A.equal(T.sua(9),960)});
console.log(process.exitCode?'CÓ LỖI':`Đạt ${n} nhóm test`);
