# Tree Visualization - Trực Quan Hóa Cấu Trúc Dữ Liệu Cây

Đây là một dự án web tương tác được xây dựng để trực quan hóa các hoạt động của các cấu trúc dữ liệu cây, cụ thể là Cây Tìm Kiếm Nhị Phân (Binary Search Tree - BST) và Cây AVL. Ứng dụng cho phép người dùng xem cách các thao tác Chèn (Insert), Xóa (Delete), và Tìm kiếm (Search) được thực hiện trên cây một cách sinh động và dễ hiểu.

## 🚀 Live Demo

Bạn có thể trải nghiệm trực tiếp sản phẩm tại đây:

**[Trải nghiệm Tree Visualization](https://glasspham.github.io/Tree-Visualization/)**

## ✨ Tính Năng Nổi Bật

- **Trực quan hóa Động:** Xem các node được thêm, xóa, và tìm kiếm với hiệu ứng animation mượt mà.
- **Hỗ trợ nhiều loại cây:** Dễ dàng chuyển đổi giữa Cây BST và Cây AVL để so sánh sự khác biệt.
- **Bảng Chi Tiết Thao Tác:** Mỗi hành động (chèn, xóa, tìm kiếm) đều có một bảng giải thích chi tiết từng bước so sánh và di chuyển trong cây.
- **Mini-Tree So Sánh:** Trong bảng chi tiết, ứng dụng hiển thị trạng thái của cây _trước_ và _sau_ khi thực hiện thao tác, giúp người học dễ dàng nắm bắt sự thay đổi.
- **Thiết kế đáp ứng (Responsive):** Giao diện tự động điều chỉnh để phù hợp với các kích thước màn hình khác nhau.
- **Code có cấu trúc:** Mã nguồn được chia thành các module (ES6 Modules) rõ ràng, tách biệt logic xử lý cây, giao diện người dùng và các hành động, giúp dễ dàng bảo trì và mở rộng.

## 🛠️ Công Nghệ Sử Dụng

- **Frontend:**
  - **HTML5:** Cấu trúc cơ bản của trang web.
  - **CSS3:** Tạo kiểu và hiệu ứng cho các thành phần giao diện.
  - **Bootstrap 5:** Hỗ trợ xây dựng layout và các component (Modal, Button, Form) một cách nhanh chóng.
  - **JavaScript (ES6+):** Xử lý toàn bộ logic của ứng dụng, từ cấu trúc dữ liệu cây đến tương tác người dùng và animation.
- **Thư viện/API:**
  - **SVG (Scalable Vector Graphics):** Được sử dụng để vẽ và thao tác với cây trực tiếp trong DOM.

## 📂 Cấu Trúc Thư Mục

Dự án được tổ chức theo cấu trúc module để tăng tính rõ ràng và khả năng tái sử dụng:

```
.
├── css/
│   └── style.css         # Các style tùy chỉnh
├── js/
│   ├── app.js            # Điểm khởi đầu, quản lý trạng thái chung
│   ├── main.js           # Bộ xử lý cho Cây BST (BSTHandler)
│   ├── avl-main.js       # Bộ xử lý cho Cây AVL (AVLHandler)
│   ├── tree.js           # Định nghĩa class cho Cây BST
│   ├── avl-tree.js       # Định nghĩa class cho Cây AVL
│   └── ui.js             # Các hàm liên quan đến vẽ và cập nhật UI
├── index.html            # File HTML chính
└── README.md             # Tài liệu dự án
```

## 🚀 Cách Sử Dụng

1.  **Clone repository về máy của bạn:**
    ```bash
    git clone https://github.com/Glasspham/Tree-Visualization.git
    ```
2.  **Mở file `index.html`** bằng bất kỳ trình duyệt web hiện đại nào (Chrome, Firefox, Edge).
3.  **Chọn loại cây:** Sử dụng radio button để chọn giữa "Binary Search Tree" hoặc "AVL Tree".
4.  **Nhập giá trị:** Gõ một hoặc nhiều số (phân tách bằng dấu phẩy hoặc khoảng trắng) vào ô input.
5.  **Thực hiện thao tác:**
    - Nhấn **Insert** để thêm các node vào cây.
    - Nhấn **Delete** để xóa một node (chỉ nhập một giá trị).
    - Nhấn **Search** để tìm một node (chỉ nhập một giá trị).
6.  **Xem chi tiết:** Nhấn nút **Details** sau khi thực hiện một thao tác để xem giải thích từng bước.

Cảm ơn bạn đã xem qua dự án này! Mọi đóng góp và ý tưởng đều được chào đón.
