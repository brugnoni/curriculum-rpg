import react from "@vitejs/plugin-react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { defineConfig, type Plugin } from "vite";
import { cv } from "./src/cv";
import { Page } from "./src/Page";

/** Writes the page in English into index.html, for whoever opens it without JavaScript. */
function writePageAheadOfTime(): Plugin {
  return {
    name: "write-page-ahead-of-time",
    transformIndexHtml: (html) =>
      html
        .replace("<!-- title -->", `${cv.name}, ${cv.profession.en}`)
        .replace("<!-- page -->", renderToStaticMarkup(createElement(Page, { language: "en" }))),
  };
}

export default defineConfig({ plugins: [react(), writePageAheadOfTime()] });
