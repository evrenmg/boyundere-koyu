const TOKEN_KEY = 'koy_token';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t) => localStorage.setItem(TOKEN_KEY, t);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);
export const imageUrl = (img) => `/uploads/${img.fileName}`;

async function request(path, { method = 'GET', body, form } = {}) {
  const headers = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  let payload;
  if (form) payload = form;
  else if (body) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }
  const res = await fetch(`/api${path}`, { method, headers, body: payload });
  if (res.status === 401 && token && path !== '/auth/login') {
    clearToken();
    window.location.href = '/yonetim/giris';
  }
  if (!res.ok) {
    let msg = 'Bir hata oluştu';
    try { msg = (await res.json()).message || msg; } catch { /* boş yanıt */ }
    throw new Error(msg);
  }
  return res.status === 204 ? null : res.json();
}

export const api = {
  login: (username, password) => request('/auth/login', { method: 'POST', body: { username, password } }),
  announcements: () => request('/announcements'),
  announcement: (id) => request(`/announcements/${id}`),
  saveAnnouncement: (a) => a.id
    ? request(`/announcements/${a.id}`, { method: 'PUT', body: a })
    : request('/announcements', { method: 'POST', body: a }),
  deleteAnnouncement: (id) => request(`/announcements/${id}`, { method: 'DELETE' }),
  gallery: () => request('/gallery'),
  uploadImage: (file, title) => {
    const form = new FormData();
    form.append('file', file);
    if (title) form.append('title', title);
    return request('/gallery', { method: 'POST', form });
  },
  deleteImage: (id) => request(`/gallery/${id}`, { method: 'DELETE' }),
  guestbook: () => request('/guestbook'),
  addGuestbook: (e) => request('/guestbook', { method: 'POST', body: e }),
  villagers: () => request('/villagers'),
  addVillager: (v) => request('/villagers', { method: 'POST', body: v }),
  // kind: 'guestbook' | 'villagers'
  adminList: (kind) => request(`/admin/${kind}`),
  adminApprove: (kind, id) => request(`/admin/${kind}/${id}/approve`, { method: 'PUT' }),
  adminDelete: (kind, id) => request(`/admin/${kind}/${id}`, { method: 'DELETE' }),
};

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
