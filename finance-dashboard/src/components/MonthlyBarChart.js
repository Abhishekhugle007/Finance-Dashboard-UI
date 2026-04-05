import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";
import { P } from "../utils/theme";
import ChartTooltip from "./ChartTooltip";

export default function MonthlyBarChart({ data }) {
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
        Monthly Overview
      </div>
      <div style={{ color: P.muted, fontSize: 12, marginBottom: 20 }}>
        Income vs Expenses by month
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barGap={4} margin={{ left: -10 }}>
          <XAxis
            dataKey="month"
            tick={{ fill: P.muted, fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: P.muted, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => "₹" + (v / 1000).toFixed(0) + "K"}
          />
          <Tooltip content={<ChartTooltip />} />
          <Bar dataKey="income"   name="Income"   fill={P.green} radius={[4, 4, 0, 0]} maxBarSize={28} />
          <Bar dataKey="expenses" name="Expenses" fill={P.red}   radius={[4, 4, 0, 0]} maxBarSize={28} />
        </BarChart>
      </ResponsiveContainer>

      <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 10 }}>
        {[[P.green, "Income"], [P.red, "Expenses"]].map(([c, l]) => (
          <div key={l} style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: c }} />
            <span style={{ color: P.muted, fontSize: 12 }}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
