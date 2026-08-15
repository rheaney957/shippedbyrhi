import React from "react";
import DeltaChip from "./DeltaChip";
import type { F1Race } from "../data/dashboardData";

export default function F1RaceRow({ r }: { r: F1Race }) {
  const barPct = Math.max(4, Math.round((r.points / 25) * 100));
  const isDnf = r.finish === "DNF" || r.note === "Retired";
  return (
    <div className="race-row">
      <div className="race-bar" style={{ width: `${barPct}%` }} />
      <div className="race-round">R{String(r.round).padStart(2, "0")}</div>
      <div className="race-name">
        <div className="race-name-main">{r.race}</div>
        <div className="race-name-sub">{r.circuit}</div>
      </div>
      <div className="race-col mono">{r.quali ? `P${r.quali}` : "–"}</div>
      <div className="race-col mono">{r.grid && r.grid > 0 ? `P${r.grid}` : "–"}</div>
      <div className={`race-col mono race-finish ${isDnf ? "is-dnf" : ""}`}>
        {r.finish === "DNF" ? "DNF" : `P${r.finish}`}
        {r.note && r.note !== "Retired" ? <span className="race-tag">{r.note}</span> : null}
      </div>
      <div className="race-col"><DeltaChip delta={r.delta} /></div>
      <div className="race-col mono race-points">{r.points > 0 ? `+${r.points}` : "0"}</div>
    </div>
  );
}
