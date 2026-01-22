/**
 * config.js
 * Quản lý trạng thái đăng nhập/đăng xuất
 */

// Hàm chạy ngay khi trang web tải xong
document.addEventListener("DOMContentLoaded", function() {
    checkLoginDisplay();
});

function checkLoginDisplay() {
    // 1. Tìm vị trí container trên Menu để chèn nội dung
    const authContainer = document.getElementById("auth-container");
    
    if (!authContainer) return; // Nếu không tìm thấy thì dừng

    // 2. Lấy thông tin user từ bộ nhớ trình duyệt (localStorage)
    // Giả sử key lưu trữ là 'currentUser'
    const storedUser = localStorage.getItem("currentUser");

    if (storedUser) {
        // === TRƯỜNG HỢP: ĐÃ ĐĂNG NHẬP ===
        const userObj = JSON.parse(storedUser);
        const fullName = userObj.name || "User";
        
        // Lấy chữ cái đầu tiên và viết hoa
        const firstLetter = fullName.charAt(0).toUpperCase();

        // Hiển thị Avatar tròn + Menu xổ xuống
        authContainer.innerHTML = `
            <div class="dropdown">
                <button class="btn rounded-circle text-white fw-bold d-flex align-items-center justify-content-center dropdown-toggle remove-arrow" 
                        type="button" 
                        data-bs-toggle="dropdown" 
                        aria-expanded="false"
                        style="width: 40px; height: 40px; background-color: var(--bwf-red); border: 2px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.2);">
                    ${firstLetter}
                </button>
                <ul class="dropdown-menu dropdown-menu-end shadow animate slideIn">
                    <li><span class="dropdown-item-text text-muted small">Xin chào, <strong>${fullName}</strong></span></li>
                    <li><hr class="dropdown-divider"></li>
                    <li><a class="dropdown-item" href="#">Hồ sơ cá nhân</a></li>
                    <li><a class="dropdown-item text-danger fw-bold" href="#" onclick="handleLogout()">Đăng xuất</a></li>
                </ul>
            </div>
            <style>.remove-arrow::after { display: none !important; }</style>
        `;

    } else {
        // === TRƯỜNG HỢP: CHƯA ĐĂNG NHẬP (Mặc định) ===
        authContainer.innerHTML = `
            <div class="d-flex gap-2">
                <a href="login.html" class="btn btn-outline-dark btn-sm rounded-pill px-3 fw-bold">Đăng Nhập</a>
                <a href="register.html" class="btn btn-danger btn-sm rounded-pill px-3 fw-bold">Đăng Ký</a>
            </div>
        `;
    }
}

// Hàm Đăng xuất
function handleLogout() {
    if(confirm("Bạn có chắc muốn đăng xuất?")) {
        localStorage.removeItem("currentUser"); // Xóa dữ liệu user
        window.location.reload(); // Tải lại trang để cập nhật giao diện
    }
}

// Hàm Hỗ trợ Đăng nhập (Dùng cho trang login.html)
function simulateLogin(email, name) {
    const user = {
        email: email,
        name: name,
        isLoggedIn: true
    };
    // Lưu vào bộ nhớ trình duyệt
    localStorage.setItem("currentUser", JSON.stringify(user));
}
// Gọi API từ RapidAPI bằng fetch
// 1. Chức năng lấy dữ liệu cầu lông
const btnLoad = document.getElementById("loadData");
const userList = document.getElementById("userList");

// 2. Kiểm tra nếu nút tồn tại thì mới gán sự kiện (Tránh lỗi null)
if (btnLoad) {
    btnLoad.addEventListener("click", function() {
        // Thông báo trạng thái đang tải dữ liệu
        userList.innerHTML = `
            <li class="list-group-item text-center">
                <div class="spinner-border spinner-border-sm text-danger" role="status"></div>
                <span class="ms-2">Đang kết nối hệ thống BMF...</span>
            </li>`;

        // 3. Sử dụng Fetch API (Theo chuẩn giáo trình MindX trang 52)
        // Mình dùng API dự phòng này vì RapidAPI đang báo lỗi 502
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response) => {
                // Kiểm tra nếu phản hồi từ server không ổn định
                if (!response.ok) {
                    throw new Error("Server đang bảo trì");
                }
                return response.json(); // Chuyển sang dạng JSON
            })
            .then((data) => {
                // Xóa dòng thông báo "Nhấn nút để tải..."
                userList.innerHTML = ""; 

                // 4. Vòng lặp hiển thị danh sách (Theo chuẩn MindX trang 53)
                // Lấy 5 "vận động viên" giả lập từ API
                data.slice(0, 5).forEach((item) => {
                    let li = document.createElement("li"); // Tạo thẻ li mới
                    li.className = "list-group-item d-flex justify-content-between align-items-center animated fadeIn";
                    
                    // Gán nội dung: Tên (name) và Email làm thông tin phụ
                    li.innerHTML = `
                        <div>
                            <i class="bi bi-person-circle me-2 text-danger"></i>
                            <strong>${item.name}</strong>
                        </div>
                        <span class="badge bg-dark rounded-pill">Rank: ${item.id}</span>
                    `;
                    
                    userList.appendChild(li); // Đưa vào danh sách trên màn hình
                });
                
                console.log("Dữ liệu BMF đã cập nhật thành công!");
            })
            .catch((error) => {
                console.error("Lỗi:", error);
                userList.innerHTML = `
                    <li class="list-group-item list-group-item-danger">
                        <i class="bi bi-exclamation-triangle-fill me-2"></i>
                        Hệ thống đang bận (Lỗi 502). Vui lòng thử lại sau!
                    </li>`;
            });
    });
}