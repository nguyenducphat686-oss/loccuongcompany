import { useEffect, useState } from 'react';
import { SITE } from '../data/site';
import { IconChat, IconPhone, IconUp } from './Icons';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="floating">
      {showTop && (
        <button className="floating__btn floating__btn--top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Lên đầu trang">
          <IconUp />
        </button>
      )}
      <a
        className="floating__btn floating__btn--contact"
        href="#lien-he"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('lien-he')?.scrollIntoView({ behavior: 'smooth' });
        }}
        aria-label="Liên hệ tư vấn"
      >
        <IconChat />
        <span>Liên hệ</span>
      </a>
      <a className="floating__btn floating__btn--call" href={`tel:${SITE.phone}`} aria-label={`Gọi ngay ${SITE.phoneDisplay}`}>
        <IconPhone />
        <span>Gọi ngay</span>
      </a>
    </div>
  );
}
