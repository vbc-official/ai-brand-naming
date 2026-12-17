---
name: ai-brand-naming
description: Đề xuất tên thương hiệu, kiểm tra ngữ âm Việt-Anh, gợi ý tên miền (.vn, .com.vn, .com, .ai), social handle và sàng lọc rủi ro sở hữu trí tuệ (Cục SHTT/NOIP) cho startup.
metadata:
  code: AI-16
  title: "AI Brand Naming"
  group: "Tiềm năng"
  priority: 4
  score: 4
  target_users: "Startup"
  menu_categories: ["Business", "Marketing"]
  version: "1.0.0"
---

# AI Brand Naming

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Kỹ năng này giúp startup và doanh nghiệp mới xây dựng danh sách tên thương hiệu có chiến lược, dễ đọc - dễ nhớ trên cả tiếng Việt lẫn tiếng Anh, đồng bộ cấu trúc tên miền/social handle và giảm thiểu rủi ro trùng lặp nhãn hiệu trước khi đăng ký bảo hộ.

## Khi nào kích hoạt (When to Use)

- Khi người dùng chuẩn bị ra mắt startup, sản phẩm mới, ứng dụng hoặc dòng sản phẩm nhánh cần đặt tên.
- Khi tên dự kiến bị trùng tên miền, khó đọc hoặc dễ gây hiểu nhầm ngữ nghĩa khi phát âm.
- Khi cần phân loại, chấm điểm các phương án tên theo tiêu chí thương mại, tên miền (`.vn`, `.com`, `.ai`) và khả năng bảo hộ nhãn hiệu (Cục Sở hữu trí tuệ - NOIP).
- Khi cần rà soát lại danh sách tên nội bộ đã nghĩ ra để loại bỏ rủi ro nói lái, trùng phát âm hoặc khó mở rộng quốc tế.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Thu thập 5 yếu tố định vị; nếu thiếu, áp dụng **Smart Defaults** và nêu rõ giả định:

1. **Lĩnh vực & Sản phẩm cốt lõi** *(Bắt buộc)*: Mô tả ngắn gọn sản phẩm/dịch vụ giải quyết vấn đề gì và cho ai.
2. **Thị trường mục tiêu & Ngôn ngữ** *(Default: Việt Nam là chính, sẵn sàng mở rộng Đông Nam Á/Quốc tế)*: Quyết định tỷ trọng tên thuần Việt, Hán-Việt hay tiếng Anh/Lai ghép.
3. **Tính cách & Cảm xúc muốn truyền tải** *(Default: Hiện đại, Tin cậy, Dễ tiếp cận)*: Định hướng âm sắc (âm mở nhẹ nhàng vs. âm bật mạnh mẽ).
4. **Phong cách tên mong muốn** *(Default: Hỗn hợp giữa Suggestive và Compound, 2-3 âm tiết)*: Tránh tên quá dài (>12 ký tự) gây khó nhớ.
5. **Từ khóa cấm / Bắt buộc** *(Default: Không có)*: Các từ khóa muốn lồng ghép hoặc muốn né tránh theo ngành.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Bước 1: Tạo Ý tưởng theo 5 Naming Frameworks
Đề xuất ít nhất **10-15 phương án** chia đều qua 5 khung đặt tên chuẩn:

1. **Descriptive (Mô tả trực diện)**: Nói thẳng công dụng/ngành hàng (dễ hiểu ngay, nhưng khó đăng ký bảo hộ độc quyền nếu quá chung chung).
2. **Suggestive (Gợi mở/Ẩn dụ)**: Gợi lên lợi ích, trải nghiệm hoặc hình ảnh liên quan (cân bằng tốt nhất giữa chi phí truyền thông và khả năng bảo hộ).
3. **Abstract / Invented (Trừu tượng/Từ mới)**: Từ ghép sáng tạo hoặc từ mới hoàn toàn (dễ đăng ký nhãn hiệu nhất, tỷ lệ còn tên miền `.com` cao).
4. **Compound (Từ ghép)**: Kết hợp 2 từ có nghĩa (Việt-Việt, Anh-Anh, hoặc Việt-Anh có vần điệu).
5. **Acronym / Portmanteau (Viết tắt / Trộn âm)**: Ghép phần đầu-đuôi của 2 từ khóa cốt lõi thành 1 từ ngắn gọn.

### Bước 2: Kiểm tra Ngữ âm & Thanh điệu Việt-Anh (Phonetic & Tone Check)
Sàng lọc mọi ứng viên qua 4 bộ lọc thực tế:

- **Kiểm tra nghĩa xấu / nói lái (Slang & Pun Check)**: Đọc lướt nhanh, nói lái tiếng Việt (ghép âm đầu-cuối) và kiểm tra nghĩa lóng tiếng Anh để loại bỏ từ nhạy cảm hoặc gây cười ngoài ý muốn.
- **Độ dài & Số âm tiết**: Ưu tiên **2-3 âm tiết** (5-10 ký tự), dễ viết chính tả ngay khi nghe qua điện thoại ("radio test" - không phải đánh vần từng chữ cái).
- **Thanh điệu tiếng Việt**: Cân bằng thanh bằng (ngang/huyền) và thanh trắc (sắc/nặng) để tên có nhịp điệu vang, tránh chuỗi thanh nặng hoặc dấu hỏi/ngã liên tiếp gây khó đọc và dễ nhầm khi gõ tên miền không dấu.
- **Phát âm quốc tế**: Người không nói tiếng Việt có đọc gần đúng không? Tránh các tổ hợp dễ đọc sai như `ng-` ở đầu hoặc quá nhiều phụ âm kề nhau.

