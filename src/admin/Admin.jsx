import { useEffect, useMemo, useRef, useState } from 'react';
import { ADMIN_PASSWORD, SITE } from '../data/site';
import defaultData from '../data/products.json';
import { GALLERY } from '../data/gallery';
import { hasLocalOverride, loadProducts, resetProducts, saveProducts } from '../hooks/useProducts';

const EMPTY = { id: '', name: '', category: '', image: '', summary: '', description: '', specs: [] };

const slug = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// Thu nhỏ ảnh tải lên để lưu gọn trong trình duyệt (tối đa 1000px, WebP)
function fileToDataUrl(file, max = 1000) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const r = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * r);
      c.height = Math.round(img.height * r);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/webp', 0.8));
    };
    img.onerror = () => reject(new Error('Không đọc được ảnh.'));
    img.src = url;
  });
}

export default function Admin() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('lc_admin') === '1');
  const [pw, setPw] = useState('');
  const [pwErr, setPwErr] = useState('');

  useEffect(() => {
    document.title = 'Quản trị sản phẩm – Lộc Cường';
    const m = document.createElement('meta');
    m.name = 'robots';
    m.content = 'noindex,nofollow';
    document.head.appendChild(m);
    return () => m.remove();
  }, []);

  if (!ADMIN_PASSWORD) {
    return (
      <div className="admin admin--center">
        <div className="admin__box">
          <h1>Quản trị sản phẩm</h1>
          <p>
            Chưa đặt mật khẩu quản trị. Hãy khai báo biến <code>VITE_ADMIN_PASSWORD</code> trong file <code>.env</code> (hoặc trong Environment Variables của Vercel) rồi build lại website.
          </p>
          <a className="btn btn--outline" href="#/">← Về trang chủ</a>
        </div>
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="admin admin--center">
        <form
          className="admin__box"
          onSubmit={(e) => {
            e.preventDefault();
            if (pw === ADMIN_PASSWORD) {
              sessionStorage.setItem('lc_admin', '1');
              setAuthed(true);
            } else setPwErr('Sai mật khẩu.');
          }}
        >
          <img src={SITE.logo} alt="Lộc Cường" height="44" />
          <h1>Đăng nhập quản trị</h1>
          <div className="field">
            <label htmlFor="ad-pw">Mật khẩu</label>
            <input id="ad-pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus />
            {pwErr && <small className="field__err">{pwErr}</small>}
          </div>
          <button className="btn btn--primary btn--block">Đăng nhập</button>
          <a className="admin__back" href="#/">← Về trang chủ</a>
        </form>
      </div>
    );
  }

  return <Panel onLogout={() => { sessionStorage.removeItem('lc_admin'); setAuthed(false); }} />;
}

