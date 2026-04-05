import { P, CATS } from "../utils/theme";
import { fmt } from "../utils/format";
import { MONTHLY_DATA } from "../data/mockData";
import { useTransactionStats } from "../hooks/useTransactionStats";
import MonthlyBarChart from "../components/MonthlyBarChart";

function KpiTile({ icon, title, value, sub, accent }) {
  return (
    <div
      style={{
        background: P.card,
        border: `1px solid ${P.border}`,
        borderRadius: 16,
        padding: "20px 22px",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 14 }}>
        <div
          style={{
            background: accent + "18",
            borderRadius: 10,
            padding: 9,
            fontSize: 18,
            lineHeight: 1,
          }}
        >
          {icon}
        </div>
        <span style={{ color: P.muted, fontSize: 12, marginTop: 4 }}>{title}</span>
      </div>
      <div
        style={{
          color: P.text,
          fontSize: 22,
          fontWeight: 800,
          fontFamily: "'Courier New', monospace",
          marginBottom: 3,
        }}
      >
        {value}
      </div>
      <div style={{ color: P.muted, fontSize: 12 }}>{sub}</div>
    </div>
  );
}

export default function InsightsView() {
  const {
    saveRate, savings, topCat, biggestTx,
    catSorted, curExp, prevExp, curSav, prevSav,
    totExp,
  } = useTransactionStats();

  const observations = [
    saveRate >= 30
      ? {
          icon: "✅",
          txt: `Outstanding! Your savings rate is ${saveRate}% — you're saving ₹${saveRate} of every ₹100 earned.`,
        }
      : {
          icon: "⚠️",
          txt: `Your savings rate is ${saveRate}%. Aim for 30%+ by cutting discretionary spend.`,
        },
    {
      icon: "📊",
      txt: `${topCat[0]} is your biggest expense category at ${fmt(topCat[1])} — ${Math.round((topCat[1] / totExp) * 100)}% of all spending.`,
    },
    curExp < prevExp
      ? {
          icon: "📉",
          txt: `Expenses dropped by ${fmt(prevExp - curExp)} this month vs May. Keep it up!`,
        }
      : {
          icon: "📈",
          txt: `Expenses rose by ${fmt(curExp - prevExp)} vs May. Review your ${topCat[0]} & Shopping budgets.`,
        },
    {
      icon: "💡",
      txt: `EMI obligations account for a significant share of expenses — keep this below 40% of income for healthy cash flow.`,
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Header */}
      <div>
        <div
          style={{
            color: P.text,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            marginBottom: 4,
          }}
        >
          Insights
        </div>
        <div style={{ color: P.muted, fontSize: 13 }}>
          Smart observations from your financial data
        </div>
      </div>

      {/* KPI tiles */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: 14,
        }}
      >
        <KpiTile
          icon="🏆"
          title="Top Expense Category"
          value={topCat[0]}
          sub={fmt(topCat[1]) + " total"}
          accent="#F59E0B"
        />
        <KpiTile
          icon="💰"
          title="Overall Savings Rate"
          value={saveRate + "%"}
          sub={fmt(savings) + " saved total"}
          accent={saveRate >= 30 ? P.green : P.red}
        />
        <KpiTile
          icon="💸"
          title="Largest Single Expense"
          value={biggestTx ? fmt(biggestTx.amount) : "—"}
          sub={biggestTx?.desc || ""}
          accent={P.red}
        />
        <KpiTile
          icon="📅"
          title="Savings This Month (Jun)"
          value={fmt(curSav)}
          sub={"vs " + fmt(prevSav) + " in May"}
          accent={curSav > prevSav ? P.green : P.gold}
        />
      </div>

      {/* Monthly bar chart */}
      <MonthlyBarChart data={MONTHLY_DATA} />

      {/* Observations */}
      <div
        style={{
          background: P.card,
          border: `1px solid ${P.border}`,
          borderRadius: 16,
          padding: "22px 24px",
        }}
      >
        <div style={{ color: P.text, fontWeight: 700, fontSize: 15, marginBottom: 16 }}>
          Key Observations
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {observations.map((o, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
                background: P.surface,
                border: `1px solid ${P.border}`,
                borderRadius: 10,
                padding: "12px 14px",
              }}
            >
              <span style={{ fontSize: 18, flexShrink: 0 }}>{o.icon}</span>
              <span style={{ color: P.text, fontSize: 13, lineHeight: 1.6 }}>
                {o.txt}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Category spending bars */}
      <div
        style={{
          background: P.card,
          border: `1px solid ${P.border}`,
          borderRadius: 16,
          padding: "22px 24px",
        }}
      >
        <div style={{ color: P.text, fontWeight: 700, fontSize: 15, marginBottom: 18 }}>
          Spending by Category
        </div>
        {catSorted.map(([cat, amt]) => (
          <div key={cat} style={{ marginBottom: 14 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 5,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <span style={{ fontSize: 14 }}>{CATS[cat]?.icon}</span>
                <span style={{ color: P.text, fontSize: 13 }}>{cat}</span>
              </div>
              <span style={{ color: P.mutedLight, fontSize: 13, fontFamily: "monospace" }}>
                {fmt(amt)}
              </span>
            </div>
            <div
              style={{
                height: 5,
                background: P.border,
                borderRadius: 3,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  borderRadius: 3,
                  background: CATS[cat]?.color || P.muted,
                  width: `${(amt / catSorted[0][1]) * 100}%`,
                  transition: "width 0.8s ease",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
