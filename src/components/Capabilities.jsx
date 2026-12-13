import { CAPABILITY_BLOCKS, FEATURED_PRODUCTS, PROCESS_STEPS } from '../data/capabilities';
import { IconCheck } from './Icons';

export default function Capabilities({ data }) {
  const featured = FEATURED_PRODUCTS.map((id) => data.products.find((p) => p.id === id)).filter(Boolean);

  return (
    <section id="nang-luc" className="section section--dark">
      <div className="container">
        <header className="section__head section__head--light reveal">
          <p className="eyebrow">Năng lực sản xuất</p>
          <h2>Năng lực của Lộc Cường</h2>
          <p className="section__sub">Máy móc, nhà xưởng và quy trình sản xuất phục vụ đơn hàng theo mẫu và bản vẽ.</p>
        </header>

        <div className="cap-blocks">
          {CAPABILITY_BLOCKS.map((b, i) => (
            <article className={`cap reveal${i % 2 ? ' cap--rev' : ''}`} key={b.id}>
              <figure className="cap__img">
                <img src={b.image} alt={b.title} loading="lazy" decoding="async" />
              </figure>
              <div className="cap__text">
                <h3>{b.title}</h3>
                <p>{b.text}</p>
                <ul>
                  {b.details.map((d) => (
                    <li key={d}>
                      <IconCheck width={16} height={16} /> {d}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="process reveal">
          <h3>Quy trình sản xuất</h3>
          <ol>
            {PROCESS_STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="process__n">{String(i + 1).padStart(2, '0')}</span>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>

        {featured.length > 0 && (
          <div className="featured reveal">
            <h3>Sản phẩm tiêu biểu</h3>
            <div className="featured__grid">
              {featured.map((p) => (
                <a
                  key={p.id}
                  className="featured__item"
                  href="#san-pham"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('san-pham')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <img src={p.image} alt={p.name} loading="lazy" decoding="async" />
                  <span>{p.name}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
