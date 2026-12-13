import { useRef, useState } from 'react';
import { SITE } from '../data/site';
import { IconPlay } from './Icons';

export default function VideoIntro() {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    setStarted(true);
    v.muted = false;
    v.play().catch(() => {
      v.muted = true;
      v.play().catch(() => {});
    });
  };

  return (
    <section id="video" className="section section--video">
      <div className="container video">
        <div className="video__text reveal">
          <p className="eyebrow">Chào mừng</p>
          <h2>Chào mừng đến với Lộc Cường</h2>
          <p>
            Cùng xem video giới thiệu ngắn về {SITE.fullName.replace('CÔNG TY TNHH', 'Công ty TNHH').replace('CKĐ LỘC CƯỜNG', 'CKĐ Lộc Cường')} — nơi mỗi sản phẩm được tạo nên từ sự tận tâm và trách nhiệm với khách hàng.
          </p>
          <blockquote>“{SITE.slogan}”</blockquote>
        </div>
        <div className="video__player reveal">
          <video
            ref={ref}
            src="/video/gioi-thieu.mp4"
            poster="/video/gioi-thieu-poster.webp"
            controls={started}
            playsInline
            preload="none"
            onEnded={() => setStarted(false)}
          />
          {!started && (
            <button className="video__play" onClick={play} aria-label="Phát video giới thiệu">
              <span>
                <IconPlay width={34} height={34} />
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
