// FinanceGM — 30-Day Launch Plan Dataset (v2: Deliverable-Driven)
// Outputs trọng tâm: Landing Page, Video Marketing, Dựng Workshop, Nền tảng E-learning
// Tách thành 4 phương diện: Production, Marketing, Sales, Landing Page (E-learning)

window.FINANCEGM_DEFAULT_START_DATE = "2026-12-21";

window.FINANCEGM_PILLARS = [
  {
    id: "production",
    name: "Production",
    shortName: "Production",
    subtitle: "Khóa học ACCA P2 SBR & học liệu Workshop",
    description: "Kiểm kê tài nguyên, chốt syllabus, sản xuất Demo Lesson, xây giáo án & slide Workshop 60–90 phút, hoàn thiện Module 1–2 và quy trình giảng dạy cuốn chiếu.",
    color: "#2563EB",
    softColor: "#EFF6FF",
    borderColor: "#BFDBFE",
    icon: "layers"
  },
  {
    id: "marketing",
    name: "Marketing",
    shortName: "Marketing",
    subtitle: "Video Marketing & truyền thông Workshop",
    description: "Xây hệ thống sản xuất Video Marketing (TikTok/Reels/Shorts), video mời Workshop, video highlight sau Workshop, bài chuyên môn sâu và test quảng cáo nhỏ.",
    color: "#0D9488",
    softColor: "#F0FDFA",
    borderColor: "#99F6E4",
    icon: "megaphone"
  },
  {
    id: "sales",
    name: "Sales",
    shortName: "Sales",
    subtitle: "Chốt khách qua Workshop & tư vấn 1:1",
    description: "Phỏng vấn khách hàng, chuẩn hóa Offer & chính sách pre-sale minh bạch, nhắc lịch Workshop, follow-up người tham dự & no-show, chốt 10 học viên (40.000.000 ₫).",
    color: "#D97706",
    softColor: "#FFFBEB",
    borderColor: "#FDE68A",
    icon: "trending-up"
  },
  {
    id: "platform",
    name: "Landing Page (E-learning)",
    shortName: "LP & E-learning",
    subtitle: "Landing Page, trang Workshop & E-learning MVP",
    description: "Deliver Landing Page bán hàng live, trang/form đăng ký Workshop tích hợp tracking UTM và nền tảng E-learning MVP để học viên đăng nhập, xem video, tải tài liệu.",
    color: "#7C3AED",
    softColor: "#F5F3FF",
    borderColor: "#DDD6FE",
    icon: "layout"
  }
];

window.FINANCEGM_DELIVERABLES = [
  {
    id: "landing_page",
    label: "Landing Page",
    shortLabel: "Landing Page",
    subtitle: "Trang bán hàng + form Workshop live",
    color: "#7C3AED",
    softColor: "#F5F3FF"
  },
  {
    id: "video_marketing",
    label: "Video Marketing",
    shortLabel: "Video MKT",
    subtitle: "Chuỗi 12–16 video + highlight + Ads",
    color: "#0D9488",
    softColor: "#F0FDFA"
  },
  {
    id: "workshop",
    label: "Dựng Workshop",
    shortLabel: "Workshop",
    subtitle: "Giáo án, slide, tổ chức live & follow-up",
    color: "#D97706",
    softColor: "#FFFBEB"
  },
  {
    id: "elearning",
    label: "Nền tảng E-learning",
    shortLabel: "E-learning",
    subtitle: "LMS MVP đăng nhập, học & tải tài liệu",
    color: "#2563EB",
    softColor: "#EFF6FF"
  }
];

window.FINANCEGM_PHASES = [
  { id: 1, name: "Tuần 1 · Khóa Offer & Khởi động 4 Outputs", shortName: "Tuần 1", range: "Ngày 1–7", dayStart: 1, dayEnd: 7, goal: "Chốt Offer Brief, chủ đề Workshop, wireframe Landing Page, chọn stack E-learning và quay loạt Video Marketing đầu tiên." },
  { id: 2, name: "Tuần 2 · Deliver Landing Page & Dựng Workshop", shortName: "Tuần 2", range: "Ngày 8–14", dayStart: 8, dayEnd: 14, goal: "Đưa Landing Page & trang đăng ký Workshop lên sóng, hoàn thiện slide Workshop 60–90p và đẩy mạnh Video Marketing." },
  { id: 3, name: "Tuần 3 · Chạy Workshop & Deliver E-learning MVP", shortName: "Tuần 3", range: "Ngày 15–21", dayStart: 15, dayEnd: 21, goal: "Tổ chức Workshop Live, follow-up chuyển đổi, dựng & QA 7 bước nền tảng E-learning MVP và cắt video highlight." },
  { id: 4, name: "Tuần 4 · Chốt 10 Học viên & Onboarding", shortName: "Tuần 4", range: "Ngày 22–30", dayStart: 22, dayEnd: 30, goal: "Chốt cohort 10 học viên, cấp quyền E-learning, hoàn thiện Module 1, tổng kết dữ liệu và lập kế hoạch 30 ngày tiếp theo." }
];