function Panel({ onLogout }) {
  const [data, setData] = useState(loadProducts);
  const [editing, setEditing] = useState(null); // null | object
  const [isNew, setIsNew] = useState(false);
  const [msg, setMsg] = useState('');
  const [local, setLocal] = useState(hasLocalOverride());
  const importRef = useRef(null);

  const flash = (t) => {
    setMsg(t);
    setTimeout(() => setMsg(''), 4000);
  };

  const commit = (next) => {
    try {
      saveProducts(next);
      setData(next);
      setLocal(true);
    } catch {
      flash('Không lưu được: bộ nhớ trình duyệt đầy. Hãy dùng ảnh nhỏ hơn hoặc đường dẫn ảnh thay vì tải lên.');
    }
  };

  const startNew = () => {
    setEditing({ ...EMPTY, category: data.categories[0] || '' });
    setIsNew(true);
  };
  const startEdit = (p) => {
    setEditing(JSON.parse(JSON.stringify(p)));
    setIsNew(false);
  };

  const submit = (p) => {
    const product = { ...p, name: p.name.trim(), id: p.id || slug(p.name) || `sp-${Date.now()}` };
    if (isNew && data.products.some((x) => x.id === product.id)) product.id = `${product.id}-${Date.now().toString(36)}`;
    const categories = data.categories.includes(product.category) || !product.category ? data.categories : [...data.categories, product.category];
    const products = isNew ? [...data.products, product] : data.products.map((x) => (x.id === p.id ? product : x));
    commit({ ...data, categories, products });
    setEditing(null);
    flash(isNew ? 'Đã thêm sản phẩm.' : 'Đã lưu thay đổi.');
  };

  const remove = (p) => {
    if (!window.confirm(`Xóa sản phẩm "${p.name}"?`)) return;
    commit({ ...data, products: data.products.filter((x) => x.id !== p.id) });
    flash('Đã xóa sản phẩm.');
  };

  const move = (i, d) => {
    const arr = [...data.products];
    const j = i + d;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    commit({ ...data, products: arr });
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'products.json';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importJson = async (file) => {
    try {
      const parsed = JSON.parse(await file.text());
      if (!Array.isArray(parsed.products) || !Array.isArray(parsed.categories)) throw new Error('bad');
      commit(parsed);
      flash('Đã nhập dữ liệu.');
    } catch {
      flash('File không đúng định dạng products.json.');
    }
  };

  const reset = () => {
    if (!window.confirm('Khôi phục danh sách sản phẩm về dữ liệu gốc trong source code? Các chỉnh sửa trên trình duyệt này sẽ mất.')) return;
    resetProducts();
    setData(defaultData);
    setLocal(false);
    flash('Đã khôi phục dữ liệu gốc.');
  };

  return (
    <div className="admin">
      <div className="container admin__wrap">
        <header className="admin__head">
          <div>
            <h1>Quản trị sản phẩm</h1>
            <p>{data.products.length} sản phẩm · {data.categories.length} danh mục</p>
          </div>
          <div className="admin__head-actions">
            <a className="btn btn--outline btn--sm" href="#/">Xem website</a>
            <button className="btn btn--outline btn--sm" onClick={onLogout}>Đăng xuất</button>
          </div>
        </header>

        <div className="notice notice--warn">
          <span>
            <b>Lưu ý quan trọng:</b> thay đổi tại đây chỉ được lưu <u>trong trình duyệt này</u> để xem thử. Để khách truy cập thấy dữ liệu mới, bấm <b>Xuất products.json</b>, thay file <code>src/data/products.json</code> trong source code và triển khai lại (xem README).
            {local && ' Hiện đang hiển thị dữ liệu đã chỉnh sửa cục bộ.'}
          </span>
        </div>

        {msg && <p className="notice notice--ok" role="status">{msg}</p>}

        <div className="admin__toolbar">
          <button className="btn btn--primary btn--sm" onClick={startNew}>+ Thêm sản phẩm</button>
          <button className="btn btn--dark btn--sm" onClick={exportJson}>Xuất products.json</button>
          <button className="btn btn--outline btn--sm" onClick={() => importRef.current?.click()}>Nhập products.json</button>
          <input ref={importRef} type="file" accept="application/json,.json" hidden onChange={(e) => { e.target.files[0] && importJson(e.target.files[0]); e.target.value = ''; }} />
          <button className="btn btn--outline btn--sm" onClick={reset}>Khôi phục dữ liệu gốc</button>
        </div>

        <div className="admin__table-wrap">
          <table className="admin__table">
            <thead>
              <tr><th>Ảnh</th><th>Tên sản phẩm</th><th>Danh mục</th><th>Thao tác</th></tr>
            </thead>
            <tbody>
              {data.products.map((p, i) => (
                <tr key={p.id}>
                  <td><img src={p.image} alt="" /></td>
                  <td><b>{p.name}</b><small>{p.summary}</small></td>
                  <td>{p.category}</td>
                  <td className="admin__actions">
                    <button onClick={() => move(i, -1)} disabled={i === 0} aria-label="Lên">↑</button>
                    <button onClick={() => move(i, 1)} disabled={i === data.products.length - 1} aria-label="Xuống">↓</button>
                    <button onClick={() => startEdit(p)}>Sửa</button>
                    <button className="danger" onClick={() => remove(p)}>Xóa</button>
                  </td>
                </tr>
              ))}
              {data.products.length === 0 && <tr><td colSpan="4" className="empty">Chưa có sản phẩm.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {editing && <Editor product={editing} isNew={isNew} categories={data.categories} onCancel={() => setEditing(null)} onSave={submit} />}
    </div>
  );
}

function Editor({ product, isNew, categories, onCancel, onSave }) {
  const [p, setP] = useState(product);
  const [err, setErr] = useState('');
  const uniqueImages = useMemo(() => [...new Set(GALLERY.map((g) => g.src))], []);
  const set = (k) => (e) => setP((s) => ({ ...s, [k]: e.target.value }));

  const setSpec = (i, k, v) => setP((s) => ({ ...s, specs: s.specs.map((x, j) => (j === i ? { ...x, [k]: v } : x)) }));

  const upload = async (file) => {
    if (!file) return;
    try {
      setP((s) => ({ ...s, image: '' }));
      const url = await fileToDataUrl(file);
      setP((s) => ({ ...s, image: url }));
    } catch (e) {
      setErr(e.message);
    }
  };

  const save = (e) => {
    e.preventDefault();
    if (!p.name.trim()) return setErr('Vui lòng nhập tên sản phẩm.');
    if (!p.image) return setErr('Vui lòng chọn hoặc tải lên ảnh sản phẩm.');
    onSave({ ...p, specs: p.specs.filter((s) => s.label.trim() && s.value.trim()) });
  };

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Sửa sản phẩm">
      <form className="modal__box modal__box--form" onSubmit={save}>
        <h2>{isNew ? 'Thêm sản phẩm' : 'Sửa sản phẩm'}</h2>

        <div className="field">
          <label htmlFor="e-name">Tên sản phẩm *</label>
          <input id="e-name" value={p.name} onChange={set('name')} />
        </div>

        <div className="field">
          <label htmlFor="e-cat">Danh mục</label>
          <input id="e-cat" list="cats" value={p.category} onChange={set('category')} placeholder="Chọn hoặc gõ danh mục mới" />
          <datalist id="cats">{categories.map((c) => <option key={c} value={c} />)}</datalist>
        </div>

        <div className="field">
          <label>Ảnh sản phẩm *</label>
          <div className="editor__img">
            {p.image ? <img src={p.image} alt="Xem trước" /> : <div className="editor__ph">Chưa có ảnh</div>}
            <div className="editor__img-ctl">
              <label className="btn btn--outline btn--sm">
                Tải ảnh lên
                <input type="file" accept="image/*" hidden onChange={(e) => upload(e.target.files[0])} />
              </label>
              <select value="" onChange={(e) => e.target.value && setP((s) => ({ ...s, image: e.target.value }))} aria-label="Chọn từ thư viện ảnh">
                <option value="">Chọn từ thư viện ảnh…</option>
                {uniqueImages.map((u) => <option key={u} value={u}>{u.split('/').pop()}</option>)}
              </select>
              <input placeholder="hoặc dán đường dẫn ảnh (vd /images/products/ten.webp)" value={p.image.startsWith('data:') ? '' : p.image} onChange={set('image')} />
            </div>
          </div>
        </div>

        <div className="field">
          <label htmlFor="e-sum">Mô tả ngắn</label>
          <textarea id="e-sum" rows={2} value={p.summary} onChange={set('summary')} />
        </div>
        <div className="field">
          <label htmlFor="e-desc">Mô tả chi tiết</label>
          <textarea id="e-desc" rows={4} value={p.description} onChange={set('description')} />
        </div>

        <div className="field">
          <label>Thông số kỹ thuật (nếu có)</label>
          {p.specs.map((s, i) => (
            <div className="editor__spec" key={i}>
              <input placeholder="Tên thông số" value={s.label} onChange={(e) => setSpec(i, 'label', e.target.value)} />
              <input placeholder="Giá trị" value={s.value} onChange={(e) => setSpec(i, 'value', e.target.value)} />
              <button type="button" onClick={() => setP((x) => ({ ...x, specs: x.specs.filter((_, j) => j !== i) }))} aria-label="Xóa dòng">✕</button>
            </div>
          ))}
          <button type="button" className="btn btn--outline btn--sm" onClick={() => setP((x) => ({ ...x, specs: [...x.specs, { label: '', value: '' }] }))}>+ Thêm thông số</button>
        </div>

        {err && <p className="notice notice--err" role="alert">{err}</p>}
        <div className="modal__actions">
          <button className="btn btn--primary" type="submit">Lưu</button>
          <button className="btn btn--outline" type="button" onClick={onCancel}>Hủy</button>
        </div>
      </form>
    </div>
  );
}
