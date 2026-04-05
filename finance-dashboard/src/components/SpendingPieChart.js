import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
} from "recharts";
import { P, CATS } from "../utils/theme";
import ChartTooltip from "./ChartTooltip";

export default function SpendingPieChart({ data }) {
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div
      style={{
        background: P.card,
        border: `1px solid ${P.border}`,
        borderRadius: 16,
        padding: 24,
      }}
    >
      <div style={{ color: P.text, fontWeight: 700, fontSize: 15, marginBottom: 3 }}>
        Spending Breakdown
      </div>
      <div style={{ color: P.muted, fontSize: 12, marginBottom: 16 }}>
        By category (all time)
      </div>

      <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ flexShrink: 0 }}>
          <ResponsiveContainer width={170} height={170}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                innerRadius={48}
                outerRadius={76}
                paddingAngle={2}
                startAngle={90}
                endAngle={450}
              >
                {data.map((d, i) => (
                  <Cell
                    key={i}
                    fill={CATS[d.name]?.color || "#888"}
                    opacity={0.9}
                  />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={{ flex: 1, minWidth: 130 }}>
          {data.map((d, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 9,
                gap: 6,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 2,
                    background: CATS[d.name]?.color || "#888",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    color: P.mutedLight,
                    fontSize: 12,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {d.name}
                </span>
              </div>
              <span
                style={{
                  color: P.text,
                  fontSize: 12,
                  fontFamily: "monospace",
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                {Math.round((d.value / total) * 100)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
