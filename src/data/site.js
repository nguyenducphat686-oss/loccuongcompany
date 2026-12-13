// Thông tin doanh nghiệp — sửa tại đây, toàn website tự cập nhật.
export const SITE = {
  fullName: 'CÔNG TY TNHH MTV CKĐ LỘC CƯỜNG',
  brand: 'LỘC CƯỜNG',
  director: 'Nguyễn Đức Cường',
  directorTitle: 'Giám đốc',
  taxCode: '0600968829',
  founded: '25/10/2012',
  slogan: 'CHẤT LƯỢNG TẠO UY TÍN – UY TÍN DỰNG TƯƠNG LAI.',
  email: 'duccuong.nguyen77@gmail.com',
  // Email nhận biểu mẫu liên hệ (phải trùng email nhận trong template EmailJS)
  formEmail: 'nguyenducphat686@gmail.com',
  phone: '0916868111',
  phoneDisplay: '0916 868 111',
  mapsUrl: 'https://maps.app.goo.gl/JYxrunpjCsHVTBeC6?g_st=ic',
    addressText: 'Khu công nghiệp Tống Xá, Ý Yên, Ninh Bình',
  logo: '/images/logo/logo.png',
  logoLight: '/images/logo/logo-light.png',
};

export const NAV = [
  { id: 'trang-chu', label: 'Trang chủ' },
  { id: 'gioi-thieu', label: 'Giới thiệu' },
  { id: 'san-pham', label: 'Sản phẩm' },
  { id: 'nang-luc', label: 'Năng lực sản xuất' },
  { id: 'hinh-anh', label: 'Hình ảnh' },
  { id: 'lien-he', label: 'Liên hệ' },
];

// Mã EmailJS (Service ID, Template ID, Public Key) — đây là các mã công khai của EmailJS, được phép nằm trong mã nguồn.
// Có thể ghi đè bằng biến môi trường VITE_EMAILJS_* (file .env hoặc Vercel).
export const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_cec3rtc',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_dgsnrhl',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'gIJHAvkqx9rAjyKTy',
};

export const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || '';
