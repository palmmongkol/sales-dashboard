// src/App.js
import { useState } from "react";
import { useAuth } from "./lib/AuthContext";
import { useOrders } from "./hooks/useOrders";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddOrder from "./pages/AddOrder";
import Orders from "./pages/Orders";
import Returns from "./pages/Returns";

const TABS = [
  { id: "dashboard", label: "📊 Dashboard" },
  { id: "add", label: "➕ เพิ่มออเดอร์" },
  { id: "orders", label: "📋 ออเดอร์" },
  { id: "returns", label: "↩️ เครม" },
];

export default function App() {
  const { user, logout } = useAuth();
  const { orders, returns, loading, addOrder, updateOrder, cancelOrder, deleteOrder, addReturn, deleteReturn } = useOrders();
  const [tab, setTab] = useState("dashboard");
  const [editTarget, setEditTarget] = useState(null);

  if (!user) return <Login />;

  return (
    <div style={{ background: "#0f1117", minHeight: "100vh", fontFamily: "'Sarabun', 'Segoe UI', sans-serif", color: "#e5e7eb" }}>
      {/* Header */}
      <div style={{ background: "#1a1f2e", borderBottom: "1px solid #2d3748", padding: "13px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 20 }}>💰</span>
          <span style={{ fontWeight: 700, fontSize: 16, color: "#22c55e" }}>ระบบยอดขาย</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ color: "#6b7280", fontSize: 12 }}>{user.email}</span>
          <button onClick={logout} style={{ background: "#374151", color: "#9ca3af", border: "none", borderRadius: 6, padding: "6px 12px", cursor: "pointer", fontSize: 12 }}>ออกจากระบบ</button>
        </div>
      </div>

      {/* Tab Bar */}
      <div style={{ display: "flex", background: "#1a1f2e", borderBottom: "1px solid #2d3748", overflowX: "auto" }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            background: "none", border: "none",
            borderBottom: tab === t.id ? "2px solid #22c55e" : "2px solid transparent",
            color: tab === t.id ? "#22c55e" : "#9ca3af",
            padding: "12px 16px", cursor: "pointer",
            fontWeight: tab === t.id ? 700 : 400, fontSize: 13, whiteSpace: "nowrap",
            fontFamily: "inherit",
          }}>{t.label}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: "16px", maxWidth: 640, margin: "0 auto" }}>
        {loading ? (
          <div style={{ color: "#6b7280", textAlign: "center", padding: 60 }}>⏳ กำลังโหลด...</div>
        ) : (
          <>
            {tab === "dashboard" && <Dashboard orders={orders} returns={returns} />}
            {tab === "add" && (
              <AddOrder
                addOrder={addOrder}
                updateOrder={updateOrder}
                editTarget={editTarget}
                setEditTarget={setEditTarget}
              />
            )}
            {tab === "orders" && (
              <Orders
                orders={orders}
                cancelOrder={cancelOrder}
                deleteOrder={deleteOrder}
                setEditTarget={setEditTarget}
                setTab={setTab}
              />
            )}
            {tab === "returns" && (
              <Returns returns={returns} addReturn={addReturn} deleteReturn={deleteReturn} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
