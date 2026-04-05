import { LayoutDashboard, List, Lightbulb, Wallet, Eye, Shield } from "lucide-react";
import { P } from "../utils/theme";
import { useApp } from "../context/AppContext";

const NAV_ITEMS = [
  { id: "dashboard",    label: "Dashboard",    icon: LayoutDashboard },
  { id: "transactions", label: "Transactions", icon: List },
  { id: "insights",     label: "Insights",     icon: Lightbulb },
];

export default function Sidebar({ onNavigate }) {
  const { activeView, setActiveView, role, setRole } = useApp();

  const go = (id) => {
    setActiveView(id);
    if (onNavigate) onNavigate();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Brand */}
      <div
        style={{
          padding: "24px 18px 22px",
          borderBottom: `1px solid ${P.border}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              background: P.goldBg,
              border: `1px solid ${P.goldBorder}`,
              borderRadius: 10,
              padding: 9,
              display: "flex",
            }}
          >
            <Wallet size={18} color={P.gold} />
          </div>
          <div>
            <div
              style={{
                color: P.text,
                fontWeight: 900,
                fontSize: 16,
                letterSpacing: "-0.03em",
              }}
            >
              FinanceOS
            </div>
            <div
              style={{
                color: P.muted,
                fontSize: 10,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              Personal Dashboard
            </div>
          </div>
        </div>
      </div>

      {/* Nav links */}
      <div style={{ padding: "16px 10px", flex: 1 }}>
        <div
          style={{
            color: P.muted,
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            padding: "0 10px 10px",
          }}
        >
          Navigation
        </div>

        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activeView === id;
          return (
            <button
              key={id}
              onClick={() => go(id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 14px",
                width: "100%",
                background: active ? P.goldBg : "none",
                border: "none",
                borderLeft: active
                  ? `2px solid ${P.gold}`
                  : "2px solid transparent",
                borderRadius: 10,
                color: active ? P.gold : P.muted,
                fontSize: 13,
                fontWeight: active ? 700 : 400,
                cursor: "pointer",
                transition: "all 0.15s",
                textAlign: "left",
                marginBottom: 2,
                fontFamily: "inherit",
              }}
            >
              <Icon size={16} />
              {label}
            </button>
          );
        })}
      </div>

      {/* Role switcher */}
      <div
        style={{
          padding: "14px 14px 20px",
          borderTop: `1px solid ${P.border}`,
        }}
      >
        <div
          style={{
            color: P.muted,
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: 10,
            padding: "0 4px",
          }}
        >
          Role
        </div>

        <div
          style={{
            display: "flex",
            background: P.bg,
            borderRadius: 10,
            padding: 3,
            border: `1px solid ${P.border}`,
          }}
        >
          {["viewer", "admin"].map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              style={{
                flex: 1,
                padding: "8px 0",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                background: role === r ? P.card : "none",
                color:
                  role === r
                    ? r === "admin"
                      ? P.gold
                      : P.blue
                    : P.muted,
                fontSize: 12,
                fontWeight: role === r ? 700 : 400,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 5,
                transition: "all 0.15s",
                fontFamily: "inherit",
              }}
            >
              {r === "viewer" ? <Eye size={12} /> : <Shield size={12} />}
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        <div
          style={{
            marginTop: 10,
            background: role === "admin" ? P.goldBg : P.blueBg,
            border: `1px solid ${
              role === "admin" ? P.goldBorder : P.blue + "44"
            }`,
            borderRadius: 8,
            padding: "7px 10px",
            fontSize: 11,
            color: role === "admin" ? P.gold : P.blue,
            textAlign: "center",
            lineHeight: 1.4,
          }}
        >
          {role === "admin"
            ? "Admin mode — full edit access"
            : "Viewer mode — read only"}
        </div>
      </div>
    </div>
  );
}
