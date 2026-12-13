import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GALLERY, GALLERY_CATEGORIES } from '../data/gallery';
import { IconClose, IconLeft, IconRight } from './Icons';

export default function Gallery() {
  const [cat, setCat] = useState('Tất cả');
  const [index, setIndex] = useState(null);

  const cats = useMemo(
    () => ['Tất cả', ...GALLERY_CATEGORIES.filter((c) => GALLERY.some((g) => g.category === c))],
    []
  );
  const items = useMemo(() => (cat === 'Tất cả' ? GALLERY : GALLERY.filter((g) => g.category === cat)), [cat]);

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + items.length) % items.length), [items.length]);
  const next = useCallback(() => setIndex((i) => (i + 1) % items.length), [items.length]);

  return (
    <section id="hinh-anh" className="section section--alt">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">Hình ảnh</p>
          <h2>Hình ảnh hoạt động</h2>
          <p className="section__sub">Bấm vào ảnh để phóng to.</p>
        </header>

        <div className="chips chips--center reveal" role="group" aria-label="Lọc hình ảnh">
          {cats.map((c) => (
            <button key={c} className={`chip${cat === c ? ' is-active' : ''}`} onClick={() => setCat(c)} aria-pressed={cat === c}>
              {c}
            </button>
          ))}
        </div>

        <div className="gallery">
          {items.map((g, i) => (
            <button key={g.id} className="gallery__item" onClick={() => setIndex(i)} aria-label={`Phóng to: ${g.caption}`}>
              <img src={g.thumb} alt={g.caption} loading="lazy" decoding="async" />
              <span className="gallery__cap">{g.caption}</span>
            </button>
          ))}
        </div>
      </div>

      {index !== null && items[index] && (
        <Lightbox item={items[index]} total={items.length} index={index} onClose={close} onPrev={prev} onNext={next} />
      )}
    </section>
  );
}

function Lightbox({ item, index, total, onClose, onPrev, onNext }) {
  const touch = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, onPrev, onNext]);

  const onTouchEnd = (e) => {
    if (touch.current == null) return;
    const dx = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(dx) > 50) (dx > 0 ? onPrev : onNext)();
    touch.current = null;
  };

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Xem ảnh phóng to"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      <button className="lightbox__btn lightbox__close" onClick={onClose} aria-label="Đóng">
        <IconClose />
      </button>
      {total > 1 && (
        <button className="lightbox__btn lightbox__prev" onClick={onPrev} aria-label="Ảnh trước">
          <IconLeft />
        </button>
      )}
      <figure className="lightbox__fig">
        <img src={item.src} alt={item.caption} />
        <figcaption>
          {item.caption} <small>({index + 1}/{total})</small>
        </figcaption>
      </figure>
      {total > 1 && (
        <button className="lightbox__btn lightbox__next" onClick={onNext} aria-label="Ảnh sau">
          <IconRight />
        </button>
      )}
    </div>
  );
}
