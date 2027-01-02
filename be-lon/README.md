# Bé Lớn Từng Ngày

PWA theo dõi tăng trưởng của bé từ 3 tháng đến dưới 5 tuổi. Không máy chủ, không tài khoản. Số đo nằm trong IndexedDB `be-lon` của trình duyệt.

- `who.js`: bảng L, M, S của WHO, sinh tự động từ kho [WorldHealthOrganization/anthro](https://github.com/WorldHealthOrganization/anthro), không sửa tay. Công thức trong `tinh.js` viết lại từ tài liệu WHO, không chép mã của gói đó. Số liệu thuộc WHO; WHO không bảo trợ app này.
- `tinh.js`: tuổi, z-score, quy tắc nhắc (`QT`). Chạy test: `node be-lon/test/test.js`
- `noidung.js`: toàn bộ nội dung y khoa và nguồn. Bác sĩ nhi duyệt xong thì đổi `DUYET` thành `true`.
- `bieudo.js`: biểu đồ SVG, tờ A4 cho bác sĩ, PDF.
- `app.js`, `style.css`: giao diện và lưu trữ. Đổi cấu trúc dữ liệu thì tăng `PHIEN` và thêm bước trong `nangCap`.
- `vuon.js`: khu vườn three.js đã đóng gói từ `nguon-ma/vuon.src.js` bằng `npx esbuild vuon.src.js --bundle --minify --format=esm --outfile=../vuon.js` (three 0.188.0).

Mỗi lần sửa: tăng `?v=` trong `index.html`, trong `import('./vuon.js?v=…')` ở `app.js`, và `V` trong `sw.js` cho khớp.

## Chờ bác sĩ nhi duyệt

1. Quy tắc nhắc xu hướng trong `QT` (28 ngày, 0,5 SD, 1 SD, sụt 5%).
2. Ngưỡng sốt 39°C ở bé 3–6 tháng (NHS, Anh).
3. Cách tính tuổi và không tự nhắc ở bé sinh non.
4. Vitamin D, sắt, ước tính sữa công thức (AAP, CDC).
5. Quyết định 101/QĐ-BYT (2014) và Thông tư 34/2018 còn hiệu lực đến đâu.

Không đưa số đo của bé có thật vào repo này.
