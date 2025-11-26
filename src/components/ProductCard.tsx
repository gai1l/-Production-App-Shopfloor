import { useState } from "react";
import type { ProductionItem, Product } from "../types";

interface Props {
  prod: ProductionItem;
  product: Product;
  station: number;
}

export default function ProductCard({ prod, product, station }: Props) {
  const [trayInput, setTrayInput] = useState("");
  const [sentTrays, setSentTrays] = useState(0);
  const [openModal, setOpenModal] = useState(false);

  const total = prod.import_quantity;
  const good = prod.export_quantity;
  const bad = prod.lost_quantity;

  const totalTrays = Math.floor(good / product.piece_per_tray);
  const remainingTrays = totalTrays - sentTrays;

  const sendProduct = () => {
    if (trayInput.trim() === "") {
      alert("กรุณากรอกจำนวนถาดที่จะส่ง");
      return;
    }

    const tray = Number(trayInput);

    if (isNaN(tray) || tray < 0 || tray > remainingTrays) {
      alert("จำนวนไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง");
      return;
    }

    const pieces = tray * product.piece_per_tray;
    const now = new Date().toLocaleString();

    alert(`
Product: ${product.name}
Shipping Time: ${prod.shipping_time}
Factory: ${product.factory_id}
จำนวนถาดที่ส่ง: ${tray}
จำนวนชิ้นที่ส่ง: ${pieces}
Station ที่ส่ง: ${station}
เวลาที่ส่ง: ${now}
    `);

    setSentTrays(sentTrays + tray);
    setTrayInput("");
  };

  return (
    <div className="bg-white rounded-xl shadow p-4 border border-gray-100">
      <div className="font-semibold text-lg">{product.name}</div>

      <div className="grid grid-cols-3 gap-4 my-3 text-sm">
        <div>ทั้งหมด: {total}</div>
        <div>ผลิตได้: {good}</div>
        <div>เสีย: {bad}</div>
        <div>ชิ้น/ถาด: {product.piece_per_tray}</div>
        <div>ถาดทั้งหมด: {totalTrays}</div>
        <div>ถาดคงเหลือ: {remainingTrays}</div>
      </div>

      <div className="flex gap-3 items-center">
        <input
          type="number"
          value={trayInput}
          onChange={(e) => setTrayInput(e.target.value)}
          className="border p-2 rounded w-28 text-sm"
          placeholder="จำนวนถาด"
        />

        <button onClick={sendProduct} className="px-4 py-2 bg-green-600 text-white rounded text-sm">
          ส่งสินค้า
        </button>

        <button onClick={() => setOpenModal(true)} className="px-4 py-2 bg-red-600 text-white rounded text-sm">
          แจ้งปัญหา
        </button>
      </div>

      {openModal && (
        <IssueModal
          product={product}
          prod={prod}
          station={station}
          close={() => setOpenModal(false)}
        />
      )}
    </div>
  );
}

function IssueModal({ product, prod, station, close }: any) {
  const [issue, setIssue] = useState("");
  const [qty, setQty] = useState("");

  const submit = () => {
    if (!issue || qty === "") {
      alert("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    const num = Number(qty);
    if (num < 0 || num > prod.import_quantity) {
      alert("จำนวนไม่ถูกต้อง");
      return;
    }

    const now = new Date().toLocaleString();

    alert(`
Product: ${product.name}
Shipping Time: ${prod.shipping_time}
Factory: ${product.factory_id}
จำนวนชิ้นที่มีปัญหา: ${num}
หัวข้อปัญหา: ${issue}
Station: ${station}
เวลาที่ส่ง: ${now}
    `);

    close();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white p-5 rounded-lg w-72 shadow">
        <h2 className="font-semibold mb-3">แจ้งปัญหา</h2>

        <select
          className="border p-2 w-full mb-3"
          value={issue}
          onChange={(e) => setIssue(e.target.value)}
        >
          <option value="">เลือกหัวข้อปัญหา</option>
          <option value="วัตถุดิบหมด">วัตถุดิบหมด</option>
          <option value="เครื่องเสีย">เครื่องเสีย</option>
          <option value="ไหม้">ไหม้</option>
        </select>

        <input
          type="number"
          className="border p-2 w-full mb-4"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
          placeholder="จำนวนชิ้น"
        />

        <div className="flex justify-end gap-3">
          <button onClick={close} className="px-3 py-1 bg-gray-200 rounded">
            ปิด
          </button>
          <button
            onClick={submit}
            className="px-3 py-1 bg-red-600 text-white rounded"
          >
            แจ้งปัญหา
          </button>
        </div>
      </div>
    </div>
  );
}