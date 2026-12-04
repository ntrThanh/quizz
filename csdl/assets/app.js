(() => {
  "use strict";

  const STORAGE_HISTORY = "csdl_quiz_history_v1";
  const STORAGE_SESSION = "csdl_quiz_session_v1";

  const DEFAULT_QUIZ_DATA = {"metadata": {"title": "BỘ ĐỀ ÔN THI KẾT THÚC HỌC PHẦN - MÔN CƠ SỞ DỮ LIỆU", "subtitle": "PHẦN 3 (SIÊU CẤP VIP): THỰC HÀNH CÂU LỆNH SQL", "focus": "Vận dụng giải bài tập Bán hàng, QL Điểm, QL Sinh viên", "source_file": "[studocu.com] - BỘ ĐỀ ÔN THI KẾT THÚC HỌC PHẦN CSDL (CSDL 100 CÂU HỎI SQL).pdf", "declared_question_count": 100, "actual_question_count": 94}, "questions": [{"id": 1, "question": "Cho CSDL Quản lý bán hàng. Câu lệnh nào lấy danh sách Mã sách, Tên sách do 'Nhà xuất bản Giáo Dục' xuất bản?", "options": {"A": "SELECT MaSach, TenSach FROM tSach JOIN tNhaXuatBan ON tSach.MaNXB = tNhaXuatBan.MaNXB WHERE TenNXB = N'Nhà xuất bản Giáo Dục'", "B": "SELECT MaSach, TenSach FROM tSach WHERE MaNXB = 'Nhà xuất bản Giáo Dục'", "C": "SELECT MaSach, TenSach FROM tSach, tNhaXuatBan WHERE TenNXB = N'Nhà xuất bản Giáo Dục'", "D": "SELECT MaSach, TenSach FROM tSach JOIN tNhaXuatBan WHERE TenNXB = 'Nhà xuất bản Giáo Dục'"}, "answer": "A", "explanation": "Cần JOIN 2 bảng tSach và tNhaXuatBan thông qua MaNXB để lọc theo Tên NXB."}, {"id": 2, "question": "Để lấy danh sách các sách có tên bắt đầu bằng từ 'Ngày', điều kiện WHERE nào sau đây là đúng?", "options": {"A": "WHERE TenSach = 'Ngày*'", "B": "WHERE TenSach LIKE 'Ngày%'", "C": "WHERE TenSach LIKE '%Ngày%'", "D": "WHERE TenSach IN ('Ngày')"}, "answer": "B", "explanation": "Toán tử LIKE kết hợp với ký tự đại diện '%' ở cuối chuỗi sẽ tìm các giá trị bắt đầu bằng chuỗi đó."}, {"id": 3, "question": "Để lọc các sách do NXB Giáo Dục hoặc NXB Trẻ sản xuất có giá từ 90.000 đến 140.000, cấu trúc logic nào đúng?", "options": {"A": "WHERE (TenNXB = N'NXB Giáo Dục' OR TenNXB = N'NXB Trẻ') AND (DonGiaBan BETWEEN 90000 AND 140000)", "B": "WHERE TenNXB = N'NXB Giáo Dục' OR TenNXB = N'NXB Trẻ' AND DonGiaBan >= 90000 AND DonGiaBan <= 140000", "C": "WHERE TenNXB IN (N'NXB Giáo Dục', N'NXB Trẻ') OR DonGiaBan BETWEEN 90000 AND 140000", "D": "Cả A và C đều đúng"}, "answer": "A", "explanation": "Cần sử dụng ngoặc đơn để gom nhóm điều kiện OR (NXB), sau đó AND với điều kiện khoảng giá. Nếu không có ngoặc, toán tử AND sẽ được ưu tiên thực hiện trước OR, dẫn đến sai logic."}, {"id": 4, "question": "Câu lệnh nào tính tổng trị giá của mỗi hóa đơn bán trong tháng 4/2014?", "options": {"A": "SELECT SoHDB, SUM (SLBan * DonGiaBan) FROM tChiTietHDB JOIN tSach ON tChiTietHDB.MaSach = tSach.MaSach GROUP BY SoHDB", "B": "SELECT SoHDB, SUM (SLBan * DonGiaBan) FROM tChiTietHDB JOIN tSach ... JOIN tHoaDonBan ... WHERE MONTH(NgayBan)=4 AND YEAR(NgayBan)=2014 GROUP BY SoHDB", "C": "SELECT SoHDB, SUM (SLBan) * DonGiaBan FROM ...", "D": "SELECT SoHDB, COUNT (SLBan * DonGiaBan) FROM ... GROUP BY SoHDB"}, "answer": "B", "explanation": "Trị giá hóa đơn = SUM (Số lượng * Đơn giá). Để lọc theo tháng/năm, cần JOIN với tHoaDonBan và dùng hàm MONTH(), YEAR(). Mọi thuộc tính SELECT không nằm trong hàm gộp phải nằm trong GROUP BY."}, {"id": 5, "question": "Để sắp xếp kết quả hóa đơn theo 'Ngày bán tăng dần' và 'Trị giá giảm dần', mệnh đề ORDER BY nào đúng?", "options": {"A": "ORDER BY NgayBan ASC AND TriGia DESC", "B": "ORDER BY NgayBan DESC, TriGia ASC", "C": "ORDER BY NgayBan ASC, TriGia DESC", "D": "SORT BY NgayBan ASC, TriGia DESC"}, "answer": "C", "explanation": "Các tiêu chí sắp xếp được ngăn cách bằng dấu phẩy. ASC là tăng dần, DESC là giảm dần."}, {"id": 6, "question": "Truy vấn: 'Tìm các số hóa đơn mua cùng lúc 2 sản phẩm S10 và S11'. Giải pháp SQL nào sau đây phù hợp nhất?", "options": {"A": "SELECT SoHDB FROM tChiTietHDB WHERE MaSach = 'S10' OR MaSach = 'S11'", "B": "SELECT SoHDB FROM tChiTietHDB WHERE MaSach = 'S10' AND MaSach = 'S11'", "C": "SELECT SoHDB FROM tChiTietHDB WHERE MaSach = 'S10' INTERSECT SELECT SoHDB FROM tChiTietHDB WHERE MaSach = 'S11'", "D": "SELECT SoHDB FROM tChiTietHDB WHERE MaSach IN ('S10', 'S11')"}, "answer": "C", "explanation": "Toán tử INTERSECT (Giao) lấy những hóa đơn tồn tại ở cả 2 tập hợp (vừa mua S10, vừa mua S11). Đáp án B sai logic vì 1 dòng không thể có MaSach đồng thời bằng S10 và S11."}, {"id": 7, "question": "Làm thế nào để tìm 'Danh sách các sách KHÔNG BÁN ĐƯỢC trong năm 2014'?", "options": {"A": "Lấy toàn bộ sách EXCEPT (Trừ đi) các sách có trong ChiTietHDB của các Hóa Đơn năm 2014", "B": "SELECT * FROM tSach WHERE MaSach NOT IN (SELECT MaSach FROM tChiTietHDB JOIN tHoaDonBan ON ... WHERE YEAR(NgayBan) = 2014)", "C": "Dùng LEFT JOIN từ tSach sang tChiTietHDB kết hợp điều kiện IS NULL", "D": "Cả A, B, C đều đúng"}, "answer": "D", "explanation": "Cả 3 phương pháp: EXCEPT, NOT IN, và LEFT JOIN + IS NULL đều là những cách kinh điển để giải quyết bài toán tìm phần tử 'không xuất hiện'."}, {"id": 8, "question": "Làm sao để tìm 'Khách hàng có số lần mua hàng nhiều nhất'?", "options": {"A": "SELECT MAX (COUNT(SoHDB)) FROM tHoaDonBan GROUP BY MaKH", "B": "SELECT TOP 1 MaKH, COUNT (SoHDB) AS SoLan FROM tHoaDonBan GROUP BY MaKH ORDER BY COUNT (SoHDB) DESC", "C": "SELECT MaKH FROM tHoaDonBan HAVING COUNT (SoHDB) = MAX (COUNT(SoHDB))", "D": "SELECT MaKH FROM tKhachHang WHERE MAX (SoHDB)"}, "answer": "B", "explanation": "SQL Server không cho phép lồng MAX (COUNT()). Cách chuẩn là GROUP BY, đếm số lượng, sắp xếp giảm dần (DESC) và lấy TOP 1."}, {"id": 9, "question": "Để 'Giảm giá sách 10% cho các sách của NXB Giáo Dục', câu lệnh UPDATE nào đúng?", "options": {"A": "UPDATE tSach SET DonGiaBan = DonGiaBan * 0.1 WHERE MaNXB IN (SELECT MaNXB FROM tNhaXuatBan WHERE TenNXB = N'NXB Giáo Dục')", "B": "UPDATE tSach SET DonGiaBan = DonGiaBan - 0.1 WHERE TenNXB = N'NXB Giáo Dục'", "C": "UPDATE tSach SET DonGiaBan = DonGiaBan * 0.9 FROM tSach JOIN tNhaXuatBan ON tSach.MaNXB = tNhaXuatBan.MaNXB WHERE TenNXB = N'NXB Giáo Dục'", "D": "Cả A và C đều là cú pháp hợp lệ trong SQL Server"}, "answer": "C", "explanation": "Giảm 10% nghĩa là giá mới bằng 90% giá cũ (nhân 0.9), nên chỉ C đúng. Đáp án A nhân 0.1 là giảm tới 90% (chỉ còn 10% giá cũ), sai yêu cầu bài toán; đáp án B sai cả công thức (- 0.1) lẫn tên cột (bảng tSach không có TenNXB)."}, {"id": 10, "question": "Khi thực hiện yêu cầu 'Xóa những hóa đơn do nhân viên Trần Huy lập', điều gì bắt buộc phải làm trước?", "options": {"A": "Xóa nhân viên Trần Huy", "B": "Xóa các bản ghi liên quan trong bảng tChiTietHDB (Chi tiết hóa đơn bán) trước", "C": "Vô hiệu hóa khóa chính của tHoaDonBan", "D": "Không cần làm gì, cứ DELETE FROM tHoaDonBan"}, "answer": "B", "explanation": "Do ràng buộc toàn vẹn tham chiếu (Khóa ngoại), không thể xóa bảng Cha (HoaDonBan) khi bảng Con (ChiTietHDB) vẫn còn dữ liệu tham chiếu đến nó."}, {"id": 11, "question": "Câu lệnh SQL nào đếm số lượng 'đầu sách KHÁC NHAU' được bán ra trong năm 2014?", "options": {"A": "SELECT COUNT (MaSach) FROM tChiTietHDB", "B": "SELECT COUNT (DISTINCT MaSach) FROM tChiTietHDB JOIN tHoaDonBan ... WHERE YEAR(NgayBan) = 2014", "C": "SELECT DISTINCT COUNT (MaSach) FROM tChiTietHDB", "D": "SELECT SUM (MaSach) FROM tChiTietHDB"}, "answer": "B", "explanation": "Từ khóa DISTINCT đặt bên trong hàm COUNT () sẽ đếm số lượng các giá trị duy nhất (không tính lặp lại)."}, {"id": 12, "question": "Để in ra danh sách 3 khách hàng có doanh số cao nhất, cấu trúc nào được sử dụng?", "options": {"A": "SELECT TOP 3 MaKH, SUM (TriGia) ... GROUP BY MaKH ORDER BY SUM (TriGia) DESC", "B": "SELECT MaKH FROM tKhachHang LIMIT 3", "C": "SELECT MAX (3) MaKH FROM tHoaDonBan", "D": "SELECT MaKH FROM tHoaDonBan WHERE ROWNUM <= 3"}, "answer": "A", "explanation": "Trong T-SQL, ta sử dụng TOP n kết hợp với ORDER BY DESC để lấy n phần tử lớn nhất."}, {"id": 13, "question": "Với từng NXB, tìm giá bán cao nhất, thấp nhất, trung bình. Mệnh đề GROUP BY phải nhóm theo cột nào?", "options": {"A": "Không cần GROUP BY", "B": "GROUP BY MaSach", "C": "GROUP BY MaNXB (hoặc TenNXB)", "D": "GROUP BY DonGiaBan"}, "answer": "C", "explanation": "Cụm từ 'Với từng / Mỗi...' chỉ ra tiêu chí để gom nhóm (GROUP BY). Ở đây là gom nhóm theo Nhà xuất bản."}, {"id": 14, "question": "Yêu cầu: 'Tìm hóa đơn có mua ÍT NHẤT 4 sản phẩm KHÁC NHAU'. Mệnh đề HAVING nào đúng?", "options": {"A": "HAVING SUM (SLBan) >= 4", "B": "HAVING COUNT (MaSach) >= 4", "C": "HAVING MAX (MaSach) >= 4", "D": "HAVING COUNT (DISTINCT MaSach) >= 4"}, "answer": "D", "explanation": "Sản phẩm 'khác nhau' tức là phải đếm số mã sách duy nhất trong hóa đơn đó: COUNT (DISTINCT MaSach)."}, {"id": 15, "question": "Yêu cầu 'Tính doanh thu bán hàng của từng tháng trong năm 2014 (KỂ CẢ những tháng không có doanh thu)'. Giải pháp tốt nhất là gì?", "options": {"A": "Dùng INNER JOIN giữa bảng Tháng và bảng Hóa đơn", "B": "Tạo một bảng/CTE chứa số từ 1 đến 12 (đại diện 12 tháng), sau đó dùng LEFT JOIN sang bảng Hóa đơn và nhóm theo tháng", "C": "Dùng hàm MONTH() kết hợp GROUP BY thông thường trên bảng tHoaDonBan", "D": "Không thể thực hiện bằng SQL"}, "answer": "B", "explanation": "GROUP BY thông thường chỉ hiển thị những tháng CÓ DỮ LIỆU. Để hiện cả tháng 0 doanh thu, phải tạo tập dữ liệu chứa 12 tháng rồi LEFT JOIN."}, {"id": 16, "question": "Để 'Thêm trường TongTien vào bảng tHoaDonBan', dùng lệnh gì?", "options": {"A": "UPDATE tHoaDonBan ADD TongTien FLOAT", "B": "ALTER TABLE tHoaDonBan ADD TongTien FLOAT", "C": "CREATE COLUMN TongTien IN tHoaDonBan", "D": "INSERT INTO tHoaDonBan (TongTien)"}, "answer": "B", "explanation": "Thao tác thay đổi cấu trúc bảng (thêm cột) bắt buộc dùng lệnh DDL: ALTER TABLE ... ADD ..."}, {"id": 17, "question": "Trong CSDL Điểm Đại Học, để tính Điểm Tích Lũy (GPA) theo công thức: Tổng(Điểm * Tín chỉ) / Tổng(Tín chỉ). Biểu thức SELECT nào tính đúng cho một sinh viên?", "options": {"A": "SUM (DiemTKHP) * SUM (SoTinChi) / SUM (SoTinChi)", "B": "SUM (DiemTKHP * SoTinChi) / SUM (SoTinChi)", "C": "AVG (DiemTKHP * SoTinChi)", "D": "SUM (DiemTKHP) / COUNT (MaHocPhan)"}, "answer": "B", "explanation": "Phép nhân (Điểm * Tín chỉ) phải thực hiện trên từng dòng (từng học phần) rồi mới đưa vào hàm SUM () để tính tổng trọng số."}, {"id": 18, "question": "Để 'Cập nhật cột điểm hệ 4 dựa trên DiemTKHP', cấu trúc T-SQL nào được sử dụng?", "options": {"A": "UPDATE ... SET DiemHe4 = IF DiemTKHP >= 8.5 THEN 4.0 ...", "B": "UPDATE ... SET DiemHe4 = CASE WHEN DiemTKHP BETWEEN 8.5 AND 10 THEN 4.0 WHEN DiemTKHP BETWEEN 8.0 AND 8.4 THEN 3.5 ... END", "C": "ALTER TABLE ... SET DiemHe4 = CHOOSE(...)", "D": "REPLACE DiemHe4 WITH 4.0 WHERE DiemTKHP >= 8.5"}, "answer": "B", "explanation": "Lệnh UPDATE kết hợp với biểu thức CASE WHEN ... THEN ... END là cách chuẩn xác để gán giá trị phân nhánh (bậc thang)."}, {"id": 19, "question": "Để 'Xóa những lớp học phần KHÔNG CÓ sinh viên'. Mệnh đề WHERE nào sử dụng truy vấn con hợp lý nhất?", "options": {"A": "WHERE MaLopHocPhan NOT IN (SELECT DISTINCT MaLopHocPhan FROM LopHocPhan_SinhVien)", "B": "WHERE MaLopHocPhan = NULL", "C": "WHERE COUNT (MaSinhVien) = 0", "D": "Cả A và C đều chạy được trực tiếp trong WHERE"}, "answer": "A", "explanation": "Dùng NOT IN (hoặc NOT EXISTS) với danh sách các lớp đã có sinh viên đăng ký để lấy ra các lớp 'trống'. (Hàm COUNT không được đặt trong WHERE)."}, {"id": 20, "question": "Tìm thông tin chi tiết các môn sinh viên '212606016' đang học. Ta cần JOIN những bảng nào?", "options": {"A": "SinhVien và HocPhan", "B": "LopHocPhan_SinhVien, HocPhan, LopHocPhan", "C": "SinhVien và LopHocPhan", "D": "Chỉ cần bảng LopHocPhan_SinhVien"}, "answer": "B", "explanation": "Bảng LopHocPhan_SinhVien chứa điểm; HocPhan chứa Tên HP; LopHocPhan chứa mã Lớp HP. Phải JOIN để lấy đầy đủ tên và điểm."}, {"id": 21, "question": "Quy tắc 'Điểm TKHP lấy điểm cao nhất nếu sinh viên học nhiều lần'. Để lấy điểm cao nhất của mỗi học phần cho một sinh viên, ta nhóm (GROUP BY) theo gì?", "options": {"A": "GROUP BY MaSinhVien", "B": "GROUP BY MaHocPhan", "C": "GROUP BY MaSinhVien, MaHocPhan", "D": "GROUP BY LanHoc"}, "answer": "C", "explanation": "Cần nhóm theo tổ hợp (Sinh Viên, Môn Học) và áp dụng hàm MAX (DiemTKHP) để lấy điểm lớn nhất mà sinh viên đó đạt được ở môn đó."}, {"id": 22, "question": "Để đếm 'Số học phần mà mỗi bộ môn CNTT phụ trách', ta cần:", "options": {"A": "Lọc Khoa = 'CNTT', GROUP BY MaBoMon, SELECT COUNT (MaHocPhan)", "B": "GROUP BY Khoa", "C": "Lọc Khoa = 'CNTT', SELECT SUM (MaHocPhan)", "D": "Lọc Khoa = 'CNTT', GROUP BY MaBoMon, SELECT MAX (MaHocPhan)"}, "answer": "A", "explanation": "Lọc điều kiện Khoa, nhóm theo Bộ môn, và đếm số lượng mã Học phần trực thuộc bộ môn đó."}, {"id": 23, "question": "Yêu cầu: 'Đưa ra tỷ lệ phần trăm sinh viên có điểm > 8.5 của mỗi lớp học phần'. Hàm nào hỗ trợ đếm có điều kiện trong T-SQL?", "options": {"A": "COUNT (IF Diem > 8.5)", "B": "SUM (CASE WHEN Diem > 8.5 THEN 1 ELSE 0 END) / CAST(COUNT(*) AS FLOAT) * 100", "C": "PERCENT(Diem > 8.5)", "D": "AVG (Diem > 8.5)"}, "answer": "B", "explanation": "T-SQL không có hàm đếm điều kiện trực tiếp. Ta dùng SUM với CASE WHEN (trả về 1 nếu thỏa mãn) chia cho tổng số đếm COUNT (*)."}, {"id": 24, "question": "Tìm danh sách 'Giảng viên KHÔNG CÓ sinh viên nào đăng ký'. Sử dụng từ khóa nào tốt nhất?", "options": {"A": "NOT EXISTS (Subquery kiểm tra sự tồn tại trong bảng điểm)", "B": "LEFT JOIN ... WHERE MaSinhVien IS NULL", "C": "NOT IN (...)", "D": "Cả A, B, C đều có thể giải quyết bài toán"}, "answer": "D", "explanation": "NOT EXISTS, NOT IN, hoặc LEFT JOIN kết hợp IS NULL đều là 3 phương pháp tiêu chuẩn để tìm các bản ghi không có đối tác liên kết."}, {"id": 25, "question": "Để 'Đưa ra sinh viên đạt điểm CAO NHẤT trong TỪNG lớp học phần', công cụ (Window Function) nào của T-SQL tỏ ra hiệu quả nhất?", "options": {"A": "RANK() OVER (PARTITION BY MaLopHocPhan ORDER BY DiemTKHP DESC)", "B": "MAX (DiemTKHP) OVER (ORDER BY MaSinhVien)", "C": "SUM (Diem) GROUP BY MaLop", "D": "COUNT () OVER ()"}, "answer": "A", "explanation": "Hàm RANK() phân nhóm theo Lớp (PARTITION BY) và xếp hạng điểm giảm dần (ORDER BY DESC). Lọc RANK = 1 sẽ ra sinh viên cao nhất của TỪNG lớp."}, {"id": 26, "question": "Trong yêu cầu 'Đưa ra danh sách các học phần CHƯA CÓ sinh viên đăng ký', mệnh đề WHERE HocPhan.MaHocPhan NOT IN (...) phần ... sẽ chứa gì?", "options": {"A": "SELECT MaHocPhan FROM LopHocPhan", "B": "SELECT MaHocPhan FROM LopHocPhan_SinhVien", "C": "SELECT MaLopHocPhan FROM SinhVien", "D": "SELECT MaHocPhan FROM GiangVien"}, "answer": "B", "explanation": "Bảng LopHocPhan_SinhVien chứa lịch sử đăng ký của sinh viên. NOT IN bảng này nghĩa là chưa ai đăng ký."}, {"id": 27, "question": "Để tìm học phần tiên quyết của một học phần, ta lấy dữ liệu từ bảng nào (theo Schema)?", "options": {"A": "Bảng HocPhan (có cột MaHocPhanTienQuyet)", "B": "Bảng SinhVien", "C": "Bảng CTDT_HocPhan", "D": "Bảng LopHocPhan"}, "answer": "A", "explanation": "Bảng HocPhan có chứa cột MaHocPhanTienQuyet. Ta sử dụng SELF JOIN (nối bảng với chính nó) để lấy tên học phần tiên quyết."}, {"id": 28, "question": "Truy vấn SELF JOIN để lấy Tên học phần tiên quyết được viết như thế nào?", "options": {"A": "SELECT H1.Ten, H2.Ten FROM HocPhan H1 JOIN HocPhan H2 ON H1.MaHocPhanTienQuyet = H2.MaHocPhan", "B": "SELECT Ten FROM HocPhan JOIN CTDT ON ...", "C": "SELECT H1.Ten FROM HocPhan H1 WHERE H1.Ma = H1.MaTienQuyet", "D": "SELECT Ten FROM HocPhan GROUP BY MaHocPhanTienQuyet"}, "answer": "A", "explanation": "Tạo 2 alias H1 (Môn chính) và H2 (Môn tiên quyết). Nối MaHocPhanTienQuyet của H1 với MaHocPhan của H2."}, {"id": 29, "question": "Để đưa ra 'Các Khoa có số lượng sinh viên > 2000', ta áp dụng mệnh đề nào?", "options": {"A": "WHERE COUNT (MaSV) > 2000", "B": "HAVING COUNT (MaSV) > 2000", "C": "HAVING SUM (MaSV) > 2000", "D": "WHERE MaKhoa > 2000"}, "answer": "B", "explanation": "Lọc trên hàm gộp (đếm số sinh viên) bắt buộc phải dùng HAVING sau mệnh đề GROUP BY Khoa."}, {"id": 30, "question": "Tính 'Trung bình điểm của sinh viên trong từng lớp học phần'.", "options": {"A": "GROUP BY MaSinhVien, SELECT AVG (Diem)", "B": "GROUP BY MaLopHocPhan, SELECT AVG (DiemTKHP)", "C": "SELECT SUM (Diem)/COUNT(Lop)", "D": "GROUP BY MaKhoa, SELECT AVG (Diem)"}, "answer": "B", "explanation": "Cần gom nhóm theo 'từng lớp học phần' (MaLopHocPhan) và tính trung bình (AVG) điểm."}, {"id": 31, "question": "Tìm danh sách '10 sinh viên có điểm tích lũy cao nhất khóa 61'. Cú pháp kết hợp nào đúng?", "options": {"A": "SELECT TOP 10 ... FROM ... WHERE KhoaHoc = '61' ORDER BY DiemTichLuy DESC", "B": "SELECT 10 ... FROM ... ORDER BY DiemTichLuy ASC", "C": "SELECT MAX (10) ... WHERE KhoaHoc = '61'", "D": "SELECT LIMIT 10 ... SORT BY DiemTichLuy"}, "answer": "A", "explanation": "Dùng mệnh đề TOP 10, lọc WHERE Khoa = '61', và ORDER BY điểm giảm dần (DESC)."}, {"id": 32, "question": "Để 'Cập nhật lần học (LanHoc) dựa theo thời gian', ta cần logic gì?", "options": {"A": "Dùng toán tử cộng (+1) trực tiếp", "B": "Dùng hàm RANK() OVER(PARTITION BY MaSinhVien, MaHocPhan ORDER BY HocKy, NamHoc ASC) để xếp hạng thứ tự thời gian", "C": "Không thể cập nhật được", "D": "Dùng lệnh INSERT"}, "answer": "B", "explanation": "Window function RANK() hoặc ROW_NUMBER() phân nhóm theo SV và Môn, sắp xếp theo thời gian sẽ sinh tự động số thứ tự lần học (1, 2, 3...). Lưu ý thực tế nên sắp xếp ORDER BY NamHoc, HocKy ASC (năm trước, học kỳ sau) để đúng trình tự thời gian."}, {"id": 33, "question": "Yêu cầu: 'Đưa ra danh sách sinh viên đạt học bổng gồm 5 sinh viên có điểm cao nhất Ở MỖI LỚP'. Đây là bài toán Top-N per Group. Giải pháp là gì?", "options": {"A": "Dùng SELECT TOP 5 và GROUP BY thông thường", "B": "Dùng ROW_NUMBER() OVER(PARTITION BY MaLop ORDER BY DiemTichLuy DESC) trong một CTE (bảng tạm), sau đó lọc ra ROW_NUMBER <= 5", "C": "Dùng ORDER BY MaLop, Diem DESC LIMIT 5", "D": "SQL không hỗ trợ Top-N theo nhóm"}, "answer": "B", "explanation": "Để lấy Top N cho TỪNG nhóm, SELECT TOP thông thường không hoạt động. Phải dùng Window Function (như ROW_NUMBER) chia nhóm (PARTITION) rồi bọc trong subquery/CTE để lọc."}, {"id": 34, "question": "Để tính tổng số tín chỉ tích lũy (chỉ tính những môn có điểm >= 4.0), mệnh đề lọc nằm ở đâu?", "options": {"A": "WHERE DiemTKHP >= 4.0", "B": "HAVING DiemTKHP >= 4.0", "C": "IF DiemTKHP >= 4.0", "D": "GROUP BY DiemTKHP >= 4.0"}, "answer": "A", "explanation": "Lọc các bản ghi (các học phần đạt) trước khi đưa vào hàm SUM (SoTinChi). Do đó nó nằm ở mệnh đề WHERE."}, {"id": 35, "question": "Câu lệnh SQL lấy danh sách sinh viên có tuổi từ 20 đến 25, hàm nào dùng để tính tuổi từ cột NgaySinh?", "options": {"A": "YEAR(GETDATE()) - YEAR(NgaySinh)", "B": "DATEDIFF(YEAR, NgaySinh, GETDATE())", "C": "Cả A và B đều được dùng phổ biến trong SQL Server", "D": "AGE(NgaySinh)"}, "answer": "C", "explanation": "Hàm DATEDIFF hoặc phép trừ YEAR() đều dùng để tính tuổi. DATEDIFF chính xác hơn về mặt cú pháp chuẩn của T-SQL."}, {"id": 36, "question": "Để hiển thị cột Mức học bổng: 'Học bổng cao' nếu > 500,000, ngược lại là 'Mức trung bình'. Dùng từ khóa nào trong SELECT?", "options": {"A": "IF ... ELSE ...", "B": "CASE WHEN HocBong > 500000 THEN N'Học bổng cao' ELSE N'Mức trung bình' END", "C": "CHOOSE(HocBong > 500000, 'Cao', 'Trung bình')", "D": "DECODE()"}, "answer": "B", "explanation": "Cấu trúc CASE WHEN ... THEN ... ELSE ... END được dùng để xử lý logic rẽ nhánh tạo cột hiển thị động."}, {"id": 37, "question": "Tìm tổng số sinh viên NỮ của từng khoa. Truy vấn nào đúng?", "options": {"A": "SELECT MaKhoa, COUNT (MaSV) FROM DSSinhVien WHERE Phai = N'Nữ' GROUP BY MaKhoa", "B": "SELECT MaKhoa, SUM (MaSV) FROM DSSinhVien WHERE Phai = N'Nữ'", "C": "SELECT MaKhoa, COUNT (MaSV) FROM DSSinhVien GROUP BY MaKhoa HAVING Phai = N'Nữ'", "D": "SELECT COUNT (Phai) FROM DSSinhVien"}, "answer": "A", "explanation": "Lọc sinh viên Nữ trước (WHERE), sau đó gom nhóm theo Khoa (GROUP BY) và đếm số lượng (COUNT)."}, {"id": 38, "question": "Tìm những khoa có ĐÔNG sinh viên NỮ NHẤT. Logic kết hợp nào là đúng?", "options": {"A": "Lọc phái Nữ -> Gom nhóm Khoa -> Đếm số lượng -> Xếp giảm dần -> Lấy TOP 1", "B": "Gom nhóm Khoa -> Đếm phái nữ -> Lấy MAX", "C": "Lọc Khoa có count(Nữ) > ALL (Khoa khác)", "D": "Cả A và C đều là cách giải hợp lý"}, "answer": "D", "explanation": "Có thể dùng TOP 1 kết hợp ORDER BY DESC (thêm WITH TIES nếu muốn lấy đủ khoa đồng hạng nhất), hoặc dùng HAVING COUNT(...) >= ALL (SELECT COUNT(...) ...) để xử lý trường hợp nhiều khoa cùng có số SV nữ nhiều nhất."}, {"id": 39, "question": "Tìm những môn có TRÊN 3 sinh viên dự thi. Mệnh đề HAVING nào đúng?", "options": {"A": "HAVING SUM (MaSV) > 3", "B": "HAVING COUNT (DISTINCT MaSV) > 3", "C": "WHERE COUNT (MaSV) > 3", "D": "HAVING MAX (MaSV) > 3"}, "answer": "B", "explanation": "Một SV có thể thi nhiều lần môn đó (LanThi 1, 2). Nên để đếm số SV duy nhất dự thi, ta cần COUNT (DISTINCT MaSV)."}, {"id": 40, "question": "Truy vấn: 'Danh sách sinh viên rớt TRÊN 2 MÔN ở lần thi 1'. (Giả sử rớt là Điểm < 5).", "options": {"A": "WHERE Diem < 5 AND LanThi = 1 GROUP BY MaSV HAVING COUNT (MaMH) > 2", "B": "WHERE Diem < 5 GROUP BY MaSV HAVING SUM (LanThi) = 1", "C": "WHERE LanThi = 1 HAVING COUNT (Diem < 5) > 2", "D": "SELECT MaSV FROM KetQua WHERE COUNT (Diem < 5) > 2"}, "answer": "A", "explanation": "Lọc các bản ghi rớt lần 1 (WHERE). Gom nhóm theo SV. Đếm số môn (COUNT) > 2 (HAVING)."}, {"id": 41, "question": "Để 'Cho biết sinh viên KHÔNG thuộc khoa Anh văn có điểm thi môn Văn phạm LỚN HƠN điểm của (bất kỳ) sinh viên khoa Anh văn'. Toán tử nào phù hợp?", "options": {"A": "> ALL (...)", "B": "> ANY (...) hoặc > SOME (...)", "C": "IN (...)", "D": "= MAX (...)"}, "answer": "B", "explanation": "Câu hỏi ngụ ý 'lớn hơn điểm của MỘT sinh viên Anh văn nào đó' (Lớn hơn Min). Toán tử > ANY so sánh lớn hơn với ít nhất 1 phần tử trong tập kết quả subquery."}, {"id": 42, "question": "Yêu cầu 'Sinh viên có học bổng lớn hơn TẤT CẢ học bổng của SV khoa Anh văn'. Toán tử nào phù hợp?", "options": {"A": "> ALL (SELECT HocBong FROM ... Khoa='Anh văn')", "B": "> ANY (...)", "C": "IN (...)", "D": "= ALL (...)"}, "answer": "A", "explanation": "Toán tử > ALL yêu cầu giá trị phải lớn hơn TẤT CẢ các giá trị trong tập hợp (nghĩa là lớn hơn giá trị MAX của tập đó)."}, {"id": 43, "question": "Tìm sinh viên CÓ NƠI SINH CÙNG VỚI sinh viên tên 'Hải'. Subquery nào sau đây phù hợp?", "options": {"A": "WHERE NoiSinh IN (SELECT NoiSinh FROM DSSinhVien WHERE TenSV = N'Hải')", "B": "WHERE NoiSinh = ANY (SELECT NoiSinh FROM DSSinhVien WHERE TenSV = N'Hải')", "C": "WHERE NoiSinh = (SELECT NoiSinh FROM DSSinhVien WHERE TenSV = N'Hải')", "D": "Cả A, B, C đều đúng (Nếu chỉ có 1 bạn Hải thì C chạy được, còn nhiều bạn Hải thì A và B an toàn hơn)"}, "answer": "D", "explanation": "Toán tử IN hoặc = ANY là an toàn nhất vì subquery có thể trả về nhiều dòng (có nhiều SV tên Hải ở các tỉnh khác nhau). Toán tử '=' sẽ gây lỗi nếu subquery trả về nhiều hơn 1 dòng."}, {"id": 44, "question": "Yêu cầu: 'Cho biết những môn học KHÔNG CÓ sinh viên khoa Anh văn theo học'. Giải pháp sử dụng EXISTS là:", "options": {"A": "WHERE EXISTS (Select ... Khoa = 'Anh văn')", "B": "WHERE NOT EXISTS (SELECT * FROM KetQua JOIN DSSinhVien ... WHERE DSSinhVien.Khoa='Anh văn' AND KetQua.MaMH = DMMonHoc.MaMH)", "C": "SELECT ... FROM DMMonHoc LEFT JOIN ... WHERE Khoa = 'Anh văn'", "D": "Dùng IN"}, "answer": "B", "explanation": "NOT EXISTS kiểm tra sự 'Không tồn tại'. Nó sẽ duyệt từng môn học, nếu không có bất kỳ bản ghi nào trong bảng KetQua thuộc về SV Anh văn học môn đó thì trả về TRUE."}, {"id": 45, "question": "Tìm những sinh viên học CÙNG những môn giống sinh viên mã 'A02'. Đây là dạng toán gì trong SQL?", "options": {"A": "Phép Hội", "B": "Phép Chia (Division)", "C": "Tìm phần bù", "D": "LEFT JOIN"}, "answer": "B", "explanation": "Dạng bài 'Tất cả', 'Cùng những môn của...' là ứng dụng của phép chia trong ĐSQH. Trong SQL thường giải bằng phép đếm COUNT = COUNT (A02) kết hợp NOT EXISTS, hoặc đếm giao nhau."}, {"id": 46, "question": "Cập nhật (Tăng thêm 1 điểm) cho SV thi lại lần 2, nhưng TỐI ĐA không quá 5 điểm. Logic hàm nào xử lý an toàn?", "options": {"A": "SET Diem = Diem + 1 WHERE LanThi=2 AND Diem < 5", "B": "SET Diem = CASE WHEN Diem + 1 > 5 THEN 5 ELSE Diem + 1 END WHERE LanThi = 2", "C": "SET Diem = 5 WHERE LanThi=2", "D": "SET Diem = MIN (Diem+1, 5) WHERE LanThi=2"}, "answer": "B", "explanation": "CASE WHEN xử lý giới hạn cận trên rất tốt (SQL Server không có hàm MIN() cho 2 tham số như Excel). Lưu ý thực tế nên thêm điều kiện AND Diem < 5 ở WHERE để không hạ điểm những SV thi lần 2 vốn đã đạt trên 5 điểm."}, {"id": 47, "question": "Cho biết những năm sinh nào có ĐÚNG 2 sinh viên đang theo học. Cấu trúc gom nhóm là:", "options": {"A": "GROUP BY YEAR(NgaySinh) HAVING COUNT (MaSV) = 2", "B": "WHERE COUNT (MaSV) = 2 GROUP BY YEAR", "C": "GROUP BY MaSV HAVING YEAR(NgaySinh) = 2", "D": "SELECT TOP 2 YEAR(NgaySinh)"}, "answer": "A", "explanation": "Trích xuất Năm sinh làm tiêu chí gom nhóm. Đếm số sinh viên (COUNT), và lọc bằng HAVING COUNT = 2."}, {"id": 48, "question": "Tìm 3 sinh viên học NHIỀU MÔN NHẤT. Cú pháp T-SQL là gì?", "options": {"A": "SELECT TOP 3 MaSV FROM KetQua GROUP BY MaSV ORDER BY COUNT (DISTINCT MaMH) DESC", "B": "SELECT MaSV FROM KetQua LIMIT 3", "C": "SELECT MAX (3) MaSV FROM KetQua", "D": "SELECT MaSV FROM KetQua HAVING MAX (COUNT(MaMH))"}, "answer": "A", "explanation": "Gom nhóm theo SV, đếm số môn học khác nhau. Sắp xếp giảm dần và lấy TOP 3."}, {"id": 49, "question": "Lệnh: DELETE FROM DSSinhVien WHERE MaSV NOT IN (SELECT DISTINCT MaSV FROM KetQua) thực hiện việc gì?", "options": {"A": "Xóa sinh viên thi trượt", "B": "Xóa tất cả sinh viên", "C": "Xóa những sinh viên CHƯA dự thi bất kỳ môn học nào", "D": "Xóa môn học không có sinh viên"}, "answer": "C", "explanation": "Subquery lấy danh sách các SV đã có điểm (có thi). NOT IN sẽ tìm các SV không nằm trong danh sách này, tức là chưa thi môn nào, và thực hiện xóa."}, {"id": 50, "question": "Lệnh SELECT COUNT (*), SUM (HocBong) FROM DSSinhVien GROUP BY MaKhoa sinh ra kết quả là gì?", "options": {"A": "Tổng SV và tổng học bổng của toàn trường", "B": "Tổng SV và tổng học bổng của từng Khoa", "C": "Tổng SV của khoa có học bổng lớn nhất", "D": "Lỗi cú pháp"}, "answer": "B", "explanation": "Khi có GROUP BY MaKhoa, các hàm gộp COUNT (*) và SUM () sẽ được tính toán riêng biệt cho từng Khoa."}, {"id": 51, "question": "Để 'Tính tổng số lượng của TỪNG sách bán ra trong tháng 10/2014', thuộc tính nào chắc chắn PHẢI CÓ trong mệnh đề GROUP BY?", "options": {"A": "NgayBan", "B": "MaSach", "C": "SLBan", "D": "SoHDB"}, "answer": "B", "explanation": "Câu hỏi yêu cầu tính tổng theo 'TỪNG sách', do đó tiêu chí gom nhóm là MaSach."}, {"id": 52, "question": "Câu lệnh nào để 'Xóa tất cả các đầu sách của Nhà xuất bản Trẻ khỏi CSDL' (Giả sử không bị vướng khóa ngoại)?", "options": {"A": "DELETE FROM tSach WHERE TenNXB = N'Nhà Xuất Bản Trẻ'", "B": "DELETE tSach FROM tSach JOIN tNhaXuatBan ON tSach.MaNXB=tNhaXuatBan.MaNXB WHERE TenNXB=N'Nhà Xuất Bản Trẻ'", "C": "TRUNCATE TABLE tSach WHERE MaNXB='NXB Trẻ'", "D": "DROP TABLE tSach WHERE..."}, "answer": "B", "explanation": "Vì bảng tSach chỉ lưu MaNXB, muốn xóa theo TenNXB thì phải dùng DELETE FROM kết hợp với JOIN, hoặc sử dụng Subquery IN ở mệnh đề WHERE."}, {"id": 53, "question": "Cho yêu cầu 'Tìm khách hàng có số lần mua hàng nhiều nhất'. Nếu có NHIỀU khách hàng cùng đạt hạng nhất, câu lệnh nào của T-SQL lấy được TẤT CẢ bọn họ?", "options": {"A": "SELECT TOP 1 WITH TIES MaKH...", "B": "SELECT TOP 1 ALL MaKH...", "C": "SELECT MaKH ... HAVING MAX (COUNT())", "D": "SELECT MAX (MaKH)"}, "answer": "A", "explanation": "Từ khóa 'WITH TIES' đi kèm 'TOP n' trong T-SQL sẽ trả về thêm tất cả các dòng có giá trị bằng với dòng cuối cùng trong kết quả Top n."}, {"id": 54, "question": "Để 'Tính doanh thu bán hàng mỗi ngày', cú pháp nào sau đây đúng?", "options": {"A": "SELECT NgayBan, SUM (SLBan * DonGiaBan) FROM tHoaDonBan JOIN tChiTietHDB ... GROUP BY NgayBan", "B": "SELECT NgayBan, SUM (TriGia) FROM tHoaDonBan GROUP BY NgayBan", "C": "Cả A và B đều đúng tùy thuộc vào việc bảng tHoaDonBan có sẵn trường TriGia hay chưa", "D": "SELECT SUM (TriGia) GROUP BY DAY(NgayBan)"}, "answer": "C", "explanation": "Nếu bảng tHoaDonBan đã có sẵn cột tổng tiền (TriGia), ta chỉ việc SUM nó. Nếu chưa có, ta phải JOIN với bảng ChiTietHDB để nhân (SLBan * DonGiaBan)."}, {"id": 55, "question": "Để lấy ra 'Danh sách các sách có giá bán bằng 1 trong 3 mức giá CAO NHẤT', truy vấn con nào sau đây giải quyết được?", "options": {"A": "WHERE DonGiaBan IN (SELECT TOP 3 DonGiaBan FROM tSach ORDER BY DonGiaBan DESC)", "B": "WHERE DonGiaBan = MAX (TOP 3 DonGiaBan)", "C": "WHERE DonGiaBan >= (SELECT MAX (DonGiaBan) - 3 FROM tSach)", "D": "WHERE ROWNUM <= 3 ORDER BY DonGiaBan"}, "answer": "A", "explanation": "Subquery lấy ra 3 mức giá cao nhất rồi dùng IN để lọc các sách thuộc 3 mức giá đó. Lưu ý thực tế nên thêm DISTINCT (SELECT DISTINCT TOP 3 DonGiaBan) để tránh trường hợp nhiều sách trùng giá cao nhất."}, {"id": 56, "question": "Làm thế nào để 'Tính tổng tiền ĐÃ NHẬP trong năm 2014'? (Cần nhân số lượng nhập với đơn giá nhập).", "options": {"A": "SUM (SLNhap * DonGiaNhap) sau khi JOIN 3 bảng tHoaDonNhap, tChiTietHDN, tSach", "B": "SUM (SLNhap * DonGiaBan)", "C": "SUM (SLNhap + DonGiaNhap)", "D": "COUNT (SLNhap) * SUM (DonGiaNhap)"}, "answer": "A", "explanation": "Tiền nhập hàng phải được tính bằng: Số lượng nhập (từ tChiTietHDN) nhân với Đơn giá nhập (từ tSach). Vì vậy phải JOIN 3 bảng để lọc năm và lấy giá."}, {"id": 57, "question": "Cú pháp UPDATE tNhaXuatBan SET TenNXB = N'NXB Văn học' WHERE TenNXB = N'NXB Thăng Long' thực hiện yêu cầu gì?", "options": {"A": "Thay đổi tên tất cả các cột", "B": "Đổi tên NXB 'Thăng Long' thành 'Văn học'", "C": "Thêm mới một nhà xuất bản", "D": "Xóa NXB Thăng Long"}, "answer": "B", "explanation": "Lệnh UPDATE với mệnh đề SET dùng để cập nhật dữ liệu của một cột dựa trên điều kiện WHERE."}, {"id": 58, "question": "Yêu cầu: 'Đưa ra thông tin toàn bộ sách, nếu sách được bán trong năm 2014 thì đưa ra SL bán'. Loại JOIN nào bắt buộc phải dùng để hiển thị ĐẦY ĐỦ tất cả các sách?", "options": {"A": "INNER JOIN", "B": "RIGHT JOIN (với tSach nằm bên phải) hoặc LEFT JOIN (với tSach nằm bên trái)", "C": "CROSS JOIN", "D": "FULL OUTER JOIN"}, "answer": "B", "explanation": "Để bảo toàn (hiển thị) 'toàn bộ sách' kể cả sách không bán được, ta phải đặt tSach ở phía bên được ưu tiên trong LEFT/RIGHT OUTER JOIN."}, {"id": 59, "question": "Để lấy tháng từ cột NgayBan (kiểu DATETIME), hàm nào trong T-SQL là đúng?", "options": {"A": "MONTH(NgayBan)", "B": "DATEPART(MM, NgayBan)", "C": "EXTRACT(MONTH FROM NgayBan)", "D": "Cả A và B đều đúng trong SQL Server"}, "answer": "D", "explanation": "Trong SQL Server, MONTH(date) là hàm viết tắt rất phổ biến cho DATEPART(month, date). Cả hai đều hợp lệ."}, {"id": 60, "question": "Yêu cầu: 'Tìm tháng có doanh số bán hàng cao nhất trong năm 2014'. Cấu trúc SQL nào hợp lý?", "options": {"A": "SELECT TOP 1 MONTH(NgayBan), SUM (SLBan*DonGia) ... GROUP BY MONTH(NgayBan) ORDER BY SUM (...) DESC", "B": "SELECT MAX (MONTH(NgayBan))", "C": "SELECT MONTH(NgayBan) HAVING MAX (SUM(TriGia))", "D": "GROUP BY NgayBan ORDER BY MONTH DESC"}, "answer": "A", "explanation": "Gom nhóm theo THÁNG. Tính tổng doanh thu của từng tháng. Sắp xếp giảm dần và lấy phần tử đầu tiên (TOP 1)."}, {"id": 61, "question": "Câu lệnh: SELECT MaGiangVien FROM LopHocPhan WHERE NamHoc='2023-2024' GROUP BY MaGiangVien HAVING COUNT (MaLop) >= 3 thực hiện yêu cầu gì?", "options": {"A": "Tìm số lớp mà mỗi giảng viên dạy", "B": "Liệt kê giảng viên dạy từ 3 lớp học phần trở lên trong năm 2023-2024", "C": "Đếm số lượng giảng viên", "D": "Xóa các giảng viên dạy dưới 3 lớp"}, "answer": "B", "explanation": "Nhóm theo Giảng viên, đếm số Lớp (COUNT) và lọc bằng HAVING >= 3."}, {"id": 62, "question": "Nếu muốn gộp chung (concatenation) 'HoDem' và 'Ten' thành một cột 'HoTen' trong SQL Server, ta dùng toán tử/hàm nào?", "options": {"A": "HoDem + ' ' + Ten", "B": "CONCAT(HoDem, ' ', Ten)", "C": "Cả A và B đều đúng", "D": "HoDem || ' ' || Ten"}, "answer": "C", "explanation": "Trong SQL Server, dấu '+' dùng để nối chuỗi. Từ phiên bản 2012 trở lên hỗ trợ thêm hàm CONCAT() tự động xử lý giá trị NULL."}, {"id": 63, "question": "Để 'Xếp hạng sinh viên theo GPA trong TỪNG lớp', hàm nào nên được sử dụng?", "options": {"A": "ORDER BY GPA", "B": "DENSE_RANK() OVER (PARTITION BY MaLop ORDER BY GPA DESC)", "C": "GROUP BY MaLop HAVING MAX (GPA)", "D": "SORT BY GPA PARTITION BY MaLop"}, "answer": "B", "explanation": "DENSE_RANK() hoặc RANK() kết hợp với PARTITION BY (chia nhóm theo Lớp) và ORDER BY (xếp hạng theo GPA) là công cụ xếp hạng trong T-SQL."}, {"id": 64, "question": "Truy vấn: SELECT MaKhoa FROM SinhVien GROUP BY MaKhoa HAVING COUNT (*) > 2000 có ý nghĩa gì?", "options": {"A": "Liệt kê các khoa có sức chứa 2000 sinh viên", "B": "Liệt kê các sinh viên thuộc khoa có mã > 2000", "C": "Liệt kê mã của các khoa đang có số lượng sinh viên đăng ký học LỚN HƠN 2000", "D": "Đếm tổng số sinh viên lớn hơn 2000"}, "answer": "C", "explanation": "Gom nhóm theo Mã Khoa, đếm tổng số dòng (COUNT(*)) của nhóm đó, và chỉ giữ lại những nhóm có bộ đếm > 2000."}, {"id": 65, "question": "Lệnh: ALTER TABLE SinhVien ADD CONSTRAINT DF_Phai DEFAULT 0 FOR GioiTinh thực hiện điều gì?", "options": {"A": "Thêm khóa ngoại cho bảng", "B": "Thiết lập giá trị mặc định (Default) là 0 cho cột GioiTinh nếu người dùng không nhập", "C": "Bắt buộc GioiTinh phải lớn hơn 0", "D": "Xóa cột Giới tính"}, "answer": "B", "explanation": "CONSTRAINT DEFAULT được dùng để tự động điền một giá trị mặc định khi INSERT mà cột đó bị bỏ trống."}, {"id": 66, "question": "Khi tạo VIEW để lưu danh sách 'Sinh viên đạt học bổng', cú pháp đúng là gì?", "options": {"A": "CREATE VIEW v_HocBong AS SELECT ...", "B": "MAKE VIEW v_HocBong AS SELECT ...", "C": "CREATE TABLE v_HocBong AS ...", "D": "INSERT VIEW v_HocBong ..."}, "answer": "A", "explanation": "View là một bảng ảo. Cú pháp chuẩn là CREATE VIEW <TenView> AS SELECT ..."}, {"id": 67, "question": "Trong công thức tính Điểm Tích Lũy, nếu một môn học có cột DiemTKHP bị NULL, hàm SUM () sẽ xử lý như thế nào?", "options": {"A": "Báo lỗi và dừng truy vấn", "B": "Tự động quy đổi NULL thành 0 và cộng tiếp", "C": "Bỏ qua giá trị NULL đó trong quá trình tính toán", "D": "Trả về kết quả tổng là NULL"}, "answer": "C", "explanation": "Các hàm gộp (Aggregate functions) như SUM, AVG, MAX, MIN trong SQL mặc định sẽ bỏ qua (ignore) các giá trị NULL."}, {"id": 68, "question": "Để tìm 'Các học phần chưa có sinh viên nào đăng ký', dùng OUTER JOIN, ta viết như thế nào?", "options": {"A": "SELECT ... FROM HocPhan HP LEFT JOIN LopHocPhan_SinhVien LHSV ON HP.MaHocPhan = LHSV.MaHocPhan WHERE LHSV.MaSinhVien IS NULL", "B": "SELECT ... FROM HocPhan RIGHT JOIN LopHocPhan_SinhVien ... WHERE HP.MaHocPhan IS NULL", "C": "SELECT ... FROM HocPhan INNER JOIN ...", "D": "Cả A và B đều sai"}, "answer": "A", "explanation": "Dùng LEFT JOIN từ bảng HocPhan (bảng cần giữ lại toàn bộ) sang bảng Đăng ký. Nếu môn đó chưa ai đăng ký, dữ liệu bên bảng Đăng ký sẽ trống (IS NULL)."}, {"id": 69, "question": "Yêu cầu 'Xác định xem sinh viên đã học đủ các môn tiên quyết của môn IE3.003 chưa'. Mệnh đề logic SQL nào kiểm tra điều này hiệu quả nhất?", "options": {"A": "Dùng INNER JOIN", "B": "Đếm số môn tiên quyết yêu cầu của IE3.003 và đếm số môn tiên quyết SV đó đã qua (Điểm >= 4.0), so sánh hai số đếm đó", "C": "Dùng LIKE", "D": "Không thể kiểm tra bằng SQL"}, "answer": "B", "explanation": "So sánh 2 tập hợp: Tổng số môn tiên quyết yêu cầu == Số môn tiên quyết mà SV đó đã ĐẠT. Nếu bằng nhau tức là đủ điều kiện."}, {"id": 70, "question": "Từ khóa nào trong SQL Server cho phép chèn hàng loạt (Bulk Insert) từ kết quả của một bảng khác?", "options": {"A": "SELECT * INTO", "B": "INSERT INTO ... SELECT ...", "C": "Cả A và B", "D": "BULK UPDATE"}, "answer": "C", "explanation": "SELECT INTO tạo bảng mới và chèn. INSERT INTO ... SELECT ... chèn vào bảng đã có sẵn. Cả 2 đều xử lý thao tác hàng loạt."}, {"id": 71, "question": "Truy vấn: SELECT MaKhoa, SUM (SoTinChi) FROM HocPhan GROUP BY MaKhoa WITH ROLLUP có điểm gì đặc biệt?", "options": {"A": "Gây lỗi cú pháp", "B": "Tính tổng số tín chỉ của TỪNG KHOA, đồng thời tự động thêm một dòng chứa tổng của TẤT CẢ CÁC KHOA ở cuối kết quả", "C": "Cuộn tròn kết quả lại", "D": "Chỉ hiển thị dòng tổng cộng"}, "answer": "B", "explanation": "Mệnh đề WITH ROLLUP (hoặc hàm ROLLUP trong GROUP BY) dùng để sinh ra các dòng tổng phụ (sub-totals) và tổng toàn cục (grand total)."}, {"id": 72, "question": "Hàm CAST() hoặc CONVERT() được sử dụng để làm gì?", "options": {"A": "Gom nhóm dữ liệu", "B": "Thay đổi định dạng bảng", "C": "Chuyển đổi kiểu dữ liệu của một biểu thức từ kiểu này sang kiểu khác (VD: Chuyển INT sang FLOAT để chia lấy số thập phân)", "D": "Loại bỏ ký tự thừa"}, "answer": "C", "explanation": "Ví dụ: COUNT ()/COUNT() sẽ ra số nguyên (mất phần thập phân). Ta phải dùng CAST(COUNT() AS FLOAT) để kết quả phép chia là số thực."}, {"id": 73, "question": "Hàm GETDATE() trong T-SQL trả về giá trị gì?", "options": {"A": "Ngày hiện tại nhưng không có giờ", "B": "Ngày và giờ hiện tại của hệ thống máy chủ", "C": "Chuỗi định dạng 'DD/MM/YYYY'", "D": "Năm hiện tại"}, "answer": "B", "explanation": "GETDATE() trả về kiểu DATETIME chứa chính xác cả ngày và giờ hiện tại lúc thực thi câu lệnh trên server."}, {"id": 74, "question": "Để loại bỏ khoảng trắng ở 2 đầu của cột 'TenSinhVien', ta sử dụng hàm nào?", "options": {"A": "LTRIM() và RTRIM(), hoặc hàm TRIM() (SQL Server 2017+)", "B": "REMOVE_SPACE()", "C": "STRIP()", "D": "CUT()"}, "answer": "A", "explanation": "TRIM() cắt khoảng trắng 2 đầu. LTRIM() cắt bên trái, RTRIM() cắt bên phải."}, {"id": 75, "question": "Truy vấn tìm 'Sinh viên khoa Anh văn có tuổi LỚN NHẤT'. Phân tích logic tìm MAX () tuổi thì ngày sinh phải như thế nào?", "options": {"A": "NgaySinh lớn nhất (MAX)", "B": "NgaySinh nhỏ nhất (MIN)", "C": "NgaySinh = 0", "D": "Dùng hàm AVG"}, "answer": "B", "explanation": "Người có TUỔI lớn nhất là người sinh ra SỚM NHẤT, do đó giá trị NgaySinh của họ phải là NHỎ NHẤT (MIN)."}, {"id": 76, "question": "Câu lệnh: SELECT TOP 1 * FROM DSSinhVien WHERE Khoa='Anh văn' ORDER BY NgaySinh ASC xử lý đúng yêu cầu nào?", "options": {"A": "SV trẻ tuổi nhất khoa Anh Văn", "B": "SV lớn tuổi nhất khoa Anh Văn", "C": "SV đầu tiên trong danh sách", "D": "SV điểm cao nhất"}, "answer": "B", "explanation": "Sắp xếp NgaySinh TĂNG DẦN (ASC) nghĩa là đưa người sinh năm sớm nhất (lớn tuổi nhất) lên đầu, rồi lấy TOP 1."}, {"id": 77, "question": "Tìm những môn học được TẤT CẢ các sinh viên theo học. Cách dùng hàm COUNT để giải quyết bài phép CHIA này là gì?", "options": {"A": "Tìm những môn học có số lượng SV đăng ký (COUNT DISTINCT MaSV) BẰNG VỚI tổng số sinh viên trong toàn trường", "B": "Tìm môn học có số đăng ký > 1", "C": "Tìm môn có đếm = đếm của sinh viên", "D": "Không làm được"}, "answer": "A", "explanation": "Thay vì dùng NOT EXISTS lồng nhau 2 lớp, ta có thể Gom nhóm theo Môn, đếm số Sinh viên học môn đó. Nếu Số SV học môn đó == Tổng SV cả trường thì môn đó được mọi SV học."}, {"id": 78, "question": "Đoạn truy vấn: HAVING COUNT (DISTINCT MaSV) = (SELECT COUNT (MaSV) FROM DSSinhVien) mô tả cách giải cho câu hỏi nào ở trên?", "options": {"A": "Môn học có đông SV nhất", "B": "Sinh viên học tất cả các môn", "C": "Môn học được TẤT CẢ sinh viên đăng ký", "D": "Khoa có nhiều SV nhất"}, "answer": "C", "explanation": "Đếm số SV đăng ký môn đó = Tổng số SV toàn trường -> Môn đó được tất cả học."}, {"id": 79, "question": "Để 'Tăng thêm 1 điểm cho sinh viên có mã A01 thi lần 2', lệnh UPDATE được viết như thế nào?", "options": {"A": "UPDATE KetQua SET Diem = 1 WHERE MaSV='A01'", "B": "UPDATE KetQua SET Diem = Diem + 1 WHERE MaSV='A01' AND LanThi = 2", "C": "INSERT INTO KetQua VALUES (Diem + 1)", "D": "ALTER TABLE KetQua Diem = Diem + 1"}, "answer": "B", "explanation": "Sử dụng toán tử cập nhật tự tham chiếu: Cột = Cột + 1."}, {"id": 80, "question": "Yêu cầu 'Xóa sinh viên chưa dự thi môn nào'. Lệnh nào đúng?", "options": {"A": "DELETE FROM KetQua WHERE Diem = NULL", "B": "DELETE FROM DSSinhVien WHERE MaSV NOT IN (SELECT MaSV FROM KetQua)", "C": "DROP TABLE DSSinhVien", "D": "DELETE FROM DSSinhVien WHERE KetQua IS NULL"}, "answer": "B", "explanation": "Lấy danh sách các SV ĐÃ THI (trong bảng KQ), sau đó DELETE ở bảng Sinh viên những ai NOT IN danh sách đó."}, {"id": 81, "question": "Biểu thức ... WHERE NoiSinh = (SELECT NoiSinh FROM DSSinhVien WHERE TenSV = N'Hải') sẽ bị lỗi 'Subquery returned more than 1 value' trong trường hợp nào?", "options": {"A": "Khi không có ai tên 'Hải'", "B": "Khi có từ 2 sinh viên trở lên mang tên 'Hải' và sinh ở các nơi khác nhau", "C": "Khi bảng Sinh viên bị rỗng", "D": "Lỗi do sai kiểu dữ liệu"}, "answer": "B", "explanation": "Toán tử \"=\" chỉ so sánh được với đúng 1 giá trị. Nếu subquery trả về từ 2 dòng trở lên (có nhiều SV tên Hải, kể cả sinh cùng nơi nếu không dùng DISTINCT), SQL Server sẽ báo lỗi \"Subquery returned more than 1 value\"."}, {"id": 82, "question": "Cách khắc phục lỗi 'Subquery returned more than 1 value' ở câu trên là gì?", "options": {"A": "Thay toán tử '=' bằng toán tử ' IN '", "B": "Dùng thêm LIMIT 1 / TOP 1 trong Subquery", "C": "Cả A và B đều là cách giải quyết", "D": "Xóa bớt người tên Hải"}, "answer": "C", "explanation": "Dùng toán tử IN cho phép kiểm tra một giá trị có nằm trong 1 TẬP HỢP hay không. Hoặc ép Subquery chỉ trả 1 kết quả duy nhất bằng TOP 1."}, {"id": 83, "question": "Tìm 'Những sinh viên chưa bao giờ rớt'. Subquery nào sau đây kiểm tra việc này?", "options": {"A": "MaSV NOT IN (SELECT MaSV FROM KetQua WHERE Diem < 5)", "B": "MaSV IN (SELECT MaSV FROM KetQua WHERE Diem >= 5)", "C": "EXISTS (SELECT * FROM KetQua WHERE Diem = NULL)", "D": "Cả A và B đều đúng"}, "answer": "A", "explanation": "Danh sách SV rớt là (SELECT... WHERE Diem < 5). Những người 'chưa bao giờ rớt' là những người KHÔNG NẰM TRONG (NOT IN) danh sách đó. Đáp án B sai vì một người có thể vừa có môn đậu, vừa có môn rớt, dùng IN sẽ vẫn lấy nhầm người đó."}, {"id": 84, "question": "Cấu trúc EXISTS đánh giá (evaluate) điều kiện dựa trên cơ sở nào?", "options": {"A": "Trả về True nếu truy vấn con chứa ít nhất 1 dòng kết quả", "B": "Trả về giá trị của cột đầu tiên", "C": "Đếm số dòng", "D": "So sánh chuỗi"}, "answer": "A", "explanation": "EXISTS là một toán tử logic (Boolean). Nó chỉ quan tâm truy vấn con có trả về dòng nào không, nếu có là True, nếu tập rỗng là False."}, {"id": 85, "question": "Tìm 'Khoa có đông sinh viên nhận học bổng nhất'. Trình tự giải quyết bằng T-SQL?", "options": {"A": "Lọc HocBong > 0 -> GROUP BY MaKhoa -> Đếm COUNT (MaSV) -> Sắp xếp DESC -> Lấy TOP 1", "B": "Chỉ cần SELECT MAX (HocBong)", "C": "GROUP BY MaKhoa -> HAVING HocBong > 0", "D": "Dùng phép giao"}, "answer": "A", "explanation": "B1: Lọc người có học bổng. B2: Nhóm theo Khoa. B3: Đếm số người. B4: Sắp xếp giảm dần. B5: Lấy top đầu tiên."}, {"id": 86, "question": "Yêu cầu: Cho biết những sinh viên thi lại (LanThi >= 2) TRÊN 2 LẦN. Hiểu đúng nghiệp vụ của câu hỏi này (nếu dữ liệu LanThi là số lần thi của từng môn) là gì?", "options": {"A": "Sinh viên có giá trị cột LanThi > 2", "B": "Sinh viên có tổng số dòng thi lại > 2 dòng", "C": "Sinh viên rớt môn", "D": "Sinh viên không thi"}, "answer": "B", "explanation": "Trong bảng KetQua(MaSV, MaMH, LanThi, Diem), LanThi = 1 là thi lần đầu, LanThi >= 2 là thi lại. \"Thi lại trên 2 lần\" tương ứng với tổng số dòng có LanThi >= 2 lớn hơn 2 (WHERE LanThi >= 2 GROUP BY MaSV HAVING COUNT(*) > 2). Đáp án A (LanThi > 2, tức LanThi >= 3) chỉ có nghĩa là \"thi trên 2 lần\" (mới thi lại từ 2 lần trở lên, chưa phải trên 2 lần thi lại)."}, {"id": 87, "question": "Tìm sinh viên có điểm môn 'Cơ sở dữ liệu' lần 2 LỚN HƠN TẤT CẢ các điểm thi lần 1 của môn này. Câu lệnh chứa subquery sẽ dùng toán tử gì?", "options": {"A": "> ALL ( SELECT Diem FROM KetQua WHERE TenMH = 'Cơ sở dữ liệu' AND LanThi = 1 )", "B": "> ANY (...)", "C": "IN (...)", "D": "EXISTS (...)"}, "answer": "A", "explanation": "Dịch sát nghĩa câu hỏi: 'Lớn hơn tất cả' tương đương với toán tử `> ALL`."}, {"id": 88, "question": "Truy vấn SELECT MaMH FROM KetQua GROUP BY MaMH HAVING SUM (CASE WHEN Diem < 5 THEN 1 ELSE 0 END) > 5 mang ý nghĩa gì?", "options": {"A": "Tìm những môn học có hơn 5 sinh viên thi rớt", "B": "Tính tổng điểm", "C": "Tìm môn học có 5 người dự thi", "D": "Đếm số sinh viên"}, "answer": "A", "explanation": "Đoạn CASE... THEN 1 ELSE 0 đếm số lượng người bị điểm < 5 (rớt) của từng môn. HAVING ... > 5 sẽ lọc ra các môn có hơn 5 người rớt."}, {"id": 89, "question": "Từ khóa NULLIF(A, B) trong SQL Server có tác dụng gì?", "options": {"A": "Báo lỗi nếu A = B", "B": "Trả về NULL nếu biểu thức A bằng biểu thức B, ngược lại trả về A", "C": "Thay thế NULL bằng 0", "D": "Chuyển kiểu dữ liệu"}, "answer": "B", "explanation": "NULLIF(A, B) thường được dùng để bẫy lỗi chia cho 0. Ví dụ: A / NULLIF (B, 0). Nếu B=0 thì trả về NULL, phép chia cho NULL sẽ ra NULL thay vì bị crash hệ thống (Divide by zero error)."}, {"id": 90, "question": "Hàm ISNULL(A, B) hoặc COALESCE(A, B) có tác dụng gì?", "options": {"A": "Trả về B nếu A bị NULL, ngược lại trả về A", "B": "Ép A thành NULL", "C": "Kiểm tra kiểu dữ liệu", "D": "Xóa dữ liệu"}, "answer": "A", "explanation": "Rất hữu ích khi tính toán. VD: Tiền lương = Lương Căn bản + ISNULL (Phụ cấp, 0). Nếu Phụ cấp bị Null thì nó sẽ cộng với 0 thay vì làm cả phép toán bị Null."}, {"id": 91, "question": "Khi chạy một Transaction (Giao dịch), nếu gặp lỗi giữa chừng, lệnh nào được dùng để hoàn tác (Rollback) lại trạng thái ban đầu?", "options": {"A": "COMMIT", "B": "ROLLBACK", "C": "UNDO", "D": "CANCEL"}, "answer": "B", "explanation": "Trong T-SQL, ROLLBACK TRANSACTION sẽ khôi phục lại toàn bộ dữ liệu bị thay đổi trong giao dịch đó về trạng thái trước khi bắt đầu."}, {"id": 92, "question": "Lệnh COMMIT TRANSACTION có tác dụng gì?", "options": {"A": "Bắt đầu giao dịch", "B": "Ghi nhận vĩnh viễn các thay đổi của giao dịch vào CSDL", "C": "Sinh ra lỗi", "D": "Tạm dừng lệnh"}, "answer": "B", "explanation": "Sau khi COMMIT, dữ liệu sẽ được ghi cứng xuống ổ đĩa, các user khác có thể nhìn thấy sự thay đổi, và không thể ROLLBACK được nữa."}, {"id": 93, "question": "Làm thế nào để tạo một biến tạm trong T-SQL và gán giá trị cho nó?", "options": {"A": "DECLARE @bien INT; SET @bien = 10;", "B": "VAR bien = 10;", "C": "CREATE @bien INT = 10;", "D": "LET @bien = 10;"}, "answer": "A", "explanation": "Trong T-SQL, từ khóa DECLARE dùng để khai báo biến cục bộ (phải có tiền tố @), và SET hoặc SELECT dùng để gán giá trị."}, {"id": 94, "question": "Bảng tạm (Temporary Table) trong SQL Server được ký hiệu bằng tiền tố gì?", "options": {"A": "@", "B": "#", "C": "$$", "D": "&"}, "answer": "B", "explanation": "Bảng tạm cục bộ bắt đầu bằng dấu # (VD: #TempTable). Nó sẽ tự động bị xóa khi session tạo ra nó đóng lại."}]};

  let quizData = DEFAULT_QUIZ_DATA;
  let session = null;
  let lastResult = null;
  let gridOpen = false;

  const el = {
    title: document.getElementById("quiz-title"),
    tabQuiz: document.getElementById("tab-quiz"),
    tabHistory: document.getElementById("tab-history"),
    historyCount: document.getElementById("history-count"),
    jsonInput: document.getElementById("json-input"),

    viewQuiz: document.getElementById("view-quiz"),
    viewHistory: document.getElementById("view-history"),

    progressText: document.getElementById("progress-text"),
    scoreLive: document.getElementById("score-live"),
    progressFill: document.getElementById("progress-fill"),

    questionCard: document.getElementById("question-card"),
    questionCounter: document.getElementById("question-counter"),
    questionGrid: document.getElementById("question-grid"),
    questionText: document.getElementById("question-text"),
    optionsList: document.getElementById("options-list"),
    explanationBox: document.getElementById("explanation-box"),

    btnGridToggle: document.getElementById("btn-grid-toggle"),
    btnShuffle: document.getElementById("btn-shuffle"),
    btnReset: document.getElementById("btn-reset"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    btnFinish: document.getElementById("btn-finish"),

    resultCard: document.getElementById("result-card"),
    resultSummary: document.getElementById("result-summary"),
    resultMeta: document.getElementById("result-meta"),
    btnReviewWrong: document.getElementById("btn-review-wrong"),
    btnReviewAll: document.getElementById("btn-review-all"),
    btnRestart: document.getElementById("btn-restart"),
    resultReview: document.getElementById("result-review"),

    btnClearHistory: document.getElementById("btn-clear-history"),
    historyList: document.getElementById("history-list"),
    historyDetail: document.getElementById("history-detail")
  };

  function safeReadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }

  function getHistory() {
    const list = safeReadStorage(STORAGE_HISTORY, []);
    return Array.isArray(list) ? list : [];
  }

  function saveHistory(list) {
    safeWriteStorage(STORAGE_HISTORY, list);
    el.historyCount.textContent = String(list.length);
  }

  function getQuestionById(id) {
    return quizData.questions.find((q) => q.id === id);
  }

  function createSession(shuffle = false) {
    const order = quizData.questions.map((q) => q.id);
    if (shuffle) {
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
    }
    return {
      order,
      index: 0,
      answers: {},
      startedAt: Date.now()
    };
  }

  function persistSession() {
    safeWriteStorage(STORAGE_SESSION, session);
  }

  function loadOrCreateSession() {
    const saved = safeReadStorage(STORAGE_SESSION, null);
    const validIds = new Set(quizData.questions.map((q) => q.id));
    if (
      saved &&
      Array.isArray(saved.order) &&
      saved.order.length === quizData.questions.length &&
      saved.order.every((id) => validIds.has(id))
    ) {
      session = {
        order: saved.order,
        index: Math.min(Math.max(0, Number(saved.index) || 0), saved.order.length - 1),
        answers: saved.answers && typeof saved.answers === "object" ? saved.answers : {},
        startedAt: Number(saved.startedAt) || Date.now()
      };
    } else {
      session = createSession(false);
      persistSession();
    }
  }

  function computeStats() {
    const total = session.order.length;
    let answered = 0;
    let correct = 0;
    for (const qid of session.order) {
      const chosen = session.answers[qid];
      if (chosen) {
        answered++;
        const q = getQuestionById(qid);
        if (q && chosen === q.answer) correct++;
      }
    }
    return { total, answered, correct, wrong: answered - correct };
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.round(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m > 0 ? `${m}p ${String(r).padStart(2, "0")}s` : `${r}s`;
  }

  function formatDate(ts) {
    const d = new Date(ts);
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function renderProgress() {
    const { total, answered, correct, wrong } = computeStats();
    const pct = total ? Math.round((answered / total) * 100) : 0;
    el.progressText.textContent = `Đã làm: ${answered} / ${total} (${pct}%)`;
    el.scoreLive.textContent = `Đúng: ${correct} · Sai: ${wrong}`;
    el.progressFill.style.width = `${pct}%`;
  }

  function renderGrid() {
    el.questionGrid.classList.toggle("hidden", !gridOpen);
    if (!gridOpen) return;
    el.questionGrid.textContent = "";
    session.order.forEach((qid, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "grid-item";
      btn.textContent = String(idx + 1);
      if (idx === session.index) btn.classList.add("current");
      const chosen = session.answers[qid];
      if (chosen) {
        const q = getQuestionById(qid);
        btn.classList.add(q && chosen === q.answer ? "correct" : "wrong");
      }
      btn.addEventListener("click", () => {
        session.index = idx;
        persistSession();
        renderQuestion();
      });
      el.questionGrid.appendChild(btn);
    });
  }

  function renderQuestion() {
    const total = session.order.length;
    const qid = session.order[session.index];
    const q = getQuestionById(qid);
    if (!q) return;

    el.questionCounter.textContent = `Câu ${session.index + 1} / ${total} (Mã #${q.id})`;
    el.questionText.textContent = q.question;

    const chosen = session.answers[qid];
    el.optionsList.textContent = "";

    Object.keys(q.options).forEach((key) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      const keySpan = document.createElement("span");
      keySpan.className = "option-key";
      keySpan.textContent = `${key}.`;

      const textSpan = document.createElement("span");
      textSpan.textContent = q.options[key];

      btn.appendChild(keySpan);
      btn.appendChild(textSpan);

      if (chosen) {
        btn.disabled = true;
        if (key === q.answer) {
          btn.classList.add("correct");
        } else if (key === chosen) {
          btn.classList.add("wrong");
        }
      } else {
        btn.addEventListener("click", () => selectAnswer(qid, key));
      }

      el.optionsList.appendChild(btn);
    });

    if (chosen && q.explanation) {
      el.explanationBox.textContent = `Đáp án đúng: ${q.answer}. ${q.explanation}`;
      el.explanationBox.classList.remove("hidden");
    } else if (chosen) {
      el.explanationBox.textContent = `Đáp án đúng: ${q.answer}.`;
      el.explanationBox.classList.remove("hidden");
    } else {
      el.explanationBox.textContent = "";
      el.explanationBox.classList.add("hidden");
    }

    el.btnPrev.disabled = session.index === 0;
    el.btnNext.disabled = session.index === total - 1;

    renderProgress();
    renderGrid();
  }

  function selectAnswer(qid, key) {
    if (session.answers[qid]) return;
    session.answers[qid] = key;
    persistSession();
    renderQuestion();
  }

  function finishAttempt() {
    const stats = computeStats();
    if (stats.answered === 0) {
      alert("Bạn chưa chọn đáp án nào.");
      return;
    }
    if (stats.answered < stats.total) {
      const ok = confirm(`Bạn mới làm ${stats.answered}/${stats.total} câu. Vẫn nộp bài và lưu kết quả?`);
      if (!ok) return;
    }

    const durationSec = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));
    const percent = Math.round((stats.correct / stats.total) * 100);

    const items = session.order.map((qid) => {
      const q = getQuestionById(qid);
      const chosen = session.answers[qid] || null;
      return {
        id: q.id,
        question: q.question,
        chosen,
        chosenText: chosen ? q.options[chosen] : "Chưa trả lời",
        answer: q.answer,
        answerText: q.options[q.answer],
        explanation: q.explanation || "",
        isCorrect: chosen === q.answer
      };
    });

    const record = {
      id: Date.now(),
      finishedAt: Date.now(),
      title: (quizData.metadata && quizData.metadata.title) || "Bài kiểm tra",
      score: stats.correct,
      answered: stats.answered,
      total: stats.total,
      percent,
      durationSec,
      items
    };

    const history = getHistory();
    history.unshift(record);
    saveHistory(history);

    lastResult = record;
    showResult(record);
  }

  function showResult(record) {
    el.questionCard.classList.add("hidden");
    el.resultCard.classList.remove("hidden");
    el.resultSummary.textContent = `${record.score} / ${record.total} câu đúng (${record.percent}%)`;
    el.resultMeta.textContent = `Đã trả lời: ${record.answered}/${record.total} · Thời gian: ${formatDuration(record.durationSec)} · ${formatDate(record.finishedAt)}`;
    el.resultReview.classList.add("hidden");
    el.resultReview.textContent = "";
  }

  function renderReviewList(container, items, onlyWrong) {
    const filtered = onlyWrong ? items.filter((it) => !it.isCorrect) : items;
    container.textContent = "";
    container.classList.remove("hidden");

    if (filtered.length === 0) {
      const p = document.createElement("p");
      p.className = "muted";
      p.textContent = onlyWrong ? "Không có câu sai." : "Không có dữ liệu.";
      container.appendChild(p);
      return;
    }

    filtered.forEach((it) => {
      const box = document.createElement("div");
      box.className = `review-item ${it.isCorrect ? "correct" : "wrong"}`;

      const qEl = document.createElement("p");
      qEl.className = "review-q";
      qEl.textContent = `Câu #${it.id}: ${it.question}`;

      const ansEl = document.createElement("p");
      ansEl.className = "review-meta";
      ansEl.textContent = `Bạn chọn: ${it.chosen ? `${it.chosen}. ${it.chosenText}` : "Chưa trả lời"}`;

      const rightEl = document.createElement("p");
      rightEl.className = "review-meta";
      rightEl.textContent = `Đáp án đúng: ${it.answer}. ${it.answerText}`;

      box.appendChild(qEl);
      box.appendChild(ansEl);
      box.appendChild(rightEl);

      if (it.explanation) {
        const expEl = document.createElement("p");
        expEl.className = "review-meta";
        expEl.textContent = `Giải thích: ${it.explanation}`;
        box.appendChild(expEl);
      }

      container.appendChild(box);
    });
  }

  function renderHistory() {
    const history = getHistory();
    el.historyCount.textContent = String(history.length);
    el.historyList.textContent = "";
    el.historyDetail.classList.add("hidden");
    el.historyDetail.textContent = "";

    if (history.length === 0) {
      const p = document.createElement("p");
      p.className = "muted";
      p.textContent = "Chưa có lần làm bài nào được lưu.";
      el.historyList.appendChild(p);
      return;
    }

    const table = document.createElement("table");
    table.className = "history-table";
    table.innerHTML =
      "<thead><tr><th>Lần</th><th>Thời gian</th><th>Kết quả</th><th>Thời lượng</th><th></th></tr></thead>";
    const tbody = document.createElement("tbody");

    history.forEach((rec, idx) => {
      const tr = document.createElement("tr");

      const tdNo = document.createElement("td");
      tdNo.textContent = String(history.length - idx);

      const tdDate = document.createElement("td");
      tdDate.textContent = formatDate(rec.finishedAt);

      const tdScore = document.createElement("td");
      tdScore.textContent = `${rec.score}/${rec.total} (${rec.percent}%)`;

      const tdDur = document.createElement("td");
      tdDur.textContent = formatDuration(rec.durationSec);

      const tdAct = document.createElement("td");
      const btnWrong = document.createElement("button");
      btnWrong.type = "button";
      btnWrong.className = "text-btn";
      btnWrong.textContent = "Xem câu sai";
      btnWrong.addEventListener("click", () => {
        renderReviewList(el.historyDetail, rec.items || [], true);
      });

      const sep = document.createTextNode(" · ");

      const btnAll = document.createElement("button");
      btnAll.type = "button";
      btnAll.className = "text-btn";
      btnAll.textContent = "Tất cả";
      btnAll.addEventListener("click", () => {
        renderReviewList(el.historyDetail, rec.items || [], false);
      });

      tdAct.appendChild(btnWrong);
      tdAct.appendChild(sep);
      tdAct.appendChild(btnAll);

      tr.append(tdNo, tdDate, tdScore, tdDur, tdAct);
      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    el.historyList.appendChild(table);
  }

  function switchTab(name) {
    const isQuiz = name === "quiz";
    el.tabQuiz.classList.toggle("active", isQuiz);
    el.tabHistory.classList.toggle("active", !isQuiz);
    el.viewQuiz.classList.toggle("hidden", !isQuiz);
    el.viewHistory.classList.toggle("hidden", isQuiz);
    if (!isQuiz) renderHistory();
  }

  function startNewRun(shuffle = false) {
    session = createSession(shuffle);
    persistSession();
    el.resultCard.classList.add("hidden");
    el.questionCard.classList.remove("hidden");
    renderQuestion();
  }

  function normalizeLoadedJson(parsed) {
    const rawList = Array.isArray(parsed) ? parsed : parsed && parsed.questions;
    if (!Array.isArray(rawList) || rawList.length === 0) {
      throw new Error("File JSON không có mảng questions hợp lệ.");
    }
    const questions = rawList.map((q, idx) => {
      if (!q || !q.question || !q.options || !q.answer) {
        throw new Error(`Câu thứ ${idx + 1} thiếu dữ liệu bắt buộc.`);
      }
      return {
        id: q.id !== undefined ? q.id : idx + 1,
        question: String(q.question),
        options: q.options,
        answer: String(q.answer),
        explanation: q.explanation ? String(q.explanation) : ""
      };
    });
    return {
      metadata: parsed.metadata || { title: "Bộ câu hỏi tùy chỉnh" },
      questions
    };
  }

  // Event bindings
  el.tabQuiz.addEventListener("click", () => switchTab("quiz"));
  el.tabHistory.addEventListener("click", () => switchTab("history"));

  el.btnGridToggle.addEventListener("click", () => {
    gridOpen = !gridOpen;
    renderGrid();
  });

  el.btnShuffle.addEventListener("click", () => {
    const stats = computeStats();
    if (stats.answered > 0 && !confirm("Trộn lại đề sẽ bắt đầu lượt mới. Tiếp tục?")) return;
    startNewRun(true);
  });

  el.btnReset.addEventListener("click", () => {
    const stats = computeStats();
    if (stats.answered > 0 && !confirm("Làm lại từ đầu sẽ xóa các đáp án đang chọn?")) return;
    startNewRun(false);
  });

  el.btnPrev.addEventListener("click", () => {
    if (session.index > 0) {
      session.index--;
      persistSession();
      renderQuestion();
    }
  });

  el.btnNext.addEventListener("click", () => {
    if (session.index < session.order.length - 1) {
      session.index++;
      persistSession();
      renderQuestion();
    }
  });

  el.btnFinish.addEventListener("click", finishAttempt);
  el.btnRestart.addEventListener("click", () => startNewRun(false));
  el.btnReviewWrong.addEventListener("click", () => {
    if (lastResult) renderReviewList(el.resultReview, lastResult.items, true);
  });
  el.btnReviewAll.addEventListener("click", () => {
    if (lastResult) renderReviewList(el.resultReview, lastResult.items, false);
  });

  el.btnClearHistory.addEventListener("click", () => {
    if (getHistory().length === 0) return;
    if (!confirm("Xóa toàn bộ lịch sử làm bài?")) return;
    saveHistory([]);
    renderHistory();
  });

  el.jsonInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        quizData = normalizeLoadedJson(parsed);
        el.title.textContent = (quizData.metadata && quizData.metadata.title) || file.name;
        startNewRun(false);
        switchTab("quiz");
      } catch (err) {
        alert(`Không đọc được file JSON: ${err.message}`);
      } finally {
        el.jsonInput.value = "";
      }
    };
    reader.readAsText(file, "utf-8");
  });

  document.addEventListener("keydown", (e) => {
    if (el.viewQuiz.classList.contains("hidden") || el.questionCard.classList.contains("hidden")) {
      return;
    }
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;

    if (e.key === "ArrowLeft") {
      el.btnPrev.click();
    } else if (e.key === "ArrowRight") {
      el.btnNext.click();
    } else {
      const map = { "1": "A", "2": "B", "3": "C", "4": "D", a: "A", b: "B", c: "C", d: "D" };
      const chosenKey = map[e.key.toLowerCase()];
      if (chosenKey) {
        const qid = session.order[session.index];
        const q = getQuestionById(qid);
        if (q && q.options[chosenKey]) selectAnswer(qid, chosenKey);
      }
    }
  });

  // Init
  el.historyCount.textContent = String(getHistory().length);
  loadOrCreateSession();
  renderQuestion();
})();
