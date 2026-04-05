import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";
import { P } from "../utils/theme";
import ChartTooltip from "./ChartTooltip";

export default function BalanceTrendChart({ data }) {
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
        Balance Trend
      </div>
      <div style={{ color: P.muted, fontSize: 12, marginBottom: 20 }}>
        6-month cumulative net balance
      </div>
      <ResponsiveContainer width="100%" height={210}>
        <AreaChart data={data} margin={{ left: -10 }}>
          <defs>
            <linearGradient id="areaGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={P.gold} stopOpacity={0.28} />
              <stop offset="95%" stopColor={P.gold} stopOpacity={0.02} />
            </linearGradient>
          </defs>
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
          <Area
            type="monotone"
            dataKey="balance"
            name="Balance"
            stroke={P.gold}
            strokeWidth={2.5}
            fill="url(#areaGold)"
            dot={{ fill: P.gold, r: 4, strokeWidth: 0 }}
            activeDot={{ r: 6, fill: P.gold, strokeWidth: 2, stroke: P.bg }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
