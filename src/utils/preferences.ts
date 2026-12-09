export function readPreference(key: "theme" | "lang") {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writePreference(key: "theme" | "lang", value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // The current session still uses the preference in React state.
  }
}
