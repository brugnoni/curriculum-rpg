import type { Text } from "./language";

/** Every fact and text of the CV. One written anywhere else is a defect. */
export const cv = {
  name: "Nahuel Brugnoni",
  profession: { es: "QA Engineer", en: "QA Engineer" } satisfies Text,
  headings: {
    contact: { es: "Contacto", en: "Contact" },
  } satisfies Record<string, Text>,
  contact: [
    { name: "Email", shown: "nahubrugnoni@gmail.com", address: "mailto:nahubrugnoni@gmail.com" },
    {
      name: "LinkedIn",
      shown: "linkedin.com/in/nahuelbrugnoni",
      address: "https://www.linkedin.com/in/nahuelbrugnoni/",
    },
    { name: "GitHub", shown: "github.com/brugnoni", address: "https://github.com/brugnoni" },
  ],
};
