(() => {
  "use strict";

  const STORAGE_HISTORY = "ktcb_quiz_history_v1";
  const STORAGE_SESSION_PREFIX = "ktcb_quiz_session_v1_";

  const DEFAULT_QUIZ_DATA = {"metadata": {"title": "ÔN THI KIỂM TOÁN CĂN BẢN", "subtitle": "Tổng hợp 137 câu hỏi Trắc nghiệm (B1, B2, B3)", "source_file": "Kiểm-toán-căn-bản-2-tín-NTTM (1)_1.pdf", "actual_question_count": 137, "counts_by_category": {"trac_nghiem_b1": 72, "trac_nghiem_b2": 57, "trac_nghiem_b3": 8}}, "questions": [{"id": 1, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 1 (Trang 15)", "question": "Kiểm toán có thể được khắc hoạ rõ nét nhất qua các chức năng:", "options": {"A": "Soát xét và điều chỉnh hoạt động quản lý.", "B": "Kiểm tra để xử lý vi phạm và quản lý.", "C": "Kiểm tra để tạo lập nề nếp tài chính kế toán.", "D": "Xác minh để tạo lập nề nếp về hoạt động tài chính.", "E": "Tất cả các câu trên."}, "answer": "E", "explanation": ""}, {"id": 2, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 2 (Trang 15)", "question": "Khách thể tự nguyện của các tổ chức kiểm toán độc lập là:", "options": {"A": "Các doanh nghiệp nhà nước.", "B": "Công trình, dự án có nguồn kinh phí từ bên ngoài ngân sách nhà nước.", "C": "Công ty có vốn đầu tư nước ngoài.", "D": "Tất cả các tổ chức, cơ quan, doanh nghiệp hay cá nhân có nhu cầu kiểm toán."}, "answer": "D", "explanation": ""}, {"id": 3, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 3 (Trang 15)", "question": "Với khía cạnh phát hiện sai sót và gian lận, kiểm toán được hiểu là một quá trình:", "options": {"A": "Tìm kiếm sai sót và gian lận.", "B": "Phát hiện ra các sai sót hoặc gian lận.", "C": "Phát hiện ra các sai sót trọng yếu và gian lận.", "D": "Tìm kiếm những sai sót và gian lận có thể ảnh hưởng trọng yếu đến báo cáo tài chính."}, "answer": "C", "explanation": ""}, {"id": 4, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 4 (Trang 15)", "question": "Văn bản pháp quy cần thu thập trong giai đoạn chuẩn bị kiểm toán bao gồm:", "options": {"A": "Các quy chế về tài chính - kế toán chung cho cả nền kinh tế.", "B": "Các quy định hoạt động của ngành trong đó khách thể kiểm toán hoạt động.", "C": "Các quy chế do bản thân khách thể kiểm toán đặt ra.", "D": "Các quy chế do kiểm toán viên lần trước khuyên khách thể kiểm toán nên vận dụng.", "E": "Tất cả các câu đều đúng."}, "answer": "D", "explanation": "Đáp án theo tài liệu gốc là D. Lưu ý: Nếu hiểu theo nghĩa 'không bao gồm' thì D không phải là văn bản pháp quy; còn các mục A, B, C đều là văn bản/quy chế cần thu thập khi chuẩn bị kiểm toán."}, {"id": 5, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 5 (Trang 16)", "question": "Cuộc kiểm toán được tiến hành có thu phí kiểm toán do:", "options": {"A": "Cơ quan kiểm toán nhà nước thực hiện.", "B": "Cơ quan kiểm toán độc lập thực hiện.", "C": "Bộ phận kiểm toán nội bộ thực hiện.", "D": "Bao gồm tất cả các câu trên."}, "answer": "B", "explanation": ""}, {"id": 6, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 6 (Trang 16)", "question": "Trong các cuộc kiểm toán, khi kiểm toán viên nhận thấy chỉ số hàng bán kỳ này tăng lên rõ rệt thì kiểm toán viên thường liên tưởng ngay tới chỉ số hàng tồn kho, doanh thu bán hàng, phải thu của khách hàng và vốn bằng tiền. Và kiểm toán viên biết rằng hàng tồn kho trong kỳ giảm xuống, doanh thu bán hàng tăng lên, phải thu của khách tăng lên. Theo cách đó ta nói rằng kiểm toán viên đã sử dụng:", "options": {"A": "Phương pháp kiểm toán cân đối.", "B": "Phương pháp kiểm kê.", "C": "Phương pháp đối chiếu trực tiếp.", "D": "Phương pháp đối chiếu logic."}, "answer": "D", "explanation": "Phương pháp đối chiếu logic xem xét mối liên hệ về xu hướng biến động giữa các chỉ tiêu có quan hệ kinh tế với nhau (tương tự câu B2 #48 trong cùng tài liệu). (Lưu ý: Tài liệu gốc đánh dấu nhầm sang B. Phương pháp kiểm kê.)"}, {"id": 7, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 7 (Trang 16)", "question": "Dấu hiệu khác nhau cơ bản giữa kiểm toán nhà nước, kiểm toán độc lập và kiểm toán nội bộ là:", "options": {"A": "Phương pháp sử dụng để kiểm toán.", "B": "Phạm vi hoạt động và mục đích của kiểm toán.", "C": "Các chuẩn mực kiểm toán được áp dụng.", "D": "Không có sự khác nhau."}, "answer": "B", "explanation": ""}, {"id": 8, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 8 (Trang 16)", "question": "Các báo cáo tài chính là đối tượng đầu tiên và trực tiếp của kiểm toán vì:", "options": {"A": "Tính phức tạp của các thông tin trên bảng khai này.", "B": "Mục đích của các cuộc kiểm toán chỉ bao gồm trong đó.", "C": "Tầm quan trọng của nó đối với người sử dụng.", "D": "Các khách thể chỉ yêu cầu kiểm toán các báo cáo tài chính."}, "answer": "C", "explanation": ""}, {"id": 9, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 9 (Trang 16)", "question": "Kiểm toán tạo niềm tin cho những người quan tâm đến:", "options": {"A": "Doanh thu.", "B": "Chi phí.", "C": "Tình hình tài chính của khách thể kiểm toán.", "D": "Tài sản."}, "answer": "C", "explanation": ""}, {"id": 10, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 10 (Trang 16)", "question": "Trong các đối chiếu sau, hãy chỉ ra đối chiếu thuộc đối chiếu trực tiếp:", "options": {"A": "Đối chiếu mặt lượng của chỉ tiêu với mặt lượng của các yếu tố cấu thành nên chỉ tiêu đó.", "B": "Đối chiếu mặt lượng của cùng một chỉ tiêu trong cùng một thời kỳ trên các chứng từ khác nhau.", "C": "Tất cả các câu trên đều ko thuộc đối chiếu trực tiếp.", "D": "Tất c. ả các câu trên đều thuộc đối chiếu trực tiếp."}, "answer": "B", "explanation": ""}, {"id": 11, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 11 (Trang 17)", "question": "Một trong những chức năng của kiểm toán là:", "options": {"A": "Điều chỉnh hoạt động quản lý.", "B": "Xử lý vi phạm.", "C": "Xác minh và bày tỏ ý kiến.", "D": "Không trường hợp nào đúng."}, "answer": "C", "explanation": ""}, {"id": 12, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 12 (Trang 17)", "question": "Khi phân loại kiểm toán theo đối tượng, trong các loại kiểm toán dưới đây loại nào không thuộc phạm vi phân loại này?", "options": {"A": "Kiểm toán hoạt động.", "B": "Kiểm toán nội bộ.", "C": "Kiểm toán tuân thủ.", "D": "Kiểm toán báo cáo tài chính."}, "answer": "B", "explanation": ""}, {"id": 13, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 13 (Trang 17)", "question": "Kiểm toán nhà nước có thể trực thuộc:", "options": {"A": "Chính phủ.", "B": "Tòa án.", "C": "Quốc hội.", "D": "Tất cả các câu trên."}, "answer": "D", "explanation": ""}, {"id": 14, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 14 (Trang 17)", "question": "Kiểm tra tính tuân thủ luật pháp, chính sách chế độ quản lý kinh tế tài chính thuộc nội dung của loại kiểm toán nào?", "options": {"A": "Tuân thủ.", "B": "Báo cáo tài chính.", "C": "Hoạt động", "D": "Không câu nào đúng."}, "answer": "A", "explanation": ""}, {"id": 15, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 15 (Trang 17)", "question": "Khi phân loại kiểm toán theo chủ thể tiến hành kiểm toán, loại kiểm toán nào trong các loại kiểm toán dưới đây không thuộc phạm vi phân loại này?", "options": {"A": "Kiểm toán báo cáo tài chính.", "B": "Kiểm toán nhà nước.", "C": "Kiểm toán độc lập.", "D": "Kiểm toán nội bộ."}, "answer": "A", "explanation": ""}, {"id": 16, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 17 (Trang 17)", "question": "Trong các nội dung dưới đây, nội dung nào không thuộc kiểm toán nội bộ?", "options": {"A": "Kiểm toán báo cáo kế toán.", "B": "Kiểm toán hoạt động.", "C": "Kiểm toán tuân thủ.", "D": "Kiểm toán báo cáo quyết toán ngân sách."}, "answer": "D", "explanation": ""}, {"id": 17, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 18 (Trang 18)", "question": "Nếu lấy đối tượng kiểm toán làm tiêu chí phân loại thì kiểm toán được phân thành:", "options": {"A": "Kiểm toán tuân thủ.", "B": "Kiểm toán báo cáo tài chính.", "C": "Kiểm toán hoạt động.", "D": "Bao gồm tất cả các câu trên."}, "answer": "D", "explanation": ""}, {"id": 18, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 19 (Trang 18)", "question": "Trong các chức năng dưới đây, chức năng nào không thuộc kiểm toán độc lập?", "options": {"A": "Chức năng kiểm tra.", "B": "Chức năng xác nhận (xác minh).", "C": "Chức năng dự báo (lập kế hoạch sản xuất kinh doanh).", "D": "Chức năng báo cáo (trình bày)."}, "answer": "C", "explanation": ""}, {"id": 19, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 20 (Trang 18)", "question": "Nếu chỉ lấy chủ thể tiến hành kiểm toán làm tiêu chí để phân loại thì kiểm toán được phân thành:", "options": {"A": "Kiểm toán nội bộ.", "B": "Kiểm toán nhà nước.", "C": "Kiểm toán độc lập.", "D": "Bao gồm tất cả các câu trên."}, "answer": "D", "explanation": ""}, {"id": 20, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 21 (Trang 18)", "question": "Một cuộc kiểm toán được thiết kế để phát hiện ra những vi phạm pháp luật, các chế định của nhà nước và các quy định của công ty tài chính là một cuộc kiểm toán:", "options": {"A": "Tài chính.", "B": "Tuân thủ.", "C": "Hoạt động.", "D": "Tất cả đều sai."}, "answer": "B", "explanation": ""}, {"id": 21, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 22 (Trang 18)", "question": "Kiểm toán viên độc lập thuộc:", "options": {"A": "Kiểm toán độc lập.", "B": "Kiểm toán nhà nước.", "C": "Kiểm toán nội bộ.", "D": "Không câu nào đúng"}, "answer": "A", "explanation": ""}, {"id": 22, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 23 (Trang 18)", "question": "Trong các điều kiện sau đây, điều kiện nào không thuộc các điều kiện của cơ sở dẫn liệu?", "options": {"A": "Đầy đủ.", "B": "Quyền và nghĩa vụ.", "C": "Theo ước tính.", "D": "Phân loại."}, "answer": "C", "explanation": ""}, {"id": 23, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 24 (Trang 18)", "question": "Trong các hành vi sau đây, hành vi nào không thuộc hành vi gian lận?", "options": {"A": "Giả mạo, sửa chữa, xử lý chứng từ theo ý muốn chủ quan.", "B": "Giấu giếm, xuyên tạc số liệu, tài liệu.", "C": "Bỏ sót, ghi trùng.", "D": "Cố tình áp dụng sai các nguyên tắc ghi chép kế toán."}, "answer": "C", "explanation": ""}, {"id": 24, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 25 (Trang 19)", "question": "Trong các biểu hiện dưới đây, biểu hiện nào không phải là biểu hiện của sai sót?", "options": {"A": "Tính toán sai.", "B": "Giấu giếm, xuyên tạc số liệu, tài liệu.", "C": "Bỏ sót, ghi trùng.", "D": "Vận dụng không đúng các nguyên tắc ghi chép kế toán do hiểu sai…"}, "answer": "B", "explanation": ""}, {"id": 25, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 26 (Trang 19)", "question": "Cơ sở dẫn liệu có tác dụng quan trọng đối với giai đoạn nào của quá trình kiểm toán?", "options": {"A": "Giai đoạn lập kế hoạch kiểm toán.", "B": "Giai đoạn thực hiện kiểm toán.", "C": "Giai đoạn kết thúc kiểm toán.", "D": "Bao gồm tất cả các câu trên."}, "answer": "D", "explanation": ""}, {"id": 26, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 27 (Trang 19)", "question": "Trong tất cả các bước sau đây, bước nào không thuộc các bước tiến hành đánh giá tính trọng yếu?", "options": {"A": "Bước lập kế hoạch", "B": "Bước ước lượng sơ bộ và phân bổ sơ bộ và phân bổ ước lượng sơ bộ ban đầu.", "C": "Bước ước tính tổng số sai sót trong từng bộ phận khoản mục và toàn bộ các khoản mục.", "D": "Bước so sánh ước tính sai sót số tổng cộng với sai số ước tính ban đầu."}, "answer": "A", "explanation": ""}, {"id": 27, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 28 (Trang 19)", "question": "Trong các rủi ro sau đây, rủi ro nào không thuộc rủi ro kiểm toán?", "options": {"A": "Rủi ro tài chính.", "B": "Rủi ro tiềm tàng.", "C": "Rủi ro kiểm soát.", "D": "Rủi ro phát hiện."}, "answer": "A", "explanation": ""}, {"id": 28, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 29 (Trang 19)", "question": "Hạn chế nào trong các hạn chế dưới đây không thuộc những hạn chế cố hữu của hệ thống kiểm soát nội bộ?", "options": {"A": "Yêu cầu về tính hiệu quả của chi phí bỏ ra để kiểm soát nhỏ hơn những tổn hại do sai sót, gian lận.", "B": "Khả năng gây ra sai sót của con người do thiếu cẩn trọng do trình độ nghiệp vụ.", "C": "Khối lượng của các giao dịch, các thủ tục biện pháp kiểm soát.", "D": "Việc vi phạm quy định của hệ thống quản lý không có các biện pháp thủ tục kiểm soát phù hợp."}, "answer": "C", "explanation": ""}, {"id": 29, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 30 (Trang 19)", "question": "Để đánh giá khả năng hoạt động liên tục của doanh nghiệp về mặt tài chính cần xem xét đến biểu hiện chủ yếu nào?", "options": {"A": "Các khoản nợ và khả năng thanh toán các khoản nợ.", "B": "Tính hợp lý của cơ cấu tài chính, cơ cấu vốn kinh doanh, kết quả kinh doanh.", "C": "Khả năng mở rộng sản xuất kinh doanh, khả năng khai thác huy động các nguồn vốn.", "D": "Tất cả các biểu hiện nói trên."}, "answer": "D", "explanation": ""}, {"id": 30, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 31 (Trang 20)", "question": "Trong các phương pháp dưới đây, phương pháp nào không thuộc phương pháp của kiểm toán để thu thập các bằng chứng kiểm toán?", "options": {"A": "Phương pháp kiểm tra, quan sát.", "B": "Phương pháp thẩm tra, xác nhận.", "C": "Phương pháp tài khoản.", "D": "Phương pháp tính toán, phân tích, đánh giá."}, "answer": "C", "explanation": ""}, {"id": 31, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 33 (Trang 20)", "question": "Trọng yếu là gì?", "options": {"A": "Là khái niệm chỉ về bản chất, quy mô của những gian lận, sai sót. Nếu dựa vào chúng để xét đoán sẽ không chính xác hoặc sẽ ảnh hưởng đến ý kiến nhận xét của kiểm toán viên đưa ra ý kiến sai lầm.", "B": "Là những gian lận và sai sót nếu dựa vào chúng để xét đoán sẽ không chuẩn xác.", "C": "Là những sai sót có thể xảy ra trong quá trình thực hiện kiểm toán.", "D": "Là những gian lận sai sót xảy ra trong quá trình lập kế hoạch kiểm toán."}, "answer": "A", "explanation": ""}, {"id": 32, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 34 (Trang 20)", "question": "Các bước tiến hành đánh giá tính trọng yếu gồm:", "options": {"A": "Ước lượng sơ bộ ban đầu, phân bổ ước lượng ban đầu", "B": "Ước tính tổng số sai sót trong từng bộ phận khoản mục và toàn bộ các khoản mục.", "C": "So sánh ước tính sai số tổng cộng với sai số ước tính ban đầu.", "D": "Tất cả các câu trên."}, "answer": "D", "explanation": ""}, {"id": 33, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 35 (Trang 20)", "question": "Rủi ro phát hiện là gì:", "options": {"A": "Là khái niệm phát hiện sai sót trong lập kế hoạch.", "B": "Là khái niệm trong báo cáo tài chính có sai sót.", "C": "Là khái niệm có những gian lận, sai sót nghiêm trọng không được phát hiện trong giai đoạn thực hiện kiểm toán.", "D": "Là khái niệm có gian lận sai sót trong hệ thống kiểm soát nội bộ."}, "answer": "C", "explanation": ""}, {"id": 34, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 36 (Trang 20)", "question": "Trường hợp nào đáp ứng yêu cầu của bằng chứng kiểm toán?", "options": {"A": "Đầy đủ, thích hợp.", "B": "Chính xác.", "C": "Hợp lý.", "D": "Hợp lệ."}, "answer": "A", "explanation": ""}, {"id": 35, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 37 (Trang 20)", "question": "Việc phân tích đánh giá rủi ro tiềm tàng là cơ sở để:", "options": {"A": "Lựa chọn các thủ pháp kiểm toán.", "B": "Xác định khối lượng công việc kiểm toán.", "C": "Xác định thời gian và chi phí cần thiết của một cuộc kiểm toán.", "D": "Lựa chọn phương pháp kiểm toán."}, "answer": "B", "explanation": ""}, {"id": 36, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 38 (Trang 21)", "question": "Loại bằng chứng về thanh toán với người bán có ít tính thuyết phục nhất là:", "options": {"A": "Hoá đơn bán hàng của nhà cung cấp.", "B": "Bảng kê khai ngân hàng có khách hàng cung cấp", "C": "Những tính toán do kiểm toán viên thực hiện.", "D": "Bằng chứng miệng."}, "answer": "D", "explanation": ""}, {"id": 37, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 39 (Trang 21)", "question": "Các phương pháp thu thập bằng chứng kiểm toán là:", "options": {"A": "Kiểm tra, quan sát.", "B": "Tính toán.", "C": "Thẩm tra và xác nhận.", "D": "Phân tích, đánh giá.", "E": "Tất cả các nội dung trên"}, "answer": "E", "explanation": ""}, {"id": 38, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 40 (Trang 21)", "question": "Khai khống chi phí khấu hao thuộc gian lận của chu kỳ kiểm toán nào?", "options": {"A": "Mua hàng và thanh toán.", "B": "Bán hàng thu tiền", "C": "Tiền lương và chi phí tiền lương.", "D": "Không câu nào đúng."}, "answer": "D", "explanation": ""}, {"id": 39, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 41 (Trang 21)", "question": "Thu thập bằng chứng nhằm:", "options": {"A": "Xác định chương trình kiểm toán.", "B": "Xác định quy mô kiểm toán.", "C": "Đạt được những dữ liệu và thông tin làm cơ sở pháp lý cho các ý kiến kiểm toán.", "D": "Không câu nào đúng."}, "answer": "C", "explanation": ""}, {"id": 40, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 42 (Trang 21)", "question": "Kiểm toán viên tính toán lại các số liệu là thu thập bằng chứng bằng phương pháp:", "options": {"A": "Tính toán.", "B": "Quan sát.", "C": "Thẩm tra, xác nhận.", "D": "Phân tích và đánh giá."}, "answer": "A", "explanation": "Phương pháp tính toán là việc kiểm toán viên tự tính toán lại các số liệu trên chứng từ, sổ sách và báo cáo kế toán."}, {"id": 41, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 43 (Trang 21)", "question": "Giai đoạn nào thuộc trình tự kiểm toán:", "options": {"A": "Lập kế hoạch kiểm toán.", "B": "Thực hiện kiểm toán.", "C": "Hoàn thành kiểm toán.", "D": "Tất cả các câu trên."}, "answer": "D", "explanation": "Trình tự một cuộc kiểm toán gồm 3 giai đoạn cơ bản: Lập kế hoạch kiểm toán, Thực hiện kiểm toán và Hoàn thành (kết thúc) kiểm toán."}, {"id": 42, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 44 (Trang 21)", "question": "Dựa trên cơ sở nào để lập kế hoạch kiểm toán chi tiết?", "options": {"A": "Nội dung của kế hoạch kiểm toán chiến lược.", "B": "Mục tiêu kiểm toán.", "C": "Phạm vi kiểm toán.", "D": "Hệ thống kiểm soát nội bộ."}, "answer": "A", "explanation": ""}, {"id": 43, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 45 (Trang 22)", "question": "Phạm vi kiểm toán là gì?", "options": {"A": "Sự giới hạn về không gian.", "B": "Sự giới hạn về thời gian.", "C": "Không gian và thời gian.", "D": "Không gian, thời gian của đối tượng kiểm toán."}, "answer": "D", "explanation": ""}, {"id": 44, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 46 (Trang 22)", "question": "Khi phân loại kiểm toán theo các yếu tố, bộ phận cấu thành các báo cáo tài chính, nội dung nào trong các nội dung sau đây không thuộc nội dung kiểm toán báo cáo tài chính?", "options": {"A": "Kiểm toán vốn bằng tiền.", "B": "Kiểm toán các khoản đầu tư tài chính.", "C": "Kiểm toán các khoản nợ phải thu.", "D": "Kiểm toán tiền công."}, "answer": "D", "explanation": ""}, {"id": 45, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 47 (Trang 22)", "question": "Lập báo cáo kiểm toán thuộc giai đoạn nào của quá trình kiểm toán?", "options": {"A": "Lập kế hoạch kiểm toán.", "B": "Hoàn thành kiểm toán.", "C": "Thực hiện kiểm toán.", "D": "Không câu nào đúng."}, "answer": "B", "explanation": ""}, {"id": 46, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 48 (Trang 22)", "question": "Trong các nội dung dưới đây, nội dung nào không thuộc trình tự kiểm toán", "options": {"A": "Lập kế hoạch kiểm toán.", "B": "Sưu tầm, lựa chọn kiểm tra số liệu.", "C": "Thực hiện kiểm toán.", "D": "Hoàn thành kiểm toán (lập báo cáo kiểm toán)"}, "answer": "B", "explanation": ""}, {"id": 47, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 49 (Trang 22)", "question": "Khi kiểm toán viên từ chối nêu ý kiến nhận xét thuộc loại báo cáo kiểm toán nào?", "options": {"A": "Chấp nhận toàn bộ.", "B": "Từ chối.", "C": "Trái ngược.", "D": "Chấp nhận từng phần."}, "answer": "B", "explanation": ""}, {"id": 48, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 50 (Trang 22)", "question": "Công việc nào thuộc giai đoạn lập kế hoạch kiểm toán?", "options": {"A": "Lập kế hoạch.", "B": "Lập kế hoạch chi tiết", "C": "Soạn các chương trình kiểm toán.", "D": "Tất cả các câu trên."}, "answer": "D", "explanation": ""}, {"id": 49, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 51 (Trang 22)", "question": "Trong các nội dung dưới đây, nội dung nào không thuộc nội dung cơ bản của kế hoạch kiểm toán chiến lược:", "options": {"A": "Mục tiêu, phạm vi kiểm toán.", "B": "Kế hoạch thu thập, tìm hiểu hoạt động sản xuất kinh doanh của doanh nghiệp.", "C": "Mục tiêu kiểm toán từng bộ phận.", "D": "Kế hoạch tìm hiểu hệ thống kế toán, hệ thống kiểm soát nội bộ của doanh nghiệp."}, "answer": "C", "explanation": ""}, {"id": 50, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 52 (Trang 23)", "question": "Nội dung nào trong các nội dung sau đây không thuộc nội dung của kế hoạch thu thập tìm hiểu về hoạt động sản xuất kinh doanh của doanh nghiệp?", "options": {"A": "Môi trường, bản chất hoạt động kinh doanh.", "B": "Môi trường kiểm soát.", "C": "Tình hình tài chính, kết quả hoạt động kinh doanh.", "D": "Sự hình thành các luồng tiền trong kỳ."}, "answer": "B", "explanation": ""}, {"id": 51, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 53 (Trang 23)", "question": "Báo cáo ngoại trừ thuộc dạng của báo cáo:", "options": {"A": "Chấp nhận toàn bộ.", "B": "Chấp nhận từng phần.", "C": "Từ chối.", "D": "Trái ngược."}, "answer": "B", "explanation": ""}, {"id": 52, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 54 (Trang 23)", "question": "Trong các nội dung dưới đây, nội dung nào không thuộc nội dung kế hoạch tìm hiểu về hệ thống kế toán, hệ thống kiểm soát nội bộ của doanh nghiệp?", "options": {"A": "Môi trường bản chất hoạt động kinh doanh.", "B": "Môi trường hệ thống thông tin, hệ thống kế toán của doanh nghiệp.", "C": "Môi trường kiểm soát.", "D": "Tính hiệu lực của hệ thống kiểm soát nội bộ"}, "answer": "A", "explanation": ""}, {"id": 53, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 55 (Trang 23)", "question": "Trong các công việc cụ thể sau đây phải tiến hành kiểm toán chi tiết, công việc nào không thuộc phạm vi này?", "options": {"A": "Kiểm tra đối chiếu chứng từ sổ sách, báo cáo kế toán.", "B": "Kiểm kê đối chiếu công nợ, hợp đồng với khách hàng.", "C": "Xúc tiến ký hợp đồng kiểm toán.", "D": "Tính toán phân tích đánh giá."}, "answer": "C", "explanation": ""}, {"id": 54, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 56 (Trang 23)", "question": "Khi tiến hành kiểm toán các bộ phận của báo cáo tài chính và phân tích, đánh giá bằng chứng kiểm toán, kiểm toán viên phải xem xét đánh giá, trình bày các ý kiến nhận xét của mình theo các nội dung nào?", "options": {"A": "Tính hợp pháp của các thông tin, báo cáo tài chính so với yêu cầu luật pháp và hệ thống kiểm toán hiện hành", "B": "Tính hợp lý của hệ thống kế toán và sự nhất quán trong việc áp dụng phương pháp kế toán, trình bày thông tin", "C": "Khái quát thực trạng tài chính và mức độ trung thực, hợp lý của thông tin trên báo cáo tài chính", "D": "Tất cả các câu trên"}, "answer": "D", "explanation": ""}, {"id": 55, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 57 (Trang 23)", "question": "Để kết thúc (hoàn thành) công việc kiểm toán, kiểm toán viên phải tiến hành giải quyết công việc nào?", "options": {"A": "Lập báo cáo tài chính", "B": "Hoàn thành hồ sơ kiểm toán", "C": "Giải quyết các sự kiện phát sinh sau khi lập báo cáo kiểm toán", "D": "Tất cả các công việc nói trên"}, "answer": "D", "explanation": "Đáp án theo tài liệu gốc là D. Lưu ý: Phương án A trong tài liệu gốc ghi 'Lập báo cáo tài chính' (gõ nhầm từ 'Lập báo cáo kiểm toán', so sánh với câu kế tiếp B1 #58)."}, {"id": 56, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 58 (Trang 24)", "question": "Trong các công việc dưới đây, công việc nào không thuộc công việc cần giải quyết khi kiểm toán viên kết thúc công việc kiểm toán?", "options": {"A": "Kiểm tra, đối chiếu chứng từ, sổ sách kiểm toán", "B": "Lập báo cáo kiểm toán", "C": "Hoàn chỉnh hồ sơ kiểm toán", "D": "Giải quyết các sự kiện phát sinh sau khi lập báo cáo kiểm toán"}, "answer": "A", "explanation": ""}, {"id": 57, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 59 (Trang 24)", "question": "Báo cáo kiểm toán, báo cáo tài chính cần đảm bảo các nội dung chủ yếu nào?", "options": {"A": "Tiêu đề báo cáo “báo cáo kiểm toán, báo cáo tài chính”", "B": "Tên địa chỉ của công ty kiểm toán", "C": "Tên địa chỉ và xác định báo cáo tài chính được kiểm toán", "D": "Tất cả các nội dung nói trên."}, "answer": "D", "explanation": ""}, {"id": 58, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 60 (Trang 24)", "question": "Các nội dung nào trong các nội dung sau phải được phản ánh trong báo cáo kiểm toán, báo cáo tài chính?", "options": {"A": "Các thông lệ, chuẩn mực kiểm toán được áp dụng", "B": "Ý kiến nhận xét của kiểm toán viên về báo cáo tài chính", "C": "Ngày và chữ ký của kiểm toán viên", "D": "Tất cả các nội dung nói trên."}, "answer": "D", "explanation": ""}, {"id": 59, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 61 (Trang 24)", "question": "Các ý kiến nhận xét của kiểm toán viên và công ty kiểm toán bao gồm ý kiến nào là chủ yếu?", "options": {"A": "Ý kiến chấp nhận toàn bộ", "B": "Ý kiến chấp nhận từng bộ phận", "C": "Ý kiến từ chối và ý kiến trái ngược", "D": "Tất cả các ý kiến trên"}, "answer": "D", "explanation": ""}, {"id": 60, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 62 (Trang 24)", "question": "Hồ sơ của kiểm toán giao cho khách hàng thường bao gồm hồ sơ nào?", "options": {"A": "Báo cáo kiểm toán", "B": "Các báo cáo tài chính đã được kiểm toán", "C": "Thư gửi ban giám đốc, hội đồng quản trị và các phụ lục kèm theo", "D": "Tất cả các hồ sơ nói trên"}, "answer": "D", "explanation": ""}, {"id": 61, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 63 (Trang 24)", "question": "Hồ sơ công ty kiểm toán cần lưu giữ bao gồm những hồ sơ nào?", "options": {"A": "Thư mời, thư hẹn kiểm toán và kế hoạch kiểm toán", "B": "Hợp đồng kiểm toán và các giải trình của các nhà quản lý doanh nghiệp", "C": "Báo cáo kiểm toán và các tài liệu làm bằng chứng kiểm toán, các ghi chép của kiểm toán viên", "D": "Tất cả các hồ sơ nói trên"}, "answer": "D", "explanation": ""}, {"id": 62, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 64 (Trang 25)", "question": "Chọn mẫu theo khối (lô) là một trong những phương pháp?", "options": {"A": "Chọn mẫu phi xác suất", "B": "Chọn mẫu ngẫu nhiên", "C": "Chọn mẫu theo hệ thống", "D": "Chọn mẫu theo sự xét đoán"}, "answer": "A", "explanation": ""}, {"id": 63, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 65 (Trang 25)", "question": "Nếu khả năng của mọi phần tử trong tổng thể được chọn vào mẫu là như nhau thì đó là cách chọn?", "options": {"A": "Hệ thống", "B": "Phi xác suất", "C": "Ngẫu nhiên", "D": "Theo khối"}, "answer": "C", "explanation": ""}, {"id": 64, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 66 (Trang 25)", "question": "Để kiểm toán các số liệu trên các chứng từ (tài khoản sổ kiểm toán, báo cáo kiểm toán) kiểm toán thường sử dụng phương pháp kỹ thuật nào?", "options": {"A": "Kiểm tra đối chiếu", "B": "So sánh cân đối", "C": "Tính toán phân tích", "D": "Tất cả các câu trên"}, "answer": "D", "explanation": ""}, {"id": 65, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 67 (Trang 25)", "question": "Chọn mẫu theo phán đoán chủ quan và không dựa theo phương pháp máy móc gọi là?", "options": {"A": "Chọn mẫu ngẫu nhiên", "B": "Chọn mẫu phi xác suất", "C": "Chọn mẫu hệ thống", "D": "Không câu nào đúng"}, "answer": "B", "explanation": ""}, {"id": 66, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 68 (Trang 25)", "question": "Trong các phương pháp kỹ thuật sau, phương pháp nào không thuộc phương pháp kỹ thuật của kiểm toán khi tiến hành kiểm toán các số liệu trên chứng từ?", "options": {"A": "Kiểm tra đối chiếu", "B": "So sánh cân đối", "C": "Xác định mức độ ảnh hưởng của từng nhân tố", "D": "Tính toán phân tích"}, "answer": "C", "explanation": ""}, {"id": 67, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 69 (Trang 25)", "question": "Phương pháp kiểm toán ngoài chứng từ gồm?", "options": {"A": "Điều tra phỏng vấn", "B": "Thử nghiệm", "C": "Quan sát, xác nhận", "D": "Tất cả các câu trên"}, "answer": "D", "explanation": ""}, {"id": 68, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 70 (Trang 26)", "question": "Đối với các số liệu không được phản ánh trên các chứng từ (tài khoản kiểm toán, sổ kiểm toán, báo cáo tài chính) khi tiến hành kiểm toán các số liệu này, kiểm toán thường sử dụng phương pháp nào?", "options": {"A": "Điều tra phỏng vấn", "B": "Thử nghiệm, quan sát", "C": "Xác nhận", "D": "Tất cả các câu trên"}, "answer": "D", "explanation": ""}, {"id": 69, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 71 (Trang 26)", "question": "Chọn mẫu các phần tử liên tiếp nhau tạo thành 1 khối gọi là?", "options": {"A": "Chọn mẫu theo khối", "B": "Chọn mẫu tình cờ", "C": "Chọn mẫu theo sự xét đoán", "D": "Không câu nào đúng"}, "answer": "A", "explanation": ""}, {"id": 70, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 72 (Trang 26)", "question": "Khi sử dụng phương pháp phân tích, đánh giá ngang chủ yếu cần tiến hành so sánh, đối chiếu như thế nào?", "options": {"A": "So sánh giữa số liệu kỳ này với kỳ trước", "B": "So sánh giữa kết quả đạt được với mục tiêu đặt ra", "C": "So sánh giữa số liệu của các doanh nghiệp thuộc cùng 1 ngành hoặc cùng phạm vi lãnh thổ", "D": "Tất cả các câu trên"}, "answer": "D", "explanation": ""}, {"id": 71, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 73 (Trang 26)", "question": "Thử nghiệm chi tiết về kiểm soát là 1 trong những phương pháp kiểm toán nào?", "options": {"A": "Phương pháp kiểm toán tuân thủ", "B": "Phương pháp kiểm toán cơ bản", "C": "Phương pháp phân tích, đánh giá tổng quát", "D": "Tất cả các câu trên đều sai"}, "answer": "A", "explanation": ""}, {"id": 72, "section": "Trắc nghiệm - B1", "category": "trac_nghiem_b1", "source_ref": "Trắc nghiệm - B1 · Câu 74 (Trang 26)", "question": "Phân tích so sánh về lượng theo cùng 1 chỉ tiêu là phương pháp?", "options": {"A": "Phân tích đánh giá dọc", "B": "Phân tích đánh giá ngang", "C": "Cả 2 câu trên đều sai", "D": "Cả (a) và (b) đều đúng"}, "answer": "B", "explanation": ""}, {"id": 73, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 1 (Trang 26)", "question": "Kiểm toán viên tính toán lại chi phí lãi vay khi kiểm toán khoản mục tiền vay là thu thập bằng chứng theo phương pháp:", "options": {"A": "Quan sát", "B": "Tính toán", "C": "Thẩm tra, xác nhận", "D": "Phân tích và đánh giá"}, "answer": "B", "explanation": ""}, {"id": 74, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 2 (Trang 26)", "question": "Kiểm toán viên phải chịu trách nhiệm về:", "options": {"A": "Việc doanh nghiệp không áp dụng nhất quán phương pháp khấu hao TSCĐ", "B": "Việc sắp xếp, lưu trữ các chứng từ sổ kế toán", "C": "Việc lập báo cáo tài chính", "D": "Các câu trên đều sai"}, "answer": "D", "explanation": ""}, {"id": 75, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 3 (Trang 27)", "question": "Câu nào dưới đây không phải là bộ phận hợp thành của hệ thống kiểm soát nội bộ?", "options": {"A": "Rủi ro kiểm soát", "B": "Hoạt động kiểm soát", "C": "Thông tin và truyền thông", "D": "Môi trường kiểm soát"}, "answer": "A", "explanation": "Hệ thống kiểm soát nội bộ theo COSO gồm 5 bộ phận: Môi trường kiểm soát, Đánh giá rủi ro, Hoạt động kiểm soát, Thông tin và truyền thông, Giám sát (hoặc theo phân chia 3 bộ phận trong giáo trình cũ: Môi trường kiểm soát, Hệ thống kế toán, Thủ tục kiểm soát). Rủi ro kiểm soát không phải là bộ phận cấu thành."}, {"id": 76, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 4 (Trang 27)", "question": "Bổ nhiệm kiểm toán viên thực hiện các công việc kiểm toán một cách phù hợp với năng lực chuyên môn và kiến thức kinh nghiệm là công việc được xác định trong bước", "options": {"A": "Chuẩn bị", "B": "Thực hành", "C": "Kết thúc", "D": "Sau kết thúc"}, "answer": "A", "explanation": ""}, {"id": 77, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 7 (Trang 27)", "question": "Khi nghiên cứu và đánh giá hệ thống kiểm soát nội bộ, KTV không phải bắt buộc", "options": {"A": "Điều tra mọi khiếm khuyết của hệ thống KSNB", "B": "Tìm hiểu môi trường kiểm soát và hệ thống kế toán", "C": "Xác định liệu các thủ tục kiểm soát được thiết kế có được thực hiện trên thực tế", "D": "Thực hiện các thủ tục kiểm toán để xem hệ thống kế toán có hoạt động hữu hiệu trong suốt thời kì xem xét hay không?"}, "answer": "A", "explanation": ""}, {"id": 78, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 8 (Trang 27)", "question": "Trong các nội dung dưới đây, nội dung nào không thuộc kiểm toán nội bộ", "options": {"A": "Kiểm toán báo cáo quyết toán ngân sách", "B": "Kiểm toán báo cáo kế toán", "C": "Kiểm toán tuân thủ", "D": "Kiểm toán nghiệp vụ"}, "answer": "A", "explanation": ""}, {"id": 79, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 9 (Trang 27)", "question": "Câu nào sau đây không phải là mục tiêu của KSNB:", "options": {"A": "Các hoạt động hữu hiệu và hiệu quả", "B": "Hệ thống kiểm soát nội bộ phải đảm bảo hợp lí", "C": "Báo cáo tài chính đáng tin cậy", "D": "Luật lệ và các quy định tuân thủ"}, "answer": "B", "explanation": "Theo khuôn khổ COSO, hệ thống kiểm soát nội bộ có 3 mục tiêu cơ bản: hoạt động hữu hiệu và hiệu quả (A), báo cáo tài chính đáng tin cậy (C), và tuân thủ luật lệ, quy định (D). (Lưu ý: Tài liệu gốc đánh dấu nhầm sang A.)"}, {"id": 80, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 10 (Trang 27)", "question": "Người có thẩm quyền cấp chứng chỉ kiểm toán viên theo quy định hiện nay tại Việt Nam là:", "options": {"A": "Tổng kiểm toán nhà nước", "B": "Bộ trưởng Bộ tài chính", "C": "Chủ tịch Hội Kế toán - Kiểm toán VN", "D": "Không câu nào đúng"}, "answer": "B", "explanation": ""}, {"id": 81, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 11 (Trang 28)", "question": "Trong các nguyên tắc sau đây, nguyên tắc nào không phù hợp với nguyên tắc kiểm toán báo cáo tài chính", "options": {"A": "Tuân thủ luật pháp", "B": "Tuân thủ đạo đức nghề nghiệp", "C": "Tuân thủ các chuẩn mực kiểm toán và KTV có thái độ hoài nghi nghề nghiệp", "D": "Tuân thủ nguyên tắc công khai, thống nhất"}, "answer": "D", "explanation": "Thái độ hoài nghi nghề nghiệp là thái độ luôn cảnh giác với những tình huống có thể là dấu hiệu của sai sót hoặc gian lận. 'Công khai, thống nhất' không phải nguyên tắc kiểm toán BCTC (KTV phải giữ bí mật thông tin khách hàng)."}, {"id": 82, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 12 (Trang 28)", "question": "Tại khu vực thủ quỹ thường có dòng chữ “Không phận sự miễn vào”. Quy định này có liên quan mật thiết đến bộ phận nào của hệ thống KSNB:", "options": {"A": "Môi trường kiểm soát", "B": "Hoạt động kiểm soát", "C": "Đánh giá rủi ro", "D": "Giám sát"}, "answer": "B", "explanation": "Quy định hạn chế tiếp cận khu vực thủ quỹ nhằm bảo vệ tài sản là một biện pháp thuộc Hoạt động kiểm soát (kiểm soát vật chất)."}, {"id": 83, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 13 (Trang 28)", "question": "Nếu kinh phí hoạt động được bù đắp theo nguyên tắc tự trang trải thì đó là hoạt động của:", "options": {"A": "Kiểm toán Nhà nước", "B": "Kiểm toán độc lập", "C": "Kiểm toán nội bộ", "D": "Cả ba loại trên"}, "answer": "B", "explanation": ""}, {"id": 84, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 14 (Trang 28)", "question": "Trọng yếu là nhân tố ảnh hưởng tới xét đoán của kiểm toán viên trong việc xác định", "options": {"A": "Độ tin cậy của bằng chứng kiểm toán", "B": "Sự đầy đủ của bằng chứng kiểm toán", "C": "Tính thích hợp của bằng chứng kiểm toán", "D": "Sự phù hợp của bằng chứng kiểm toán với cơ sở dẫn liệu"}, "answer": "B", "explanation": ""}, {"id": 85, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 15 (Trang 28)", "question": "Doanh nghiệp cần kiểm toán viên độc lập kiểm toán BCTC là vì", "options": {"A": "Kiểm toán viên sẽ giúp doanh nghiệp phát hiện ra những yếu kém của công tác kế toán", "B": "Thường có sự mâu thuẫn về lợi ích giữa doanh nghiệp với người sử dụng BCTC", "C": "Vì hệ thống KSNB thường không hiệu quả", "D": "Vì kiểm toán viên độc lập là những người có trình độ nên sẽ phát hiện ra những gian lận nếu có"}, "answer": "B", "explanation": "Lý do cốt lõi cần kiểm toán độc lập là do thường tồn tại mâu thuẫn về lợi ích giữa doanh nghiệp (người lập BCTC) và người sử dụng BCTC, cần bên thứ ba độc lập làm tăng độ tin cậy thông tin. (Lưu ý: Tài liệu gốc đánh dấu D, nhưng KTV độc lập không đảm bảo phát hiện mọi gian lận.)"}, {"id": 86, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 16 (Trang 28)", "question": "Tổ chức kinh doanh dịch vụ kiểm toán thuộc sở hữu Nhà nước thuộc:", "options": {"A": "Kiểm toán độc lập", "B": "Kiểm toán Nhà nước", "C": "Kiểm toán nội bộ", "D": "Tổng hợp của kiểm toán độc lập và kiểm toán nhà nước"}, "answer": "B", "explanation": ""}, {"id": 87, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 17 (Trang 29)", "question": "Nếu kiểm toán viên độc lập sử dụng ý kiến của chuyên gia thì trách nhiệm của kiểm toán viên độc lập đối với kết quả kiểm toán", "options": {"A": "Được giảm nhẹ", "B": "Chịu trách nhiệm về ý kiến mình đưa ra", "C": "Có thể được giảm nhẹ, có thể không tùy theo từng tình huống cụ thể", "D": "Hoàn toàn không chịu trách nhiệm"}, "answer": "B", "explanation": "Theo Chuẩn mực kiểm toán VSA 620, khi sử dụng công việc của chuyên gia, kiểm toán viên độc lập vẫn chịu trách nhiệm duy nhất về ý kiến kiểm toán mà mình đưa ra. (Lưu ý: Tài liệu gốc đánh dấu nhầm sang D.)"}, {"id": 88, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 18 (Trang 29)", "question": "Tài liệu trên hồ sơ kiểm toán được thể hiện:", "options": {"A": "Trên giấy", "B": "Trên phương tiện tin học", "C": "Trên bất kì phương tiện lưu trữ nào theo quy định hiện hành của pháp luật", "D": "Trên giấy và các phương tiện tin học"}, "answer": "C", "explanation": ""}, {"id": 89, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 19 (Trang 29)", "question": "Trong các nội dung sau đây, nội dung nào không thuộc kiểm toán tuân thủ:", "options": {"A": "Kiểm tra tính tuân thủ luật pháp", "B": "Kiểm tra kết quả hoạt động kinh doanh", "C": "Kiểm tra tình hình chấp hành chính sách, nghị quyết, quy chế", "D": "Kiểm tra việc chấp hành các nguyên tắc, các chuẩn mực kế toán, kiểm toán"}, "answer": "B", "explanation": ""}, {"id": 90, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 20 (Trang 29)", "question": "Theo quy định của Luật kiểm toán độc lập, kể từ ngày kí báo cáo kiểm toán, hồ sơ kiểm toán phải được lưu trữ tối thiểu là:", "options": {"A": "5 năm", "B": "10 năm", "C": "15 năm", "D": "20 năm"}, "answer": "B", "explanation": ""}, {"id": 91, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 21 (Trang 29)", "question": "Để xác định tính trọng yếu của gian lận, sai sót vào căn cứ nào là chủ yếu:", "options": {"A": "Thời điểm xảy ra gian lận, sai sót", "B": "Quy mô báo cáo có gian lận, sai sót", "C": "Người thực hiện hành vi gian lận, sai sót", "D": "Nguyên nhân xảy ra gian lận, sai sót"}, "answer": "B", "explanation": ""}, {"id": 92, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 22 (Trang 29)", "question": "Kiểm toán tuân thủ còn được gọi là:", "options": {"A": "Kiểm toán hoạt động", "B": "Kiểm toán quy tắc", "C": "Kiểm toán liên kết", "D": "Kiểm toán tài chính"}, "answer": "B", "explanation": ""}, {"id": 93, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 24 (Trang 29)", "question": "Kiểm toán nội bộ của các cơ quan, doanh nghiệp là", "options": {"A": "Một pháp nhân", "B": "Một tổ chức kinh doanh dịch vụ tư vấn pháp lý", "C": "Một bộ phận chức năng của đơn vị", "D": "Một bộ phận trong doanh nghiệp thực hiện kiểm toán và các dịch vụ khác để thu phí kiểm toán"}, "answer": "C", "explanation": ""}, {"id": 94, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 25 (Trang 30)", "question": "Kiểm toán tài chính được tiến hành", "options": {"A": "Ngược với trình tự kế toán", "B": "Xuôi với trình tự kế toán", "C": "Tiến hành theo trình tự riêng", "D": "Do KTV quyết định"}, "answer": "A", "explanation": "Kiểm toán tài chính thường tiến hành ngược với trình tự kế toán: từ Báo cáo tài chính → Sổ kế toán → Chứng từ gốc."}, {"id": 95, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 26 (Trang 30)", "question": "Đối với số liệu không được phản ánh trên các chứng từ và tài liệu kế toán, khi tiến hành kiểm toán các số liệu này kiểm toán thường sử dụng phương pháp nào?", "options": {"A": "Điều tra phỏng vấn", "B": "Đối chiếu trực tiếp", "C": "Kiểm kê", "D": "Bao gồm A và C"}, "answer": "D", "explanation": "Điều tra phỏng vấn và kiểm kê đều là các phương pháp kiểm toán ngoài chứng từ dùng cho số liệu chưa được phản ánh trên chứng từ, sổ sách."}, {"id": 96, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 27 (Trang 30)", "question": "Phương pháp kiểm toán:", "options": {"A": "Được xây dựng phù hợp với đối tượng kiểm toán", "B": "Không nhất thiết phải hoàn toàn dựa vào đối tượng kiểm toán", "C": "Nhất thiết phải dựa vào đối tượng kiểm toán", "D": "Được xây dựng trên cơ sở biện chứng duy vật, phương pháp kỹ thuật chung và đặc điểm của đối tượng kiểm toán"}, "answer": "A", "explanation": ""}, {"id": 97, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 28 (Trang 30)", "question": "Rủi ro kiểm soát là gì?", "options": {"A": "Là khả năng có sai sót trong lập báo cáo tài chính", "B": "Là khả năng có gian lận trong lập báo cáo tài chính kiểm toán", "C": "Là khả năng hệ thống kiểm soát nội bộ của đơn vị không phát hiện, ngăn chặn được những sai phạm trọng yếu", "D": "Là khả năng có gian lận trong lập kế hoạch kiểm toán"}, "answer": "C", "explanation": ""}, {"id": 98, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 29 (Trang 30)", "question": "Báo cáo kiểm toán là gì?", "options": {"A": "Là báo cáo về kết quả kiểm toán của kiểm toán viên", "B": "Là báo cáo bằng miệng của kiểm toán viên về báo cáo tài chính", "C": "Là báo cáo của kiểm toán viên về những gian lận và sai sót xảy ra ở doanh nghiệp", "D": "Là báo cáo bằng văn bản về kết quả kiểm toán do các kiểm toán viên và công ty kiểm toán lập để trình bày ý kiến nhận xét của mình về báo cáo tài chính đã được kiểm toán"}, "answer": "D", "explanation": ""}, {"id": 99, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 31 (Trang 30)", "question": "Phân hệ các phương pháp kiểm toán ngoài chứng từ được áp dụng", "options": {"A": "Để kiểm toán thực trạng hoạt động tài chính chưa được phản ánh trên tài liệu kế toán", "B": "Đối với sổ sách kế toán", "C": "Đối với tài liệu kế toán là chủ yếu", "D": "Tất cả các câu trên đều sai"}, "answer": "A", "explanation": ""}, {"id": 100, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 32 (Trang 31)", "question": "Nếu khả năng của mọi phần tử trong tổng thể được chọn vào mẫu là như nhau thì đó là cách chọn?", "options": {"A": "Hệ thống", "B": "Phi xác suất", "C": "Ngẫu nhiên", "D": "Theo lô"}, "answer": "C", "explanation": ""}, {"id": 101, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 33 (Trang 31)", "question": "Phương pháp kiểm toán đối chiếu trực tiếp gồm đối chiếu về số lượng trên cùng một chỉ tiêu của", "options": {"A": "Kỳ này với một hoặc nhiều kỳ trước", "B": "Nhiều giấy tờ, sổ sách, chứng từ khác nhau", "C": "Thực tế với kế hoạch và dự báo của công ty", "D": "Tất cả các câu trên đều đúng"}, "answer": "D", "explanation": ""}, {"id": 102, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 35 (Trang 31)", "question": "Trong các đối chiếu sau đây, hãy chỉ ra đối chiếu nào thuộc đối chiếu trực tiếp", "options": {"A": "Đối chiếu trị số của chỉ tiêu với trị số của các yếu tố cấu thành nên chỉ tiêu đó", "B": "Đối chiếu trị số của cùng một chỉ tiêu trong cùng một thời kỳ trên các chứng từ khác nhau", "C": "Các câu trên đều không thuộc đối chiếu trực tiếp", "D": "Các câu trên đều thuộc đối chiếu trực tiếp"}, "answer": "B", "explanation": ""}, {"id": 103, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 36 (Trang 31)", "question": "Bằng chứng có mức tin cậy cao nhất là các chứng từ tài liệu:", "options": {"A": "Cung cấp trực tiếp cho KTV từ các nguồn độc lập ở bên ngoài", "B": "Có nguồn gốc từ bên ngoài nhưng đã qua xử lí bởi hệ thống kiểm soát nội bộ có hiệu lực của khách hàng", "C": "Của khách hàng với hệ thống kiểm soát nội bộ kém hiệu lực", "D": "Thu thập trực tiếp bằng các phương pháp giám sát, tính toán của chính các kiểm toán viên độc lập"}, "answer": "D", "explanation": ""}, {"id": 104, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 37 (Trang 31)", "question": "PP kiểm toán ngoài chứng từ gồm:", "options": {"A": "Phương pháp kiểm kê", "B": "Phương pháp điều tra", "C": "Phương pháp kiểm toán cân đối", "D": "PP thực nghiệm", "E": "Gồm A, B, D", "F": "Gồm A, B, C, D"}, "answer": "E", "explanation": "Các phương pháp kiểm toán ngoài chứng từ gồm kiểm kê (A), điều tra (B) và thực nghiệm (D); phương pháp kiểm toán cân đối (C) thuộc nhóm kiểm toán chứng từ."}, {"id": 105, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 38 (Trang 31)", "question": "Nội dung nào trong các nd sau không được phản ánh trong báo cáo kiểm toán", "options": {"A": "Trách nhiệm của ban giám đốc và trách nhiệm của kiểm toán viên", "B": "Các chuẩn mực kiểm toán được áp dụng", "C": "Ý kiến đánh giá của kiểm toán viên thực hiện", "D": "Giá phí kiểm toán và đội ngũ kiểm toán viên thực hiện"}, "answer": "D", "explanation": ""}, {"id": 106, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 39 (Trang 32)", "question": "Khi tiến hành kiểm toán TK TGNH, kiểm toán viên tiến hành đối chiếu số dư cuối năm trên sổ chi tiết, trên bảng cân đối kế toán, giấy báo có tiền gửi NH tại ngày cuối năm, thư xác nhận TGNH. Theo cách đó, KTV đã sử dụng", "options": {"A": "PP đối chiếu logic", "B": "PP đối chiếu trực tiếp", "C": "PP kiểm toán cân đối", "D": "PP điều tra"}, "answer": "B", "explanation": ""}, {"id": 107, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 39 (Trang 32)", "question": "Khi kiểm toán BCTC, ý kiến từ chối được đưa ra khi", "options": {"A": "Kiểm toán viên không chấp nhận toàn bộ BCTC", "B": "Kiểm toán viên không thực hiện được hợp đồng kiểm toán do điều kiện khách quan mang lại", "C": "Có những quan điểm xác minh chưa được rõ ràng hoặc có những sự kiện chưa thể giải quyết xong trước khi kết thúc kiểm toán", "D": "Không có câu nào đúng"}, "answer": "D", "explanation": ""}, {"id": 108, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 40 (Trang 32)", "question": "Đối tượng trực tiếp của kiểm toán tài chính trước hết và chủ yếu là:", "options": {"A": "Hiệu quả của hoạt động kinh doanh", "B": "Thực trạng hoạt động tài chính", "C": "Hiệu năng của quản lý", "D": "Nghiệp vụ kế toán"}, "answer": "D", "explanation": ""}, {"id": 109, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 42 (Trang 32)", "question": "KTV kỳ vọng rủi ro kiểm toán là 3%, trong đó KTV đánh giá rủi ro tiềm tàng (RRTT) là 40%, rủi ro kiểm soát (RRKS) là 50% thì rủi ro phát hiện (RRPH) là bao nhiêu?", "options": {"A": "15%", "B": "10%", "C": "20%", "D": "6%"}, "answer": "A", "explanation": "Áp dụng mô hình rủi ro kiểm toán AR = IR × CR × DR ⇒ DR = AR / (IR × CR) = 3% / (40% × 50%) = 15%. (Tài liệu gốc chỉ ghi đáp án A: 15%, các phương án nhiễu B/C/D được bổ sung để luyện trắc nghiệm.)"}, {"id": 110, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 43 (Trang 32)", "question": "Thư trả lời của khách hàng xác nhận đồng ý về số nợ đó là bằng chứng về:", "options": {"A": "Khả năng thu hồi món nợ", "B": "Thời hạn trả món nợ đó được ghi nhận đúng", "C": "Khoản phải thu được đánh giá đúng", "D": "Tất cả đều sai"}, "answer": "D", "explanation": ""}, {"id": 111, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 44 (Trang 32)", "question": "Tiêu chuẩn nào sau đây là cần thiết để hoạt động trong lĩnh vực kiểm toán", "options": {"A": "Có kiến thức cơ bản", "B": "Luôn trau dồi và bồi dưỡng nghiệp vụ", "C": "Độc lập", "D": "Có kinh nghiệm xử lý các nghiệp vụ đòi hỏi chuyên môn phức tạp"}, "answer": "A", "explanation": ""}, {"id": 112, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 45 (Trang 33)", "question": "Để kiểm toán các số liệu trên chứng từ và tài liệu kế toán, kiểm toán thường sử dụng PP kỹ thuật nào?", "options": {"A": "Kiểm tra đối chiếu", "B": "So sánh cân đối", "C": "Tính toán phân tích", "D": "Tất cả câu trên"}, "answer": "D", "explanation": ""}, {"id": 113, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 46 (Trang 33)", "question": "PP rà soát số liệu được hiểu là", "options": {"A": "Phương pháp kiểm toán cân đối", "B": "PP đối chiếu trực tiếp và logic", "C": "PP kiểm kê", "D": "PP điều tra", "E": "PP thực nghiệm", "F": "Cả A và B"}, "answer": "F", "explanation": "Tài liệu gốc đánh dấu cả hai phương án A (Phương pháp kiểm toán cân đối) và B (Phương pháp đối chiếu trực tiếp và logic)."}, {"id": 114, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 48 (Trang 33)", "question": "Trong các cuộc kiểm toán, khi KTV nhận thấy rằng TSCĐ tăng lên rõ rệt thì KTV suy luận đến vốn bằng tiền giảm, XDCBDD giảm, phải trả NCC tăng và vay dài hạn tăng. Qua kiểm toán, KTV biết vay dài hạn tăng lên, Vây theo cách đó, KTV đã áp dụng pp kiểm toán nào:", "options": {"A": "PP Kiểm toán cân đối", "B": "PP. đối chiếu trực tiếp", "C": "PP đối chiếu logic", "D": "PP tính toán"}, "answer": "C", "explanation": ""}, {"id": 115, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 49 (Trang 33)", "question": "Kiểm toán đánh giá tính hiệu lực, hiệu quả của đơn vị thuộc loại kiểm toán:", "options": {"A": "Hoạt động", "B": "BCTC", "C": "Tuân thủ", "D": "Tất cả các câu trên"}, "answer": "A", "explanation": ""}, {"id": 116, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 50 (Trang 33)", "question": "Kiểm toán viên phát hành báo cáo kiểm toán phân loại “Ý kiến từ bỏ” khi", "options": {"A": "Có sự vi phạm trọng yếu các chuẩn mực kế toán trong trình bày BCTC", "B": "Có sự thay đổi quan trọng về chính sách kế toán của đơn vị", "C": "Có những nghi vấn trọng yếu về các thông tin tài chính và KTV không thể kiểm tra", "D": "3 câu đều đúng"}, "answer": "D", "explanation": "Đáp án theo tài liệu gốc là D. Lưu ý theo chuẩn mực VSA 705: ý kiến từ chối (từ bỏ) thường được đưa ra khi có giới hạn phạm vi kiểm toán trọng yếu và lan tỏa đến mức KTV không thể thu thập đầy đủ bằng chứng kiểm toán thích hợp (như phương án C)."}, {"id": 117, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 51 (Trang 33)", "question": "Trường hợp nào sau đây tạo rủi ro tiềm tàng cho khoản mục doanh thu", "options": {"A": "Ghi sót các hóa đơn vào sổ kế toán", "B": "Đơn vị mới đưa vào sử dụng một phần mềm máy tính để theo dõi doanh thu", "C": "Do bị cạnh tranh nên Dn chấp nhận đổi lại hàng hoặc trả lại tiền khi khách hàng yêu cầu", "D": "Tất cả đều sai"}, "answer": "C", "explanation": ""}, {"id": 118, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 52 (Trang 34)", "question": "KTV kiểm tra việc cộng dồn trong bảng số dư chi tiết các khoản phải trả, và đối chiếu với sổ cái và sổ chi tiết đó là thủ tục nhằm đạt mục tiêu kiểm toán", "options": {"A": "Sự ghi chép chính xác", "B": "Sự đầy đủ", "C": "Sự phát sinh", "D": "Trình bày và khai báo"}, "answer": "A", "explanation": ""}, {"id": 119, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 53 (Trang 34)", "question": "Khi rủi ro tiềm tàng và rủi ro kiểm soát được đánh giá thấp thì:", "options": {"A": "Rủi ro phát hiện sẽ thấp", "B": "Rủi ro phát hiện không đổi", "C": "Rủi ro phát hiện sẽ cao", "D": "Rủi ro kiểm toán bằng 0"}, "answer": "C", "explanation": "Với mức rủi ro kiểm toán mong muốn không đổi (AR = IR × CR × DR), khi rủi ro tiềm tàng (IR) và rủi ro kiểm soát (CR) thấp thì rủi ro phát hiện (DR) có thể chấp nhận ở mức cao. (Tài liệu gốc chỉ ghi đáp án C, các phương án nhiễu A/B/D được bổ sung để luyện trắc nghiệm.)"}, {"id": 120, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 54 (Trang 34)", "question": "Để kiểm soát tốt hoạt động thu quỹ trong trường hợp bán hàng thu tiền ngay của KH, vấn đề cơ bản", "options": {"A": "Tách rời 2 CN kế toán và thủ quỹ", "B": "Tách rời 2 CN bán hàng và thu tiền", "C": "Yêu cầu khách hàng nộp tiền trước khi lấy hàng", "D": "Khuyến khích khách hàng đòi hóa đơn"}, "answer": "B", "explanation": ""}, {"id": 121, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 54 (Trang 34)", "question": "Trước khi phát hành BCKT, KTV cần đặc biệt chú trọng xem xét về các khái niệm và nguyên tắc:", "options": {"A": "Hoạt động liên tục và nhất quán", "B": "Dồn tích và thận trọng", "C": "Hoạt động liên tục, thận trọng và trọng yếu", "D": "Tôn trọng nội dung hơn là hình thức và dồn tích"}, "answer": "C", "explanation": ""}, {"id": 122, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 55 (Trang 34)", "question": "Lập chương trình kiểm toán dựa trên cơ sở", "options": {"A": "Kế hoạch kiểm toán chi tiết", "B": "Kế hoạch kiểm toán chiến lược", "C": "Kế hoạch sản xuất kinh doanh", "D": "Cả A và B"}, "answer": "D", "explanation": "Tài liệu gốc đánh dấu cả A (Kế hoạch kiểm toán chi tiết) và B (Kế hoạch kiểm toán chiến lược)."}, {"id": 123, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 56 (Trang 34)", "question": "Nếu kết luận rằng có một sai phạm mang tính trọng yếu trong BCTC thì KTV phải", "options": {"A": "Rút lui không làm KTV", "B": "Thông báo cho cơ quan thuế vụ", "C": "Thảo luận và đề nghị thân chủ điều chỉnh số liệu trong BCTC", "D": "Tiến hành kiểm tra toàn diện các TK liên quan"}, "answer": "C", "explanation": ""}, {"id": 124, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 57 (Trang 34)", "question": "Việc thay đổi chính sách kế toán của DN sẽ dẫn đến", "options": {"A": "Làm sai lệch kết quả kinh doanh", "B": "Làm thay đổi kết quả kinh doanh", "C": "Làm cho người đọc BCTC không thể hiểu được thực trạng sản xuất kinh doanh của DN", "D": "Vi phạm tính nhất quán"}, "answer": "D", "explanation": ""}, {"id": 125, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 58 (Trang 34)", "question": "Phương pháp kiểm toán tuân thủ bao gồm:", "options": {"A": "Cập nhật theo hệ thống", "B": "Thử nghiệm chi tiết về kiểm soát", "C": "Cả A và B", "D": "Không câu nào đúng"}, "answer": "C", "explanation": "Tài liệu gốc đánh dấu cả A (Cập nhật theo hệ thống) và B (Thử nghiệm chi tiết về kiểm soát)."}, {"id": 126, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 59 (Trang 35)", "question": "Khi phân tích đánh giá dọc, người ta thường sử dụng rất nhiều tỷ suất (tỉ lệ) khác nhau, các tỷ suất này có thể được bao gồm những nhóm nào?", "options": {"A": "Nhóm tỷ suất phản ánh khả năng thanh toán", "B": "Nhóm tỷ suất phản ánh khả năng sinh lời", "C": "Nhóm tỷ suất phản ánh cơ cấu tài chính", "D": "Tất cả các đáp án trên"}, "answer": "D", "explanation": "Tài liệu gốc đánh dấu cả 3 nhóm tỷ suất A, B và C đều được sử dụng trong phân tích đánh giá dọc."}, {"id": 127, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 60 (Trang 35)", "question": "Theo quan điểm của kế toán để phản ánh khả năng thanh toán, chủ yếu người ta sử dụng tỷ suất nào?", "options": {"A": "Tỷ suất khả năng thanh toán hiện thời", "B": "Tỷ suất khả năng thanh toán nhanh (tức thời)", "C": "Tỷ suất khả năng thanh toán dài hạn", "D": "Tất cả các đáp án trên"}, "answer": "D", "explanation": "Tài liệu gốc đánh dấu cả 3 tỷ suất A, B và C đều dùng để phản ánh khả năng thanh toán."}, {"id": 128, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 61 (Trang 35)", "question": "Theo quan điểm của kiểm toán, tỷ suất trong số các tỷ suất sau không thuộc nhóm các tỷ suất phản ánh khả năng thanh toán của DN?", "options": {"A": "Tỷ suất các khoản phải thu", "B": "Tỷ suất khả năng thanh toán hiện thời", "C": "Tỷ suất khả năng thanh toán nhanh (tức thời)", "D": "Tỷ suất khả năng thanh toán dài hạn"}, "answer": "A", "explanation": ""}, {"id": 129, "section": "Trắc nghiệm - B2", "category": "trac_nghiem_b2", "source_ref": "Trắc nghiệm - B2 · Câu 62 (Trang 35)", "question": "Theo quan điểm kiểm toán, nhóm tỷ suất phản ánh cấu trúc tài chính bao gồm tỷ suất nào?", "options": {"A": "Tỷ suất đầu tư", "B": "Tỷ suất tự tài trợ tổng quát", "C": "Tỷ suất tự tài trợ và đầu tư TSCĐ và đầu tư dài hạn", "D": "Tất cả các đáp án trên"}, "answer": "D", "explanation": "Tài liệu gốc đánh dấu cả 3 tỷ suất A, B và C đều thuộc nhóm tỷ suất phản ánh cấu trúc tài chính."}, {"id": 130, "section": "Trắc nghiệm - B3", "category": "trac_nghiem_b3", "source_ref": "Trắc nghiệm - B3 · Câu 1 (Trang 35)", "question": "Thuật ngữ kiểm toán thực sự xuất hiện và sử dụng ở VN:", "options": {"A": "Những năm đầu thập kỉ 30", "B": "Những năm đầu thập kỉ 80", "C": "Những năm cuối thế kỉ 19", "D": "Những năm cuối thế kỷ 20"}, "answer": "D", "explanation": "Hoạt động kiểm toán độc lập tại Việt Nam chính thức hình thành vào ngày 13/5/1991 (thành lập VACO và AASC), tức những năm cuối thế kỷ 20."}, {"id": 131, "section": "Trắc nghiệm - B3", "category": "trac_nghiem_b3", "source_ref": "Trắc nghiệm - B3 · Câu 2 (Trang 35)", "question": "Lý do chính của kiểm toán BCTC:", "options": {"A": "Nhằm đáp ứng yêu cầu của luật pháp", "B": "Để đảm bảo không có sai sót trong BCTC", "C": "Cung cấp cho người sử dụng sự đảm bảo hợp lí về tính trung thực và hợp lý của BCTC", "D": "Làm giảm trách nhiệm của nhà quản lý với BCTC"}, "answer": "C", "explanation": ""}, {"id": 132, "section": "Trắc nghiệm - B3", "category": "trac_nghiem_b3", "source_ref": "Trắc nghiệm - B3 · Câu 3 (Trang 36)", "question": "Ví dụ nào sau đây không phải là kiểm toán tuân thủ", "options": {"A": "Kiểm toán các đơn vị phụ thuộc về việc thực hiện các quy chế của công ty", "B": "Kiểm toán của cơ quan thuế đối với các doanh nghiệp", "C": "Kiểm toán 1 doanh nghiệp theo yêu cầu của ngân hàng về việc chấp hành các điều khoản của một hợp đồng tín dụng", "D": "Kiểm toán một phân xưởng mới thành lập để đánh giá hoạt động và đề xuất các biện pháp cải tiến"}, "answer": "D", "explanation": ""}, {"id": 133, "section": "Trắc nghiệm - B3", "category": "trac_nghiem_b3", "source_ref": "Trắc nghiệm - B3 · Câu 4 (Trang 36)", "question": "Kiểm toán hoạt động nhằm mục đích là để đánh giá về", "options": {"A": "Sự phù hợp của thông tin trình bày trên báo cáo tài chính", "B": "Năng lực làm việc của đội ngũ nhân viên để xếp bậc và khen thưởng thỏa đáng cho họ", "C": "Hoạt động của một bộ phận trong đơn vị có hữu hiệu và hiệu quả hay không", "D": "Tình hình tuân thủ pháp luật của đơn vị"}, "answer": "C", "explanation": ""}, {"id": 134, "section": "Trắc nghiệm - B3", "category": "trac_nghiem_b3", "source_ref": "Trắc nghiệm - B3 · Câu 5 (Trang 36)", "question": "Mục tiêu kiểm toán BCTC theo chuẩn mực kiểm toán VN là:", "options": {"A": "Đưa ra các góp ý nhằm nâng cao khả năng phòng ngừa và phát triển gian lận, nhầm lẫn trên BCTC", "B": "Đưa ra ý kiến liệu BCTC có được lập phù hợp với khuôn khổ về lập và trình bày BCTC được áp dụng, trên các khía cạnh trọng yếu hay không", "C": "Đảm bảo khả năng hoạt động liên tục của doanh nghiệp", "D": "Đánh giá năng lực điều hành của Giám đốc để có những kiến nghị với Hội đồng quản trị"}, "answer": "B", "explanation": ""}, {"id": 135, "section": "Trắc nghiệm - B3", "category": "trac_nghiem_b3", "source_ref": "Trắc nghiệm - B3 · Câu 6 (Trang 36)", "question": "Ví dụ nào sau đây là kiểm toán tuân thủ", "options": {"A": "Kiểm toán nhà nước thực hiện kiểm tra cổ phần hóa tại một số doanh nghiệp nhà nước xem có thực hiện đúng các quy định được hiện hành hay không", "B": "Kiểm toán viên độc lập kiểm toán báo cáo tài chính để xem xét sự phù hợp của BCTC với chuẩn mực kế toán", "C": "KTV nội bộ của DN kiểm tra việc tuân thủ quy định mới về chấm công nâng cao số giờ làm việc của nhân viên hay không", "D": "KTV nội bộ kiểm tra một số hoạt động kiểm soát mới về hàng tồn kho có hiệu quả không"}, "answer": "A", "explanation": ""}, {"id": 136, "section": "Trắc nghiệm - B3", "category": "trac_nghiem_b3", "source_ref": "Trắc nghiệm - B3 · Câu 7 (Trang 36)", "question": "Nội dung nào sau đây không thuộc định nghĩa về kiểm toán", "options": {"A": "Là quá trình thu thập và đánh giá bằng chứng", "B": "Nhằm báo cáo mức độ phù hợp giữa đối tượng được kiểm tra và các chuẩn mực được thiết lập", "C": "Được thực hiện bởi kiểm toán viên đủ năng lực và độc lập", "D": "Được thực hiện trên cơ sở cân đối giữa lợi ích và chi phí"}, "answer": "D", "explanation": ""}, {"id": 137, "section": "Trắc nghiệm - B3", "category": "trac_nghiem_b3", "source_ref": "Trắc nghiệm - B3 · Câu 8 (Trang 37)", "question": "Nhà đầu tư muốn báo cáo tài chính của đơn vị được kiểm toán bởi kiểm toán viên độc lập để:", "options": {"A": "Có được thông tin về BCTC kịp thời", "B": "Thông tin được trình bày trên BCTC đáng tin cậy hơn", "C": "BCTC dễ hiểu hơn", "D": "Đảm bảo doanh nghiệp hoạt động có hiệu quả"}, "answer": "B", "explanation": ""}]};

  const FILTER_DEFS = [
    { id: "all", label: "Tất cả", match: () => true },
    { id: "trac_nghiem_b1", label: "B1", match: (q) => q.category === "trac_nghiem_b1" },
    { id: "trac_nghiem_b2", label: "B2", match: (q) => q.category === "trac_nghiem_b2" },
    { id: "trac_nghiem_b3", label: "B3", match: (q) => q.category === "trac_nghiem_b3" }
  ];

  const LETTER_REF_RE = /\b[A-F]\b|\([a-f]\)/;
  const PIN_LAST_OPT_RE = /(tất cả|cả \d|câu trên|nói trên|đều đúng|đều sai|không câu nào|không có câu nào|không trường hợp nào)/i;

  let quizData = DEFAULT_QUIZ_DATA;
  let activeFilter = "all";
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

    filterBar: document.getElementById("filter-bar"),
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

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getHistory() {
    const list = safeReadStorage(STORAGE_HISTORY, []);
    return Array.isArray(list) ? list : [];
  }

  function saveHistory(list) {
    safeWriteStorage(STORAGE_HISTORY, list);
    el.historyCount.textContent = String(list.length);
  }

  function hasCategories() {
    return quizData.questions.some((q) => Boolean(q.category));
  }

  function getFilteredQuestions(filterId = activeFilter) {
    if (!hasCategories() || filterId === "all") {
      return quizData.questions;
    }
    const def = FILTER_DEFS.find((d) => d.id === filterId);
    if (!def) return quizData.questions;
    const matched = quizData.questions.filter(def.match);
    return matched.length > 0 ? matched : quizData.questions;
  }

  function getFilterLabel(filterId = activeFilter) {
    const def = FILTER_DEFS.find((d) => d.id === filterId);
    return def ? def.label : "Tất cả";
  }

  function getQuestionById(id) {
    return quizData.questions.find((q) => q.id === id);
  }

  function buildOptionOrderForQuestion(q) {
    const keys = Object.keys(q.options);
    if (q.category === "dung_sai" || keys.length <= 2) {
      return keys;
    }
    const vals = keys.map((k) => String(q.options[k] || ""));
    if (vals.some((v) => LETTER_REF_RE.test(v))) {
      return keys;
    }
    const pinned = [];
    const movable = [];
    keys.forEach((k) => {
      const text = String(q.options[k] || "");
      if (PIN_LAST_OPT_RE.test(text)) {
        pinned.push(k);
      } else {
        movable.push(k);
      }
    });
    if (movable.length <= 1) {
      return keys;
    }
    return [...shuffleArray(movable), ...pinned];
  }

  function buildOptionMapForQuestion(q) {
    const origKeys = Object.keys(q.options);
    const shuffledOrigKeys = buildOptionOrderForQuestion(q);
    const displayToOrig = {};
    origKeys.forEach((dispKey, idx) => {
      displayToOrig[dispKey] = shuffledOrigKeys[idx];
    });
    return displayToOrig;
  }

  function buildOptionMaps(pool) {
    const maps = {};
    pool.forEach((q) => {
      maps[q.id] = buildOptionMapForQuestion(q);
    });
    return maps;
  }

  function getDisplayOptionPairs(q) {
    const origKeys = Object.keys(q.options);
    const map = session && session.optionMaps && session.optionMaps[q.id];
    if (map) {
      const mappedOrigKeys = origKeys.map((dispKey) => map[dispKey]).filter(Boolean);
      if (mappedOrigKeys.length === origKeys.length) {
        return origKeys.map((dispKey) => ({
          dispKey,
          origKey: map[dispKey],
          text: q.options[map[dispKey]]
        }));
      }
    }
    return origKeys.map((origKey) => ({
      dispKey: origKey,
      origKey,
      text: q.options[origKey]
    }));
  }

  function getDisplayedKeyForOrig(q, origKey) {
    if (!origKey) return null;
    const pairs = getDisplayOptionPairs(q);
    const found = pairs.find((p) => p.origKey === origKey);
    return found ? found.dispKey : origKey;
  }

  function sessionStorageKey() {
    return `${STORAGE_SESSION_PREFIX}${activeFilter}`;
  }

  function createSession(shuffleQuestions = false) {
    const pool = getFilteredQuestions();
    const baseOrder = pool.map((q) => q.id);
    let order = baseOrder;
    if (shuffleQuestions && baseOrder.length > 1) {
      order = shuffleArray(baseOrder);
      if (order.every((id, idx) => id === baseOrder[idx])) {
        [order[0], order[order.length - 1]] = [order[order.length - 1], order[0]];
      }
    }
    return {
      order,
      index: 0,
      answers: {},
      optionMaps: buildOptionMaps(pool),
      startedAt: Date.now()
    };
  }

  function persistSession() {
    safeWriteStorage(sessionStorageKey(), session);
  }

  function loadOrCreateSession() {
    const pool = getFilteredQuestions();
    const validIds = new Set(pool.map((q) => q.id));
    const saved = safeReadStorage(sessionStorageKey(), null);
    if (
      saved &&
      Array.isArray(saved.order) &&
      saved.order.length === pool.length &&
      saved.order.every((id) => validIds.has(id))
    ) {
      const answers = saved.answers && typeof saved.answers === "object" ? saved.answers : {};
      const optionMaps = saved.optionMaps && typeof saved.optionMaps === "object" ? saved.optionMaps : {};
      let updatedMaps = false;
      pool.forEach((q) => {
        if (!optionMaps[q.id] && !answers[q.id]) {
          optionMaps[q.id] = buildOptionMapForQuestion(q);
          updatedMaps = true;
        }
      });
      session = {
        order: saved.order,
        index: Math.min(Math.max(0, Number(saved.index) || 0), saved.order.length - 1),
        answers,
        optionMaps,
        startedAt: Number(saved.startedAt) || Date.now()
      };
      if (updatedMaps) persistSession();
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

  function renderFilterBar() {
    if (!hasCategories()) {
      el.filterBar.classList.add("hidden");
      el.filterBar.textContent = "";
      return;
    }
    el.filterBar.classList.remove("hidden");
    el.filterBar.textContent = "";

    FILTER_DEFS.forEach((def) => {
      const count = quizData.questions.filter(def.match).length;
      if (count === 0) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn${def.id === activeFilter ? " active" : ""}`;
      btn.textContent = `${def.label} (${count})`;
      btn.addEventListener("click", () => {
        if (activeFilter === def.id) return;
        activeFilter = def.id;
        el.resultCard.classList.add("hidden");
        el.questionCard.classList.remove("hidden");
        loadOrCreateSession();
        renderFilterBar();
        renderQuestion();
      });
      el.filterBar.appendChild(btn);
    });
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

    const sectionTag = q.section ? ` · ${q.section}` : "";
    el.questionCounter.textContent = `Câu ${session.index + 1} / ${total} (Mã #${q.id}${sectionTag})`;
    el.questionText.textContent = q.question;

    const chosenOrig = session.answers[qid];
    const pairs = getDisplayOptionPairs(q);
    el.optionsList.textContent = "";

    pairs.forEach(({ dispKey, origKey, text }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      const keySpan = document.createElement("span");
      keySpan.className = "option-key";
      keySpan.textContent = `${dispKey}.`;

      const textSpan = document.createElement("span");
      textSpan.textContent = text;

      btn.appendChild(keySpan);
      btn.appendChild(textSpan);

      if (chosenOrig) {
        btn.disabled = true;
        if (origKey === q.answer) {
          btn.classList.add("correct");
        } else if (origKey === chosenOrig) {
          btn.classList.add("wrong");
        }
      } else {
        btn.addEventListener("click", () => selectAnswer(qid, origKey));
      }

      el.optionsList.appendChild(btn);
    });

    if (chosenOrig) {
      const shownAnswerKey = getDisplayedKeyForOrig(q, q.answer);
      el.explanationBox.textContent = q.explanation
        ? `Đáp án đúng: ${shownAnswerKey}. ${q.explanation}`
        : `Đáp án đúng: ${shownAnswerKey}.`;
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

  function selectAnswer(qid, origKey) {
    if (session.answers[qid]) return;
    session.answers[qid] = origKey;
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
      const chosenOrig = session.answers[qid] || null;
      const chosenDisp = getDisplayedKeyForOrig(q, chosenOrig);
      const answerDisp = getDisplayedKeyForOrig(q, q.answer);
      return {
        id: q.id,
        question: q.question,
        chosen: chosenDisp,
        chosenText: chosenOrig ? q.options[chosenOrig] : "Chưa trả lời",
        answer: answerDisp,
        answerText: q.options[q.answer],
        explanation: q.explanation || "",
        isCorrect: chosenOrig === q.answer
      };
    });

    const baseTitle = (quizData.metadata && quizData.metadata.title) || "Bài kiểm tra";
    const filterSuffix = hasCategories() ? ` (${getFilterLabel()})` : "";

    const record = {
      id: Date.now(),
      finishedAt: Date.now(),
      title: `${baseTitle}${filterSuffix}`,
      filterLabel: hasCategories() ? getFilterLabel() : "",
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
    const partInfo = record.filterLabel ? `Phần: ${record.filterLabel} · ` : "";
    el.resultMeta.textContent = `${partInfo}Đã trả lời: ${record.answered}/${record.total} · Thời gian: ${formatDuration(record.durationSec)} · ${formatDate(record.finishedAt)}`;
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
      "<thead><tr><th>Lần</th><th>Thời gian</th><th>Phần</th><th>Kết quả</th><th>Thời lượng</th><th></th></tr></thead>";
    const tbody = document.createElement("tbody");

    history.forEach((rec, idx) => {
      const tr = document.createElement("tr");

      const tdNo = document.createElement("td");
      tdNo.textContent = String(history.length - idx);

      const tdDate = document.createElement("td");
      tdDate.textContent = formatDate(rec.finishedAt);

      const tdPart = document.createElement("td");
      tdPart.textContent = rec.filterLabel || "Tất cả";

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

      tr.append(tdNo, tdDate, tdPart, tdScore, tdDur, tdAct);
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

  function startNewRun(shuffleQuestions = false) {
    session = createSession(shuffleQuestions);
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
        section: q.section ? String(q.section) : "",
        category: q.category ? String(q.category) : "",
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
        activeFilter = "all";
        el.title.textContent = (quizData.metadata && quizData.metadata.title) || file.name;
        renderFilterBar();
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
      const map = {
        "1": "A", "2": "B", "3": "C", "4": "D", "5": "E", "6": "F",
        a: "A", b: "B", c: "C", d: "D", e: "E", f: "F"
      };
      const chosenDispKey = map[e.key.toLowerCase()];
      if (chosenDispKey) {
        const qid = session.order[session.index];
        const q = getQuestionById(qid);
        if (q) {
          const pair = getDisplayOptionPairs(q).find((p) => p.dispKey === chosenDispKey);
          if (pair) selectAnswer(qid, pair.origKey);
        }
      }
    }
  });

  // Init
  el.historyCount.textContent = String(getHistory().length);
  renderFilterBar();
  loadOrCreateSession();
  renderQuestion();
})();
