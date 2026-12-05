import { supabase } from "@/integrations/supabase/client";

export const BUCKET = "product-images";

export type CatalogItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image_url: string | null;
  image: string;
  is_visible: boolean;
};

export const adminProductsQuery = {
  queryKey: ["admin-products"] as const,
  queryFn: async (): Promise<CatalogItem[]> => {
    const { data, error } = await supabase
      .from("products")
      .select("id,name,category,price,description,image_url,is_visible")
      .order("name");

    if (error) throw error;

    return (data ?? []).map((row) => {
      const image_url = typeof row.image_url === "string" ? row.image_url : null;
      const image = image_url
        ? image_url.startsWith("http")
          ? image_url
          : supabase.storage.from(BUCKET).getPublicUrl(image_url).data.publicUrl
        : "";

      return {
        id: row.id,
        name: row.name,
        category: row.category,
        price: row.price,
        description: row.description,
        image_url,
        image,
        is_visible: row.is_visible,
      };
    });
  },
};
