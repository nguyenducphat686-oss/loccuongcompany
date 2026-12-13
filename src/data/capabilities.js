// Phần NĂNG LỰC SẢN XUẤT — chỉ mô tả định tính, KHÔNG có số liệu công suất/quy mô chưa xác nhận.
// Khi có thông tin chính thức (công suất, số máy, diện tích...) hãy bổ sung vào các mục "details".
export const CAPABILITY_BLOCKS = [
  {
    id: 'may-moc',
    title: 'Hệ thống máy móc',
    image: '/images/gallery/may-nghien-bi-dong-co.webp',
    text: 'Xưởng được trang bị cầu trục nâng hạ cho vật liệu nặng, cùng các thiết bị gia công, mài và hoàn thiện chi tiết cơ khí.',
    details: ['Cầu trục, thiết bị nâng hạ', 'Máy mài, dụng cụ hoàn thiện bề mặt', 'Thông tin chi tiết từng máy: đang cập nhật'],
  },
  {
    id: 'nha-xuong',
    title: 'Nhà xưởng',
    image: '/images/gallery/ma-nghien-xuong.webp',
    text: 'Nhà xưởng thông thoáng, có khu vực riêng cho thành phẩm, vật tư và đóng gói để thuận tiện khi giao hàng.',
    details: ['Khu thành phẩm và đóng gói', 'Khu chứa vật tư', 'Diện tích nhà xưởng: đang cập nhật'],
  },
  {
    id: 'hoat-dong',
    title: 'Hình ảnh hoạt động thực tế',
    image: '/images/gallery/may-nghien-tai-xuong.webp',
    text: 'Công nhân hoàn thiện, kiểm tra và sắp xếp sản phẩm ngay tại xưởng trước khi đóng gói.',
    details: ['Hoàn thiện sản phẩm', 'Kiểm tra, phân loại', 'Đóng bó, đóng thùng'],
  },
];

export const PROCESS_STEPS = [
  { title: 'Tiếp nhận yêu cầu', text: 'Nhận bản vẽ, mẫu hoặc thông số thiết bị từ khách hàng.' },
  { title: 'Chuẩn bị mẫu – khuôn', text: 'Xác nhận kích thước, kiểu dáng và chuẩn bị sản xuất.' },
  { title: 'Đúc & tạo phôi', text: 'Sản xuất phôi chi tiết theo yêu cầu đã chốt.' },
  { title: 'Gia công hoàn thiện', text: 'Xử lý bề mặt, gia công lỗ, mài hoàn thiện.' },
  { title: 'Kiểm tra', text: 'Kiểm tra ngoại quan và kích thước trước khi xuất xưởng.' },
  { title: 'Đóng gói & giao hàng', text: 'Đóng bó, đóng thùng và vận chuyển đến khách hàng.' },
];

export const FEATURED_PRODUCTS = ['may-nghien-bi', 'ma-nghien', 'non-nghien', 'bua-nghien'];
