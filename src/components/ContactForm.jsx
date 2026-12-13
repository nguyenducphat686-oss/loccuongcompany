import { useState } from 'react';
import { EMAILJS, SITE } from '../data/site';
import { IconAlert, IconCheck } from './Icons';

const PHONE_RE = /^(\+?84|0)(\d[\s.-]?){8,10}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COOLDOWN_MS = 30000;
const OTHER = 'Sản phẩm khác / chưa rõ';

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Vui lòng nhập họ và tên.';
  if (!PHONE_RE.test(v.phone.trim())) e.phone = 'Số điện thoại chưa hợp lệ (ví dụ 0912345678).';
  if (v.email.trim() && !EMAIL_RE.test(v.email.trim())) e.email = 'Email chưa hợp lệ.';
  if (v.message.trim().length < 10) e.message = 'Vui lòng mô tả nhu cầu (tối thiểu 10 ký tự).';
  if (v.message.length > 2000) e.message = 'Nội dung quá dài (tối đa 2000 ký tự).';
  return e;
}

export default function ContactForm({ data, product, onProductChange }) {
  const [values, setValues] = useState({ name: '', phone: '', email: '', message: '', website: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const sending = status.type === 'sending';

  const selectedProduct = product || '';
  const set = (k) => (e) => setValues((s) => ({ ...s, [k]: e.target.value }));

  const mailtoFallback = () => {
    const body = `Họ tên: ${values.name}\nĐiện thoại: ${values.phone}\nEmail: ${values.email}\nSản phẩm: ${selectedProduct || OTHER}\n\n${values.message}`;
    return `mailto:${SITE.email}?subject=${encodeURIComponent('Yêu cầu từ website Lộc Cường')}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (sending) return;
    if (values.website) return; // honeypot: bot

    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus({ type: 'error', text: 'Vui lòng kiểm tra lại các trường được đánh dấu.' });
      const first = Object.keys(errs)[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }

    try {
      const last = Number(localStorage.getItem('lc_last_submit') || 0);
      if (Date.now() - last < COOLDOWN_MS) {
        setStatus({ type: 'error', text: 'Bạn vừa gửi yêu cầu. Vui lòng đợi ít giây rồi thử lại.' });
        return;
      }
    } catch {
      /* bỏ qua */
    }

    if (!EMAILJS.serviceId || !EMAILJS.templateId || !EMAILJS.publicKey) {
      setStatus({ type: 'config', text: 'Chức năng gửi biểu mẫu chưa được cấu hình. Bạn có thể gọi hotline hoặc gửi bằng ứng dụng email bên dưới.' });
      return;
    }

    setStatus({ type: 'sending', text: 'Đang gửi yêu cầu...' });
    try {
      const emailjs = (await import('@emailjs/browser')).default;
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          to_email: SITE.formEmail,
          from_name: values.name.trim(),
          phone: values.phone.trim(),
          from_email: values.email.trim() || 'Không cung cấp',
          reply_to: values.email.trim() || SITE.email,
          product: selectedProduct || OTHER,
          message: values.message.trim(),
          sent_at: new Date().toLocaleString('vi-VN'),
        },
        { publicKey: EMAILJS.publicKey }
      );
      try {
        localStorage.setItem('lc_last_submit', String(Date.now()));
      } catch {
        /* bỏ qua */
      }
      setStatus({ type: 'success', text: 'Đã gửi yêu cầu thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.' });
      setValues({ name: '', phone: '', email: '', message: '', website: '' });
      setErrors({});
      onProductChange('');
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus({ type: 'error', text: 'Gửi không thành công. Vui lòng thử lại hoặc gọi hotline hoặc gửi bằng ứng dụng email.' });
    }
  };

  const showFallback = status.type === 'error' || status.type === 'config';

  return (
    <form className="form" id="form-lien-he" onSubmit={onSubmit} noValidate>
      <h3>Gửi yêu cầu tư vấn / báo giá</h3>

      <div className="field">
        <label htmlFor="cf-name">Họ và tên *</label>
        <input id="cf-name" value={values.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-name' : undefined} />
        {errors.name && <small className="field__err" id="err-name">{errors.name}</small>}
      </div>

      <div className="form__row">
        <div className="field">
          <label htmlFor="cf-phone">Số điện thoại *</label>
          <input id="cf-phone" type="tel" inputMode="tel" value={values.phone} onChange={set('phone')} autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'err-phone' : undefined} />
          {errors.phone && <small className="field__err" id="err-phone">{errors.phone}</small>}
        </div>
        <div className="field">
          <label htmlFor="cf-email">Email</label>
          <input id="cf-email" type="email" value={values.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'err-email' : undefined} />
          {errors.email && <small className="field__err" id="err-email">{errors.email}</small>}
        </div>
      </div>

      <div className="field">
        <label htmlFor="cf-product">Sản phẩm quan tâm</label>
        <select id="cf-product" value={selectedProduct} onChange={(e) => onProductChange(e.target.value)}>
          <option value="">{OTHER}</option>
          {data.products.map((p) => (
            <option key={p.id} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="cf-message">Nội dung cần hỗ trợ *</label>
        <textarea id="cf-message" rows={5} value={values.message} onChange={set('message')} placeholder="Ví dụ: loại máy, kích thước, số lượng cần đặt..." aria-invalid={!!errors.message} aria-describedby={errors.message ? 'err-message' : undefined} />
        {errors.message && <small className="field__err" id="err-message">{errors.message}</small>}
      </div>

      {/* Ô chống spam — người dùng thật không thấy */}
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
        </label>
      </div>

      <button className="btn btn--primary btn--block" type="submit" disabled={sending}>
        {sending ? 'ĐANG GỬI...' : 'GỬI YÊU CẦU'}
      </button>

      <div aria-live="polite">
        {status.type !== 'idle' && status.type !== 'sending' && (
          <p className={`notice notice--${status.type === 'success' ? 'ok' : 'err'}`} role={status.type === 'success' ? 'status' : 'alert'}>
            {status.type === 'success' ? <IconCheck width={18} height={18} /> : <IconAlert width={18} height={18} />}
            <span>
              {status.text}
              {showFallback && (
                <>
                  {' '}
                  <a href={mailtoFallback()}>Gửi bằng ứng dụng email</a> · <a href={`tel:${SITE.phone}`}>Gọi {SITE.phoneDisplay}</a>
                </>
              )}
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
