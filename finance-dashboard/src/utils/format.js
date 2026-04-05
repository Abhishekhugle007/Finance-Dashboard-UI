export const fmt  = (n) => "₹" + Number(n).toLocaleString("en-IN");
export const fmtD = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "2-digit" });
export const pct  = (a, b) => (b === 0 ? 0 : Math.round(((a - b) / b) * 100));
