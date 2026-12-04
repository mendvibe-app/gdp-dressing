export type SizeRow = {
  hook: string | null;
  eur: number | null;
  usd: number | null;
  same_as_previous: boolean;
  note: string | null;
  printed: string;
};

export type Product = {
  id: string;
  category: string;
  category_id: string;
  item_type: "fly" | "frame";
  name: string;
  colors: string[];
  sizes: SizeRow[];
  notes: string[];
  source_file: string;
  page: number;
  image: string;
  thumb: string;
  photo_source: string;
  photo_quality: string;
  photo: {
    width: number;
    height: number;
    source_width: number;
    source_height: number;
    highlight_clip_pct: number;
    chosen_from: string;
  };
  colors_listed: boolean;
};

export type CatalogFile = {
  catalog_id: string;
  products: Product[];
};
