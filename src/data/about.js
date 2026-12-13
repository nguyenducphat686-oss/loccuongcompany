import { SITE } from './site';

// Nội dung phần GIỚI THIỆU. Đây là nội dung mẫu mang tính khái quát, chưa có số liệu chính thức.
// Hãy sửa lại cho đúng thực tế doanh nghiệp. Mục "timeline" để trống năm sẽ hiển thị "Đang cập nhật".
export const ABOUT_TABS = [
  {
    id: 'tong-quan',
    label: 'Tổng quan',
    title: 'Tổng quan về công ty',
    image: '/images/gallery/xuong-tong-quan.webp',
    facts: [
      ['Tên công ty', SITE.fullName],
      ['Ngày thành lập', SITE.founded],
      ['Mã số thuế', SITE.taxCode],
      [SITE.directorTitle, SITE.director],
      ['Địa chỉ', SITE.addressText],
    ],
    paragraphs: [
      'Công ty TNHH MTV CKĐ Lộc Cường được thành lập ngày 25/10/2012, hoạt động trong lĩnh vực cơ khí, đúc và gia công các chi tiết, phụ tùng bằng thép phục vụ sản xuất công nghiệp.',
      'Chúng tôi lấy chất lượng sản phẩm và sự tin cậy trong hợp tác làm nền tảng: tiếp nhận yêu cầu rõ ràng, sản xuất đúng mẫu – đúng bản vẽ, giao hàng đúng cam kết.',
    ],
  },
  {
    id: 'lich-su',
    label: 'Lịch sử phát triển',
    title: 'Lịch sử hình thành và phát triển',
    image: '/images/gallery/container-thung.webp',
    paragraphs: ['Công ty được thành lập ngày 25/10/2012. Các cột mốc phát triển tiếp theo sẽ được cập nhật tại đây.'],
    timeline: [
      { year: '25/10/2012', text: 'Thành lập Công ty TNHH MTV CKĐ Lộc Cường.' },
      { year: '', text: 'Cột mốc mở rộng nhà xưởng và đầu tư máy móc.' },
      { year: '', text: 'Cột mốc mở rộng thị trường và khách hàng.' },
    ],
  },
  {
    id: 'tam-nhin',
    label: 'Tầm nhìn',
    title: 'Tầm nhìn',
    image: '/images/gallery/bi-nghien.webp',
    paragraphs: [
      'Trở thành đối tác cơ khí đúc đáng tin cậy của các nhà máy, với những sản phẩm bền bỉ và dịch vụ ổn định lâu dài.',
    ],
  },
  {
    id: 'su-menh',
    label: 'Sứ mệnh',
    title: 'Sứ mệnh',
    image: '/images/gallery/tam-lot-may-2000.webp',
    paragraphs: [
      'Cung cấp phụ tùng, chi tiết cơ khí đạt chất lượng, giúp khách hàng vận hành thiết bị hiệu quả và tiết kiệm chi phí bảo trì.',
    ],
  },
  {
    id: 'gia-tri',
    label: 'Giá trị cốt lõi',
    title: 'Giá trị cốt lõi',
    image: '/images/gallery/gia-cong-luoi.webp',
    list: [
      ['Chất lượng', 'Kiểm soát sản phẩm trước khi giao đến khách hàng.'],
      ['Uy tín', 'Giữ lời hứa về tiến độ, thông tin và cam kết.'],
      ['Tận tâm', 'Lắng nghe nhu cầu và tư vấn giải pháp phù hợp.'],
      ['Phát triển bền vững', 'Đầu tư lâu dài vào con người và năng lực sản xuất.'],
    ],
  },
  {
    id: 'linh-vuc',
    label: 'Lĩnh vực hoạt động',
    title: 'Lĩnh vực hoạt động',
    image: '/images/gallery/phu-tung-mon.webp',
    list: [
      ['Cơ khí đúc', 'Đúc chi tiết, phụ tùng thép theo mẫu và bản vẽ.'],
      ['Gia công', 'Gia công, hoàn thiện các chi tiết cơ khí.'],
      ['Phụ tùng chịu mài mòn', 'Tấm lót, tấm ghi, bi nghiền và các chi tiết liên quan.'],
    ],
  },
];
