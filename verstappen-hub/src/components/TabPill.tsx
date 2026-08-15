import React from "react";

export default function TabPill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button className={`pill ${active ? "pill-active" : ""}`} onClick={onClick}>
      {children}
    </button>
  );
}
