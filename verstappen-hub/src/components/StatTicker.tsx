import React from "react";
import useCountUp from "./useCountUp";

export default function StatTicker({ label, value, unit }: { label: string; value: number | string; unit?: string }) {
  const n = useCountUp(typeof value === "number" ? value : 0);
  return (
    <div className="ticker-cell">
      <div className="ticker-value">
        {typeof value === "number" ? n : value}
        {unit ? <span className="ticker-unit">{unit}</span> : null}
      </div>
      <div className="ticker-label">{label}</div>
    </div>
  );
}