window.FINANCEGM_DEFAULT_TASKS = [
  // ===================== TUẦN 1 (NGÀY 1–7): KHÓA OFFER & KHỞI ĐỘNG 4 OUTPUTS =====================
  {
    id: "T01", day: 1, pillar: "production", priority: "P0", minutes: 45, status: "todo", deliverable: "elearning",
    title: "Kiểm kê toàn bộ tài nguyên ACCA P2 SBR hiện có",
    dod: "Danh sách video cũ, slide, note, câu hỏi chữa đề & phần thiếu cần quay mới.",
    subtasks: ["Phân loại video đã đạt chuẩn để đưa lên E-learning", "Kiểm tra slide, note và bài chữa đề", "Xác định tài liệu mẫu dùng cho Demo & Workshop"],
    evidence: "", notes: "Tận dụng tài sản có sẵn trước để giao sản phẩm nhanh."
  },
  {
    id: "T02", day: 1, pillar: "sales", priority: "P0", minutes: 40, status: "todo", deliverable: "",
    title: "Chốt phân khúc học viên mục tiêu & top 3 nỗi đau cấp bách",
    dod: "1 phân khúc ưu tiên (+1 phụ) kèm kỳ thi mục tiêu và khả năng chi trả 4.000.000 ₫.",
    subtasks: ["Chọn nhóm chính: mới học SBR / thi lại / người đi làm", "Ghi rõ rào cản khiến họ chưa tiến bộ", "Kiểm tra giả định học phí 4.000.000 ₫"],
    evidence: "", notes: ""
  },
  {
    id: "T03", day: 1, pillar: "marketing", priority: "P0", minutes: 35, status: "todo", deliverable: "video_marketing",
    title: "Khóa định vị FinanceGM & 5 trụ cột Video Marketing",
    dod: "1 câu định vị rõ ràng + 5 trụ cột: Kỹ thuật SBR, Chiến lược thi, Học khi đi làm, Uy tín giảng viên, Chuyển đổi/Workshop.",
    subtasks: ["Nêu chính xác nền tảng chuyên môn (KPMG, FPT)", "Không ngụ ý bảo chứng từ nơi làm việc cũ", "Xác định phong cách quay thực chiến, dễ hiểu"],
    evidence: "", notes: "Ưu tiên người thật giảng dạy trên video."
  },

  {
    id: "T04", day: 2, pillar: "production", priority: "P0", minutes: 45, status: "todo", deliverable: "elearning",
    title: "Đối chiếu tài nguyên với Syllabus chính thức ACCA P2 SBR",
    dod: "Bản Syllabus Map v1 ánh xạ rõ các module để cấu trúc trên E-learning.",
    subtasks: ["Xác nhận phiên bản syllabus hiện hành", "Chia module rõ ràng từ nền tảng tới luyện đề", "Đánh dấu thứ tự sản xuất cuốn chiếu"],
    evidence: "", notes: ""
  },
  {
    id: "T05", day: 2, pillar: "sales", priority: "P0", minutes: 40, status: "todo", deliverable: "landing_page",
    title: "Soạn Offer Brief 1 trang (lời chào hàng cốt lõi cho Landing Page & Workshop)",
    dod: "1 trang giải thích trong 60s: đối tượng, vấn đề, lời hứa, lộ trình, hỗ trợ, giá 4.000.000 ₫ & CTA.",
    subtasks: ["Ghi rõ ai phù hợp và ai KHÔNG phù hợp", "Tránh cam kết đỗ hoặc điểm số không có căn cứ", "Khớp thông tin giữa Offer Brief, LP và Workshop"],
    evidence: "", notes: ""
  },
  {
    id: "T06", day: 2, pillar: "platform", priority: "P0", minutes: 45, status: "todo", deliverable: "elearning",
    title: "Chốt stack kỹ thuật cho Landing Page & nền tảng E-learning MVP",
    dod: "Quyết định rõ công cụ làm LP, trang đăng ký Workshop, cổng form và nền tảng E-learning tối giản.",
    subtasks: ["Chốt 7 tính năng must-have của E-learning MVP", "Loại bỏ tính năng thừa (gamification, tự chấm, chứng chỉ phức tạp)", "Đảm bảo chi phí hợp lý và triển khai xong trong Tuần 2–3"],
    evidence: "", notes: "Mục tiêu: ship chạy thật trong 30 ngày, không sa đà code hệ thống quá nặng."
  },

  {
    id: "T07", day: 3, pillar: "production", priority: "P0", minutes: 45, status: "todo", deliverable: "workshop",
    title: "Chốt chủ đề & mục tiêu Workshop SBR thực chiến (60–90 phút)",
    dod: "Tên Workshop hấp dẫn, 1 nỗi đau trọng tâm, kết quả học viên mang về & lý do nên tham gia live.",
    subtasks: ["Chọn chủ đề khó hay gặp (VD: IFRS 10 / BCTC hợp nhất / Kỹ thuật trả lời SBR)", "Viết 3 gạch đầu dòng giá trị nhận được ngay trong buổi", "Định rõ cầu nối tự nhiên sang khóa Founding Cohort"],
    evidence: "", notes: "Workshop phải phục vụ chuyển đổi và kiểm chứng thật, không làm cho vui."
  },
  {
    id: "T08", day: 3, pillar: "marketing", priority: "P0", minutes: 35, status: "todo", deliverable: "video_marketing",
    title: "Lên danh sách 16 kịch bản Video Marketing (chuyên môn + mời Workshop + chuyển đổi)",
    dod: "Content Bank rõ ràng gồm: 10 video giá trị SBR, 3 video mời Workshop, 3 video FAQ/chuyển đổi.",
    subtasks: ["Gắn hook 3 giây đầu chạm đúng lỗi sai thí sinh", "Mỗi video chỉ giải quyết đúng 1 ý chính", "Gắn 1 CTA rõ theo giai đoạn (Nhận Demo / Đăng ký Workshop / LP)"],
    evidence: "", notes: ""
  },
  {
    id: "T09", day: 3, pillar: "sales", priority: "P0", minutes: 40, status: "todo", deliverable: "",
    title: "Lập danh sách 30–50 học viên tiềm năng & bắt đầu phỏng vấn nhu cầu",
    dod: "Danh sách prospect từ nguồn hợp pháp + thực hiện 3–5 cuộc trò chuyện đầu tiên.",
    subtasks: ["Hỏi về hành vi ôn thi và chi trả thực tế trước đây", "Tìm hiểu chủ đề nào họ muốn học nhất trong Workshop", "Ghi nhận nguyên văn lời khách nói vào Objection Log"],
    evidence: "", notes: ""
  },

  {
    id: "T10", day: 4, pillar: "platform", priority: "P0", minutes: 45, status: "todo", deliverable: "landing_page",
    title: "Phác thảo wireframe Landing Page 12 phần & luồng đăng ký Workshop",
    dod: "Khung bố cục rõ ràng ưu tiên mobile: Hero → Vấn đề → Giải pháp → Lộ trình → Demo → Workshop/CTA → FAQ.",
    subtasks: ["Tách rõ CTA chính (Đăng ký tư vấn/Cohort) và CTA phụ (Giữ chỗ Workshop)", "Thiết kế hành trình điền form dưới 30 giây", "Đảm bảo thông điệp Above-the-fold đọc hiểu ngay trong 5 giây"],
    evidence: "", notes: ""
  },
  {
    id: "T11", day: 4, pillar: "production", priority: "P0", minutes: 45, status: "todo", deliverable: "workshop",
    title: "Thiết kế cấu trúc bài giảng Workshop 5 phần (60–90 phút)",
    dod: "Khung thời lượng chi tiết: Mở đầu (10p) → Giảng core (30p) → Chữa ví dụ (15p) → Q&A (15p) → Offer Cohort (10p).",
    subtasks: ["Chuẩn bị 1 ví dụ đề thi sát thực tế", "Định nghĩa điểm dừng tương tác để giữ chân người xem live", "Soạn checklist tài liệu tặng kèm sau buổi"],
    evidence: "", notes: ""
  },
  {
    id: "T12", day: 4, pillar: "marketing", priority: "P1", minutes: 35, status: "todo", deliverable: "video_marketing",
    title: "Chuẩn hóa template dựng Video Marketing trên CapCut",
    dod: "Preset 9:16 dùng lại được: intro, phụ đề rõ trên mobile, màu FinanceGM & khung outro CTA.",
    subtasks: ["Chọn font tiếng Việt sắc nét không lỗi dấu", "Tối ưu tốc độ dựng dưới 20 phút/video", "Tạo mẫu ảnh bìa (thumbnail) đồng bộ"],
    evidence: "", notes: ""
  },

  {
    id: "T13", day: 5, pillar: "production", priority: "P0", minutes: 50, status: "todo", deliverable: "elearning",
    title: "Thiết kế slide mẫu & 1 bài tập dạng đề thi thật kèm lời giải",
    dod: "Sample slide deck v1 + bài tập giải mẫu chỉ rõ cách ăn điểm professional marks.",
    subtasks: ["Dùng làm tài sản cho cả Demo Lesson và Preview trên E-learning", "Trình bày theo luồng Vấn đề → Chuẩn mực → Ứng dụng", "Kiểm tra chéo độ chính xác chuẩn mực IFRS"],
    evidence: "", notes: ""
  },
  {
    id: "T14", day: 5, pillar: "marketing", priority: "P0", minutes: 45, status: "todo", deliverable: "video_marketing",
    title: "Quay batch 3 Video Marketing đầu tiên (đợt 1)",
    dod: "3 video thô âm thanh rõ, ánh sáng tốt sẵn sàng hậu kỳ.",
    subtasks: ["Video 1: Vì sao SBR không phải môn học thuộc", "Video 2: 3 lỗi hay mất điểm trong câu hỏi tình huống", "Video 3: Mẹo cấu trúc câu trả lời chuẩn IFRS"],
    evidence: "", notes: ""
  },
  {
    id: "T15", day: 5, pillar: "sales", priority: "P0", minutes: 40, status: "todo", deliverable: "workshop",
    title: "Thiết lập điều khoản Pre-sale minh bạch & bộ FAQ 8+ objection",
    dod: "Chính sách hoàn/chuyển phí khi chưa đủ 10 học viên + FAQ giá, thời gian, lịch ra bài cuốn chiếu.",
    subtasks: ["Chốt ngày quyết định mở lớp và ngưỡng 10 học viên trả phí", "Quy tắc: không tạo khan hiếm giả", "Ghi rõ các câu hỏi hay gặp để giải đáp trong Workshop"],
    evidence: "", notes: ""
  },

  {
    id: "T16", day: 6, pillar: "platform", priority: "P0", minutes: 50, status: "todo", deliverable: "landing_page",
    title: "Viết copy hoàn chỉnh cho Landing Page khóa học (v1)",
    dod: "Bản copy 12 phần sắc bén, dựa trên ngôn ngữ thật của khách hàng ở Tuần 1.",
    subtasks: ["Làm nổi bật lợi ích thực tiễn, Demo Lesson & lịch trình rõ ràng", "Công khai phạm vi bao gồm / không bao gồm", "Thêm thông tin buổi Workshop sắp diễn ra"],
    evidence: "", notes: ""
  },
  {
    id: "T17", day: 6, pillar: "sales", priority: "P0", minutes: 35, status: "todo", deliverable: "",
    title: "Thiết lập Lead Tracker & quy trình phân loại khách (phễu 6 bước)",
    dod: "CRM sẵn sàng theo dõi: Mới → Đã liên hệ → Tiềm năng → Đăng ký Workshop → Tư vấn 1:1 → Đã đóng tiền.",
    subtasks: ["Tạo rõ trường nguồn Lead (Video / Ads / Group / Referral / Workshop)", "Bắt đầu nhập các prospect thật từ Tuần 1", "Có thể quản lý trực tiếp trong tab Khách hàng"],
    evidence: "", notes: ""
  },
  {
    id: "T18", day: 6, pillar: "marketing", priority: "P1", minutes: 35, status: "todo", deliverable: "video_marketing",
    title: "Dựng & đăng Video Marketing số 1 và số 2 lên TikTok/Reels/Shorts",
    dod: "2 video hoàn chỉnh đã xuất bản kèm caption phù hợp từng nền tảng.",
    subtasks: ["Kiểm tra phụ đề không bị che bởi nút like/share", "Ghim bình luận mời nhận bài mẫu / chờ link Workshop", "Ghi nhận phản hồi ban đầu"],
    evidence: "", notes: ""
  },

  {
    id: "T19", day: 7, pillar: "production", priority: "P0", minutes: 55, status: "todo", deliverable: "elearning",
    title: "Quay bài học mẫu (Demo Lesson) 10–15 phút hoàn chỉnh",
    dod: "1 video Demo sắc nét chứng minh năng lực giảng dạy để nhúng lên Landing Page & E-learning.",
    subtasks: ["Quay từ bộ slide & bài tập mẫu ngày 5", "Cắt gọn phần thừa, kiểm tra âm thanh kỹ", "Chuẩn bị sẵn link xem trước gửi cho lead"],
    evidence: "", notes: "Output mấu chốt để khách hàng tin tưởng trước khi xuống tiền."
  },
  {
    id: "T20", day: 7, pillar: "sales", priority: "P0", minutes: 35, status: "todo", deliverable: "",
    title: "Tổng kết Tuần 1: hoàn tất 8–10 cuộc trò chuyện khách hàng thật",
    dod: "Tóm tắt top 3 vấn đề thật, top 3 objection & chốt nội dung Workshop theo đúng nhu cầu.",
    subtasks: ["Xác nhận lại thông điệp chính của Landing Page", "Mời nhóm prospect đầu tiên giữ chỗ Workshop sắp mở", "Cập nhật KPI Tuần 1"],
    evidence: "", notes: ""
  },
  {
    id: "T21", day: 7, pillar: "marketing", priority: "P1", minutes: 30, status: "todo", deliverable: "video_marketing",
    title: "Đăng 1 bài chuyên môn sâu trên Facebook/LinkedIn + gắn lịch Tuần 2",
    dod: "1 bài phân tích BCTC/IFRS giá trị thật + kế hoạch đăng 4–5 Video Marketing Tuần 2.",
    subtasks: ["Ẩn toàn bộ thông tin bảo mật công việc", "Hé lộ sớm chủ đề Workshop sẽ tổ chức ở Tuần 3", "Kêu gọi người quan tâm để lại bình luận"],
    evidence: "", notes: ""
  },

  // ===================== TUẦN 2 (NGÀY 8–14): DELIVER LANDING PAGE & DỰNG WORKSHOP =====================
  {
    id: "T22", day: 8, pillar: "platform", priority: "P0", minutes: 60, status: "todo", deliverable: "landing_page",
    title: "Xây dựng giao diện Landing Page khóa học FinanceGM (Desktop & Mobile)",
    dod: "Trang Landing Page hoàn thiện bố cục 12 mục, nhúng Demo Lesson & lịch trình rõ ràng.",
    subtasks: ["Ưu tiên tốc độ tải nhanh và chữ tiếng Việt dễ đọc", "Gắn đúng bảng giá 4.000.000 ₫ & chính sách hoàn/chuyển phí", "Nút liên hệ trực tiếp Zalo/Messenger hoạt động"],
    evidence: "", notes: ""
  },
  {
    id: "T23", day: 8, pillar: "production", priority: "P0", minutes: 55, status: "todo", deliverable: "workshop",
    title: "Thiết kế bộ Slide Workshop 60–90 phút (bản nháp v1)",
    dod: "Full deck Workshop trực quan gồm phần dạy core, case study & slide giới thiệu khóa học.",
    subtasks: ["Giữ chữ gọn, nhiều sơ đồ & ví dụ dễ theo dõi qua Zoom/Meet", "Thêm slide tóm tắt lộ trình Founding Cohort minh bạch", "Đính kèm mã QR / link đăng ký cuối buổi"],
    evidence: "", notes: ""
  },
  {
    id: "T24", day: 8, pillar: "marketing", priority: "P1", minutes: 35, status: "todo", deliverable: "video_marketing",
    title: "Viết kịch bản 3 Video Marketing mời đăng ký Workshop",
    dod: "3 kịch bản khác góc nhìn: Nỗi đau kỹ thuật, Ví dụ thực chiến, Câu hỏi Q&A nóng.",
    subtasks: ["Nêu rõ ngày giờ tổ chức, thời lượng và lợi ích cụ thể", "Chèn CTA trực tiếp tới trang đăng ký Workshop", "Chuẩn bị quay ở Ngày 9"],
    evidence: "", notes: ""
  },

  {
    id: "T25", day: 9, pillar: "platform", priority: "P0", minutes: 50, status: "todo", deliverable: "workshop",
    title: "Dựng trang / form đăng ký Workshop & thông báo xác nhận tự động",
    dod: "Form thu Tên, Liên hệ, Kỳ thi & Câu hỏi khó nhất; tự động gửi xác nhận giữ chỗ.",
    subtasks: ["Lưu riêng nguồn đăng ký để đo hiệu quả Video Marketing vs Ads", "Gắn link phòng học dự kiến / nhóm Zalo nhắc lịch", "Gửi thử 1 đăng ký test để xác nhận luồng chạy mượt"],
    evidence: "", notes: ""
  },
  {
    id: "T26", day: 9, pillar: "marketing", priority: "P0", minutes: 45, status: "todo", deliverable: "video_marketing",
    title: "Quay batch 3 Video Marketing mời Workshop + Video giới thiệu khóa học",
    dod: "3 video thô sắc nét + 1 video tổng quan khóa học (60–90s) để nhúng/quảng bá.",
    subtasks: ["Tối ưu 3 giây đầu nói thẳng vấn đề thí sinh đang bí", "Nêu rõ số lượng chỗ live phù hợp để hỗ trợ Q&A tốt", "Đánh dấu video mạnh nhất để test quảng cáo"],
    evidence: "", notes: ""
  },
  {
    id: "T27", day: 9, pillar: "production", priority: "P1", minutes: 40, status: "todo", deliverable: "elearning",
    title: "Đóng gói tài liệu xem trước (Prospect Preview Pack) & handout Workshop",
    dod: "1 bộ PDF/link gồm syllabus, slide mẫu, bài tập giải sẵn & handout tóm tắt Workshop.",
    subtasks: ["Đặt tên khoa học, dễ mở trên điện thoại", "Đính kèm lời mời tham gia nhóm hỗ trợ trước Workshop", "Kiểm tra quyền chia sẻ ở chế độ ẩn danh"],
    evidence: "", notes: ""
  },

  {
    id: "T28", day: 10, pillar: "platform", priority: "P0", minutes: 45, status: "todo", deliverable: "landing_page",
    title: "Gắn form thu Lead, tracking UTM & thống kê chuyển đổi trên Landing Page",
    dod: "Theo dõi chính xác lead đến từ kênh nào (TikTok / Reels / FB / Group / Ads).",
    subtasks: ["Tạo link UTM riêng cho từng kênh & video quảng cáo", "Kiểm tra notification đổ về email/sheet/Zalo khi có lead", "Đồng bộ cách đo sang tab KPI"],
    evidence: "", notes: ""
  },
  {
    id: "T29", day: 10, pillar: "production", priority: "P0", minutes: 50, status: "todo", deliverable: "workshop",
    title: "Hoàn thiện bộ Slide Workshop v2 & kịch bản dẫn dắt + chuyển tiếp Offer",
    dod: "Slide bản final + ghi chú lời dẫn mượt mà từ dạy giá trị sang giới thiệu khóa học.",
    subtasks: ["Soạn sẵn 5 câu hỏi khởi động tương tác trong Zoom/Meet", "Viết rõ cách trình bày giá, chính sách hoàn/chuyển & deadline thật", "Chuẩn bị sẵn câu trả lời cho các objection khó"],
    evidence: "", notes: ""
  },
  {
    id: "T30", day: 10, pillar: "marketing", priority: "P1", minutes: 35, status: "todo", deliverable: "video_marketing",
    title: "Dựng & lên lịch đăng Video Marketing số 3, 4 và video mời Workshop số 1",
    dod: "3 video hoàn chỉnh được biên tập và lên lịch xuất bản đa kênh.",
    subtasks: ["Chèn callout ngày giờ Workshop rõ ràng trên màn hình", "Gắn link UTM trang đăng ký vào bio/bình luận ghim", "Kiểm tra hiển thị trên iPhone & Android"],
    evidence: "", notes: ""
  },

  {
    id: "T31", day: 11, pillar: "platform", priority: "P0", minutes: 45, status: "todo", deliverable: "landing_page",
    title: "QA & chính thức PUBLISH Landing Page + trang đăng ký Workshop (LIVE)",
    dod: "Đánh dấu hoàn thành Output Landing Page: test 100% link, form, giá, điều khoản trên mobile & desktop.",
    subtasks: ["Test điền form thật từ điện thoại bằng 4G", "Kiểm tra tốc độ tải & hình ảnh sắc nét", "Rà soát chính tả và thương hiệu FinanceGM đồng nhất"],
    evidence: "", notes: "Mốc DELIVER #1: Landing Page & form Workshop hoạt động thực tế."
  },
  {
    id: "T32", day: 11, pillar: "sales", priority: "P0", minutes: 40, status: "todo", deliverable: "workshop",
    title: "Soạn kịch bản tư vấn 1:1 & chuỗi tin nhắn nhắc lịch Workshop (3 chạm)",
    dod: "Sales script 9 bước + mẫu nhắc lịch trước 24h, 2h và ngay khi mở phòng.",
    subtasks: ["Tin nhắn xác nhận kèm câu hỏi ngắn để hiểu trình độ người đăng ký", "Lịch sự, không spam, rõ giá trị buổi học", "Chuẩn bị sẵn mẫu tin nhắn gửi link thanh toán minh bạch"],
    evidence: "", notes: ""
  },
  {
    id: "T33", day: 11, pillar: "marketing", priority: "P1", minutes: 30, status: "todo", deliverable: "video_marketing",
    title: "Đăng bài viết chuyên môn sâu kèm lời mời đăng ký Workshop",
    dod: "1 bài phân tích kỹ thuật trên Facebook/LinkedIn dẫn link UTM tới trang Workshop.",
    subtasks: ["Chia sẻ 1 insight thực tế giải quyết đúng vấn đề Workshop", "Đăng trong khung giờ đối tượng online nhiều", "Trả lời mọi bình luận trong 12 giờ"],
    evidence: "", notes: ""
  },

  {
    id: "T34", day: 12, pillar: "production", priority: "P1", minutes: 45, status: "todo", deliverable: "elearning",
    title: "Soạn Teaching Notes & bộ bài tập nháp cho Module 1",
    dod: "Khung nội dung chi tiết + bài tập minh họa cho Module 1 sẵn sàng đưa lên E-learning.",
    subtasks: ["Bám sát syllabus đã đóng băng", "Thiết kế bài tập vừa sức cho người đi làm", "Ghi rõ thời gian học dự kiến mỗi tuần"],
    evidence: "", notes: ""
  },
  {
    id: "T35", day: 12, pillar: "sales", priority: "P0", minutes: 45, status: "todo", deliverable: "workshop",
    title: "Gửi lời mời Workshop cá nhân hóa cho nhóm warm leads & 10 cộng đồng",
    dod: "Mời trực tiếp toàn bộ danh sách Tuần 1 + 10 lượt chia sẻ đúng nội quy group.",
    subtasks: ["Không spam link khô khan; tóm tắt giá trị học được trong 3 dòng", "Ghi log số người đăng ký về theo từng nguồn", "Mở slot đăng ký sớm cho người muốn trao đổi 1:1 ngay"],
    evidence: "", notes: ""
  },
  {
    id: "T36", day: 12, pillar: "marketing", priority: "P0", minutes: 40, status: "todo", deliverable: "video_marketing",
    title: "Khởi chạy test Ads ngân sách nhỏ kéo đăng ký Workshop & Landing Page",
    dod: "Thử nghiệm 2–3 Video Marketing mạnh nhất với ngân sách an toàn kèm log chi phí/lead (CPL).",
    subtasks: ["Chỉ test 1–2 tệp đối tượng rõ ràng", "Theo dõi chi phí trên mỗi lượt đăng ký Workshop chất lượng", "Dừng ngay creative kéo click rẻ nhưng sai tệp"],
    evidence: "", notes: "Không tăng ngân sách khi chưa có dữ liệu chuyển đổi thực."
  },

  {
    id: "T37", day: 13, pillar: "production", priority: "P0", minutes: 45, status: "todo", deliverable: "workshop",
    title: "Diễn tập (Dry-run) kỹ thuật Workshop 60–90 phút",
    dod: "Chạy thử Zoom/Meet, âm thanh, chia sẻ màn hình, ghi hình, link handout & poll tương tác.",
    subtasks: ["Kiểm tra chuyển cảnh giữa slide lý thuyết và chữa bài tập", "Tập dượt phần chuyển sang Offer khóa học tự nhiên trong 8 phút", "Chuẩn bị phương án mạng dự phòng (hotspot 4G)"],
    evidence: "", notes: ""
  },
  {
    id: "T38", day: 13, pillar: "sales", priority: "P0", minutes: 40, status: "todo", deliverable: "",
    title: "Soft-launch Pre-sale cho nhóm ấm & phản hồi toàn bộ lead từ Landing Page",
    dod: "Tư vấn kịp thời mọi lead đã điền form + ghi lại lý do người chưa đăng ký.",
    subtasks: ["Gửi Demo Lesson & bảng phạm vi khóa học minh bạch", "Đề xuất đặt lịch trao đổi ngắn 15 phút", "Ghi nhận những khách chốt sớm (nếu có)"],
    evidence: "", notes: ""
  },
  {
    id: "T39", day: 13, pillar: "marketing", priority: "P1", minutes: 35, status: "todo", deliverable: "video_marketing",
    title: "Đăng Video Marketing mời Workshop đợt cuối (nhắc lịch sắp diễn ra)",
    dod: "2 video ngắn đếm ngược trung thực + bài nhắc trên story/trang cá nhân.",
    subtasks: ["Trích nhanh 1 slide hay nhất của buổi Workshop làm hook", "Dẫn thẳng link đăng ký trên bio/comment", "Kiểm tra số lượng người đăng ký lũy kế"],
    evidence: "", notes: ""
  },

  {
    id: "T40", day: 14, pillar: "platform", priority: "P0", minutes: 55, status: "todo", deliverable: "elearning",
    title: "Khởi tạo không gian Nền tảng E-learning MVP (tài khoản & cấu trúc khóa)",
    dod: "Cấu trúc Khóa học → Module → Bài học hoạt động, hỗ trợ đăng nhập & thêm/xóa học viên.",
    subtasks: ["Tạo khung Module 0 (Orientation & Demo), Module 1, Module 2+", "Thiết lập giao diện sạch trên mobile & desktop", "Soạn trang hướng dẫn đăng nhập & hỏi bài 1 trang"],
    evidence: "", notes: "Bắt đầu dựng ngay từ cuối Tuần 2 để kịp bàn giao ở Tuần 3."
  },
  {
    id: "T41", day: 14, pillar: "sales", priority: "P0", minutes: 40, status: "todo", deliverable: "workshop",
    title: "Chốt danh sách người đăng ký Workshop & gửi nhắc lịch trước 24h",
    dod: "100% người đăng ký nhận được hướng dẫn vào phòng và câu hỏi chuẩn bị trước buổi học.",
    subtasks: ["Gửi qua đúng kênh khách đăng ký (Zalo/Email/Messenger)", "Nhờ người học gửi trước 1 thắc mắc lớn nhất về SBR", "Cập nhật số liệu Tuần 2 vào KPI Tracker"],
    evidence: "", notes: ""
  },
  {
    id: "T42", day: 14, pillar: "marketing", priority: "P1", minutes: 30, status: "todo", deliverable: "video_marketing",
    title: "Rà soát hiệu quả quảng cáo & Video Marketing Tuần 2",
    dod: "Xác định rõ video/kênh nào kéo nhiều đăng ký Workshop chất lượng nhất để nhân bản.",
    subtasks: ["Tắt các mẫu quảng cáo CPL cao hoặc sai đối tượng", "Ghi chú từ khóa/câu mở bài thu hút tương tác cao", "Chuẩn bị kế hoạch cắt video highlight sau Workshop"],
    evidence: "", notes: ""
  },

  // ===================== TUẦN 3 (NGÀY 15–21): CHẠY WORKSHOP & DELIVER E-LEARNING MVP =====================
  {
    id: "T43", day: 15, pillar: "production", priority: "P0", minutes: 90, status: "todo", deliverable: "workshop",
    title: "TỔ CHỨC WORKSHOP LIVE (60–90 phút) & ghi hình đầy đủ",
    dod: "Hoàn thành buổi dạy live chất lượng, tương tác Q&A thật, trình bày rõ Offer & lưu bản ghi hình.",
    subtasks: ["Gửi nhắc lịch trước 2 giờ và khi mở phòng", "Ghi chú toàn bộ câu hỏi của người tham dự làm dữ liệu sales", "Mở link đăng ký Founding Cohort / đặt lịch tư vấn 1:1 cuối buổi"],
    evidence: "", notes: "Mốc DELIVER #2: Hoàn thành Workshop Live & thu về bản ghi hình giá trị."
  },
  {
    id: "T44", day: 15, pillar: "sales", priority: "P0", minutes: 45, status: "todo", deliverable: "workshop",
    title: "Gửi tài liệu cảm ơn & bắt đầu follow-up nóng ngay sau Workshop",
    dod: "Gửi handout + link xem lại (nếu có) + mời trao đổi 1:1 tới toàn bộ attendee & no-show.",
    subtasks: ["Phân nhóm: người ở lại đến cuối / người hỏi nhiều / người vắng mặt", "Đặt câu hỏi mở: 'Phần nào bạn thấy áp dụng được ngay?'", "Cập nhật trạng thái từng người trên Lead Tracker"],
    evidence: "", notes: "24–48 giờ sau Workshop là thời điểm chuyển đổi cao nhất."
  },
  {
    id: "T45", day: 15, pillar: "marketing", priority: "P1", minutes: 30, status: "todo", deliverable: "video_marketing",
    title: "Đăng bài recap trung thực sau Workshop + cảm ơn người tham dự",
    dod: "1 bài tổng hợp 3 bài học giá trị nhất từ buổi live (không bịa số người tham dự).",
    subtasks: ["Chụp 1–2 ảnh slide/không khí (che thông tin riêng tư học viên)", "Đính kèm lời mời nhận bản ghi hoặc tư vấn cohort", "Gắn link UTM về Landing Page"],
    evidence: "", notes: ""
  },

  {
    id: "T46", day: 16, pillar: "sales", priority: "P0", minutes: 55, status: "todo", deliverable: "workshop",
    title: "Thực hiện tư vấn 1:1 với nhóm quan tâm cao từ Workshop",
    dod: "Chốt các buổi gọi/nhắn 15–20p, giải đáp rào cản và mời thanh toán/đặt cọc minh bạch.",
    subtasks: ["Ghi nhận toàn bộ phản hồi giá & lịch học vào Objection Log", "Không tự ý giảm giá trước khi hiểu rõ nguyên nhân do dự", "Ghi nhận chính xác các thanh toán xác nhận vào KPI"],
    evidence: "", notes: ""
  },
  {
    id: "T47", day: 16, pillar: "marketing", priority: "P0", minutes: 45, status: "todo", deliverable: "video_marketing",
    title: "Cắt bản ghi Workshop thành 3–4 Video Marketing highlight ngắn",
    dod: "3–4 clip dọc 9:16 mang tính chứng thực cao (giảng bài thật, trả lời câu hỏi thật).",
    subtasks: ["Chọn đoạn giải thích sắc nét nhất dài 45–75 giây", "Chèn phụ đề dễ đọc & CTA dẫn về Landing Page / Demo", "Lên lịch phát sóng xuyên suốt Tuần 3"],
    evidence: "", notes: "Tài sản video thật có độ tin cậy vượt trội so với clip nói kịch bản."
  },
  {
    id: "T48", day: 16, pillar: "platform", priority: "P0", minutes: 50, status: "todo", deliverable: "elearning",
    title: "Đưa Video Demo, bản ghi Workshop & tài liệu PDF lên E-learning MVP",
    dod: "Học viên vào xem video mượt trên điện thoại, tải được slide/bài tập & theo dõi tiến độ cơ bản.",
    subtasks: ["Kiểm tra tốc độ phát video trên cả Wi-Fi và 4G", "Gắn mục 'Kênh Q&A & Hỗ trợ' ngay trong giao diện bài học", "Kiểm tra phân quyền đúng để người ngoài không truy cập trái phép"],
    evidence: "", notes: ""
  },

  {
    id: "T49", day: 17, pillar: "production", priority: "P0", minutes: 50, status: "todo", deliverable: "elearning",
    title: "Hoàn thiện bộ slide giảng dạy chuẩn lớp học cho Module 1",
    dod: "Module 1 slides v1 đồng bộ teaching notes, rõ ràng, sẵn sàng quay bài chính thức.",
    subtasks: ["Bổ sung ví dụ giải đáp những chỗ người tham dự Workshop còn vướng", "Rà soát lỗi chính tả và công thức", "Xuất bản PDF đẹp đưa lên E-learning"],
    evidence: "", notes: ""
  },
  {
    id: "T50", day: 17, pillar: "platform", priority: "P0", minutes: 45, status: "todo", deliverable: "landing_page",
    title: "Tối ưu Landing Page dựa trên câu hỏi & objection từ Workshop",
    dod: "Cập nhật headline, FAQ, nhúng thêm trích đoạn Workshop thật & kiểm thử lại form.",
    subtasks: ["Đưa top 3 câu hỏi khách hay hỏi nhất lên ngay FAQ Landing Page", "Cập nhật CTA từ 'Đăng ký Workshop' sang 'Đăng ký Cohort 1 / Tư vấn'", "Test lại luồng điền form và UTM"],
    evidence: "", notes: ""
  },
  {
    id: "T51", day: 17, pillar: "marketing", priority: "P1", minutes: 35, status: "todo", deliverable: "video_marketing",
    title: "Đăng 2 Video Marketing highlight đầu tiên từ Workshop",
    dod: "2 video xuất bản đồng bộ TikTok / Reels / Shorts kèm CTA tư vấn khóa học.",
    subtasks: ["Gắn bình luận ghim link Landing Page", "Phản hồi nhanh các comment hỏi về lộ trình", "Theo dõi lượng inbox chất lượng sinh ra"],
    evidence: "", notes: ""
  },

  {
    id: "T52", day: 18, pillar: "platform", priority: "P0", minutes: 50, status: "todo", deliverable: "elearning",
    title: "QA hành trình học viên 7 bước đầu-cuối (End-to-End) trên E-learning MVP",
    dod: "Tài khoản test vượt qua đủ 7 bước: nhận quyền → đăng nhập → chọn module → xem video → tải PDF → hiểu bài tiếp → hỏi hỗ trợ.",
    subtasks: ["Test trên cả điện thoại và laptop", "Sửa dứt điểm các lỗi link hỏng hoặc khó bấm", "Đánh dấu hoàn thành Output E-learning MVP"],
    evidence: "", notes: "Mốc DELIVER #3: Nền tảng E-learning MVP sẵn sàng đón học viên thật."
  },
  {
    id: "T53", day: 18, pillar: "production", priority: "P0", minutes: 45, status: "todo", deliverable: "elearning",
    title: "Hoàn thiện bộ bài tập + đáp án giải chi tiết Module 1",
    dod: "Module 1 exercise pack PDF hoàn chỉnh đã upload lên E-learning MVP.",
    subtasks: ["Tách file đề bài và đáp án rõ ràng", "Kèm checklist tự chấm theo chuẩn chấm ACCA SBR", "Đảm bảo không quá tải cho người vừa đi làm vừa học"],
    evidence: "", notes: ""
  },
  {
    id: "T54", day: 18, pillar: "sales", priority: "P0", minutes: 45, status: "todo", deliverable: "",
    title: "Follow-up đợt 2 toàn bộ lead no-show & lead đang cân nhắc",
    dod: "Chạm lại từng người với nội dung phù hợp rào cản và mời xem trích đoạn Workshop.",
    subtasks: ["Không chèo kéo; tôn trọng quyết định nếu chưa phù hợp kỳ thi", "Cập nhật chính xác trạng thái và lý do do dự", "Nhắm mốc tối thiểu 5 học viên trả phí cuối Tuần 3"],
    evidence: "", notes: ""
  },

  {
    id: "T55", day: 19, pillar: "marketing", priority: "P0", minutes: 40, status: "todo", deliverable: "video_marketing",
    title: "Quay batch 3 Video Marketing giải đáp trực tiếp Objection bán hàng",
    dod: "3 video thô bám sát rào cản thật: Thời gian học, Trình độ đầu vào, Học phí & giá trị thực.",
    subtasks: ["Trình bày thẳng thắn, thực tế", "Dùng định dạng hỏi-đáp ngắn 45–60s", "Chuẩn bị phát sóng chặng nước rút Tuần 4"],
    evidence: "", notes: ""
  },
  {
    id: "T56", day: 19, pillar: "production", priority: "P0", minutes: 55, status: "todo", deliverable: "elearning",
    title: "Quay hoàn chỉnh bài giảng chính thức đầu tiên của Module 1",
    dod: "Video Module 1 Lesson 1 dựng xong và tải lên E-learning MVP.",
    subtasks: ["Kiểm tra âm thanh, slide sắc nét và nhịp giảng", "Ghi rõ thời lượng & bài tập liên quan dưới video", "Đảm bảo sẵn sàng cho học viên đã đóng tiền vào học sớm"],
    evidence: "", notes: ""
  },
  {
    id: "T57", day: 19, pillar: "platform", priority: "P1", minutes: 35, status: "todo", deliverable: "elearning",
    title: "Hoàn thiện quy trình hỗ trợ học viên & mẫu email/tin nhắn Onboarding",
    dod: "Tài liệu chào mừng 1 trang + mẫu cấp tài khoản E-learning dưới 5 phút/học viên.",
    subtasks: ["Ghi rõ kênh hỏi bài, giờ phản hồi & kỳ vọng học tập", "Chuẩn bị quy trình sao lưu danh sách học viên", "Kiểm thử gửi thử tới 1 email test"],
    evidence: "", notes: ""
  },

  {
    id: "T58", day: 20, pillar: "marketing", priority: "P1", minutes: 40, status: "todo", deliverable: "video_marketing",
    title: "Dựng & đăng Video Marketing highlight số 3–4 + tối ưu Ads chuyển đổi",
    dod: "Loạt video mới lên sóng; chuyển ngân sách test nhỏ sang creative tốt nhất về Landing Page.",
    subtasks: ["Chỉ giữ mẫu quảng cáo mang lại Qualified Lead / inbox thật", "Ghi nhật ký tổng chi phí Ads & CPL thực tế", "Cập nhật số video đã đăng lên KPI (hướng mốc 12–16)"],
    evidence: "", notes: ""
  },
  {
    id: "T59", day: 20, pillar: "production", priority: "P1", minutes: 40, status: "todo", deliverable: "",
    title: "Soạn đề cương Orientation & lộ trình tự học 2 tuần đầu tiên",
    dod: "Bản hướng dẫn nhập môn rõ ràng giúp học viên biết học gì từng buổi.",
    subtasks: ["Cân đối thời gian cho học viên đi làm full-time", "Hướng dẫn cách nộp bài tập & đặt câu hỏi hiệu quả", "Đưa lên mục Module 0 của E-learning MVP"],
    evidence: "", notes: ""
  },
  {
    id: "T60", day: 20, pillar: "sales", priority: "P0", minutes: 45, status: "todo", deliverable: "",
    title: "Đánh giá nút thắt chuyển đổi Tuần 3 (kiểm tra mốc 5 học viên trả phí)",
    dod: "Chẩn đoán 8 câu hỏi nếu dưới 5 học viên + chốt 1–2 cải tiến quan trọng cho Tuần 4.",
    subtasks: ["Rà soát tệp khách, độ gấp, lời hứa, Demo, giá, follow-up, niềm tin & thanh toán", "Cân nhắc mở thêm 1 mini Q&A / Workshop vòng 2 nếu cần", "Cập nhật KPI Tuần 3"],
    evidence: "", notes: ""
  },

  {
    id: "T61", day: 21, pillar: "marketing", priority: "P1", minutes: 35, status: "todo", deliverable: "video_marketing",
    title: "Đăng bài chuyên môn sâu trên Facebook/LinkedIn giải đáp câu hỏi IFRS nóng nhất",
    dod: "1 bài phân tích sâu kèm CTA xem Demo trên Landing Page / đặt lịch tư vấn.",
    subtasks: ["Tổng hợp từ chính câu hỏi trong Workshop & bình luận", "Lồng ghép tinh tế trải nghiệm thực tế", "Đánh dấu hoàn tất mục tiêu Video Marketing Tuần 3"],
    evidence: "", notes: "Mốc DELIVER #4: Chuỗi Video Marketing vận hành đều đặn & có dữ liệu thật."
  },
  {
    id: "T62", day: 21, pillar: "production", priority: "P1", minutes: 35, status: "todo", deliverable: "elearning",
    title: "Phác thảo mục tiêu & khung bài học cho Module 2",
    dod: "Outline Module 2 sẵn sàng sản xuất cuốn chiếu sau khai giảng.",
    subtasks: ["Liên kết mạch lạc từ Module 1 sang Module 2", "Ghi chú bài tập tình huống ưu tiên", "Đưa vào backlog chu kỳ 30 ngày tiếp theo"],
    evidence: "", notes: ""
  },

  // ===================== TUẦN 4 (NGÀY 22–30): CHỐT 10 HỌC VIÊN & ONBOARDING =====================
  {
    id: "T63", day: 22, pillar: "sales", priority: "P0", minutes: 50, status: "todo", deliverable: "",
    title: "Follow-up cá nhân hóa toàn bộ warm lead giai đoạn nước rút",
    dod: "100% lead tiềm năng nhận được giải đáp sát nhu cầu + bước tiếp theo rõ ràng.",
    subtasks: ["Gửi đúng trích đoạn Workshop / Demo hợp với nỗi đau từng người", "Mời call nhanh 15 phút tháo gỡ băn khoăn cuối", "Cập nhật trạng thái rõ trên CRM"],
    evidence: "", notes: ""
  },
  {
    id: "T64", day: 22, pillar: "production", priority: "P0", minutes: 45, status: "todo", deliverable: "elearning",
    title: "Chốt trọn bộ học liệu Module 1 trên E-learning MVP",
    dod: "Video Lesson 1 + Slide + Notes + Bài tập + Đáp án đã sẵn sàng 100%.",
    subtasks: ["Kiểm tra lại từng link tải xuống", "Chỉnh lại mô tả rõ ràng thời lượng & bài tập", "Xin góp ý thử từ học viên sớm nếu có"],
    evidence: "", notes: ""
  },
  {
    id: "T65", day: 22, pillar: "marketing", priority: "P1", minutes: 30, status: "todo", deliverable: "video_marketing",
    title: "Dựng & đăng Video Marketing giải đáp Objection số 1",
    dod: "1 video trả lời thẳng rào cản mua hàng phổ biến nhất.",
    subtasks: ["Đa kênh TikTok / Reels / Shorts", "Ghim bình luận link Landing Page", "Cập nhật số liệu KPI"],
    evidence: "", notes: ""
  },

  {
    id: "T66", day: 23, pillar: "sales", priority: "P0", minutes: 45, status: "todo", deliverable: "",
    title: "Kích hoạt vòng giới thiệu (Referral) từ mạng lưới & học viên sớm",
    dod: "Nhờ các đầu mối tin cậy giới thiệu tới người đang chuẩn bị thi P2 SBR.",
    subtasks: ["Gửi tin nhắn mẫu ngắn gọn dễ chuyển tiếp kèm link LP", "Ghi rõ nguồn Referral cho lead mới", "Tôn trọng quyền riêng tư, không làm phiền"],
    evidence: "", notes: ""
  },
  {
    id: "T67", day: 23, pillar: "production", priority: "P1", minutes: 45, status: "todo", deliverable: "elearning",
    title: "Quay & biên tập thêm bài giảng Module 1 (Lesson 2) / chuẩn bị slide Module 2",
    dod: "Duy trì tiến độ sản xuất đi trước lịch học của lớp tối thiểu 1 tuần.",
    subtasks: ["Upload ngay sau khi kiểm tra chất lượng", "Lưu file gốc khoa học theo version", "Ghi nhận thời gian sản xuất thực tế/bài học"],
    evidence: "", notes: ""
  },
  {
    id: "T68", day: 23, pillar: "marketing", priority: "P1", minutes: 30, status: "todo", deliverable: "video_marketing",
    title: "Đăng Video Marketing giới thiệu chi tiết lộ trình Cohort 1 & đối tượng phù hợp",
    dod: "1 video chuyển đổi trực tiếp nói rõ ai nên và không nên tham gia.",
    subtasks: ["Tăng uy tín bằng sự trung thực về khối lượng tự học", "Nêu rõ ngày quyết định mở lớp thật", "Dẫn link Landing Page"],
    evidence: "", notes: ""
  },

  {
    id: "T69", day: 24, pillar: "sales", priority: "P0", minutes: 45, status: "todo", deliverable: "landing_page",
    title: "Thông báo nhắc deadline đăng ký trung thực trên mọi kênh",
    dod: "Bài/video nhắc hạn chốt thật & ngưỡng 10 học viên kèm chính sách hoàn/chuyển phí.",
    subtasks: ["Tuyệt đối không dùng khan hiếm giả", "Cập nhật banner đếm ngược thật trên Landing Page nếu cần", "Phản hồi sớm các câu hỏi phút chót"],
    evidence: "", notes: ""
  },
  {
    id: "T70", day: 24, pillar: "platform", priority: "P1", minutes: 35, status: "todo", deliverable: "elearning",
    title: "Kiểm tra phân quyền, backup dữ liệu & bảo mật trên E-learning MVP",
    dod: "Quy ước lưu file [Module]_[Lesson]_[Ver] + sao lưu toàn bộ slide/video/PDF lên cloud.",
    subtasks: ["Kiểm tra quyền tải file và giới hạn chia sẻ", "Thử thu hồi quyền 1 tài khoản test để đảm bảo kiểm soát được", "Cập nhật checklist vận hành"],
    evidence: "", notes: ""
  },
  {
    id: "T71", day: 24, pillar: "marketing", priority: "P1", minutes: 30, status: "todo", deliverable: "video_marketing",
    title: "Đăng 1 Video Marketing trả lời câu hỏi thật từ học viên (mốc 12+ video)",
    dod: "Đạt tối thiểu 12 Video Marketing hoàn chỉnh đã xuất bản trong 30 ngày.",
    subtasks: ["Rà soát lại tổng số video đã đăng trên KPI Tracker", "Lọc top 3 video mang nhiều lead nhất", "Lưu ý tưởng tiếp cho chu kỳ 2"],
    evidence: "", notes: ""
  },

  {
    id: "T72", day: 25, pillar: "sales", priority: "P0", minutes: 50, status: "todo", deliverable: "",
    title: "Tư vấn chốt quyết định với nhóm lead tiềm năng cao (High Intent)",
    dod: "Mỗi lead nóng có kết quả rõ: thanh toán / dời đợt sau / dừng.",
    subtasks: ["Kiểm tra kỹ biên nhận chuyển khoản trước khi ghi Paid", "Lưu riêng giá niêm yết và thực thu nếu có ưu đãi/cọc", "Gửi xác nhận thanh toán ngay trong ngày"],
    evidence: "", notes: ""
  },
  {
    id: "T73", day: 25, pillar: "production", priority: "P1", minutes: 40, status: "todo", deliverable: "elearning",
    title: "Soạn bộ bài tập & đáp án nháp cho Module 2",
    dod: "Module 2 exercise draft sẵn sàng để tinh chỉnh trong chu kỳ tiếp theo.",
    subtasks: ["Bám sát dạng câu hỏi quan trọng tiếp theo", "Ghi chú lỗi sai cần nhấn mạnh khi dạy", "Đưa vào thư mục chuẩn bị"],
    evidence: "", notes: ""
  },

  {
    id: "T74", day: 26, pillar: "sales", priority: "P0", minutes: 45, status: "todo", deliverable: "",
    title: "Phân hạng lại toàn bộ CRM & follow-up lượt cuối các lead còn mở",
    dod: "Hoàn thành dứt điểm các lượt trao đổi đang treo và tổng hợp Lost Reasons.",
    subtasks: ["Phân loại lý do chưa mua: giá / thời gian / kỳ thi / tin tưởng / khác", "Giữ quan hệ tốt với lead hẹn kỳ sau", "Cập nhật sạch dữ liệu phễu"],
    evidence: "", notes: ""
  },
  {
    id: "T75", day: 26, pillar: "marketing", priority: "P1", minutes: 30, status: "todo", deliverable: "video_marketing",
    title: "Đăng 1 bài mini-lesson dạng carousel / cấu trúc dễ lưu trên Facebook",
    dod: "1 bài tóm tắt cô đọng kéo lượt lưu & tương tác chất lượng từ cộng đồng ACCA.",
    subtasks: ["Dùng kiến thức tinh gọn từ Workshop/Module 1", "Đính kèm link xem Demo trên Landing Page", "Ghi nhận inbox phát sinh"],
    evidence: "", notes: ""
  },

  {
    id: "T76", day: 27, pillar: "platform", priority: "P1", minutes: 40, status: "todo", deliverable: "landing_page",
    title: "Chuẩn bị trạng thái Landing Page sau đợt đóng đăng ký (Waitlist / Cohort 2)",
    dod: "Sẵn sàng nút chuyển sang danh sách chờ Cohort 2 nếu đã đóng đợt tuyển sinh này.",
    subtasks: ["Không để form hỏng hoặc thông báo ngày cũ lỗi thời", "Giữ lại Demo Lesson để tiếp tục thu lead ấm", "Kiểm tra lại tracking UTM cho chu kỳ 2"],
    evidence: "", notes: ""
  },
  {
    id: "T77", day: 27, pillar: "production", priority: "P1", minutes: 35, status: "todo", deliverable: "elearning",
    title: "Chuẩn bị handout, khảo sát đầu vào & agenda buổi khai giảng",
    dod: "Trọn bộ tài liệu Orientation sẵn sàng giúp lớp đầu tiên khởi động chuyên nghiệp.",
    subtasks: ["Tạo form khảo sát ngắn: kỳ thi, mục tiêu điểm, quỹ thời gian/tuần", "Kiểm tra slide buổi đầu và lịch Q&A hàng tuần", "Sẵn sàng ghi hình buổi khai giảng"],
    evidence: "", notes: ""
  },

  {
    id: "T78", day: 28, pillar: "sales", priority: "P0", minutes: 50, status: "todo", deliverable: "",
    title: "NGÀY QUYẾT ĐỊNH COHORT: Kiểm tra mốc 10 học viên đã thanh toán",
    dod: "Ghi nhận quyết định chính thức: khai giảng hoặc áp dụng chính sách gia hạn/chuyển/hoàn tiền.",
    subtasks: ["Chỉ đếm khoản thanh toán đã đối soát ngân hàng", "Thông báo minh bạch tới 100% học viên đã đóng tiền", "Không công bố số học viên chưa xác thực"],
    evidence: "", notes: ""
  },
  {
    id: "T79", day: 28, pillar: "production", priority: "P1", minutes: 40, status: "todo", deliverable: "",
    title: "Chốt lịch giảng dạy 2 tuần đầu theo số học viên thực tế",
    dod: "Lịch phát hành bài học & giờ hỗ trợ phù hợp với thời gian làm việc của founder.",
    subtasks: ["Xác nhận lịch Orientation với cả lớp", "Cân đối lại thời gian quay bài Module 2–3", "Lưu rõ cam kết hỗ trợ hàng tuần"],
    evidence: "", notes: ""
  },

  {
    id: "T80", day: 29, pillar: "sales", priority: "P0", minutes: 45, status: "todo", deliverable: "",
    title: "Đối soát thanh toán, biên nhận & chốt danh sách học viên chính thức",
    dod: "100% học viên chính thức có biên nhận xác nhận và thông tin onboarding đầy đủ.",
    subtasks: ["Đối chiếu từng giao dịch với sao kê thực tế", "Cập nhật doanh thu gộp thực tế lên KPI Tracker", "Ghi riêng chi phí Ads & công cụ để tính lợi nhuận sơ bộ"],
    evidence: "", notes: ""
  },
  {
    id: "T81", day: 29, pillar: "platform", priority: "P0", minutes: 40, status: "todo", deliverable: "elearning",
    title: "Cấp quyền Nền tảng E-learning MVP cho học viên & xác nhận đăng nhập",
    dod: "100% học viên đăng nhập được, xem Module 1, tải PDF và vào đúng nhóm hỗ trợ.",
    subtasks: ["Gửi tin nhắn/email chào mừng kèm hướng dẫn sử dụng", "Kiểm tra phản hồi đăng nhập trong 24h", "Xử lý ngay mọi vướng mắc kỹ thuật"],
    evidence: "", notes: ""
  },
  {
    id: "T82", day: 29, pillar: "marketing", priority: "P1", minutes: 30, status: "todo", deliverable: "video_marketing",
    title: "Đăng bài Build-in-Public tổng kết hành trình 30 ngày trung thực",
    dod: "1 bài chia sẻ thật về bài học khi xây sản phẩm FinanceGM, Workshop & E-learning.",
    subtasks: ["Trung thực với kết quả đạt được, không tô hồng", "Cảm ơn những người đã góp ý và tham dự Workshop", "Thu hút sự quan tâm cho Cohort 2"],
    evidence: "", notes: ""
  },

  {
    id: "T83", day: 30, pillar: "sales", priority: "P0", minutes: 50, status: "todo", deliverable: "",
    title: "Tổng kết toàn bộ phễu 30 ngày & chẩn đoán khoảng cách mục tiêu",
    dod: "Báo cáo thực tế: Leads, Workshop attendees, Tư vấn 1:1, Paid students, Doanh thu, CAC & Lost reasons.",
    subtasks: ["So sánh tỷ lệ chuyển đổi thực tế qua từng tầng", "Rút ra 3 bài học lớn nhất về định giá và thông điệp", "Chốt mục tiêu North Star cho Chu kỳ 30 ngày tiếp theo"],
    evidence: "", notes: ""
  },
  {
    id: "T84", day: 30, pillar: "marketing", priority: "P1", minutes: 35, status: "todo", deliverable: "video_marketing",
    title: "Đánh giá hiệu quả Video Marketing theo Lead thực (không chỉ view)",
    dod: "Xếp hạng top 3 góc nội dung & định dạng tạo nhiều lead chất lượng nhất.",
    subtasks: ["Nhân bản công thức hiệu quả nhất sang chu kỳ 2", "Loại bỏ chủ đề tốn sức nhưng không tạo tư vấn", "Bổ sung 12–16 ý tưởng mới vào Content Bank"],
    evidence: "", notes: ""
  },
  {
    id: "T85", day: 30, pillar: "platform", priority: "P1", minutes: 35, status: "todo", deliverable: "elearning",
    title: "Tổng kết UX Landing Page, Workshop & E-learning MVP → lập Backlog nâng cấp",
    dod: "Danh sách ưu tiên P0/P1/P2 để nâng cấp nhẹ dựa trên phản hồi thật của học viên.",
    subtasks: ["Xuất JSON sao lưu toàn bộ dữ liệu Chu kỳ 1", "Ghi nhận tính năng nào thực sự cần trước khi mở rộng", "Nhấn '+ Lên kế hoạch 30 ngày tiếp' để khởi tạo Chu kỳ 2"],
    evidence: "", notes: ""
  }
];

