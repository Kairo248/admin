export type Product = {
  id: string;
  created_at: string;
  name: string;
  description: string | null;
  price: number;
  category: string;
  image_url: string | null;
  is_new: boolean;
  is_on_special: boolean;
  is_on_promotion: boolean;
};

export type ProductInsert = Omit<Product, "id" | "created_at"> & {
  id?: string;
  created_at?: string;
};

export type ProductUpdate = Partial<Omit<Product, "id" | "created_at">>;
