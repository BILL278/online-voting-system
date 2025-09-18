
// Standalone mock API (no backend required)
// Provides the same shape as axios: api.get/post/delete => Promise<{ data }>
function loadItems() {
  const raw = localStorage.getItem('ov_items');
  if (raw) return JSON.parse(raw);
  // seed with sample items
  const seed = [
    { id: 1, title: '選項 A', desc: '示範項目 A', vote_count: 0 },
    { id: 2, title: '選項 B', desc: '示範項目 B', vote_count: 0 },
    { id: 3, title: '選項 C', desc: '示範項目 C', vote_count: 0 },
  ];
  localStorage.setItem('ov_items', JSON.stringify(seed));
  return seed;
}
function saveItems(items) {
  localStorage.setItem('ov_items', JSON.stringify(items));
}

function parseIdFromPath(path) {
  const m = path.match(/\/(\d+)(?:$|\?)/);
  return m ? Number(m[1]) : null;
}

export const api = {
  async get(path) {
    if (path === '/votes/items' || path === '/admin/items') {
      const items = loadItems();
      return { data: items };
    }
    throw new Error('Unknown GET ' + path);
  },
  async post(path, body) {
    if (path === '/votes/select') {
      const items = loadItems();
      const ids = Array.isArray(body?.ids) ? body.ids.map(Number) : [];
      const updated = items.map(it => ids.includes(it.id) ? { ...it, vote_count: it.vote_count + 1 } : it);
      saveItems(updated);
      return { data: { ok: true } };
    }
    if (path === '/admin/items') {
      const items = loadItems();
      const nextId = items.reduce((m, it) => Math.max(m, it.id), 0) + 1;
      const title = (body?.title ?? '').toString().trim();
      const desc = (body?.desc ?? '').toString().trim();
      const newItem = { id: nextId, title, desc, vote_count: 0 };
      items.push(newItem);
      saveItems(items);
      return { data: newItem };
    }
    throw new Error('Unknown POST ' + path);
  },
  async delete(path) {
    if (path.startsWith('/admin/items/')) {
      const id = parseIdFromPath(path);
      const items = loadItems();
      const filtered = items.filter(it => it.id !== id);
      saveItems(filtered);
      return { data: { ok: true } };
    }
    throw new Error('Unknown DELETE ' + path);
  }
};
