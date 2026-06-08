import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "sw", "zh", "ar"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});
