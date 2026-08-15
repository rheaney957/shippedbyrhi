import React from "react";

export default function DeltaChip({ delta }: { delta: number | null }) {
  if (delta === null || delta === undefined) return <span className="delta delta-flat">—</span>;
  if (delta > 0) return <span className="delta delta-up">▲ {delta}</span>;
  if (delta < 0) return <span className="delta delta-down">▼ {Math.abs(delta)}</span>;
  return <span className="delta delta-flat">— 0</span>;
}
