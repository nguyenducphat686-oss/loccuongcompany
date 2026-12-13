import { useCallback, useEffect, useState } from 'react';
import defaultData from '../data/products.json';

const KEY = 'lc_products_v1';
const EVT = 'lc-products-changed';

export function loadProducts() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.products)) return parsed;
    }
  } catch {
    /* bỏ qua, dùng dữ liệu mặc định */
  }
  return defaultData;
}

export function hasLocalOverride() {
  try {
    return !!localStorage.getItem(KEY);
  } catch {
    return false;
  }
}

export function saveProducts(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
  window.dispatchEvent(new Event(EVT));
}

export function resetProducts() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event(EVT));
}

export default function useProducts() {
  const [data, setData] = useState(loadProducts);
  const refresh = useCallback(() => setData(loadProducts()), []);
  useEffect(() => {
    window.addEventListener(EVT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(EVT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);
  return data;
}
