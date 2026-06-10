// src/pages/Returns.js
import { useState } from "react";

const inputStyle = { background: "#0f1117", border: "1px solid #2d3748", borderRadius: 8, color: "#e5e7eb", padding: "11px 14px", fontSize: 14, width: "100%", boxSizing: "border-box" };
const labelStyle = { color: "#9ca3af", fontSize: 13, marginBottom: 4, display: "block" };

export default function Returns({ returns, addReturn, deleteReturn }) {
  const [form, setForm] = useState({ customer: "", amount: "", weight: "", reason: "" });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleAdd = async () => {
    if (!form.customer || !form.amount) return setMsg("⚠️ กรุณากรอกชื่อลูกค้าและยอดคืนเงิน");
    setSaving(true);
    try {
      await addReturn({ ...form, amount: +form.amount, weight: +form.weight || 0 });
      setForm({ customer: "", amount: "", weight: "", reason: "" });
      setMsg("✅ บันทึกเครมสำเร็จ");
    } catch (e) {
      setMsg("❌ " + e.message);
    }
    setSaving(false);
    setTimeout(() => setMsg(""), 3000);
  };

  return (
    <div>
      <div style={{ color: "#f97316", fontWeight: 700, fontSize: 16, marginBottom: 14 }}>↩️ บันทึกเครม/คืนเงิน</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div><label style={labelStyle}>ชื่อลูกค้า *</label><input style={inputStyle} type="text" placeholder="ชื่อลูกค้า" value={form.customer} onChange={e => set("customer", e.target.value)} /></div>
        <div><label style={labelStyle}>ยอดคืนเงิน (THB) *</label><input style={inputStyle} type="number" placeholder="0" value={form.amount} onChange={e => set("amount", e.target.value)} /></div>
        <div><label style={labelStyle}>น้ำหนักสินค้าคืน (กก.)</label><input style={inputStyle} type="number" placeholder="0" value={form.weight} onChange={e => set("weight", e.target.value)} /></div>
        <div><label style={labelStyle}>เหตุผล</label><input style={inputStyle} type="text" placeholder="สินค้าเสีย / เปลี่ยนใจ..." value={form.reason} onChange={e => set("reason", e.target.value)} /></div>
        {msg && <div style={{ color: msg.startsWith("✅") ? "#22c55e" : "#f87171", fontSize: 13 }}>{msg}</div>}
        <button onClick={handleAdd} disabled={saving} style={{ background: "#f97316", color: "#fff", border: "none", borderRadius: 8, padding: "12px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>
          {saving ? "กำลังบันทึก..." : "บันทึกเครม"}
        </button>
      </div>

      {returns.length > 0 && (
        <div style={{ marginTop: 24 }}>
          <div style={{ color: "#9ca3af", fontSize: 13, marginBottom: 10 }}>รายการเครมทั้งหมด ({returns.length})</div>
          {returns.map(r => (
            <div key={r.id} style={{ background: "#1a1f2e", borderRadius: 8, padding: "12px 14px", marginBottom: 8, borderLeft: "3px solid #f97316" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#f97316", fontWeight: 600 }}>{r.customer}</span>
                <span style={{ color: "#22d3ee", fontWeight: 700 }}>-{(+r.amount).toLocaleString()} ฿</span>
              </div>
              <div style={{ color: "#9ca3af", fontSize: 13, marginTop: 3 }}>น้ำหนัก {r.weight} กก.{r.reason ? ` · ${r.reason}` : ""}</div>
              {r.createdAt?.toDate && <div style={{ color: "#4b5563", fontSize: 11, marginTop: 3 }}>{r.createdAt.toDate().toLocaleString("th-TH")}</div>}
              <button onClick={() => { if (window.confirm("ลบรายการเครมนี้?")) deleteReturn(r.id); }}
                style={{ marginTop: 8, background: "#7f1d1d", color: "#fca5a5", border: "none", borderRadius: 6, padding: "4px 12px", cursor: "pointer", fontSize: 12 }}>🗑 ลบ</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
