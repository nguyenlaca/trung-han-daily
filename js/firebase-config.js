/*
 * Cấu hình Firebase cho phần "Đăng nhập Google & đồng bộ tiến độ" (dự án riêng của Trung Hàn Daily).
 * Lấy ở: Firebase console → ⚙️ Project settings → General → Your apps → SDK setup and configuration → Config.
 * Các giá trị này được phép công khai trong code web (không phải mật khẩu);
 * dữ liệu được bảo vệ bằng Rules của Firestore.
 *
 * Để null thì web chạy như cũ (ẩn phần đăng nhập), tiến độ chỉ lưu trên trình duyệt.
 */
window.FIREBASE_CONFIG = {
  apiKey: 'AIzaSyAgQXUeckzSpzw9gb0T56VrgOk34lTRWDs',
  authDomain: 'trung-han-daily.firebaseapp.com',
  projectId: 'trung-han-daily',
  storageBucket: 'trung-han-daily.firebasestorage.app',
  messagingSenderId: '7368556735',
  appId: '1:7368556735:web:7cabe5e8d3443f9febc60a'
};
/* Ví dụ sau khi điền:
window.FIREBASE_CONFIG = {
  apiKey: 'AIza...',
  authDomain: 'trung-han-daily.firebaseapp.com',
  projectId: 'trung-han-daily',
  storageBucket: 'trung-han-daily.firebasestorage.app',
  messagingSenderId: '123456789',
  appId: '1:123456789:web:abc123'
};
*/
