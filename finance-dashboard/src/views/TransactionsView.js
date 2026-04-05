import { useState, useMemo } from "react";
import { Search, Plus, Download } from "lucide-react";
import { P, CATS } from "../utils/theme";
import { useApp } from "../context/AppContext";
import TransactionRow from "../components/TransactionRow";
import TransactionModal from "../components/TransactionModal";

export default function TransactionsView() {
  const { transactions, dispatch, role } = useApp();

  const [search, setSearch]   = useState("");
  const [typeF,  setTypeF]    = useState("all");
  const [catF,   setCatF]     = useState("all");
  const [sort,   setSort]     = useState("date-desc");
  const [modal,  setModal]    = useState(null); // null | "add" | transaction obj
  const [groupBy, setGroupBy] = useState("none"); // none | category | type

  const filtered = useMemo(() => {
    let r = [...transactions];
    if (search) r = r.filter((t) => t.desc.toLowerCase().includes(search.toLowerCase()));
    if (typeF !== "all") r = r.filter((t) => t.type === typeF);
    if (catF  !== "all") r = r.filter((t) => t.cat  === catF);
    r.sort((a, b) => {
      if (sort === "date-desc") return new Date(b.date) - new Date(a.date);
      if (sort === "date-asc")  return new Date(a.date) - new Date(b.date);
      if (sort === "amt-desc")  return b.amount - a.amount;
      if (sort === "amt-asc")   return a.amount - b.amount;
      return 0;
    });
    return r;
  }, [transactions, search, typeF, catF, sort]);

  const groupedTransactions = useMemo(() => {
    if (groupBy === "none") return { none: filtered };

    return filtered.reduce((groups, transaction) => {
      const key = transaction[groupBy];
      if (!groups[key]) groups[key] = [];
      groups[key].push(transaction);
      return groups;
    }, {});
  }, [filtered, groupBy]);

  const exportCSV = () => {
    const rows = [
      ["Date", "Description", "Category", "Type", "Amount (INR)"],
      ...filtered.map((t) => [t.date, `"${t.desc}"`, t.cat, t.type, t.amount]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const a   = document.createElement("a");
    a.href    = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "transactions.csv";
    a.click();
  };

  const exportJSON = () => {
    const json = JSON.stringify(filtered, null, 2);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    a.download = "transactions.json";
    a.click();
  };

  const selStyle = {
    background: P.surface,
    border: `1px solid ${P.border}`,
    borderRadius: 8,
    padding: "8px 12px",
    color: P.text,
    fontSize: 13,
    cursor: "pointer",
    outline: "none",
    fontFamily: "inherit",
  };

  const HEADERS = [
    "Transaction", "Category", "Type", "Amount",
    ...(role === "admin" ? ["Actions"] : []),
  ];
  const COLS = `1fr 100px 90px 110px${role === "admin" ? " 76px" : ""}`;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Top bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <div
            style={{
              color: P.text,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              marginBottom: 3,
            }}
          >
            Transactions
          </div>
          <div style={{ color: P.muted, fontSize: 13 }}>
            {filtered.length} of {transactions.length} records
          </div>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={exportCSV}
            style={{
              background: P.surface,
              border: `1px solid ${P.border}`,
              borderRadius: 8,
              padding: "8px 14px",
              color: P.mutedLight,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12,
              fontWeight: 600,
              fontFamily: "inherit",
            }}
          >
            <Download size={14} /> Export CSV
          </button>

          <button
            onClick={exportJSON}
            style={{
              background: P.surface,
              border: `1px solid ${P.border}`,
              borderRadius: 8,
              padding: "8px 14px",
              color: P.mutedLight,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12,
              fontWeight: 600,
              fontFamily: "inherit",
            }}
          >
            <Download size={14} /> Export JSON
          </button>

          {role === "admin" && (
            <button
              onClick={() => setModal("add")}
              style={{
                background: P.gold,
                border: "none",
                borderRadius: 8,
                padding: "8px 16px",
                color: "#0A0800",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12,
                fontWeight: 800,
                fontFamily: "inherit",
              }}
            >
              <Plus size={14} /> Add
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
          <Search
            size={14}
            style={{
              position: "absolute",
              left: 11,
              top: "50%",
              transform: "translateY(-50%)",
              color: P.muted,
            }}
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transactions…"
            style={{
              ...selStyle,
              paddingLeft: 34,
              width: "100%",
              boxSizing: "border-box",
            }}
          />
        </div>

        <select value={typeF} onChange={(e) => setTypeF(e.target.value)} style={selStyle}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select value={catF} onChange={(e) => setCatF(e.target.value)} style={selStyle}>
          <option value="all">All Categories</option>
          {Object.keys(CATS).map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)} style={selStyle}>
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amt-desc">Amount ↓</option>
          <option value="amt-asc">Amount ↑</option>
        </select>

        <select
          value={groupBy}
          onChange={(e) => setGroupBy(e.target.value)}
          style={{
            background: P.surface,
            border: `1px solid ${P.border}`,
            borderRadius: 8,
            padding: "8px 12px",
            color: P.text,
            fontSize: 13,
          }}
        >
          <option value="none">No Grouping</option>
          <option value="category">Group by Category</option>
          <option value="type">Group by Type</option>
        </select>
      </div>

      {/* Table */}
      <div
        style={{
          background: P.card,
          border: `1px solid ${P.border}`,
          borderRadius: 16,
          overflow: "hidden",
        }}
      >
        {/* Column headers */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: COLS,
            gap: 12,
            padding: "11px 12px",
            borderBottom: `1px solid ${P.border}`,
          }}
        >
          {HEADERS.map((h) => (
            <div
              key={h}
              style={{
                color: P.muted,
                fontSize: 11,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.07em",
                textAlign: h === "Amount" || h === "Actions" ? "right" : "left",
              }}
            >
              {h}
            </div>
          ))}
        </div>

        {/* Rows */}
        <div
          style={{
            padding: "6px 6px",
            maxHeight: 480,
            overflowY: "auto",
          }}
        >
          {groupBy === "none" ? (
            filtered.map((t) => (
              <TransactionRow
                key={t.id}
                transaction={t}
                role={role}
                onEdit={(txn) => setModal(txn)}
                onDelete={(id) => dispatch({ type: "DELETE", id })}
              />
            ))
          ) : (
            Object.entries(groupedTransactions).map(([group, transactions]) => (
              <div key={group} style={{ marginBottom: 24 }}>
                <h3 style={{ color: P.text, fontSize: 18, fontWeight: 700 }}>{group}</h3>
                {transactions.map((transaction) => (
                  <TransactionRow
                    key={transaction.id}
                    transaction={transaction}
                    role={role}
                    onEdit={(txn) => setModal(txn)}
                    onDelete={(id) => dispatch({ type: "DELETE", id })}
                  />
                ))}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <TransactionModal
          initial={modal === "add" ? null : modal}
          onClose={() => setModal(null)}
          onSave={(data) => {
            if (modal === "add") {
              dispatch({ type: "ADD", payload: data });
            } else {
              dispatch({ type: "EDIT", id: modal.id, payload: data });
            }
          }}
        />
      )}
    </div>
  );
}
