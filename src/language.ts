export type Language = "es" | "en";

/** A text that exists in every language: leaving one out does not compile. */
export type Text = Record<Language, string>;

const storageKey = "language";

const isLanguage = (value: unknown): value is Language => value === "es" || value === "en";

/** The language chosen before, else the first of the browser's languages that the page speaks, else English. */
export function currentLanguage(): Language {
  const candidates = [remembered(), ...navigator.languages.map((tag) => tag.split("-")[0])];
  return candidates.find(isLanguage) ?? "en";
}

export function rememberLanguage(language: Language) {
  try {
    localStorage.setItem(storageKey, language);
  } catch {
    // The browser does not let the page store anything: the choice lasts until it is closed.
  }
}

function remembered() {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}
