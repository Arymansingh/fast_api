import React from "react";

// Input field component
export const TextInput = ({ label, value, onChange, placeholder }) => (
  <div style={{ margin: "8px 0" }}>
    <input
      placeholder={placeholder || label}
      value={value}
      onChange={onChange}
      style={{ width: "100%", padding: "6px" }}
    />
  </div>
);

// Textarea component
export const TextAreaInput = ({ label, value, onChange, rows = 6 }) => (
  <div style={{ margin: "8px 0" }}>
    <textarea
      placeholder={label}
      value={value}
      onChange={onChange}
      rows={rows}
      style={{ width: "100%", padding: "6px" }}
    />
  </div>
);

// Button component
export const Button = ({ children, onClick }) => (
  <button onClick={onClick} style={{ margin: "8px 0", padding: "6px 12px" }}>
    {children}
  </button>
);

// Accordion component
export const AccordionItem = ({ title, children, isOpen, onToggle }) => (
  <div style={{ border: "1px solid #ccc", margin: "8px 0", borderRadius: "6px" }}>
    <div
      onClick={onToggle}
      style={{ cursor: "pointer", padding: "10px", background: "#f0f0f0" }}
    >
      {title}
    </div>
    {isOpen && <div style={{ padding: "10px" }}>{children}</div>}
  </div>
);
