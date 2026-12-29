# V3.1 — Toán học cho AI, bậc đại học nâng cao

Chương trình biên soạn độc lập bằng tiếng Việt, tham chiếu chủ đề và tài liệu chính thức từ MIT OCW, Stanford EE364A/Boyd, Penn State STAT 501 và thư viện mã nguồn khoa học. Đây không phải học phần có chứng chỉ hoặc tài liệu được các trường này phê duyệt.

## Chuẩn đầu ra

1. Đại số tuyến tính: chứng minh rank–nullity; QR/SVD, least squares, PCA và condition number.
2. Giải tích: gradient, Jacobian, Hessian, quy tắc dây chuyền, backpropagation và gradient checking.
3. Xác suất: Bayes, moment, likelihood/MAP, LLN/CLT và Monte Carlo.
4. Thống kê: confidence intervals, kiểm định giả thuyết, đánh giá mô hình, regularization, leakage.
5. Tối ưu: convexity, gradient methods, duality, KKT, stochastic optimization.

## Lộ trình 15 tuần gợi ý

- Tuần 1–3: Đại số tuyến tính; ít nhất 1 bài chứng minh và 3 bài tính.
- Tuần 4–6: Giải tích nhiều biến; tự triển khai và kiểm tra gradient.
- Tuần 7–9: Xác suất; Bayes và thí nghiệm Monte Carlo.
- Tuần 10–12: Suy luận thống kê; đánh giá hồi quy và phân loại.
- Tuần 13–15: Tối ưu hóa; đối ngẫu/KKT và dự án cuối kỳ.

Phân bổ kiểm tra gợi ý: bài tập 30%, giữa kỳ 20%, dự án tính toán 20%, cuối kỳ 30%. Không tuyên bố chuẩn kiểm định quốc tế hoặc tín chỉ ECTS chính thức.

## Dự án cuối kỳ

Cho dữ liệu huấn luyện được phép sử dụng: (i) tách train/validation/test theo nhóm hoặc thời gian nếu cần, (ii) fit ridge regression không leakage, (iii) tìm nghiệm bằng least squares/gradient descent, (iv) so sánh MAE/RMSE, (v) ước lượng khoảng bất định nếu giả thiết cho phép, (vi) nộp notebook, phiên bản thư viện, seed và diễn giải giới hạn.

## Tài liệu tham khảo được xác minh

- MIT 18.06SC Linear Algebra: https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/
- MIT 18.02SC Multivariable Calculus: https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/
- MIT 18.05 Probability and Statistics: https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/
- Stanford EE364A Convex Optimization: https://web.stanford.edu/class/ee364a/index.html
- Boyd & Vandenberghe Convex Optimization: https://stanford.edu/~boyd/cvxbook/
- Penn State STAT 501: https://online.stat.psu.edu/stat501/
- NumPy: https://numpy.org/doc/stable/
- scikit-learn User Guide: https://scikit-learn.org/stable/user_guide.html
- PyTorch autograd: https://docs.pytorch.org/docs/stable/autograd.html

Các câu ví dụ, bài tập, lời giải trong tài liệu là nội dung tự biên soạn; không sao chép học liệu có bản quyền. Phải kiểm chứng các giả thiết định lý trước khi áp dụng thực tế.

## Chuẩn thực hành bắt buộc cho các bài học nâng cấp

Mỗi ví dụ ứng dụng cần phân biệt dữ liệu quan trắc thực với dữ liệu giả lập; công bố đơn vị, giả thiết, phép tính tay đối chứng, mã có thể chạy, cách chia dữ liệu và thước đo đánh giá. Không suy ra quan hệ nhân quả chỉ từ tương quan. Ví dụ trong nông nghiệp chỉ minh họa phương pháp, không tự động trở thành khuyến nghị vận hành tưới hoặc bón phân.

### Đề bài thực hành tích hợp: dữ liệu cảm biến tưới

