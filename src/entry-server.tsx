// Used by scripts/prerender.mjs (through `vite build --ssr`) to render each
// language of the page to static HTML at build time.
import { renderToString } from "react-dom/server";
import App from "./App";
import { i18n, type Language } from "./config/i18n.config";

export interface RenderedPage {
  html: string;
  title: string;
  description: string;
}

export const render = async (lng: Language): Promise<RenderedPage> => {
  await i18n.changeLanguage(lng);
  return {
    html: renderToString(<App />),
    title: i18n.t("meta.title"),
    description: i18n.t("meta.description"),
  };
};
