/* Toàn bộ nội dung y khoa nằm ở đây. Mỗi mục có n = mã nguồn trong NGUON.
   Sửa nội dung thì tăng PB.so, đổi PB.kiem và thêm một dòng vào PB.moi. */
const PB={so:'1.0',kiem:'2027-01-02',moi:[['1.0','02/01/2027','Bản đầu. Lịch tiêm chủng mở rộng và vắc xin phế cầu 12/2026; hướng dẫn ăn bổ sung WHO 2023.']]};
/* duyet: true khi bác sĩ nhi đã đọc và đồng ý */
const DUYET=false;
const NGUON={
who:['WHO','Chuẩn tăng trưởng trẻ em (2006)','https://www.who.int/tools/child-growth-standards/standards'],
anthro:['WHO','Gói tính z-score anthro, bảng L, M, S theo ngày tuổi','https://github.com/WorldHealthOrganization/anthro'],
doc:['WHO','Khóa học đánh giá tăng trưởng, phần đọc biểu đồ (2008)','https://www.who.int/publications/i/item/9789241595070'],
sotcao:['NHS (Anh)','Sốt ở trẻ em','https://www.nhs.uk/conditions/fever-in-children/'],
tho:['Bộ Y tế','Quyết định 101/QĐ-BYT (2014), viêm phổi cộng đồng ở trẻ em','https://caselaw.vn/van-ban-phap-luat/168065-quyet-dinh-so-101-qd-byt-ngay-09-01-2014-cua-bo-truong-bo-y-te-huong-dan-xu-tri-viem-phoi-cong-dong-o-tre-em','Chưa kiểm tra được đã có bản thay thế hay chưa'],
imci:['Bộ Y tế','Hướng dẫn 4487 về suy dinh dưỡng cấp tính 0–72 tháng, phần dấu hiệu nguy hiểm IMCI','https://syt.khanhhoa.gov.vn/Resources/Docs/Nam%202019/4487-BYT.pdf'],
kham:['Bộ Y tế','Quyết định 1675/QĐ-BYT (10/6/2026), khám định kỳ trẻ dưới 6 tuổi','https://nhandan.vn/bo-y-te-tre-duoi-6-tuoi-phai-kham-suc-khoe-dinh-ky-it-nhat-mot-lan-moi-nam-post968969.html','Đọc qua báo Nhân Dân, chưa có văn bản gốc'],
moc:['CDC (Mỹ)','Bảng mốc phát triển, mốc mà từ 75% trẻ đạt','https://cdc.gov/act-early/media/pdfs/2025/10/cdc-milestone-checklists-ltsae-english-508.pdf'],
cdcwho:['CDC (Mỹ)','Cách dùng biểu đồ WHO, ngưỡng ±2 SD','https://www.cdc.gov/growth-chart-training/hcp/using-growth-charts/who-using.html'],
can:['NHS (Anh)','Cân nặng và chiều cao của bé, bao lâu cân một lần','https://www.nhs.uk/baby/babys-development/height-weight-and-reviews/baby-height-and-weight/'],
non:['INTERGROWTH-21st','Chuẩn tăng trưởng sau sinh cho trẻ sinh non (Lancet Glob Health 2015)','https://pubmed.ncbi.nlm.nih.gov/26475015'],
non2:['Elmrayed và cộng sự','Hiệu chỉnh tuổi ở trẻ sinh non (J Perinatol 2025)','https://doi.org/10.1038/s41372-024-02202-z'],
bosung:['WHO','Hướng dẫn ăn bổ sung 6–23 tháng (2023)','https://www.who.int/publications/i/item/9789240081864','Đọc qua bản tóm tắt của ENN'],
bosung2:['Các hội tiêu hóa, dinh dưỡng nhi','Ý kiến về hướng dẫn WHO 2023 (2024)','https://pubmed.ncbi.nlm.nih.gov/38743631/'],
bua:['WHO','Nuôi dưỡng trẻ nhỏ: số bữa, độ đặc','https://www.who.int/news-room/fact-sheets/detail/infant-and-young-child-feeding'],
luong:['WHO','Sức khỏe và phát triển của trẻ: độ đặc và lượng mỗi bữa','https://www.who.int/news-room/questions-and-answers/item/child-health-and-development'],
sua:['AAP (Mỹ)','Lượng và lịch bú sữa công thức','https://www.healthychildren.org/English/ages-stages/baby/formula-feeding/pages/amount-and-schedule-of-formula-feedings.aspx'],
vitd:['AAP (Mỹ)','Vitamin D và sắt cho bé','https://www.healthychildren.org/English/ages-stages/baby/feeding-nutrition/Pages/vitamin-iron-supplements.aspx'],
vitd2:['CDC (Mỹ)','Vitamin D ở trẻ bú mẹ','https://www.cdc.gov/breastfeeding-special-circumstances/hcp/diet-micronutrients/vitamin-d.html'],
sat:['Ủy ban Hướng dẫn Dinh dưỡng Mỹ 2020','Bàn luận về bổ sung sắt ở trẻ bú mẹ','https://www.dietaryguidelines.gov/sites/default/files/2020-07/PartD_Ch6_SupplementsB24_first-print.pdf'],
suame:['CDC (Mỹ)','Bảo quản sữa mẹ','https://www.cdc.gov/breastfeeding/breast-milk-preparation-and-storage/handling-breastmilk.html'],
phasua:['CDC (Mỹ)','Pha và bảo quản sữa công thức','https://www.cdc.gov/nutrition/InfantandToddlerNutrition/formula-feeding/infant-formula-preparation-and-storage.html'],
tranh:['CDC (Mỹ)','Thức ăn, đồ uống cần tránh','https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/foods-and-drinks-to-avoid-or-limit.html'],
ngu:['AAP (Mỹ)','Ngủ an toàn cho bé đến 1 tuổi','https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/a-parents-guide-to-safe-sleep.aspx'],
vandong:['WHO','Vận động, màn hình và giấc ngủ dưới 5 tuổi (2019)','https://www.who.int/publications/i/item/9789241550536','Đọc qua bản tóm tắt của PAHO'],
tiem:['Viện Vệ sinh dịch tễ Trung ương','Lịch tiêm chủng mở rộng','https://nihe.org.vn/chuyen-mon/tiem-chung-vac-xin/cac-vac-xin-trong-tiem-chung-mo-rong/'],
phecau:['Viện Vệ sinh dịch tễ Trung ương','Kế hoạch 2398/KH-VSDTTƯ (12/11/2026), vắc xin phế cầu','https://luatvietnam.vn/y-te/ke-hoach-2398-kh-vsdttu-2026-trien-khai-vac-xin-phe-cau-trong-chuong-trinh-tiem-chung-mo-rong-457416-d6.html'],
sautiem:['Bộ Y tế','Thông tư 34/2018/TT-BYT, theo dõi sau tiêm','https://luatvietnam.vn/y-te/thong-tu-34-2018-tt-byt-huong-dan-nghi-dinh-104-2016-nd-cp-ve-tiem-chung-168904-d1.html','Cần đối chiếu với Thông tư 13/2026/TT-BYT'],
app:['App này','Quy tắc nhắc xu hướng do app đặt ra, không phải ngưỡng của WHO','']
};
/* Dấu hiệu cần đi khám ngay */
const NGUY=[
{t:'Gọi 115 hoặc đến cấp cứu',cap:1,n:['sotcao','imci'],y:[['tim','Môi, lưỡi hoặc da tím, xám, tái nhợt'],['tho','Khó thở, thở rít, lồng ngực rút lõm khi hít vào'],['li','Li bì, khó đánh thức, lơ mơ'],['giat','Co giật'],['ban','Ban không mờ đi khi ấn ly thủy tinh lên da'],['co','Cổ cứng, hoặc quấy khóc không dỗ được']]},
{t:'Đi khám ngay',cap:1,n:['imci','sotcao'],y:[['bu','Không bú hoặc không uống được'],['non','Nôn ra hết mọi thứ'],['nuoc','Tã ít ướt hẳn, mắt trũng, khóc không có nước mắt']]},
{t:'Sốt',n:['sotcao'],ghi:'Ngưỡng 39°C là của NHS (Anh). Bác sĩ của bé có thể dặn khác, mẹ làm theo bác sĩ.',y:[['sot','Bé 3–6 tháng: từ 39°C trở lên'],['sot','Mọi tuổi: sốt từ 5 ngày trở lên'],['sot','Sốt thấp hơn nhưng bé bỏ bú, lừ đừ, phát ban, hoặc mẹ thấy lo: vẫn đi khám, không chờ đủ 39°C'],['sot','Bé dưới 3 tháng: từ 38°C là đi khám ngay']]}
];
const MOC=[
[2,'2 tháng',[['Nín khi mẹ nói chuyện hoặc bế lên','Nhìn mặt mẹ, cười đáp lại'],['Phát ra âm thanh khác tiếng khóc','Giật mình hoặc phản ứng với tiếng động lớn'],['Nhìn theo người, nhìn đồ chơi vài giây'],['Ngẩng đầu khi nằm sấp','Cử động cả hai tay, hai chân','Xòe bàn tay trong chốc lát']]],
[4,'4 tháng',[['Tự cười để gây chú ý','Cười khúc khích khi được chọc'],['Ư a, phát âm đáp lại khi mẹ nói','Quay về phía giọng nói'],['Nhìn tay mình thích thú, há miệng khi đói và thấy vú hoặc bình'],['Giữ đầu vững khi được bế','Cầm đồ chơi được đặt vào tay','Đưa tay lên miệng','Chống khuỷu tay khi nằm sấp']]],
[6,'6 tháng',[['Nhận ra người quen','Thích soi gương','Cười thành tiếng'],['Phát âm qua lại với mẹ','Phun bọt, ré lên'],['Cho đồ vật vào miệng','Với lấy đồ muốn có','Mím môi khi đã no'],['Lật từ sấp sang ngửa','Chống thẳng tay khi nằm sấp','Chống tay khi ngồi']]],
[9,'9 tháng',[['Lạ người, bám mẹ','Có nhiều nét mặt: vui, buồn, giận','Nhìn khi gọi tên','Phản ứng khi mẹ rời đi','Thích chơi ú òa'],['Nói chuỗi âm như "mamama", "bababa"','Giơ tay đòi bế'],['Tìm đồ vật bị rơi','Đập hai vật vào nhau'],['Tự ngồi vững','Chuyền đồ từ tay này sang tay kia']]],
[12,'12 tháng',[['Chơi trò vỗ tay cùng mẹ'],['Vẫy tay chào','Gọi "ba", "mẹ" hoặc tên riêng cho ba mẹ','Hiểu "không"'],['Bỏ đồ vào hộp','Tìm đồ mẹ giấu'],['Vịn đứng dậy','Vịn bàn ghế để đi','Uống bằng ly khi mẹ giữ','Nhặt mẩu thức ăn bằng hai ngón tay']]],
[15,'15 tháng',[['Bắt chước bé khác khi chơi','Khoe đồ mình thích','Vỗ tay khi vui','Ôm thú bông','Ôm hôn, tỏ tình cảm'],['Nói thêm 1–2 từ ngoài "ba", "mẹ"','Nhìn đúng đồ vật khi nghe gọi tên','Làm theo lời kèm cử chỉ','Chỉ tay để xin hoặc nhờ giúp'],['Dùng đúng đồ quen: điện thoại, ly, sách','Xếp chồng ít nhất 2 khối'],['Tự bước vài bước','Tự bốc thức ăn']]],
[18,'18 tháng',[['Đi ra xa nhưng ngoái nhìn mẹ','Chỉ cho mẹ xem thứ thú vị','Đưa tay ra để được rửa','Xem vài trang sách cùng mẹ','Phụ mẹ khi mặc đồ'],['Cố nói từ 3 từ ngoài "ba", "mẹ"','Làm theo một yêu cầu không cần cử chỉ'],['Bắt chước việc nhà như quét nhà','Chơi đơn giản như đẩy xe'],['Đi không cần vịn','Vẽ nguệch ngoạc','Uống ly hở, có thể đổ','Tự bốc ăn, tập dùng muỗng','Tự trèo lên xuống ghế']]],
[24,'2 tuổi',[['Để ý khi người khác đau hoặc buồn','Nhìn mặt mẹ để biết phản ứng khi gặp chuyện lạ'],['Chỉ đúng hình trong sách khi được hỏi','Nói ghép hai từ','Chỉ được ít nhất 2 bộ phận cơ thể','Dùng thêm cử chỉ như gật đầu, hôn gió'],['Một tay giữ, tay kia làm việc khác','Thử bấm nút, vặn núm','Chơi nhiều món cùng lúc'],['Đá bóng','Chạy','Bước lên vài bậc thang','Ăn bằng muỗng']]]
];
const NHOM=['Tình cảm','Giao tiếp','Hiểu biết','Vận động'];
/* Lịch tiêm chủng mở rộng: [tháng, mã, tên, ghi chú] */
const TIEM=[
[2,'5in1-1','5 trong 1, mũi 1','Bạch hầu, ho gà, uốn ván, viêm gan B, Hib'],[2,'opv-1','Bại liệt uống, lần 1'],[2,'rota-1','Rota, lần 1'],
[3,'5in1-2','5 trong 1, mũi 2'],[3,'opv-2','Bại liệt uống, lần 2'],[3,'rota-2','Rota, lần 2','Phải xong trước khi bé đủ 6 tháng'],
[4,'5in1-3','5 trong 1, mũi 3'],[4,'opv-3','Bại liệt uống, lần 3'],
[5,'ipv-1','Bại liệt tiêm, mũi 1'],[9,'soi-1','Sởi, mũi 1'],[9,'ipv-2','Bại liệt tiêm, mũi 2'],
[12,'vnnb-1','Viêm não Nhật Bản, mũi 1'],[12,'vnnb-2','Viêm não Nhật Bản, mũi 2','Sau mũi 1 từ 7 đến 14 ngày'],
[18,'dpt-4','Bạch hầu, ho gà, uốn ván, mũi 4'],[18,'sr','Sởi, rubella'],[24,'vnnb-3','Viêm não Nhật Bản, mũi 3','Sau mũi 2 một năm']
];
const PCV=[['pcv-1','Phế cầu, mũi 1'],['pcv-2','Phế cầu, mũi 2','Cách mũi 1 ít nhất 2 tháng']];
/* Chăm sóc theo tuổi. cho: lọc theo cách nuôi (me, ct, ca) */
const NGU_CHUNG=[['Luôn đặt bé nằm ngửa, cả giấc ngày lẫn đêm.'],['Mặt phẳng cứng, chỉ có ga vừa khít. Không gối, chăn, thú bông, quây cũi.'],['Ngủ chung phòng với mẹ nhưng chỗ ngủ riêng. Không ngủ cùng bé trên ghế sofa.'],['Bé ngủ quên trong xe đẩy, địu, ghế ô tô thì chuyển sang mặt phẳng sớm.']];
const CHAM={
3:{ten:'3–5 tháng',the:[
 {i:'binh',t:'Ăn gì',n:['bua','tranh'],y:['Chỉ sữa mẹ hoặc sữa công thức cho đến 6 tháng.','Chưa ăn dặm, chưa nước trái cây. Không mật ong trước 12 tháng.','Không cho uống thêm nước nếu bác sĩ không dặn.','Cho bú khi bé đòi, dừng khi bé quay đi hoặc ngậm miệng. Không ép hết bình.']},
 {i:'binh',t:'Sữa công thức bao nhiêu',cho:['ct','ca'],n:['sua'],sua:1,y:['Trung bình khoảng 75 ml cho mỗi 453 g cân nặng mỗi ngày, thường không quá 960 ml trong 24 giờ.','Pha đúng tỷ lệ trên nhãn. Không pha loãng, không pha đặc.']},
 {i:'tu',t:'Giữ sữa đã pha',cho:['ct','ca'],n:['phasua'],y:['Dùng trong 2 giờ sau khi pha.','Đã cho bé bú thì bỏ phần thừa sau 1 giờ.','Chưa dùng thì cất tủ lạnh ngay, dùng trong 24 giờ.']},
 {i:'tu',t:'Giữ sữa mẹ vắt ra',cho:['me','ca'],n:['suame'],y:['Ngoài phòng từ 25°C trở xuống: tối đa 4 giờ. Phòng nóng hơn thì cất lạnh ngay.','Ngăn mát: tối đa 4 ngày.','Ngăn đông: tốt nhất trong 6 tháng. Đã rã đông thì dùng trong 24 giờ, không đông lại.']},
 {i:'nang',t:'Vitamin D và sắt',n:['vitd','vitd2','sat'],y:['Vitamin D: 400 IU mỗi ngày cho bé bú mẹ, hoặc bú dưới khoảng 950 ml sữa công thức mỗi ngày.','Số giọt mỗi loại một khác. Hỏi bác sĩ và đọc nhãn trước khi cho uống.','Sắt: AAP khuyên bổ sung từ 4 tháng cho bé bú mẹ, nhưng việc này còn bàn cãi. Hỏi bác sĩ ở lần khám 4 tháng, đừng tự cho uống.']},
 {i:'ngu',t:'Ngủ an toàn',n:['ngu','vandong'],y:[...NGU_CHUNG.flat(),'Cả ngày lẫn đêm: 14–17 giờ khi 3 tháng, 12–16 giờ từ 4 tháng.']},
 {i:'sap',t:'Vận động và chơi',n:['vandong'],sap:1,y:['Nằm sấp khi thức, có người trông, tổng ít nhất 30 phút mỗi ngày, chia nhiều lần.','Không để bé ngồi bó trong xe, ghế, địu quá 1 giờ liền.','Chưa cho xem màn hình. Nói chuyện, hát, đọc sách cho bé nghe.']}]},
6:{ten:'6–8 tháng',the:[
 {i:'bat',t:'Bắt đầu ăn bổ sung',n:['bua','luong','bosung'],y:['2–3 bữa mỗi ngày, vẫn bú như trước.','Bắt đầu 2–3 muỗng canh mỗi bữa, tăng dần đến nửa chén 250 ml.','Cháo đặc, thức ăn nghiền kỹ. Đặc đủ để không chảy khỏi muỗng.','Mỗi ngày có thịt, cá hoặc trứng, cùng rau và trái cây.','Ví dụ: cháo đặc thịt heo bí đỏ; cháo cá lóc rau ngót; trứng chín nghiền với khoai lang.']},
 {i:'cam',t:'Chưa cho ăn',n:['tranh','bosung','bosung2'],y:['Mật ong trước 12 tháng.','Đường, nước ngọt, nước trái cây, món mặn.','Thức ăn cứng, tròn, dễ hóc: đậu phộng nguyên hạt, nho nguyên trái.','Sữa bò làm thức uống chính: nên đợi đến 12 tháng. WHO 2023 chấp nhận từ 6 tháng, còn CDC khuyên đợi; app chọn hướng thận trọng.']},
 {i:'ngu',t:'Ngủ an toàn',n:['ngu','vandong'],y:[...NGU_CHUNG.flat(),'12–16 giờ mỗi ngày, tính cả giấc ngày.']},
 {i:'sap',t:'Vận động và chơi',n:['vandong'],y:['Chơi trên sàn nhiều lần mỗi ngày.','Không ngồi bó quá 1 giờ liền. Chưa cho xem màn hình.']}]},
9:{ten:'9–11 tháng',the:[
 {i:'bat',t:'Ăn bổ sung',n:['bua','luong','bosung'],y:['3–4 bữa mỗi ngày, thêm 1–2 bữa phụ nếu bé còn đói. Vẫn bú.','Khoảng nửa chén 250 ml mỗi bữa.','Thức ăn băm nhỏ hoặc nghiền, và món bé tự cầm.','Mỗi ngày có thịt, cá hoặc trứng, cùng rau và trái cây.','Ví dụ: cháo đặc tôm mồng tơi; đậu hũ hấp trứng; chuối, bơ cắt miếng mềm.']},
 {i:'cam',t:'Cần tránh',n:['tranh','bosung'],y:['Mật ong trước 12 tháng. Đường, nước ngọt, món mặn.','Thức ăn cứng, tròn, dễ hóc. Luôn ngồi cạnh khi bé ăn.','Sữa bò làm thức uống chính: nên đợi đến 12 tháng.']},
 {i:'ngu',t:'Ngủ an toàn',n:['ngu','vandong'],y:[...NGU_CHUNG.flat(),'12–16 giờ mỗi ngày, tính cả giấc ngày.']},
 {i:'sap',t:'Vận động và chơi',n:['vandong'],y:['Cho bé bò, vịn đứng, chơi trên sàn nhiều lần mỗi ngày.','Không ngồi bó quá 1 giờ liền. Chưa cho xem màn hình.']}]},
12:{ten:'12–23 tháng',the:[
 {i:'bat',t:'Ăn cùng gia đình',n:['bua','luong','bosung'],y:['3–4 bữa mỗi ngày, thêm 1–2 bữa phụ nếu bé còn đói.','Từ ba phần tư đến một chén 250 ml mỗi bữa.','Ăn món của cả nhà, cắt nhỏ, nấu nhạt.','Có thể bú mẹ đến 2 tuổi hoặc lâu hơn.','Không cần sữa công thức "bước tiếp theo"; WHO không khuyến cáo.']},
 {i:'cam',t:'Cần tránh',n:['tranh','bosung'],y:['Đồ uống có đường, bánh kẹo, món mặn.','Thức ăn cứng, tròn, dễ hóc. Luôn ngồi cạnh khi bé ăn.']},
 {i:'sap',t:'Vận động và ngủ',n:['vandong'],y:['Cho bé đi lại, chạy chơi nhiều lần trong ngày.','Không ngồi bó quá 1 giờ liền.','Bé 1 tuổi chưa nên xem màn hình. Từ 2 tuổi: không quá 1 giờ mỗi ngày.']}]}
};
const SAUTIEM={t:'Sau khi tiêm',n:['sautiem'],y:['Ở lại điểm tiêm ít nhất 30 phút.','Về nhà theo dõi ít nhất 24 giờ: tinh thần, bú, ngủ, thở, phát ban, chỗ tiêm.','Đi khám ngay nếu sốt trên 39°C, co giật, khóc thét hoặc quấy khóc kéo dài, li bì, bỏ bú, khó thở, tím tái, phát ban.']};
const LICH=[['Mỗi ngày','Bé bú, tỉnh táo và tã ướt có như thường lệ không. Nằm sấp khi thức.'],['Mỗi tuần','Xem lại mốc phát triển. Ghi điều muốn hỏi bác sĩ.'],['Mỗi lần cân đo','Dùng cùng một cân, cho bé mặc ít đồ.'],['Khi bé ốm','Nhiệt độ, nhịp thở, số lần bú, tã ướt.']];
const DO_HD=[
['Cân bé','Cởi bớt đồ và tã ướt. Chỉnh cân về 0. Chờ số đứng yên rồi đọc. Không có cân em bé thì mẹ bế bé lên cân, rồi trừ cân nặng của mẹ. Cách này kém chính xác hơn.'],
['Đo chiều dài','Bé nằm ngửa trên mặt phẳng, đỉnh đầu chạm tường hoặc vật chắn. Một người giữ đầu, một người duỗi thẳng gối, bàn chân vuông góc. Đo đến gót.'],
['Đo vòng đầu','Vòng thước qua trán, ngay trên chân mày, và chỗ nhô nhất phía sau đầu. Đo 2 lần, lấy số lớn nhất.']
];
