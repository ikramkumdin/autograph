import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // Add more locales here later (e.g. "om", "ti").
  locales: ["en", "am"],
  defaultLocale: "en",
});

export type Locale = (typeof routing.locales)[number];
