import { SITE } from '../data/site';
import { IconArrow, IconPhone } from './Icons';

export default function CtaBand() {
  return (
    <section className="cta">
      <div className="container cta__inner reveal">
        <div>
          <h2>Bạn cần báo giá phụ tùng hoặc thiết bị?</h2>
          <p>Gửi mẫu, bản vẽ hoặc thông số máy — Lộc Cường sẽ tư vấn và phản hồi sớm nhất.</p>
        </div>
        <div className="cta__actions">
          <a className="btn btn--dark" href={`tel:${SITE.phone}`}>
            <IconPhone width={18} height={18} /> {SITE.phoneDisplay}
          </a>
          <a
            className="btn btn--white"
            href="#lien-he"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('lien-he')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Gửi yêu cầu <IconArrow width={18} height={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
