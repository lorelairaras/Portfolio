// localStorage can throw (Safari private mode, blocked site data, quota),
// so every access goes through these helpers. Callers get a fallback
// value or an { ok, error } result instead of an exception.

export function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch (error) {
    const quota =
      error && (error.name === "QuotaExceededError" || error.name === "NS_ERROR_DOM_QUOTA_REACHED" || error.code === 22);
    return { ok: false, error: quota ? "quota" : "unavailable" };
  }
}

export function storageAvailable() {
  try {
    const k = "__lr_test__";
    window.localStorage.setItem(k, "1");
    window.localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}
