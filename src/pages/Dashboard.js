// src/pages/Dashboard.js
import { calcStats } from "../lib/stats";

const fmt = (n) => Number(n || 0).toLocaleString("th-TH", { maximumFractionDigits: 1 });

function StatCard({ label, value, unit, sub, color = "#fff" }) {
  return (
    <div style={{ background: "#1a1f2e", borderRadius: 12, padding: "16px 14px", display: "flex", flexDirection: "column", gap: 4 }}>
      <span style={{ color: "#6b7280", fontSize: 12 }}>{label}</span>
      <span style={{ color, fontSize: 24, fontWeight: 700, lineHeight: 1.2 }}>
        {fmt(value)}{unit && <span style={{ fontSize: 12, marginLeft: 4, fontWeight: 400 }}>{unit}</span>}
      </span>
      {sub && <span style={{ color: "#6b7280", fontSize: 11 }}>{sub}</span>}
    </div>
  );
}

function Section({ icon, label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "24px 0 10px" }}>
      <span>{icon}</span>
      <span style={{ color: "#e5e7eb", fontWeight: 700, fontSize: 15 }}>{label}</span>
    </div>
  );
}

export default function Dashboard({ orders, returns }) {
  const s = calcStats(orders, returns);
  return (
    <div>
      <Section icon="💵" label="ยอดขาย" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
        <StatCard label="ยอดขายรวม" value={s.totalSale} unit="THB" sub={`${s.paidOrders} ออเดอร์ (ทั้งหมด ${s.totalOrders})`} color="#22c55e" />
        <StatCard label="ยอดสินค้า" value={s.totalProduct} unit="THB" />
        <StatCard label="ค่าส่งรวม" value={s.totalShipping} unit="THB" color="#a78bfa" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8 }}>
        <StatCard label="จำนวนชิ้น" value={s.totalQty} />
        <StatCard label="ราคาเฉลี่ย/กก." value={s.avgPricePerKg.toFixed(0)} unit="THB" color="#f59e0b" />
      </div>

      <Section icon="⚖️" label="น้ำหนัก + การจัดส่ง" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
        <StatCard label="น้ำหนักขาย" value={s.totalWeight} unit="กก." color="#60a5fa" />
        <StatCard label="🎁 กล่องพัสดุ" value={s.boxes} sub={`เฉลี่ย ${s.avgWeightPerBox.toFixed(1)} กก./กล่อง`} color="#60a5fa" />
        <StatCard label="👤 ลูกค้าใหม่" value={s.newCustomers} color="#818cf8" />
        <StatCard label="❌ ยกเลิก" value={s.cancelled} color="#f87171" />
      </div>

      <Section icon="⚠️" label="เครม + คืนเงิน" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
        <StatCard label="ยอดเครม" value={s.totalReturn} unit="THB" sub={`${returns.length} เครม`} color="#f97316" />
        <StatCard label="น้ำหนักเครม" value={s.returnWeight} unit="กก." sub={`${s.totalWeight > 0 ? ((s.returnWeight / s.totalWeight) * 100).toFixed(1) : 0}%`} color="#f97316" />
        <StatCard label="คืนเงิน" value={s.totalReturn} unit="THB" color="#22d3ee" />
        <StatCard label="รายได้สุทธิ" value={s.netIncome} unit="THB" sub="ยอดขาย - คืนเงิน" color="#22c55e" />
      </div>
    </div>
  );
}
