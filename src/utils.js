// Utilidades comunes
export function $(sel, ctx = document) { return ctx.querySelector(sel); }
export function $$(sel, ctx = document) { return Array.from(ctx.querySelectorAll(sel)); }

export function uuid() {
  // UUID v4 simple
  const buf = new Uint8Array(16);
  crypto.getRandomValues(buf);
  buf[6] = (buf[6] & 0x0f) | 0x40;
  buf[8] = (buf[8] & 0x3f) | 0x80;
  const toHex = (n) => n.toString(16).padStart(2, '0');
  const hex = [...buf].map(toHex).join('');
  return `${hex.substr(0,8)}-${hex.substr(8,4)}-${hex.substr(12,4)}-${hex.substr(16,4)}-${hex.substr(20)}`;
}

export function bytesToHex(bytes) {
  return [...bytes].map(b => b.toString(16).padStart(2, '0')).join('');
}
export function hexToBytes(hex) {
  if (!hex) return new Uint8Array();
  const arr = new Uint8Array(hex.length / 2);
  for (let i = 0; i < arr.length; i++) {
    arr[i] = parseInt(hex.substr(i*2, 2), 16);
  }
  return arr;
}

export async function sha256(data) {
  const enc = typeof data === 'string' ? new TextEncoder().encode(data) : data;
  const buf = await crypto.subtle.digest('SHA-256', enc);
  return new Uint8Array(buf);
}

export function emailRegex() {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
}
