import { createClient } from "./server";
import { unstable_cache } from "next/cache";

export const getCachedProducts = unstable_cache(
  async () => {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data || [];
  },
  ["active-products-catalog"],
  { revalidate: 3600, tags: ["products"] }
);

export const getCachedProductById = (id: string) =>
  unstable_cache(
    async () => {
      const supabase = await createClient();
      const { data, error } = await supabase.from("products").select("*").eq("id", id).single();
      if (error) return null;
      return data;
    },
    [`product-detail-${id}`],
    { revalidate: 3600, tags: [`product-${id}`, "products"] }
  )();

export const getCachedStudioItems = unstable_cache(
  async () => {
    const supabase = await createClient();
    const [basesRes, charmsRes] = await Promise.all([
      supabase.from("studio_bases").select("*").eq("is_active", true),
      supabase.from("studio_charms").select("*").eq("is_active", true),
    ]);

    return {
      bases: basesRes.data || [],
      charms: charmsRes.data || [],
    };
  },
  ["studio-bases-charms"],
  { revalidate: 3600, tags: ["studio"] }
);
