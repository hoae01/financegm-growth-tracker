# FinanceGM — 30-Day Launch Cockpit

**🚀 Mở ứng dụng ngay:** [https://hoae01.github.io/financegm-growth-tracker/](https://hoae01.github.io/financegm-growth-tracker/)

Trang web quản lý kế hoạch thực thi **30 ngày** cho **FinanceGM (ACCA P2 SBR — Founding Cohort)**, hoạt động hoàn toàn trên trình duyệt với `localStorage`.

## Cấu trúc dự án

```text
├── todo-app/
│   ├── index.html   # Giao diện chính
│   ├── styles.css   # Design system (Light / Dark mode)
│   ├── data.js      # Kế hoạch 30 ngày (85 việc, 4 output) + mẫu chu kỳ 2
│   └── app.js       # Logic tương tác, đa chu kỳ, dời lịch thông minh
├── FinanceGM_30_Day_Launch_Plan.md
└── GMFinance_30_Day_Growth_Plan.xlsx
```

## Tính năng chính

- **4 phương diện vận hành:** `Production`, `Marketing`, `Sales`, `Landing Page (E-learning)`.
- **4 output trọng tâm:** **Landing Page**, **Video Marketing**, **Dựng Workshop**, **Nền tảng E-learning** (có thanh tiến độ riêng trên Dashboard & lọc nhanh).
- **Lên kế hoạch 30 ngày tiếp theo (Multi-Cycle):** Khởi tạo Chu kỳ 2, 3... từ mẫu vận hành/mở rộng, nhân bản chu kỳ cũ hoặc tạo mới trống; hỗ trợ tự động chuyển việc chưa xong sang tuần đầu chu kỳ mới.
- **Custom ngày & Dời lịch thông minh (Reschedule):**
  - Cảnh báo việc quá hạn với nút **Dời tất cả về hôm nay**.
  - Chọn nhiều ngày cụ thể (VD: `D01`, `D02` hoặc `D21`, `D22`) để lùi thêm `+N` ngày hoặc gom về 1 ngày đích.
  - Dời dây chuyền (Cascade) giữ nguyên khoảng cách toàn bộ kế hoạch phía sau.
  - Đổi nhanh từng việc bằng popup ngày lịch + hoàn tác (Undo) + lưu ngày gốc (`gốc Dxx`).
- **Theo dõi tăng trưởng:** KPI & Phễu bán hàng, CRM Lead & Objection Log dùng chung xuyên suốt các chu kỳ, Kho nội dung (Content Bank).
- **An toàn dữ liệu:** Tự động lưu qua `localStorage`, xuất/nhập bản sao lưu JSON và xuất CSV tiếng Việt mở bằng Excel.

## Cách sử dụng

Mở trực tiếp file `todo-app/index.html` bằng trình duyệt (Chrome, Edge, Safari...) — không cần cài đặt hay chạy server.
