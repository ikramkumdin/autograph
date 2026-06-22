import { redirect } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";

// Returns the signed-in user, or redirects to the localized login page.
export async function requireUser(locale: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect({ href: "/login", locale });
  }
  return user!;
}
