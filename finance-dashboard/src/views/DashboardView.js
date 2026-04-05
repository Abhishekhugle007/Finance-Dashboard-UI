import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import { P } from "../utils/theme";
import { fmt, pct } from "../utils/format";
import { BALANCE_TREND } from "../data/mockData";
import { useTransactionStats } from "../hooks/useTransactionStats";
import SummaryCard from "../components/SummaryCard";
import BalanceTrendChart from "../components/BalanceTrendChart";
import SpendingPieChart from "../components/SpendingPieChart";
import { useEffect, useState } from "react";

export default function DashboardView() {
  const {
    curInc, curExp, prevInc, prevExp,
    totalBal, spendPieData,
  } = useTransactionStats();

  const [greeting, setGreeting] = useState("Good morning");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting("Good morning");
    } else if (hour < 18) {
      setGreeting("Good afternoon");
    } else {
      setGreeting("Good evening");
    }
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Dynamic Greeting */}
      <div>
        <div
          style={{
            color: P.text,
            fontSize: 22,
            fontWeight: 800,
            marginBottom: 4,
            letterSpacing: "-0.02em",
          }}
        >
          {greeting}, Aryan 👋
        </div>
        <div style={{ color: P.muted, fontSize: 13 }}>
          Here's your financial overview for June 2025
        </div>
      </div>

      {/* Summary cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: 14,
        }}
      >
        <SummaryCard
          label="Total Balance"
          value={fmt(totalBal)}
          icon={Wallet}
          accent={P.gold}
          sub="Net all-time balance"
        />
        <SummaryCard
          label="Income (Jun)"
          value={fmt(curInc)}
          change={pct(curInc, prevInc)}
          icon={TrendingUp}
          accent={P.green}
        />
        <SummaryCard
          label="Expenses (Jun)"
          value={fmt(curExp)}
          change={pct(curExp, prevExp)}
          icon={TrendingDown}
          accent={P.red}
        />
      </div>

      {/* Charts */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 310px",
          gap: 14,
        }}
        className="chart-grid"
      >
        {BALANCE_TREND.length > 0 ? (
          <BalanceTrendChart data={BALANCE_TREND} />
        ) : (
          <div style={{ textAlign: "center", color: P.muted }}>No balance trend data available</div>
        )}
        {spendPieData.length > 0 ? (
          <SpendingPieChart data={spendPieData} />
        ) : (
          <div style={{ textAlign: "center", color: P.muted }}>No spending data available</div>
        )}
      </div>
    </div>
  );
}
