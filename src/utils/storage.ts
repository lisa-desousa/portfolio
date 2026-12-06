// localStorage throws when the browser blocks site data. The site then still works,
// it just doesn't remember the visitor's choices.

export function loadSetting(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function saveSetting(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // not saved: the choice still applies until the page is reloaded
  }
}
