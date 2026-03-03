"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function deleteOglas(formData: FormData) {
  const supabase = await createClient();
  const id = formData.get("id") as string;
  await supabase.from("nekretnine").delete().eq("id", id);
  revalidatePath("/admin/oglasi");
}

export async function toggleAktivan(formData: FormData) {
  const supabase = await createClient();
  const id = formData.get("id") as string;
  const aktivan = formData.get("aktivan") === "true";
  await supabase.from("nekretnine").update({ aktivan }).eq("id", id);
  revalidatePath("/admin/oglasi");
}

export async function toggleIstaknuto(formData: FormData) {
  const supabase = await createClient();
  const id = formData.get("id") as string;
  const istaknuto = formData.get("istaknuto") === "true";
  await supabase.from("nekretnine").update({ istaknuto }).eq("id", id);
  revalidatePath("/admin/oglasi");
}

export async function sacuvajOglas(formData: FormData) {
  const supabase = await createClient();

  const id = formData.get("id") as string;
  const isNew = formData.get("is_new") === "true";

  const payload = {
    naslov: formData.get("naslov") as string,
    opis: (formData.get("opis") as string) || null,
    tip: formData.get("tip") as string,
    namjena: formData.get("namjena") as string,
    grad: formData.get("grad") as string,
    kvart: (formData.get("kvart") as string) || null,
    ulica: (formData.get("ulica") as string) || null,
    povrsina: formData.get("povrsina")
      ? Number(formData.get("povrsina"))
      : null,
    broj_soba: (formData.get("broj_soba") as string) || null,
    cijena: formData.get("cijena") ? Number(formData.get("cijena")) : null,
    cijena_po_m2: formData.get("cijena_po_m2")
      ? Number(formData.get("cijena_po_m2"))
      : null,
    sprat: formData.get("sprat") ? Number(formData.get("sprat")) : null,
    ukupno_spratova: formData.get("ukupno_spratova")
      ? Number(formData.get("ukupno_spratova"))
      : null,
    status_objekta: (formData.get("status_objekta") as string) || null,
    istaknuto: formData.get("istaknuto") === "on",
    aktivan: formData.get("aktivan") === "on",
  };

  if (isNew) {
    // Novi oglas — koristimo privremeni UUID koji je već korišten za slike
    await supabase.from("nekretnine").insert({ id, ...payload });
  } else {
    // Postojeći oglas — update
    await supabase.from("nekretnine").update(payload).eq("id", id);
  }

  revalidatePath("/admin/oglasi");
  revalidatePath("/nekretnine");
  redirect(`/admin/oglasi/${id}`);
}

export async function uploadSlika(formData: FormData) {
  const supabase = await createClient();
  const file = formData.get("slika") as File;
  const nekretnina_id = formData.get("nekretnina_id") as string;
  const je_naslovna = formData.get("je_naslovna") === "true";

  const ext = file.name.split(".").pop();
  const path = `${nekretnina_id}/${Date.now()}.${ext}`;

  const { error } = await supabase.storage
    .from("nekretnine-slike")
    .upload(path, file);
  if (error) throw error;

  const {
    data: { publicUrl },
  } = supabase.storage.from("nekretnine-slike").getPublicUrl(path);

  if (je_naslovna) {
    await supabase
      .from("nekretnine_slike")
      .update({ je_naslovna: false })
      .eq("nekretnina_id", nekretnina_id);
  }

  const { data: existing } = await supabase
    .from("nekretnine_slike")
    .select("redoslijed")
    .eq("nekretnina_id", nekretnina_id)
    .order("redoslijed", { ascending: false })
    .limit(1);

  const redoslijed =
    existing && existing.length > 0 ? existing[0].redoslijed + 1 : 0;

  const { data: novaSlika } = await supabase
    .from("nekretnine_slike")
    .insert({
      nekretnina_id,
      url: publicUrl,
      storage_path: path,
      redoslijed,
      je_naslovna,
    })
    .select()
    .single();

  revalidatePath(`/admin/oglasi/${nekretnina_id}`);
  return novaSlika;
}

export async function obrisiSliku(formData: FormData) {
  const supabase = await createClient();
  const id = formData.get("id") as string;
  const storage_path = formData.get("storage_path") as string;
  const nekretnina_id = formData.get("nekretnina_id") as string;

  await supabase.storage.from("nekretnine-slike").remove([storage_path]);
  await supabase.from("nekretnine_slike").delete().eq("id", id);

  revalidatePath(`/admin/oglasi/${nekretnina_id}`);
}

export async function postaviNaslovnu(formData: FormData) {
  const supabase = await createClient();
  const id = formData.get("id") as string;
  const nekretnina_id = formData.get("nekretnina_id") as string;

  await supabase
    .from("nekretnine_slike")
    .update({ je_naslovna: false })
    .eq("nekretnina_id", nekretnina_id);

  await supabase
    .from("nekretnine_slike")
    .update({ je_naslovna: true })
    .eq("id", id);

  revalidatePath(`/admin/oglasi/${nekretnina_id}`);
}
