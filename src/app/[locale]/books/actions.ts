"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/server";

function randomToken(len = 8) {
  return crypto.randomUUID().replace(/-/g, "").slice(0, len);
}

export async function createBook(locale: string, formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect({ href: "/login", locale });

  const title = String(formData.get("title") ?? "").trim() || "Autograph Book";
  const defaultLocale =
    String(formData.get("locale") ?? locale) === "am" ? "am" : "en";

  const { data, error } = await supabase
    .from("books")
    .insert({
      owner_id: user!.id,
      title,
      default_locale: defaultLocale,
      share_slug: randomToken(8),
    })
    .select("id")
    .single();

  if (error || !data) {
    throw new Error(error?.message ?? "Could not create book");
  }
  redirect({ href: `/books/${data.id}`, locale });
}

export async function updateBookTitle(
  locale: string,
  bookId: string,
  formData: FormData,
) {
  const supabase = await createClient();
  const title = String(formData.get("title") ?? "").trim();
  if (title) {
    await supabase.from("books").update({ title }).eq("id", bookId);
  }
  revalidatePath(`/${locale}/books/${bookId}`);
}

export async function setBookStatus(
  locale: string,
  bookId: string,
  status: "draft" | "open" | "closed",
) {
  const supabase = await createClient();
  await supabase.from("books").update({ status }).eq("id", bookId);
  revalidatePath(`/${locale}/books/${bookId}`);
}

export async function createInvite(
  locale: string,
  bookId: string,
  formData: FormData,
) {
  const supabase = await createClient();
  const label = String(formData.get("label") ?? "").trim();
  if (!label) return;
  await supabase
    .from("invites")
    .insert({ book_id: bookId, label, token: randomToken(10) });
  revalidatePath(`/${locale}/books/${bookId}`);
}

export async function revokeInvite(
  locale: string,
  bookId: string,
  inviteId: string,
) {
  const supabase = await createClient();
  await supabase
    .from("invites")
    .update({ status: "revoked" })
    .eq("id", inviteId);
  revalidatePath(`/${locale}/books/${bookId}`);
}