Dùng dữ liệu giả lập theo ngày với các cột: ngày đo, độ ẩm đất (% thể tích), nhiệt độ (°C), lượng mưa (mm), lượng tưới (L/m²). Mục tiêu là dự báo một biến đã định nghĩa rõ, ví dụ độ ẩm đất ngày tiếp theo, thay vì khẳng định có thể xác định nhu cầu tưới tối ưu từ vài mẫu.

- Kiểm tra phạm vi và đơn vị; báo cáo dữ liệu thiếu, dữ liệu bất thường và các giả định.
- Chia tập theo thời gian (không trộn ngẫu nhiên tương lai vào quá khứ); chỉ học tham số chuẩn hóa trên tập train.
- Dùng baseline đơn giản như dự báo bằng giá trị ngày trước; so sánh với hồi quy ridge bằng MAE và RMSE trên test.
- Nếu thiếu dữ liệu thực địa, ghi rõ kết quả chỉ kiểm thử quy trình, không đánh giá khả năng dự báo ngoài thực tế.
- Nộp mã, nguồn dữ liệu, seed, phiên bản thư viện, bảng dự báo–thực tế và phân tích sai số; không công bố chỉ một điểm số đẹp nhất.

Tiêu chí đạt: tính toán tái lập được, không leakage, giả thiết được nêu rõ, diễn giải phù hợp dữ liệu và không đưa khuyến nghị tưới thực tế khi chưa hiệu chuẩn/kiểm chứng tại ruộng.

## Khung giáo trình cao cấp thực tiễn — áp dụng cho tình huống lặp lại

Mỗi chương phải có: (1) tiên quyết và chuẩn đầu ra đo được; (2) định nghĩa, định lý, giả thiết và chứng minh hoặc phác thảo chứng minh; (3) ví dụ tính tay; (4) tình huống thực tế có đơn vị và nguồn dữ liệu; (5) mã thực hành tái lập; (6) bài tập ba mức cơ bản–vận dụng–phản biện; (7) đáp án và tiêu chí chấm; (8) danh mục lỗi thường gặp và quy trình xử lý khi tình huống tái diễn; (9) nguồn gốc học thuật; (10) điều kiện không được áp dụng kết quả.

Một vấn đề thường gặp nhiều lần không nên chỉ giải một ví dụ. Người học phải luyện quy trình nhận diện → kiểm tra giả thiết → chọn mô hình → tính toán → đối chiếu baseline → kiểm thử trên dữ liệu mới → đánh giá rủi ro → ghi nhật ký thay đổi. Các tình huống có thể gặp lặp lại: cảm biến trùng thông tin, gradient sai, chuyển trạng thái thiết bị, rò rỉ dữ liệu theo thời gian, giới hạn nguồn lực.

Đánh giá năng lực: giải thích giả thiết (20%), tính đúng và chứng minh (25%), thực hành tái lập (25%), đánh giá trên dữ liệu chưa thấy (20%), phân tích sai lệch và giới hạn (10%). Các tỷ trọng là đề xuất biên soạn, không phải quy định của một trường đại học.

Mọi số liệu minh họa mới trong giáo trình được ghi rõ là giả lập; không tự coi là kết quả khảo nghiệm nông nghiệp. Bài học thực hành phải tránh hướng dẫn vận hành sản xuất dựa trên mô hình chưa được kiểm chứng tại hiện trường.

## Thực hành có thể tái lập

Mở mục lục cuối mỗi chương, dự đoán kết quả trước khi kéo thanh điều chỉnh. Ghi lại đầu vào, đơn vị, kết quả dự đoán và sai lệch thực tế. Tất cả các số liệu là giả lập.

Từ gốc kho, dùng Node.js 22 chạy `node tests/math.cjs`. Để kiểm tra riêng mô hình Markov sau ba bước, chạy `node -e "console.log(require('./math/labs.js')[2].run(3))"`. Xác suất lỗi dự kiến là 0,475. Các hàm trong `math/labs.js` được dùng chung cho trình duyệt và bộ kiểm thử.

Bài nộp được chấm theo bốn tiêu chí ngang nhau gồm công thức đúng, phép tính tái lập được, kiểm tra một trường hợp biên và giải thích giới hạn suy luận.
