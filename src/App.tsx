import { useState } from "react";
import type { Product, ProductionItem } from "./types";

import StationTabs from "./components/StationTabs";
import FilterBar from "./components/FilterBar";
import ProductList from "./components/ProductList";

import productsData from "./data/mock-product.json";
import productionsData from "./data/mock-production.json";

export default function App() {
  const [station, setStation] = useState(1);
  const [filters, setFilters] = useState({
    product: "",
    factory: "",
    status: "",
    date: "",
    shipping_time: "",
  });

  const products: Product[] = (productsData as any).products;
  const productions: ProductionItem[] = (productionsData as any).data;

  const filtered = productions.filter((item) => {
    if (item.station !== station) return false;
    if (filters.product && item.product_id !== filters.product) return false;
    if (filters.factory && item.factory_id !== Number(filters.factory)) return false;
    if (filters.status && item.status !== filters.status) return false;
    return true;
  });

  return (
    <div className="p-4">
      <StationTabs station={station} setStation={setStation} />


      <FilterBar filters={filters} onChange={setFilters} products={products} />

      <ProductList
        productions={filtered}
        products={products}
        station={station}
      />
    </div>
  );
}