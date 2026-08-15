import React from "react";

export default function LogRow({ item }: { item: any }) {
  return (
    <div className="log-row">
      <div className="log-round">R{String(item.round).padStart(2, "0")}</div>
      <div className="log-main">
        <div className="log-event">{item.event}</div>
        <div className="log-note">{item.note}</div>
      </div>
      <div className={`log-result ${/win/i.test(item.result) ? "is-win" : ""}`}>{item.result}</div>
    </div>
  );
}