### Bước 3: Lập Ma trận Tên miền & Social Handle
Với top 5-6 tên xuất sắc nhất, xây dựng mẫu kiểm tra khả năng sở hữu (domain patterns):

- **Tên miền ưu tiên tại Việt Nam & Quốc tế**:
  - `.vn` và `.com.vn`: Bắt buộc ưu tiên nếu khách hàng chính ở Việt Nam (tăng độ tin cậy pháp lý).
  - `.com`: Chuẩn vàng quốc tế cho doanh nghiệp đại chúng.
  - `.ai` / `.io` / `.co`: Phù hợp cho startup công nghệ, AI, SaaS.
- **Quy tắc dự phòng thông minh (Fallback Patterns)**:
  - Nếu `<brand>.com` đã có chủ, đề xuất biến thể sạch như `get<brand>.com`, `<brand>app.com`, `<brand>hq.com`, `<brand>.vn`.
  - Tránh dùng dấu gạch ngang (`-`) hoặc chữ số vì dễ gây nhầm lẫn khi truyền miệng.
- **Social Handles**:
  - Kiểm tra sự đồng nhất `@<brand>` trên Facebook, TikTok, Instagram, LinkedIn, Threads.
  - Nếu bị trùng, dùng hậu tố chuẩn hóa như `.vn`, `.official`, `hq` trên tất cả các kênh.

### Bước 4: Checklist Sàng lọc Sở hữu trí tuệ (IP / Trademark Screening)
Hướng dẫn người dùng tự tra cứu sơ bộ trước khi chi tiền thuê luật sư hoặc thiết kế logo:

| Nhóm Nice | Phạm vi ngành hàng phổ biến | Ví dụ startup áp dụng |
|---|---|---|
| Nhóm 9 | Phần mềm tải về, app di động | Ứng dụng iOS/Android |
| Nhóm 35 | Thương mại điện tử, bán lẻ, marketing | Sàn TMĐT, Agency |
| Nhóm 36 | Tài chính, thanh toán, bảo hiểm | Ví điện tử, Fintech |
| Nhóm 41 | Giáo dục, đào tạo, nội dung số | EdTech, Khóa học |
| Nhóm 42 | SaaS, AI, nền tảng đám mây | Phần mềm B2B, AI |
| Nhóm 43 | F&B, nhà hàng, quán cà phê | Chuỗi đồ uống, Quán ăn |

- **Tra cứu Cục SHTT Việt Nam (NOIP / WIPO IP Portal)**: Tìm theo mặt chữ và phát âm tương tự trong các nhóm Nice liên quan.
- **Nguyên tắc "Tính phân biệt"**: Cảnh báo các tên chỉ mang tính mô tả trực tiếp công dụng hoặc chất lượng (ví dụ: *Nước Uống Ngon*, *Fast Delivery*) vì rất dễ bị từ chối bảo hộ theo Luật SHTT.
- **Kiểm tra trùng lặp phát âm & ngữ nghĩa**: Nhãn hiệu phát âm giống hệt hoặc dịch nghĩa tương đương với nhãn hiệu đã đăng ký trong cùng nhóm ngành vẫn có nguy cơ bị từ chối.

### Bước 5: Chấm điểm & Chốt Phương án (Scoring Rubric)
Đánh giá Top 5 ứng viên trên thang điểm 1-5 theo 4 tiêu chí:

1. **Dễ nhớ (Memorability)**
2. **Ngữ âm Việt-Anh (Phonetics)**
3. **Tiềm năng Tên miền (Domain Fit)**
4. **Khả năng Bảo hộ SHTT (Trademarkability)**

Từ bảng điểm, chọn ra **1 phương án chính** và **1 phương án dự phòng** kèm bước hành động tiếp theo.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Trình bày kết quả rõ ràng theo 5 phần:

1. **Tóm tắt Tiêu chí Đặt tên**
   - Ngành hàng, phân khúc khách hàng, ngôn ngữ ưu tiên và các Smart Defaults đã áp dụng.
2. **Bảng Đề xuất 10-15 Tên Thương Hiệu**
   - Chia đều theo 5 Framework, kèm giải thích ý nghĩa cốt lõi và nhận xét ngữ âm Việt-Anh.
3. **Top 5 Ứng viên Xuất sắc & Bảng Chấm điểm**
   - Bảng chấm điểm chi tiết theo 4 tiêu chí thang 1-5 (Dễ nhớ, Ngữ âm, Domain, Bảo hộ).
4. **Kế hoạch Tên miền & Social Handle**
   - Cú pháp kiểm tra `.vn`, `.com.vn`, `.com`, `.ai`, phương án fallback và social handle đồng nhất.
5. **Checklist Tra cứu Nhãn hiệu (Cục SHTT / Nice Class)**
   - Chỉ rõ nhóm Nice cần tra cứu kèm bước hành động tiếp theo cho người dùng.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi gửi kết quả cho người dùng, kiểm tra lại toàn bộ danh sách:

- [ ] Đã có đủ phương án trải rộng trên các framework (Descriptive, Suggestive, Abstract, Compound, Acronym) chưa?
- [ ] Tất cả tên đề xuất đã vượt qua bài kiểm tra ngữ âm Việt-Anh (không nói lái ra nghĩa xấu, dễ đọc qua điện thoại) chưa?
- [ ] Không cam kết sai sự thật rằng tên miền hoặc nhãn hiệu "chắc chắn còn trống" - luôn ghi rõ đây là *gợi ý mẫu kiểm tra* và hướng dẫn công cụ tra cứu thực tế?
- [ ] Đã chỉ rõ nhóm ngành Nice Classification gợi ý khi tra cứu Cục SHTT (NOIP) chưa?
- [ ] Đã tham chiếu và sử dụng đúng mẫu tại [references/templates.md](./references/templates.md) chưa?
