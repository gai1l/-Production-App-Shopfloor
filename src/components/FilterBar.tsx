import type { Product } from "../types";

interface Props {
  filters: {
    product: string;
    factory: string;
    status: string;
    date: string;
    shipping_time: string;
  };
  onChange: (value: any) => void;
  products: Product[];
}

export default function FilterBar({ filters, onChange, products }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 mb-6">

      {/* Product */}
      <select
        className="p-2 border rounded bg-white text-sm"
        value={filters.product}
        onChange={(e) => onChange({ ...filters, product: e.target.value })}
      >
        <option value="">เลือกสินค้า</option>
        {products.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>

      {/* Factory */}
      <select
        className="p-2 border rounded bg-white text-sm"
        value={filters.factory}
        onChange={(e) => onChange({ ...filters, factory: e.target.value })}
      >
        <option value="">เลือกโรงงาน</option>
        <option value="1">Factory 1</option>
        <option value="2">Factory 2</option>
        <option value="3">Factory 3</option>
      </select>

      {/* Status */}
      <select
        className="p-2 border rounded bg-white text-sm"
        value={filters.status}
        onChange={(e) => onChange({ ...filters, status: e.target.value })}
      >
        <option value="">สถานะ</option>
        <option value="normal">ปกติ</option>
        <option value="warning">มีปัญหา</option>
      </select>

      {/* Date */}
      <input
        type="date"
        className="p-2 border rounded bg-white text-sm"
        value={filters.date}
        onChange={(e) => onChange({ ...filters, date: e.target.value })}
      />

      {/* Shipping Time */}
      <select
        className="p-2 border rounded bg-white text-sm"
        value={filters.shipping_time}
        onChange={(e) => onChange({ ...filters, shipping_time: e.target.value })}
      >
        <option value="">เวลาจัดส่ง</option>
        <option value="morning">เช้า</option>
        <option value="afternoon">บ่าย</option>
        <option value="night">กลางคืน</option>
      </select>

    </div>
  );
}