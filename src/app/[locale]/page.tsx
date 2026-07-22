import { setRequestLocale } from "next-intl/server";
import DesignHome from "@/components/DesignHome";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <DesignHome />;
}
