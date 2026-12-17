import { cv } from "./cv";
import type { Language } from "./language";

const otherLanguage = {
  es: { language: "en", name: "English" },
  en: { language: "es", name: "Español" },
} as const;

type Props = {
  language: Language;
  /** Missing when the page is written ahead of time, where no button could work. */
  onChangeLanguage?: (language: Language) => void;
};

export function Page({ language, onChangeLanguage }: Props) {
  const other = otherLanguage[language];
  return (
    <div className="window">
      <header>
        <div>
          <h1>{cv.name}</h1>
          <p>{cv.profession[language]}</p>
        </div>
        <div className="actions">
          {onChangeLanguage && (
            <button
              type="button"
              lang={other.language}
              onClick={() => onChangeLanguage(other.language)}
            >
              {other.name}
            </button>
          )}
        </div>
      </header>
      <main>
        <h2>{cv.headings.contact[language]}</h2>
        <ul>
          {cv.contact.map(({ name, shown, address }) => (
            <li key={name}>
              <a href={address}>
                <span className="name">{name}</span> {shown}
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
