const KEY_PREFIX = 'ep3_';

export const Storage = {
  set(key, value) {
    localStorage.setItem(KEY_PREFIX + key, JSON.stringify(value));
  },

  get(key, fallback = null) {
    const raw = localStorage.getItem(KEY_PREFIX + key);
    return raw ? JSON.parse(raw) : fallback;
  },

  remove(key) {
    localStorage.removeItem(KEY_PREFIX + key);
  }
};
