import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { P, CATS } from "../utils/theme";
import { fmt, fmtD } from "../utils/format";

export default function TransactionRow({ transaction: t, role, onEdit, onDelete }) {
  const [hov, setHov] = useState(false);
  const isInc = t.type === "income";
  const cat   = CATS[t.cat] || CATS.Other;

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "grid",
        gridTemplateColumns: `1fr 100px 90px 110px${role === "admin" ? " 76px" : ""}`,
        alignItems: "center",
        gap: 12,
        padding: "13px 12px",
        borderRadius: 10,
        background: hov ? P.cardHover : "transparent",
        transition: "background 0.15s",
      }}
    >
      {/* Description + date */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            flexShrink: 0,
            background: cat.color + "1E",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
          }}
        >
          {cat.icon}
        </div>
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              color: P.text,
              fontSize: 13,
              fontWeight: 500,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {t.desc}
          </div>
          <div style={{ color: P.muted, fontSize: 11, marginTop: 1 }}>
            {fmtD(t.date)}
          </div>
        </div>
      </div>

      {/* Category badge */}
      <div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            padding: "3px 8px",
            borderRadius: 20,
            background: cat.color + "1E",
            color: cat.color,
            whiteSpace: "nowrap",
          }}
        >
          {t.cat}
        </span>
      </div>

      {/* Type badge */}
      <div>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            padding: "3px 10px",
            borderRadius: 20,
            background: isInc ? P.greenBg : P.redBg,
            color: isInc ? P.green : P.red,
            textTransform: "capitalize",
          }}
        >
          {t.type}
        </span>
      </div>

      {/* Amount */}
      <div
        style={{
          textAlign: "right",
          color: isInc ? P.green : P.red,
          fontFamily: "'Courier New', monospace",
          fontWeight: 700,
          fontSize: 14,
        }}
      >
        {isInc ? "+" : "−"}
        {fmt(t.amount)}
      </div>

      {/* Admin actions */}
      {role === "admin" && (
        <div style={{ display: "flex", gap: 4, justifyContent: "flex-end" }}>
          <button
            onClick={() => onEdit(t)}
            title="Edit"
            style={{
              background: P.blueBg,
              border: "none",
              borderRadius: 6,
              padding: "6px 7px",
              color: P.blue,
              cursor: "pointer",
              display: "flex",
            }}
          >
            <Pencil size={12} />
          </button>
          <button
            onClick={() => onDelete(t.id)}
            title="Delete"
            style={{
              background: P.redBg,
              border: "none",
              borderRadius: 6,
              padding: "6px 7px",
              color: P.red,
              cursor: "pointer",
              display: "flex",
            }}
          >
            <Trash2 size={12} />
          </button>
        </div>
      )}
    </div>
  );
}
