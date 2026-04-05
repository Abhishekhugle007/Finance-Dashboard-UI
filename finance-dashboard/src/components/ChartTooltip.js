import { P } from "../utils/theme";
import { fmt } from "../utils/format";

export default function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div
      style={{
        background: P.card,
        border: `1px solid ${P.borderLight}`,
        borderRadius: 10,
        padding: "12px 16px",
        fontSize: 12,
        boxShadow: "0 12px 40px rgba(0,0,0,0.6)",
      }}
    >
      <div style={{ color: P.mutedLight, marginBottom: 8, fontWeight: 600 }}>
        {label}
      </div>
      {payload.map((p, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            gap: 10,
            alignItems: "center",
            marginBottom: 4,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: 2,
              background: p.color,
              flexShrink: 0,
            }}
          />
          <span style={{ color: P.mutedLight }}>{p.name}:</span>
          <span
            style={{
              color: P.text,
              fontFamily: "monospace",
              fontWeight: 700,
            }}
          >
            {fmt(p.value)}
          </span>
        </div>
      ))}
    </div>
  );
}
