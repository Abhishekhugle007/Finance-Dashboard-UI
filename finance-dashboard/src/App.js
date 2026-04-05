import { useState } from "react";
import { Menu, Eye, Shield, LayoutDashboard, List, Lightbulb } from "lucide-react";
import "./App.css";
import { AppProvider, useApp } from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import DashboardView from "./views/DashboardView";
import TransactionsView from "./views/TransactionsView";
import InsightsView from "./views/InsightsView";
import { P } from "./utils/theme";

const NAV_ITEMS = [
  { id: "dashboard",    label: "Dashboard",    icon: LayoutDashboard },
  { id: "transactions", label: "Transactions", icon: List },
  { id: "insights",     label: "Insights",     icon: Lightbulb },
];

function Shell() {
  const { activeView, role } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const currentLabel = NAV_ITEMS.find((n) => n.id === activeView)?.label || "";

  return (
    <div className={`app-shell ${darkMode ? "dark-mode" : "light-mode"}`}>
      {/* ── Desktop sidebar ── */}
      <aside className="desktop-sidebar">
        <Sidebar />
      </aside>

      {/* ── Mobile overlay ── */}
      {mobileOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            display: "flex",
          }}
        >
          {/* Backdrop */}
          <div
            onClick={() => setMobileOpen(false)}
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(0,0,0,0.75)",
              backdropFilter: "blur(4px)",
            }}
          />
          {/* Drawer */}
          <div
            className="sidebar-enter"
            style={{
              width: 240,
              background: P.surface,
              borderRight: `1px solid ${P.border}`,
              position: "relative",
              zIndex: 1,
              height: "100%",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      {/* ── Main area ── */}
      <div className="main-area">
        {/* Top bar */}
        <header
          style={{
            height: 58,
            background: P.surface,
            borderBottom: `1px solid ${P.border}`,
            display: "flex",
            alignItems: "center",
            padding: "0 22px",
            justifyContent: "space-between",
            position: "sticky",
            top: 0,
            zIndex: 50,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              style={{
                background: "none",
                border: "none",
                color: P.muted,
                cursor: "pointer",
                padding: 4,
                borderRadius: 6,
                alignItems: "center",
              }}
            >
              <Menu size={20} />
            </button>
            <span
              style={{ color: P.text, fontWeight: 700, fontSize: 15 }}
            >
              {currentLabel}
            </span>
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              background: "none",
              border: "none",
              color: darkMode ? P.gold : P.blue,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>

          {/* Role badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 7,
              background: role === "admin" ? P.goldBg : P.blueBg,
              border: `1px solid ${
                role === "admin" ? P.goldBorder : P.blue + "44"
              }`,
              borderRadius: 20,
              padding: "4px 12px 4px 9px",
            }}
          >
            {role === "admin" ? (
              <Shield size={12} color={P.gold} />
            ) : (
              <Eye size={12} color={P.blue} />
            )}
            <span
              style={{
                fontSize: 12,
                color: role === "admin" ? P.gold : P.blue,
                fontWeight: 700,
              }}
            >
              {role === "admin" ? "Admin" : "Viewer"}
            </span>
          </div>
        </header>

        {/* Page content */}
        <main className="page-content">
          <div key={activeView} className="view-enter">
            {activeView === "dashboard"    && <DashboardView />}
            {activeView === "transactions" && <TransactionsView />}
            {activeView === "insights"     && <InsightsView />}
          </div>
        </main>

        {/* Footer */}
        <footer
          style={{
            borderTop: `1px solid ${P.border}`,
            padding: "12px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ color: P.muted, fontSize: 11 }}>
            FinanceOS · Frontend Intern Assignment
          </span>
          <span style={{ color: P.muted, fontSize: 11 }}>© 2026</span>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
