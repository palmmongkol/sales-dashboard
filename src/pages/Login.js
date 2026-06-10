// src/pages/Login.js
import { useState } from "react";
import { useAuth } from "../lib/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) return setError("กรุณากรอก email และ password");
    setLoading(true);
    setError("");
    try {
      await login(email, password);
    } catch (e) {
      setError("Email หรือ Password ไม่ถูกต้อง");
    }
    setLoading(false);
  };

  const s = {
    wrap: { minHeight: "100vh", background: "#0f1117", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Sarabun', sans-serif" },
    box: { background: "#1a1f2e", borderRadius: 16, padding: "40px 32px", width: "100%", maxWidth: 380, display: "flex", flexDirection: "column", gap: 16 },
    title: { color: "#22c55e", fontSize: 22, fontWeight: 700, textAlign: "center", marginBottom: 8 },
    sub: { color: "#6b7280", fontSize: 13, textAlign: "center", marginBottom: 4 },
    label: { color: "#9ca3af", fontSize: 13, marginBottom: 4 },
    input: { background: "#0f1117", border: "1px solid #2d3748", borderRadius: 8, color: "#e5e7eb", padding: "12px 14px", fontSize: 15, width: "100%", boxSizing: "border-box", outline: "none" },
    btn: { background: "#22c55e", color: "#fff", border: "none", borderRadius: 8, padding: "13px", fontWeight: 700, cursor: "pointer", fontSize: 15, marginTop: 4 },
    err: { color: "#f87171", fontSize: 13, textAlign: "center" },
  };

  return (
    <div style={s.wrap}>
      <div style={s.box}>
        <div style={s.title}>💰 ระบบยอดขาย</div>
        <div style={s.sub}>เข้าสู่ระบบเพื่อใช้งาน</div>
        <div>
          <div style={s.label}>Email</div>
          <input style={s.input} type="email" placeholder="admin@example.com" value={email}
            onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} />
        </div>
        <div>
          <div style={s.label}>Password</div>
          <input style={s.input} type="password" placeholder="••••••••" value={password}
            onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} />
        </div>
        {error && <div style={s.err}>{error}</div>}
        <button style={s.btn} onClick={handleLogin} disabled={loading}>
          {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
        </button>
      </div>
    </div>
  );
}
