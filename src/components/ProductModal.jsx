import { useEffect, useRef } from 'react';
import { IconArrow, IconClose, IconPhone } from './Icons';
import { SITE } from '../data/site';

export default function ProductModal({ product, onClose, onQuote }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const prev = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={product.name} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal__box">
        <button ref={closeRef} className="modal__close" onClick={onClose} aria-label="Đóng">
          <IconClose />
        </button>
        <div className="modal__media">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="modal__content">
          <span className="product__tag product__tag--static">{product.category}</span>
          <h3>{product.name}</h3>
          <p>{product.description || product.summary}</p>
          {product.specs?.length > 0 && (
            <>
              <h4>Thông số kỹ thuật</h4>
              <table className="spec-table">
                <tbody>
                  {product.specs.map((s) => (
                    <tr key={s.label}>
                      <th scope="row">{s.label}</th>
                      <td>{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
          <div className="modal__actions">
            <button className="btn btn--primary" onClick={() => onQuote(product.name)}>
              Yêu cầu báo giá <IconArrow width={18} height={18} />
            </button>
            <a className="btn btn--outline" href={`tel:${SITE.phone}`}>
              <IconPhone width={18} height={18} /> {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