// Mẫu kế hoạch 30 ngày tiếp theo (Chu kỳ 2: Vận hành Cohort 1, Tối ưu & Tuyển sinh đợt 2)
window.FINANCEGM_NEXT_CYCLE_TEMPLATE = [
  { day: 1, pillar: "production", priority: "P0", minutes: 50, deliverable: "elearning", title: "Tổ chức buổi khai giảng (Orientation) Cohort 1 & khảo sát kỳ vọng", dod: "Thu thập đầy đủ khảo sát đầu vào, ghi hình buổi Orientation & đăng lên E-learning." },
  { day: 2, pillar: "platform", priority: "P0", minutes: 40, deliverable: "elearning", title: "Sửa nhanh các điểm vướng UX học viên gặp phải trong tuần đầu", dod: "100% học viên học mượt, không còn lỗi đăng nhập hoặc tải tài liệu." },
  { day: 2, pillar: "marketing", priority: "P1", minutes: 35, deliverable: "video_marketing", title: "Lên kịch bản 12–16 Video Marketing chu kỳ 2 từ góc hiệu quả nhất chu kỳ 1", dod: "Content Bank chu kỳ 2 tập trung vào chủ đề tạo nhiều lead chất lượng nhất." },
  { day: 3, pillar: "sales", priority: "P0", minutes: 40, deliverable: "", title: "Mở danh sách chờ (Waitlist) cho Cohort 2 & giữ ấm lead chưa kịp đăng ký", dod: "Nhắn hỏi thăm nhẹ nhàng các lead hẹn đợt sau từ Chu kỳ 1." },
  { day: 4, pillar: "production", priority: "P0", minutes: 55, deliverable: "elearning", title: "Hoàn thiện slide, notes & bài tập chính thức cho Module 2", dod: "Bộ học liệu Module 2 sẵn sàng trước lịch học ít nhất 5 ngày." },
  { day: 5, pillar: "marketing", priority: "P0", minutes: 45, deliverable: "video_marketing", title: "Quay batch 3–4 Video Marketing đợt 1 chu kỳ 2", dod: "3–4 video thô khai thác case study thực tế và câu hỏi từ học viên Cohort 1." },
  { day: 6, pillar: "platform", priority: "P1", minutes: 40, deliverable: "landing_page", title: "Tối ưu Landing Page v2: thêm câu hỏi thật, cập nhật waitlist Cohort 2", dod: "LP cập nhật trung thực thông tin lớp đang chạy & lịch dự kiến đợt mới." },
  { day: 7, pillar: "sales", priority: "P1", minutes: 35, deliverable: "", title: "Thu thập phản hồi nhanh tuần đầu từ học viên Cohort 1", dod: "Ghi nhận điều học viên thích nhất & điểm cần cải thiện để tạo proof thật." },

  { day: 9, pillar: "production", priority: "P0", minutes: 55, deliverable: "elearning", title: "Quay & tải lên bài giảng chính thức Module 2 trên E-learning", dod: "Video Module 2 hoàn chỉnh, có bài tập & đáp án đính kèm." },
  { day: 10, pillar: "marketing", priority: "P1", minutes: 35, deliverable: "video_marketing", title: "Dựng & đăng loạt Video Marketing số 1–3 chu kỳ 2", dod: "3 video đăng đa kênh TikTok/Reels/Shorts kèm CTA nhận Demo / Waitlist." },
  { day: 12, pillar: "production", priority: "P0", minutes: 45, deliverable: "workshop", title: "Lên chủ đề & nâng cấp Slide Workshop đợt 2 từ dữ liệu lớp thật", dod: "Outline & slide Workshop v2 sắc nét hơn, giải quyết đúng lỗ hổng hay gặp." },
  { day: 13, pillar: "platform", priority: "P0", minutes: 45, deliverable: "landing_page", title: "Cập nhật trang đăng ký Workshop đợt 2 & gắn UTM tracking mới", dod: "Form đăng ký hoạt động, phân biệt rõ dữ liệu với Workshop đợt 1." },
  { day: 14, pillar: "sales", priority: "P1", minutes: 40, deliverable: "workshop", title: "Gửi lời mời Workshop đợt 2 cho toàn bộ Waitlist & mạng lưới", dod: "Hoàn tất lượt mời cá nhân hóa không spam." },

  { day: 15, pillar: "marketing", priority: "P0", minutes: 40, deliverable: "video_marketing", title: "Quay & đăng Video Marketing mời Workshop đợt 2 + test Ads nhỏ", dod: "Tối ưu creative dựa trên CPL thực tế chu kỳ 1." },
  { day: 17, pillar: "production", priority: "P0", minutes: 55, deliverable: "elearning", title: "Soạn học liệu, slide & bài tập chữa đề cho Module 3", dod: "Module 3 teaching pack hoàn chỉnh theo đúng lịch giao bài cuốn chiếu." },
  { day: 18, pillar: "sales", priority: "P0", minutes: 40, deliverable: "", title: "Xin feedback & testimonial thật (có đồng ý) từ học viên Cohort 1", dod: "Tối thiểu 2–3 chia sẻ chân thực về trải nghiệm học tập, không chỉnh sửa sai sự thật." },
  { day: 19, pillar: "platform", priority: "P1", minutes: 40, deliverable: "elearning", title: "Nâng cấp nhẹ E-learning (kho FAQ, tìm bài nhanh, checklist tiến độ)", dod: "Cải tiến đúng những điểm học viên góp ý nhiều nhất." },
  { day: 21, pillar: "production", priority: "P0", minutes: 90, deliverable: "workshop", title: "Tổ chức Workshop Live đợt 2 & ghi hình", dod: "Chạy mượt Workshop v2, mở đăng ký Cohort 2 minh bạch." },

  { day: 22, pillar: "sales", priority: "P0", minutes: 50, deliverable: "workshop", title: "Follow-up nóng người tham dự Workshop đợt 2 & tư vấn 1:1", dod: "Phân loại rõ lead nóng và đặt mục tiêu chốt Cohort 2." },
  { day: 23, pillar: "marketing", priority: "P0", minutes: 45, deliverable: "video_marketing", title: "Cắt highlight Workshop đợt 2 thành chuỗi 3–4 Video Marketing ngắn", dod: "Chuỗi clip thật tạo niềm tin mạnh cho Cohort 2." },
  { day: 24, pillar: "production", priority: "P0", minutes: 55, deliverable: "elearning", title: "Quay bài giảng Module 3 & hoàn thiện lộ trình ôn thi / Mock Exam", dod: "Học liệu Module 3 tải lên E-learning đúng tiến độ." },
  { day: 26, pillar: "platform", priority: "P1", minutes: 40, deliverable: "landing_page", title: "Cập nhật Landing Page bằng feedback thật đã được học viên cho phép", dod: "Bổ sung bằng chứng thật giúp tăng tỷ lệ chuyển đổi Cohort 2." },
  { day: 27, pillar: "sales", priority: "P0", minutes: 45, deliverable: "", title: "Chốt cọc / thanh toán đợt tuyển sinh Cohort 2 & kích hoạt Referral từ Cohort 1", dod: "Ghi nhận chính xác doanh thu thực thu chu kỳ 2." },
  { day: 29, pillar: "production", priority: "P1", minutes: 45, deliverable: "elearning", title: "Chuẩn bị đề cương Module 4 / buổi chữa đề tổng kết Cohort 1", dod: "Đảm bảo học viên đi đến đích kỳ thi vững vàng." },
  { day: 30, pillar: "sales", priority: "P0", minutes: 50, deliverable: "", title: "Tổng kết 60 ngày (Chu kỳ 1 + 2) & lập kế hoạch 30 ngày tiếp theo", dod: "Đánh giá tỷ lệ duy trì học viên, doanh thu lũy kế, CAC và mở rộng sản phẩm mới." }
];

