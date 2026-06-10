// src/pages/Orders.js
import { useState } from "react";

export default function Orders({ orders, cancelOrder, deleteOrder, setEditTarget, setTab }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | cancelled

  const filtered = orders.filter(o => {
    const matchSearch = o.name?.toLowerCase().includes(search.toLowerCase()) || o.product?.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || (filter === "active" && !o.cancelled) || (filter === "cancelled" && o.cancelled);
    return matchSearch && matchFilter;
  });

  const btnStyle = (active) => ({
    background: active ? "#22c55e" : "#1a1f2e", color: active ? "#fff" : "#9ca3af",
    border: "1px solid #2d3748", borderRadius: 8, padding: "7px 14px", cursor: "pointer", fontSize: 13, fontWeight: active ? 700 : 400,
  });

  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 16, color: "#e5e7eb", marginBottom: 12 }}>📋 ออเดอร์ทั้งหมด ({orders.length})</div>
      <input
        placeholder="🔍 ค้นหาชื่อลูกค้า / สินค้า"
        value={search} onChange={e => setSearch(e.target.value)}
        style={{ background: "#1a1f2e", border: "1px solid #2d3748", borderRadius: 8, color: "#e5e7eb", padding: "10px 14px", fontSize: 14, width: "100%", boxSizing: "border-box", marginBottom: 10 }}
      />
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        {[["all", "ทั้งหมด"], ["active", "ใช้งาน"], ["cancelled", "ยกเลิก"]].map(([v, l]) => (
          <button key={v} style={btnStyle(filter === v)} onClick={() => setFilter(v)}>{l}</button>
        ))}
      </div>

      {filtered.length === 0 && <div style={{ color: "#6b7280", textAlign: "center", padding: 40 }}>ไม่พบออเดอร์</div>}
      {filtered.map(o => (
        <div key={o.id} style={{
          background: "#1a1f2e", borderRadius: 10, padding: "14px 16px", marginBottom: 10,
          borderLeft: `3px solid ${o.cancelled ? "#f87171" : "#22c55e"}`, opacity: o.cancelled ? 0.7 : 1,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <span style={{ fontWeight: 600, color: "#e5e7eb" }}>{o.name}</span>
              {o.isNew && <span style={{ marginLeft: 6, background: "#818cf8", color: "#fff", fontSize: 10, borderRadius: 4, padding: "2px 6px" }}>ใหม่</span>}
              {o.cancelled && <span style={{ marginLeft: 6, background: "#f87171", color: "#fff", fontSize: 10, borderRadius: 4, padding: "2px 6px" }}>ยกเลิก</span>}
            </div>
            <span style={{ color: "#22c55e", fontWeight: 700 }}>
              {((o.price * o.qty) + o.shipping).toLocaleString()} ฿
            </span>
          </div>
          <div style={{ color: "#9ca3af", fontSize: 13, marginTop: 4 }}>
            {o.product} · {o.qty} ชิ้น · {o.weight} กก./ชิ้น · ค่าส่ง {o.shipping} ฿
          </div>
          {o.createdAt?.toDate && (
            <div style={{ color: "#4b5563", fontSize: 11, marginTop: 3 }}>
              {o.createdAt.toDate().toLocaleString("th-TH")}
            </div>
          )}
          {!o.cancelled && (
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <button onClick={() => { setEditTarget({ ...o }); setTab("add"); }}
                style={{ background: "#3b82f6", color: "#fff", border: "none", borderRadius: 6, padding: "6px 14px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>✏️ แก้ไข</button>
              <button onClick={() => { if (window.confirm(`ยกเลิกออเดอร์ของ ${o.name}?`)) cancelOrder(o.id); }}
                style={{ background: "#f59e0b", color: "#fff", border: "none", borderRadius: 6, padding: "6px 14px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>⏸ ยกเลิก</button>
              <button onClick={() => { if (window.confirm(`ลบออเดอร์ของ ${o.name} ถาวร?`)) deleteOrder(o.id); }}
                style={{ background: "#f87171", color: "#fff", border: "none", borderRadius: 6, padding: "6px 14px", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>🗑 ลบ</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
