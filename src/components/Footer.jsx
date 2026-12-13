import { NAV, SITE } from '../data/site';
import { IconMail, IconPhone, IconPin } from './Icons';

export default function Footer() {
  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <img className="footer__logo" src={SITE.logoLight} alt="Logo Lộc Cường" width="72" height="80" loading="lazy" />
          <p className="footer__slogan">“{SITE.slogan}”</p>
        </div>
        <nav aria-label="Liên kết nhanh">
          <h4>Liên kết nhanh</h4>
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={(e) => go(e, n.id)}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h4>{SITE.fullName}</h4>
          <p className="footer__legal">Mã số thuế: {SITE.taxCode}<br />{SITE.directorTitle}: {SITE.director}<br />Thành lập: {SITE.founded}</p>
          <ul className="footer__contact">
            <li>
              <IconPhone width={16} height={16} /> <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
            </li>
            <li>
              <IconMail width={16} height={16} /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <IconPin width={16} height={16} />
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
                {SITE.addressText || 'Xem trên Google Maps'}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer__bar">
        <div className="container">
          © {new Date().getFullYear()} {SITE.fullName}. Bảo lưu mọi quyền.
        </div>
      </div>
    </footer>
  );
}
