export interface ProductionItem {
  ID: number;
  product_id: string;
  factory_id: number;
  import_quantity: number;
  lost_quantity: number;
  export_quantity: number;
  status: string;
  station: number;
  shipping_time: string;
}

export interface Product {
  id: string;
  name: string;
  unit: string;
  piece_per_tray: number;
  factory_id: number;
  station: {
    [key: string]: number;
  };
}