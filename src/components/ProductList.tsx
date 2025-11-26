import type { ProductionItem, Product } from "../types";
import ProductCard from "./ProductCard";

interface Props {
    productions: ProductionItem[];
    products: Product[];
    station: number;
}

export default function ProductList({ productions, products, station }: Props) {
    if (productions.length === 0) {
        return (
            <div className="text-gray-500 text-sm">
                ไม่มีข้อมูลการผลิตใน Station นี้
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4">
            {productions.map((prod) => {
                const product = products.find((p) => p.id === prod.product_id);

                if (!product) return null;

                return (
                    <ProductCard
                        key={prod.ID}
                        prod={prod}
                        product={product}
                        station={station}
                    />
                );
            })}
        </div>
    );
}
