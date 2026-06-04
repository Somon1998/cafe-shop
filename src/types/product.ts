export type ProductCategory =
  | "hotdog"
  | "shaurma"
  | "shashlik"
  | "drinks"
  | "other";

export interface Product {
  id: string;
  /** Legacy: синхронизируется с name_ru при сохранении */
  name: string;
  /** Legacy: синхронизируется с description_ru при сохранении */
  description: string | null;
  name_ru: string;
  name_tg: string;
  name_en: string;
  description_ru: string | null;
  description_tg: string | null;
  description_en: string | null;
  price: number;
  category: ProductCategory;
  image_url: string | null;
  is_available: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductFormData {
  name_ru: string;
  name_tg: string;
  name_en: string;
  description_ru: string;
  description_tg: string;
  description_en: string;
  price: number;
  category: ProductCategory;
  is_available: boolean;
  image_url?: string | null;
}
