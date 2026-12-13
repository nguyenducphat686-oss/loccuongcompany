// Thư viện ảnh. Thêm ảnh: bỏ file .webp vào public/images/gallery (kèm bản nhỏ có hậu tố -sm) rồi thêm một dòng bên dưới.
// Danh mục nào chưa có ảnh sẽ tự ẩn khỏi bộ lọc.
export const GALLERY_CATEGORIES = [
  'Nhà xưởng',
  'Máy móc',
  'Sản phẩm',
  'Sản xuất & gia công',
  'Hoạt động doanh nghiệp',
];

const g = (file) => ({
  src: `/images/gallery/${file}.webp`,
  thumb: `/images/gallery/${file}-sm.webp`,
});

export const GALLERY = [
  { id: 1, ...g('bi-nghien'), category: 'Nhà xưởng', caption: 'Khu vực bi nghiền đóng thùng trong nhà xưởng' },
  { id: 2, ...g('xuong-tong-quan'), category: 'Máy móc', caption: 'Cầu trục nâng hạ và khu vực sản phẩm trong xưởng' },
  { id: 3, ...g('tam-lot-may-2000'), category: 'Sản phẩm', caption: 'Tấm lót máy nghiền' },
  { id: 4, ...g('phu-tung-mon'), category: 'Sản phẩm', caption: 'Phụ tùng chịu mài mòn' },
  { id: 5, ...g('tam-lot-xep'), category: 'Sản phẩm', caption: 'Tấm lót xếp bó' },
  { id: 6, ...g('thung-tam-lot'), category: 'Sản phẩm', caption: 'Tấm lót, tấm sàng đục lỗ chuẩn bị giao hàng' },
  { id: 7, ...g('gia-cong-luoi'), category: 'Sản xuất & gia công', caption: 'Hoàn thiện tấm ghi tại xưởng' },
  { id: 8, ...g('container-thung'), category: 'Hoạt động doanh nghiệp', caption: 'Xếp thùng hàng vào container' },
  { id: 9, ...g('mat-tien-cong-ty'), category: 'Hoạt động doanh nghiệp', caption: 'Mặt tiền công ty' },
  { id: 10, ...g('may-nghien-bi-xam'), category: 'Máy móc', caption: 'Máy nghiền bi hoàn thiện trong xưởng' },
  { id: 11, ...g('may-nghien-bi-dong-co'), category: 'Máy móc', caption: 'Máy nghiền bi kèm động cơ, hộp giảm tốc' },
  { id: 12, ...g('may-nghien-son-cam'), category: 'Máy móc', caption: 'Máy nghiền bi sơn hoàn thiện' },
  { id: 13, ...g('may-nghien-tai-xuong'), category: 'Sản xuất & gia công', caption: 'Kiểm tra máy nghiền bi tại xưởng' },
  { id: 14, ...g('ma-nghien-treo'), category: 'Sản phẩm', caption: 'Má nghiền' },
  { id: 15, ...g('ma-nghien-xuong'), category: 'Nhà xưởng', caption: 'Má nghiền và bi nghiền trong nhà xưởng' },
  { id: 16, ...g('non-nghien'), category: 'Sản phẩm', caption: 'Nón nghiền' },
  { id: 17, ...g('bua-nghien'), category: 'Sản phẩm', caption: 'Búa nghiền' },
  { id: 18, ...g('chi-tiet-cong-co-lo'), category: 'Sản xuất & gia công', caption: 'Chi tiết thép sau gia công' },
  { id: 19, ...g('cong-nhan-trong-xuong'), category: 'Hoạt động doanh nghiệp', caption: 'Nhân viên Lộc Cường trong khu vực xưởng' },
  { id: 20, ...g('chi-tiet-duc-chong-dong'), category: 'Sản phẩm', caption: 'Các chi tiết đúc có lỗ bắt vít' },
  { id: 21, ...g('phoi-duc'), category: 'Sản xuất & gia công', caption: 'Phôi đúc sau khi ra khuôn' },
  { id: 22, ...g('xuong-cau-truc-loc-cuong'), category: 'Nhà xưởng', caption: 'Nhà xưởng với cầu trục nâng hạ' },
  { id: 23, ...g('xuong-loi-di-chinh'), category: 'Nhà xưởng', caption: 'Lối đi chính trong nhà xưởng' },
  { id: 24, ...g('xuong-khu-san-xuat'), category: 'Nhà xưởng', caption: 'Khu vực sản xuất và cầu trục trong xưởng' },
  { id: 25, ...g('xuong-tam-lot-cau-truc'), category: 'Nhà xưởng', caption: 'Nhà xưởng rộng với cầu trục và sản phẩm xếp sẵn' },
  { id: 26, ...g('khu-bon-bom'), category: 'Máy móc', caption: 'Bồn áp lực và hệ thống đường ống tại khu đúc' },
  { id: 27, ...g('khu-lo-nau'), category: 'Máy móc', caption: 'Khu vực lò nấu và tủ điều khiển' },
  { id: 28, ...g('dong-tam-lot-tam-ghi'), category: 'Sản phẩm', caption: 'Tấm lót, tấm ghi các loại' },
  { id: 29, ...g('thanh-duc-lo-bat-vit'), category: 'Sản phẩm', caption: 'Thanh đúc có lỗ bắt vít' },
  { id: 30, ...g('tam-lot-xep-lo'), category: 'Sản phẩm', caption: 'Tấm lót xếp theo lô' },
  { id: 31, ...g('non-nghien-thanh-pham'), category: 'Sản phẩm', caption: 'Nón nghiền sau khi đúc và gia công' },
  { id: 32, ...g('non-nghien-gia-cong'), category: 'Sản phẩm', caption: 'Nón nghiền – bề mặt đã gia công' },
  { id: 33, ...g('cum-duc-bi-tam-lot'), category: 'Sản xuất & gia công', caption: 'Cụm đúc tấm lót và bi nghiền sau khi ra khuôn' },
  { id: 34, ...g('cay-duc-tam-lot'), category: 'Sản xuất & gia công', caption: 'Cây đúc tấm lót và bi nghiền' },
  { id: 35, ...g('bi-nghien-dong-thung'), category: 'Sản xuất & gia công', caption: 'Bi nghiền đóng thùng sau khi đúc' },
  { id: 36, ...g('khuon-duc-banh-rang'), category: 'Sản xuất & gia công', caption: 'Khuôn đúc chi tiết dạng bánh răng' },
  { id: 37, ...g('khu-lam-khuon-cat'), category: 'Sản xuất & gia công', caption: 'Khu vực làm khuôn cát' },
];
