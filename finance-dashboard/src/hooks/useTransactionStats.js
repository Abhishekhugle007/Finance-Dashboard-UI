import { useMemo } from "react";
import { useApp } from "../context/AppContext";

export function useTransactionStats() {
  const { transactions } = useApp();

  return useMemo(() => {
    const TM = "2025-06";
    const LM = "2025-05";

    const sum = (mon, type) =>
      transactions
        .filter((t) => t.date.startsWith(mon) && t.type === type)
        .reduce((s, t) => s + t.amount, 0);

    const curInc  = sum(TM, "income");
    const curExp  = sum(TM, "expense");
    const prevInc = sum(LM, "income");
    const prevExp = sum(LM, "expense");

    const totalBal =
      100000 +
      transactions.reduce(
        (s, t) => (t.type === "income" ? s + t.amount : s - t.amount),
        0
      );

    const allExp = transactions.filter((t) => t.type === "expense");
    const allInc = transactions.filter((t) => t.type === "income");
    const totInc = allInc.reduce((s, t) => s + t.amount, 0);
    const totExp = allExp.reduce((s, t) => s + t.amount, 0);

    const catMap = allExp.reduce((m, t) => {
      m[t.cat] = (m[t.cat] || 0) + t.amount;
      return m;
    }, {});

    const catSorted = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
    const topCat    = catSorted[0] || ["—", 0];

    const spendPieData = catSorted
      .slice(0, 7)
      .map(([name, value]) => ({ name, value }));

    const biggestTx = [...allExp].sort((a, b) => b.amount - a.amount)[0];

    const savings  = totInc - totExp;
    const saveRate = totInc ? Math.round((savings / totInc) * 100) : 0;

    const curSav  = curInc - curExp;
    const prevSav = prevInc - prevExp;

    return {
      curInc, curExp, prevInc, prevExp,
      totalBal,
      totInc, totExp, savings, saveRate,
      catMap, catSorted, topCat,
      spendPieData,
      biggestTx,
      curSav, prevSav,
    };
  }, [transactions]);
}