window.FINANCEGM_DEFAULT_KPIS = [
  { id: "paid_students", label: "Học viên trả phí (Paid students)", target: 10, actual: 0, unit: "học viên", type: "number", note: "Chỉ tính học viên đã xác nhận thanh toán / đặt cọc thực tế." },
  { id: "revenue", label: "Doanh thu gộp (Gross revenue)", target: 40000000, actual: 0, unit: "₫", type: "currency", note: "Tổng tiền thực thu trước chi phí, giảm giá, hoàn tiền và thuế." },
  { id: "leads_captured", label: "Leads thu được (gồm đăng ký Workshop)", target: 60, actual: 0, unit: "lead", type: "number", note: "Mục tiêu 50–80 leads qua Landing Page, Video & Workshop." },
  { id: "workshop_attendees", label: "Người tham dự Workshop Live", target: 25, actual: 0, unit: "người", type: "number", note: "Số người thực tế tham gia buổi Workshop 60–90 phút." },
  { id: "qualified_leads", label: "Leads tiềm năng (Qualified leads)", target: 40, actual: 0, unit: "lead", type: "number", note: "Đúng tệp ACCA P2 SBR và bày tỏ nhu cầu cụ thể." },
  { id: "consultations", label: "Cuộc tư vấn 1:1 / Sales calls", target: 15, actual: 0, unit: "cuộc", type: "number", note: "Trao đổi hai chiều về kỳ thi, nhu cầu và độ phù hợp khóa học." },
  { id: "short_videos", label: "Video Marketing đã đăng", target: 12, actual: 0, unit: "video", type: "number", note: "Mốc tối thiểu dải 12–16 video (gồm clip chuyên môn, mời Workshop & highlight)." },
  { id: "expert_posts", label: "Bài viết chuyên môn đã đăng", target: 4, actual: 0, unit: "bài", type: "number", note: "Bài phân tích chất lượng trên Facebook / LinkedIn." },
  { id: "landing_page", label: "Output: Landing Page & Form Workshop Live", target: 1, actual: 0, unit: "hệ thống", type: "boolean", note: "Hoàn thành khi đã test xong cả mobile và desktop." },
  { id: "elearning_mvp", label: "Output: Nền tảng E-learning MVP đạt QA", target: 1, actual: 0, unit: "hệ thống", type: "boolean", note: "Hoàn thành khi tài khoản test qua đủ 7 bước học." }
];

