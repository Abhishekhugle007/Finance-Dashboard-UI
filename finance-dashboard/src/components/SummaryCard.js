import { useState } from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { P } from "../utils/theme";

export default function SummaryCard({ label, value, change, icon: Icon, accent, sub }) {
  const [hov, setHov] = useState(false);
  const isPos = change >= 0;

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: P.card,
        border: `1px solid ${hov ? accent + "66" : P.border}`,
        borderRadius: 16,
        padding: "22px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
        transition: "border-color 0.2s, transform 0.2s",
        transform: hov ? "translateY(-2px)" : "none",
        cursor: "default",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span
          style={{
            color: P.muted,
            fontSize: 11,
            letterSpacing: "0.07em",
            textTransform: "uppercase",
            fontWeight: 700,
          }}
        >
          {label}
        </span>
        <div
          style={{
            background: accent + "20",
            borderRadius: 10,
            padding: 8,
            display: "flex",
          }}
        >
          <Icon size={17} color={accent} />
        </div>
      </div>

      <div>
        <div
          style={{
            color: P.text,
            fontSize: 26,
            fontWeight: 700,
            fontFamily: "'Courier New', monospace",
            letterSpacing: "-0.02em",
          }}
        >
          {value}
        </div>
        {sub && (
          <div style={{ color: P.muted, fontSize: 12, marginTop: 3 }}>{sub}</div>
        )}
      </div>

      {change !== undefined && (
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 3,
              color: isPos ? P.green : P.red,
              background: isPos ? P.greenBg : P.redBg,
              borderRadius: 20,
              padding: "3px 8px",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {isPos ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {Math.abs(change)}%
          </div>
          <span style={{ color: P.muted, fontSize: 12 }}>vs last month</span>
        </div>
      )}
    </div>
  );
}
