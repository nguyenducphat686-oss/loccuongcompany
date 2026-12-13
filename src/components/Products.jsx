import { useMemo, useState } from 'react';
import { IconArrow, IconSearch } from './Icons';
import ProductModal from './ProductModal';

const normalize = (s) =>
  (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd');

export default function Products({ data, onQuote }) {
  const [cat, setCat] = useState('Tất cả');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const categories = useMemo(() => ['Tất cả', ...data.categories], [data.categories]);

  const list = useMemo(() => {
    const q = normalize(query.trim());
    return data.products.filter((p) => {
      if (cat !== 'Tất cả' && p.category !== cat) return false;
      if (!q) return true;
      return normalize(`${p.name} ${p.summary} ${p.category} ${p.description || ''}`).includes(q);
    });
  }, [data.products, cat, query]);

  return (
    <section id="san-pham" className="section">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">Sản phẩm</p>
          <h2>Danh mục sản phẩm</h2>
          <p className="section__sub">Sản xuất theo mẫu và bản vẽ. Gửi yêu cầu để nhận tư vấn và báo giá.</p>
        </header>

        <div className="toolbar reveal">
          <div className="chips" role="group" aria-label="Phân loại sản phẩm">
            {categories.map((c) => (
              <button key={c} className={`chip${cat === c ? ' is-active' : ''}`} onClick={() => setCat(c)} aria-pressed={cat === c}>
                {c}
              </button>
            ))}
          </div>
          <label className="search">
            <IconSearch width={18} height={18} />
            <input
              type="search"
              placeholder="Tìm sản phẩm..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Tìm kiếm sản phẩm"
            />
          </label>
        </div>

        {list.length === 0 ? (
          <p className="empty">Không tìm thấy sản phẩm phù hợp. Hãy thử từ khóa khác hoặc liên hệ để được tư vấn.</p>
        ) : (
          <div className="grid products">
            {list.map((p) => (
              <article className="card product" key={p.id}>
                <button className="product__img" onClick={() => setSelected(p)} aria-label={`Xem chi tiết ${p.name}`}>
                  <img src={p.image} alt={p.name} loading="lazy" decoding="async" />
                  <span className="product__tag">{p.category}</span>
                </button>
                <div className="product__body">
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  {p.specs?.length > 0 && (
                    <ul className="specs">
                      {p.specs.slice(0, 2).map((s) => (
                        <li key={s.label}>
                          <span>{s.label}</span>
                          <b>{s.value}</b>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="product__actions">
                    <button className="btn btn--outline btn--sm" onClick={() => setSelected(p)}>
                      Xem chi tiết
                    </button>
                    <button className="btn btn--primary btn--sm" onClick={() => onQuote(p.name)}>
                      Yêu cầu báo giá <IconArrow width={16} height={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selected && (
        <ProductModal
          product={selected}
          onClose={() => setSelected(null)}
          onQuote={(name) => {
            setSelected(null);
            onQuote(name);
          }}
        />
      )}
    </section>
  );
}
