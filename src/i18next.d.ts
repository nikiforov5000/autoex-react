import "i18next";
import type { resources } from "./config/i18n.config";

// Makes t("some.key") type-checked against the Russian translation file.
declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: (typeof resources)["ru"];
  }
}
