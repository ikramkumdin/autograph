import { readFile } from "fs/promises";
import { join } from "path";
import { setRequestLocale } from "next-intl/server";
import DesignLanding from "@/components/DesignLanding";

// The landing is the exact design export (HTML/CSS) from the design tool.
let cached: string | null = null;
async function landingHtml() {
  if (!cached) {
    cached = await readFile(
      join(process.cwd(), "public/design/landing.html"),
      "utf8",
    );
  }
  return cached;
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const html = await landingHtml();
  return <DesignLanding html={html} locale={locale} />;
}
