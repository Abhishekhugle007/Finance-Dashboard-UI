import { useState } from "react";
import { X } from "lucide-react";
import { P, CATS } from "../utils/theme";

const BLANK = {
  desc: "",
  amount: "",
  cat: "Food",
  type: "expense",
  date: new Date().toISOString().slice(0, 10),
};

export default function TransactionModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(initial || BLANK);
  const [errs, setErrs] = useState({});

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.desc.trim())                              e.desc   = "Description is required";
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
                                                         e.amount = "Enter a valid amount";
    if (!form.date)                                      e.date   = "Date is required";
    setErrs(e);
    return !Object.keys(e).length;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave({ ...form, amount: Number(form.amount) });
    onClose();
  };

  const inputStyle = {
    background: P.surface,
    border: `1px solid ${P.border}`,
    borderRadius: 8,
    padding: "10px 12px",
    color: P.text,
    fontSize: 13,
    outline: "none",
    fontFamily: "inherit",
    width: "100%",
    boxSizing: "border-box",
  };

  const Field = ({ label, fieldKey, type, options }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      <label
        style={{
          color: P.muted,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </label>
      {type === "select" ? (
        <select
          value={form[fieldKey]}
          onChange={(e) => set(fieldKey, e.target.value)}
          style={{ ...inputStyle, cursor: "pointer" }}
        >
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input
          value={form[fieldKey]}
          onChange={(e) => set(fieldKey, e.target.value)}
          type={type}
          placeholder={type === "number" ? "0" : undefined}
          style={inputStyle}
        />
      )}
      {errs[fieldKey] && (
        <span style={{ color: P.red, fontSize: 11 }}>{errs[fieldKey]}</span>
      )}
    </div>
  );

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.80)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 16,
      }}
    >
      <div
        style={{
          background: P.card,
          border: `1px solid ${P.borderLight}`,
          borderRadius: 20,
          padding: "28px 28px 24px",
          width: "100%",
          maxWidth: 440,
          boxShadow: "0 40px 80px rgba(0,0,0,0.7)",
          animation: "slideUp 0.2s ease",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 24,
          }}
        >
          <span style={{ color: P.text, fontWeight: 800, fontSize: 18 }}>
            {initial ? "Edit Transaction" : "New Transaction"}
          </span>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              color: P.muted,
              cursor: "pointer",
              padding: 4,
              display: "flex",
              borderRadius: 6,
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Field label="Description" fieldKey="desc" type="text" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <Field label="Amount (₹)" fieldKey="amount" type="number" />
            <Field label="Date"       fieldKey="date"   type="date"   />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <Field
              label="Category"
              fieldKey="cat"
              type="select"
              options={Object.keys(CATS)}
            />
            <Field
              label="Type"
              fieldKey="type"
              type="select"
              options={["income", "expense"]}
            />
          </div>
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: 10, marginTop: 24, justifyContent: "flex-end" }}>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: `1px solid ${P.border}`,
              borderRadius: 8,
              padding: "10px 20px",
              color: P.mutedLight,
              cursor: "pointer",
              fontSize: 13,
              fontFamily: "inherit",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{
              background: P.gold,
              border: "none",
              borderRadius: 8,
              padding: "10px 24px",
              color: "#0A0800",
              cursor: "pointer",
              fontSize: 13,
              fontWeight: 800,
              fontFamily: "inherit",
            }}
          >
            {initial ? "Update" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}
