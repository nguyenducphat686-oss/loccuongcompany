import { useEffect, useState } from 'react';
import { SITE } from '../data/site';
import { IconArrow, IconPhone, IconPlay } from './Icons';

const SLIDES = [
  { src: '/images/gallery/bi-nghien.webp', pos: 'center 60%' },
  { src: '/images/gallery/may-nghien-son-cam.webp', pos: 'center 55%' },
  { src: '/images/gallery/may-nghien-tai-xuong.webp', pos: 'center 50%' },
];

const scrollTo = (e, id) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="trang-chu" className="hero">
      {SLIDES.map((s, idx) => (
        <img
          key={s.src}
          className={`hero__bg${idx === i ? ' is-on' : ''}`}
          src={s.src}
          alt=""
          style={{ objectPosition: s.pos }}
          fetchPriority={idx === 0 ? 'high' : 'low'}
          loading={idx === 0 ? 'eager' : 'lazy'}
          decoding="async"
        />
      ))}
      <div className="hero__overlay" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="container hero__content">
        <p className="eyebrow">Cơ khí · Đúc · Gia công</p>
        <h1>
          Công ty TNHH MTV CKĐ <span>Lộc Cường</span>
        </h1>
        <p className="hero__slogan">“{SITE.slogan}”</p>
        <p className="hero__lead">
          Sản xuất và gia công phụ tùng thép chịu mài mòn: máy nghiền bi, má nghiền, nón nghiền, búa nghiền, tấm lót, bi nghiền — theo mẫu và bản vẽ của khách hàng.
        </p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#san-pham" onClick={(e) => scrollTo(e, 'san-pham')}>
            Xem sản phẩm <IconArrow width={18} height={18} />
          </a>
          <a className="btn btn--ghost" href="#lien-he" onClick={(e) => scrollTo(e, 'lien-he')}>
            Liên hệ tư vấn
          </a>
          <a className="btn btn--ghost" href="#video" onClick={(e) => scrollTo(e, 'video')}>
            <IconPlay width={18} height={18} /> Xem video
          </a>
        </div>
        <a className="hero__phone" href={`tel:${SITE.phone}`}>
          <IconPhone width={20} height={20} />
          <span>
            Hotline tư vấn
            <b>{SITE.phoneDisplay}</b>
          </span>
        </a>
      </div>
      <div className="hero__dots" aria-hidden="true">
        {SLIDES.map((s, idx) => (
          <span key={s.src} className={idx === i ? 'is-on' : ''} />
        ))}
      </div>
    </section>
  );
}
