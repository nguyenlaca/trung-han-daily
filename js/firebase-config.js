/*
 * Cấu hình Firebase cho phần "Đăng nhập Google & đồng bộ tiến độ".
 * Dùng chung dự án Firebase với English Daily → cùng một tài khoản Google cho cả hai web.
 * Các giá trị này được phép công khai trong code web (không phải mật khẩu);
 * dữ liệu được bảo vệ bằng Rules của Firestore.
 *
 * Đặt thành null thì web chạy như cũ, tiến độ chỉ lưu trên trình duyệt.
 */
window.FIREBASE_CONFIG = {
  apiKey: 'AIzaSyCrgeAi2sA5kI1YiY9OLyDvGc6gUS_d68s',
  authDomain: 'english-daily-9d0ed.firebaseapp.com',
  projectId: 'english-daily-9d0ed',
  storageBucket: 'english-daily-9d0ed.firebasestorage.app',
  messagingSenderId: '809848367680',
  appId: '1:809848367680:web:2cbd9cd9b0679329014da5'
};
