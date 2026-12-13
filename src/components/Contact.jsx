import { SITE } from '../data/site';
import { IconMail, IconPhone, IconPin, IconChat } from './Icons';
import ContactForm from './ContactForm';

export default function Contact({ data, product, onProductChange }) {
  return (
    <section id="lien-he" className="section">
      <div className="container">
        <header className="section__head reveal">
          <p className="eyebrow">Liên hệ</p>
          <h2>Liên hệ &amp; gửi yêu cầu</h2>
          <p className="section__sub">Gọi trực tiếp hoặc để lại thông tin, chúng tôi sẽ phản hồi sớm nhất.</p>
        </header>

        <div className="contact reveal">
          <div className="contact__info">
            <h3>{SITE.fullName}</h3>
            <p className="contact__legal">Mã số thuế: {SITE.taxCode} · {SITE.directorTitle}: {SITE.director}</p>
            <ul className="contact__list">
              <li>
                <IconPhone />
                <div>
                  <span>Hotline</span>
                  <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
                </div>
              </li>
              <li>
                <IconMail />
                <div>
                  <span>Email</span>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </div>
              </li>
              <li>
                <IconPin />
                <div>
                  <span>Địa chỉ</span>
                  {SITE.addressText && <p>{SITE.addressText}</p>}
                  <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
                    Xem vị trí trên Google Maps
                  </a>
                </div>
              </li>
            </ul>

            <div className="contact__buttons">
              <a className="btn btn--primary" href={`tel:${SITE.phone}`}>
                <IconPhone width={18} height={18} /> Gọi ngay
              </a>
              <a className="btn btn--dark" href={`mailto:${SITE.email}`}>
                <IconMail width={18} height={18} /> Gửi email
              </a>
              <a className="btn btn--outline" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
                <IconPin width={18} height={18} /> Chỉ đường
              </a>
              <a
                className="btn btn--outline"
                href="#form-lien-he"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('form-lien-he')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  setTimeout(() => document.getElementById('cf-name')?.focus({ preventScroll: true }), 500);
                }}
              >
                <IconChat width={18} height={18} /> Liên hệ tư vấn
              </a>
            </div>
          </div>

          <ContactForm data={data} product={product} onProductChange={onProductChange} />
        </div>
      </div>
    </section>
  );
}
