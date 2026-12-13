const ITEMS = [
  {
    title: 'Chất lượng',
    text: 'Kiểm tra sản phẩm trước khi giao.',
    icon: <path d="M12 2 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6l-8-4zm-1.2 13.5-3.3-3.3 1.4-1.4 1.9 1.9 4.4-4.4 1.4 1.4-5.8 5.8z" />,
  },
  {
    title: 'Theo mẫu & bản vẽ',
    text: 'Sản xuất đúng yêu cầu khách hàng.',
    icon: <path d="M4 3h12l4 4v14H4V3zm2 2v14h12V8h-3V5H6zm2 6h8v2H8v-2zm0 4h8v2H8v-2z" />,
  },
  {
    title: 'Tư vấn tận tâm',
    text: 'Hỗ trợ báo giá, giải pháp phù hợp.',
    icon: <path d="M12 3a9 9 0 0 0-9 9v5a3 3 0 0 0 3 3h2v-7H5v-1a7 7 0 0 1 14 0v1h-3v7h3a2 2 0 0 0 2-2v-6a9 9 0 0 0-9-9z" />,
  },
  {
    title: 'Uy tín lâu dài',
    text: 'Chất lượng tạo uy tín, uy tín dựng tương lai.',
    icon: <path d="m12 2 2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.1 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" />,
  },
];

export default function TrustStrip() {
  return (
    <div className="trust reveal">
      <div className="container trust__grid">
        {ITEMS.map((it) => (
          <div className="trust__item" key={it.title}>
            <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true">
              {it.icon}
            </svg>
            <div>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