window.FINANCEGM_DEFAULT_CONTENT = [
  { id: "C01", format: "Video", title: "Vì sao SBR không phải là môn học thuộc lòng?", theme: "ACCA / SBR", objective: "Nhận biết + Uy tín", cta: "Ghim link Landing Page / chờ lịch Workshop", channel: "TikTok / Reels / Shorts", dayOffset: 6, status: "Backlog" },
  { id: "C02", format: "Video", title: "3 lỗi thí sinh hay mắc khi xử lý tình huống SBR", theme: "Kỹ thuật thi", objective: "Nhận biết", cta: "Lưu lại / xin bản xem trước syllabus", channel: "TikTok / Reels / Shorts", dayOffset: 6, status: "Backlog" },
  { id: "C03", format: "Post", title: "Điều gì làm Báo cáo tài chính hợp nhất (CFS) trở nên khó?", theme: "CFS / Reporting", objective: "Uy tín", cta: "Bình luận chủ đề bạn muốn học ở Workshop", channel: "Facebook / LinkedIn", dayOffset: 7, status: "Backlog" },
  { id: "C04", format: "Video", title: "Mời Workshop #1: Cách tư duy câu hỏi tình huống IFRS không lan man", theme: "Mời Workshop", objective: "Đăng ký Workshop", cta: "Đăng ký giữ chỗ tại trang Workshop", channel: "TikTok / Reels / Shorts", dayOffset: 10, status: "Backlog" },
  { id: "C05", format: "Video", title: "Control vs Ownership: Giải thích hợp nhất đơn giản nhất", theme: "IFRS 10", objective: "Tin tưởng", cta: "Đăng ký Workshop / nhận Demo Lesson", channel: "TikTok / Reels / Shorts", dayOffset: 10, status: "Backlog" },
  { id: "C06", format: "Video", title: "Mời Workshop #2: 1 ví dụ số nhỏ hiểu ngay bản chất NCI", theme: "Mời Workshop", objective: "Đăng ký Workshop", cta: "Link giữ chỗ Workshop miễn phí ở bio", channel: "TikTok / Reels / Shorts", dayOffset: 11, status: "Backlog" },
  { id: "C07", format: "Post", title: "Bài học thực tế từ làm BCTC & lời mời tham gia Workshop SBR", theme: "Career + Workshop", objective: "Đăng ký Workshop", cta: "Đăng ký qua link UTM trang Workshop", channel: "Facebook / LinkedIn", dayOffset: 11, status: "Backlog" },
  { id: "C08", format: "Video", title: "Mời Workshop #3: Nhắc lịch live — mang theo câu hỏi khó nhất của bạn", theme: "Mời Workshop", objective: "Đăng ký Workshop", cta: "Điền form giữ chỗ trước giờ live", channel: "TikTok / Reels / Shorts", dayOffset: 13, status: "Backlog" },
  { id: "C09", format: "Post", title: "Recap 3 bài học đắt giá sau buổi Workshop SBR Live", theme: "Workshop Recap", objective: "Tin tưởng + Chuyển đổi", cta: "Nhận bản ghi / tư vấn Founding Cohort", channel: "Facebook / LinkedIn", dayOffset: 15, status: "Backlog" },
  { id: "C10", format: "Video", title: "Highlight Workshop #1: Cách xác định Issue → Rule → Application", theme: "Workshop Highlight", objective: "Tin tưởng + Chuyển đổi", cta: "Xem Demo trên Landing Page", channel: "TikTok / Reels / Shorts", dayOffset: 17, status: "Backlog" },
  { id: "C11", format: "Video", title: "Highlight Workshop #2: Trả lời trực tiếp câu hỏi của học viên", theme: "Workshop Highlight", objective: "Tin tưởng + Chuyển đổi", cta: "Đặt lịch tư vấn nhanh xem khóa có hợp không", channel: "TikTok / Reels / Shorts", dayOffset: 17, status: "Backlog" },
  { id: "C12", format: "Video", title: "Highlight Workshop #3: Cách ôn thi ACCA khi đi làm full-time", theme: "Workshop Highlight", objective: "Nhận biết + Tin tưởng", cta: "Xin lộ trình học P2", channel: "TikTok / Reels / Shorts", dayOffset: 20, status: "Backlog" },
  { id: "C13", format: "Video", title: "Highlight Workshop #4: Hiểu nhầm phổ biến về IFRS và cách sửa", theme: "Workshop Highlight", objective: "Tin tưởng", cta: "Nhận bộ tài liệu mẫu", channel: "TikTok / Reels / Shorts", dayOffset: 20, status: "Backlog" },
  { id: "C14", format: "Video", title: "Giải đáp thẳng băn khoăn lớn nhất về thời gian, trình độ & học phí", theme: "FAQ / Objection", objective: "Chuyển đổi", cta: "Nhắn tin tư vấn lộ trình Cohort 1", channel: "TikTok / Reels / Shorts", dayOffset: 22, status: "Backlog" },
  { id: "C15", format: "Video", title: "Khóa FinanceGM P2 SBR dành cho ai (và KHÔNG phù hợp với ai)?", theme: "Course offer", objective: "Chuyển đổi", cta: "Xem syllabus & điều khoản trên Landing Page", channel: "TikTok / Reels / Shorts", dayOffset: 23, status: "Backlog" },
  { id: "C16", format: "Post", title: "Build in Public: 30 ngày xây Landing Page, Workshop & E-learning MVP", theme: "Build in public", objective: "Thương hiệu cá nhân", cta: "Theo dõi FinanceGM / chờ Cohort 2", channel: "Facebook / LinkedIn", dayOffset: 29, status: "Backlog" }
];

window.FINANCEGM_DEFAULT_LEADS = [];
window.FINANCEGM_DEFAULT_OBJECTIONS = [];
