import type { ReactNode } from "react";

export default function TabPill({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button className={`pill ${active ? "pill-active" : ""}`} onClick={onClick}>
      {children}
    </button>
  );
}
