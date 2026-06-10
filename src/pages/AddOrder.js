// src/pages/AddOrder.js
import { useState } from "react";

const inputStyle = { background: "#0f1117", border: "1px solid #2d3748", borderRadius: 8, color: "#e5e7eb", padding: "11px 14px", fontSize: 14, width: "100%", boxSizing: "border-box" };
const labelStyle = { color: "#9ca3af", fontSize: 13, marginBottom: 4, display: "block" };

const emptyForm = { name: "", product: "", qty: 1, weight: 1, price: "", shipping: 50, isNew: false };

export default function AddOrder({ addOrder, updateOrder, editTarget, setEditTarget }) {
  const [form, setForm] = useState(editTarget || emptyForm);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    if (!form.name || !form.product || !form.price) return setMsg("⚠️ กรุณากรอกชื่อ, สินค้า, ราคา");
    setSaving(true);
    const data = { ...form, qty: +form.qty, weight: +form.weight, price: +form.price, shipping: +form.shipping };
    try {
      if (editTarget) {
        await updateOrder(editTarget.id, data);
        setEditTarget(null);
        setMsg("✅ แก้ไขสำเร็จ");
      } else {
        await addOrder(data);
        setMsg("✅ เพิ่มออเดอร์สำเร็จ");
      }
      setForm(emptyForm);
    } catch (e) {
      setMsg("❌ เกิดข้อผิดพลาด: " + e.message);
    }
    setSaving(false);
    setTimeout(() => setMsg(""), 3000);
  };

  const fields = [
    { label: "ชื่อลูกค้า *", key: "name", type: "text", placeholder: "ชื่อลูกค้า" },
    { label: "ชื่อสินค้า *", key: "product", type: "text", placeholder: "ชื่อสินค้า" },
    { label: "จำนวน (ชิ้น)", key: "qty", type: "number", placeholder: "1" },
    { label: "น้ำหนัก (กก.)", key: "weight", type: "number", placeholder: "1.0" },
    { label: "ราคาสินค้า (THB) *", key: "price", type: "number", placeholder: "0" },
    { label: "ค่าส่ง (THB)", key: "shipping", type: "number", placeholder: "50" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ color: editTarget ? "#60a5fa" : "#22c55e", fontWeight: 700, fontSize: 16 }}>
        {editTarget ? "✏️ แก้ไขออเดอร์" : "➕ เพิ่มออเดอร์ใหม่"}
      </div>
      {fields.map(f => (
        <div key={f.key}>
          <label style={labelStyle}>{f.label}</label>
          <input style={inputStyle} type={f.type} placeholder={f.placeholder} value={form[f.key]}
            onChange={e => set(f.key, e.target.value)} />
        </div>
      ))}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <input type="checkbox" id="isNew" checked={form.isNew} onChange={e => set("isNew", e.target.checked)} style={{ width: 16, height: 16 }} />
        <label htmlFor="isNew" style={{ color: "#9ca3af", fontSize: 14, cursor: "pointer" }}>ลูกค้าใหม่</label>
      </div>
      {msg && <div style={{ color: msg.startsWith("✅") ? "#22c55e" : "#f87171", fontSize: 13 }}>{msg}</div>}
      <button onClick={handleSubmit} disabled={saving} style={{ background: editTarget ? "#3b82f6" : "#22c55e", color: "#fff", border: "none", borderRadius: 8, padding: "12px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
        {saving ? "กำลังบันทึก..." : editTarget ? "💾 บันทึกการแก้ไข" : "✅ เพิ่มออเดอร์"}
      </button>
      {editTarget && (
        <button onClick={() => { setEditTarget(null); setForm(emptyForm); }} style={{ background: "#4b5563", color: "#fff", border: "none", borderRadius: 8, padding: "12px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
          ยกเลิกการแก้ไข
        </button>
      )}
    </div>
  );
}
