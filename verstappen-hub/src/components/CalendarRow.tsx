import React from "react";

export default function CalendarRow({ item }: { item: any }) {
  const statusClass = item.status === "done" ? "is-done" : item.status === "live" ? "is-live" : item.status === "next" ? "is-next" : "is-upcoming";
  const statusText = item.status === "done" ? "Completed" : item.status === "live" ? "This weekend" : item.status === "next" ? "Next up" : "Upcoming";
  return (
    <div className="cal-row">
      <div className="cal-round">R{String(item.round).padStart(2, "0")}</div>
      <div className="cal-main">
        <div className="cal-title">{item.gp || item.event}</div>
        <div className="cal-sub">{item.circuit || item.type || ""}{item.circuit && item.type ? ` · ${item.type}` : ""}</div>
      </div>
      <div className="cal-date mono">{item.date}</div>
      <div className={`cal-status ${statusClass}`}>{statusText}</div>
    </div>
  );
}
