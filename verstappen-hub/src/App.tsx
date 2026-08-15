import React, { useEffect, useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  F1_RACES,
  F1_DRIVER,
  GTWC_RESULTS_LOG,
  GTWC_DRIVERS,
  GTWC_STANDINGS,
  DTM_RESULTS_LOG,
  DTM_DRIVERS,
  DTM_STANDINGS,
  CAREER,
  SERIES,
} from "./data/dashboardData";
import StatTicker from "./components/StatTicker";
import F1RaceRow from "./components/F1RaceRow";
import CalendarRow from "./components/CalendarRow";
import LogRow from "./components/LogRow";
import TabPill from "./components/TabPill";

export default function App(): JSX.Element {
  const [series, setSeries] = useState<"f1" | "gtwc" | "dtm">("f1");
  const [tab, setTab] = useState<"calendar" | "results" | "drivers">("results");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const cumulative = useMemo(() => {
    let sum = 0;
    return F1_RACES.map((r) => {
      sum += r.points;
      return { round: r.round, label: `R${r.round}`, points: sum };
    });
  }, []);

  const totalPoints = cumulative[cumulative.length - 1]?.points ?? 0;
  const podiums = F1_RACES.filter((r) => typeof r.finish === "number" && r.finish <= 3).length;
  const wins = F1_RACES.filter((r) => r.finish === 1).length;
  const dnfs = F1_RACES.filter((r) => r.finish === "DNF" || r.note === "Retired").length;

  const current = SERIES[series];

  return (
    <div className="page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; }

        .page {
          background: #0B0F17;
          background-image:
            radial-gradient(circle at 15% 0%, rgba(255,106,19,0.10), transparent 45%),
            radial-gradient(circle at 100% 20%, rgba(47,93,138,0.12), transparent 40%);
          color: #F2F3F5;
          font-family: 'Inter', sans-serif;
          min-height: 100vh;
          overflow-x: hidden;
        }
        .mono { font-family: 'JetBrains Mono', monospace; }

        /* ---------- Hero ---------- */
        .hero { position: relative; padding: 56px 24px 28px; max-width: 1100px; margin: 0 auto; border-bottom: 1px solid rgba(255,255,255,0.08); }
        .hero-watermark {
          position: absolute; top: -30px; right: 0px;
          font-family: 'Oswald', sans-serif; font-weight: 700;
          font-size: clamp(100px, 20vw, 220px); line-height: 1;
          color: transparent; -webkit-text-stroke: 1.5px rgba(255,106,19,0.16);
          user-select: none; pointer-events: none; z-index: 0;
        }
        .eyebrow {
          font-family: 'JetBrains Mono', monospace; text-transform: uppercase; letter-spacing: 0.18em;
          font-size: 12px; color: #FF6A13; display: flex; align-items: center; gap: 10px;
          margin-bottom: 18px; position: relative; z-index: 1;
        }
        .eyebrow::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #FF6A13; box-shadow: 0 0 10px 2px rgba(255,106,19,0.7); }
        .hero h1 {
          font-family: 'Oswald', sans-serif; font-weight: 700; font-size: clamp(32px, 6.5vw, 60px);
          line-height: 0.98; margin: 0 0 6px 0; letter-spacing: -0.01em; position: relative; z-index: 1;
        }
        .hero-sub { font-size: 14px; color: #9AA4B6; max-width: 560px; position: relative; z-index: 1; margin-bottom: 28px; }
        .hero-sub b { color: #F2F3F5; font-weight: 600; }

        /* ---------- Series tabs ---------- */
        .series-tabs { display: flex; gap: 8px; flex-wrap: wrap; position: relative; z-index: 1; margin-bottom: 22px; }
        .pill {
          font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 500;
          padding: 9px 16px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.03); color: #9AA4B6; cursor: pointer; transition: all 0.15s ease;
        }
        .pill:hover { border-color: rgba(255,106,19,0.4); color: #F2F3F5; }
        .pill-active { background: #FF6A13; border-color: #FF6A13; color: #0B0F17; font-weight: 600; }

        .ticker {
          display: grid; grid-template-columns: repeat(5, 1fr);
          border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; overflow: hidden;
          background: rgba(255,255,255,0.02); position: relative; z-index: 1;
        }
        .ticker-cell { padding: 16px 14px; border-right: 1px solid rgba(255,255,255,0.08); text-align: left; }
        .ticker-cell:last-child { border-right: none; }
        .ticker-value { font-family: 'JetBrains Mono', monospace; font-size: clamp(20px, 3vw, 28px); font-weight: 600; color: #FF6A13; }
        .ticker-unit { font-size: 13px; color: #9AA4B6; margin-left: 3px; }
        .ticker-label { margin-top: 4px; font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.08em; color: #6E7889; }
        @media (max-width: 720px) { .ticker { grid-template-columns: repeat(2, 1fr); } .ticker-cell:nth-child(2) { border-right: none; } }

        /* ---------- Section shell ---------- */
        .section { max-width: 1100px; margin: 0 auto; padding: 36px 24px; }
        .section-head { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 18px; flex-wrap: wrap; gap: 8px; }
        .section-title { font-family: 'Oswald', sans-serif; font-size: 20px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; }
        .section-meta { font-family: 'JetBrains Mono', monospace; font-size: 11.5px; color: #6E7889; }

        /* ---------- Sub tabs ---------- */
        .subtabs { display: flex; gap: 6px; margin-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.08); }
        .subtab {
          font-family: 'JetBrains Mono', monospace; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em;
          padding: 10px 4px; margin-right: 20px; background: none; border: none; color: #6E7889; cursor: pointer;
          border-bottom: 2px solid transparent; transition: all 0.15s ease;
        }
        .subtab:hover { color: #C7CEDA; }
        .subtab-active { color: #FF6A13; border-bottom-color: #FF6A13; }

        /* ---------- Chart ---------- */
        .chart-card { border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; background: rgba(255,255,255,0.02); padding: 20px 8px 8px; margin-bottom: 28px; }

        /* ---------- F1 race table ---------- */
        .race-table-head {
          display: grid; grid-template-columns: 56px 1.6fr 70px 70px 90px 90px 70px; padding: 0 16px 8px;
          font-family: 'JetBrains Mono', monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; color: #6E7889; gap: 8px;
        }
        .race-row {
          position: relative; display: grid; grid-template-columns: 56px 1.6fr 70px 70px 90px 90px 70px;
          align-items: center; gap: 8px; padding: 13px 16px; border-top: 1px solid rgba(255,255,255,0.06); overflow: hidden;
        }
        .race-bar { position: absolute; left: 0; top: 0; bottom: 0; background: linear-gradient(90deg, rgba(255,106,19,0.16), transparent); z-index: 0; }
        .race-row > * { position: relative; z-index: 1; }
        .race-round { font-family: 'JetBrains Mono', monospace; color: #FF6A13; font-size: 13px; }
        .race-name-main { font-weight: 500; font-size: 14px; }
        .race-name-sub { font-size: 11.5px; color: #6E7889; margin-top: 1px; }
        .race-col { font-size: 13px; color: #C7CEDA; }
        .race-finish { font-weight: 600; color: #F2F3F5; }
        .race-finish.is-dnf { color: #FF6B6B; }
        .race-tag { display: block; font-family: 'Inter', sans-serif; font-size: 10px; color: #6E7889; text-transform: uppercase; }
        .race-points { color: #FF6A13; font-weight: 600; }
        .delta { font-family: 'JetBrains Mono', monospace; font-size: 12.5px; }
        .delta-up { color: #3ECF6E; } .delta-down { color: #FF6B6B; } .delta-flat { color: #6E7889; }
        @media (max-width: 640px) {
          .race-table-head { display: none; }
          .race-row { grid-template-columns: 40px 1fr; grid-template-areas: "round name" "quali quali" "stats stats"; row-gap: 6px; }
          .race-name { grid-area: name; } .race-round { grid-area: round; }
          .race-col:nth-of-type(3) { grid-area: quali; } .race-col { font-size: 12px; }
        }

        /* ---------- Calendar rows ---------- */
        .cal-row {
          display: grid; grid-template-columns: 56px 1.8fr 120px 110px; align-items: center; gap: 10px;
          padding: 14px 16px; border-top: 1px solid rgba(255,255,255,0.06);
        }
        .cal-row:first-child { border-top: none; }
        .cal-round { font-family: 'JetBrains Mono', monospace; color: #FF6A13; font-size: 13px; }
        .cal-title { font-weight: 500; font-size: 14px; }
        .cal-sub { font-size: 11.5px; color: #6E7889; margin-top: 1px; }
        .cal-date { font-size: 12.5px; color: #C7CEDA; }
        .cal-status { font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.06em; padding: 4px 10px; border-radius: 999px; text-align: center; justify-self: end; font-family: 'JetBrains Mono', monospace; }
        .is-done { color: #6E7889; background: rgba(255,255,255,0.04); }
        .is-upcoming { color: #C7CEDA; background: rgba(255,255,255,0.05); }
        .is-next { color: #FF6A13; background: rgba(255,106,19,0.12); border: 1px solid rgba(255,106,19,0.3); }
        .is-live { color: #3ECF6E; background: rgba(62,207,110,0.12); border: 1px solid rgba(62,207,110,0.3); }
        @media (max-width: 640px) {
          .cal-row { grid-template-columns: 36px 1fr; grid-template-areas: "round title" "round sub" "date status"; row-gap: 4px; }
          .cal-title { grid-area: title; } .cal-sub { grid-area: sub; } .cal-round { grid-area: round; }
          .cal-date, .cal-status { font-size: 11px; }
        }

        /* ---------- Results log ---------- */
        .log-row { display: grid; grid-template-columns: 56px 1fr 140px; align-items: center; gap: 10px; padding: 14px 16px; border-top: 1px solid rgba(255,255,255,0.06); }
        .log-row:first-child { border-top: none; }
        .log-round { font-family: 'JetBrains Mono', monospace; color: #FF6A13; font-size: 13px; }
        .log-event { font-weight: 500; font-size: 14px; }
        .log-note { font-size: 12px; color: #6E7889; margin-top: 2px; }
        .log-result { font-family: 'JetBrains Mono', monospace; font-size: 13px; text-align: right; color: #C7CEDA; }
        .log-result.is-win { color: #FF6A13; font-weight: 700; }
        @media (max-width: 640px) {
          .log-row { grid-template-columns: 1fr; row-gap: 4px; }
          .log-result { text-align: left; }
        }

        /* ---------- Driver cards ---------- */
        .driver-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; overflow: hidden; }
        .driver-cell { background: #0E1420; padding: 22px 20px; }
        .driver-name { font-family: 'Oswald', sans-serif; font-size: 19px; font-weight: 600; margin-bottom: 4px; }
        .driver-role { font-size: 12px; color: #6E7889; margin-bottom: 14px; }
        .driver-points { font-family: 'JetBrains Mono', monospace; font-size: 22px; color: #FF6A13; font-weight: 600; }
        .driver-pos { font-size: 11.5px; color: #9AA4B6; margin-top: 3px; }

        .standings-note { border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; background: rgba(255,255,255,0.02); padding: 18px 20px; margin-bottom: 24px; }

        .standings-note-title { font-family: 'JetBrains Mono', monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; color: #FF6A13; margin-bottom: 6px; }
        .standings-note-body { font-size: 13.5px; color: #C7CEDA; line-height: 1.5; }
        .standings-note-team { font-size: 12px; color: #6E7889; margin-top: 8px; }

        /* ---------- Career grid ---------- */
        .career-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; overflow: hidden; }
        .career-cell { background: #0E1420; padding: 24px 18px; }
        .career-value { font-family: 'Oswald', sans-serif; font-size: 36px; font-weight: 700; color: #F2F3F5; }
        .career-label { margin-top: 6px; font-size: 11.5px; color: #6E7889; text-transform: uppercase; letter-spacing: 0.05em; }
        @media (max-width: 720px) { .career-grid { grid-template-columns: repeat(2, 1fr); } }

        /* ---------- Footer ---------- */
        .footer { max-width: 1100px; margin: 0 auto; padding: 24px 24px 56px; font-size: 12px; color: #4E5766; border-top: 1px solid rgba(255,255,255,0.06); line-height: 1.6; }
      `}</style>

      {/* HERO */}
      <div className="hero">
        <div className="hero-watermark">3</div>
        <div className="eyebrow">Verstappen Racing Universe — Live Snapshot: 15 Aug 2026</div>
        <h1>MAX VERSTAPPEN</h1>
        <div className="hero-sub">
          <b>Formula 1</b> with Red Bull Racing, plus the <b>Verstappen Racing</b> GT3 programme in{' '}
          <b>GT World Challenge Europe</b> (Mercedes-AMG) and <b>DTM</b> (supporting Thierry Vermeulen at Emil Frey Racing).
        </div>
        <div className="series-tabs">
          {Object.entries(SERIES).map(([key, s]) => (
            <TabPill key={key} active={series === (key as any)} onClick={() => setSeries(key as any)}>
              {s.label}
            </TabPill>
          ))}
        </div>
        {series === "f1" && (
          <div className="ticker">
            <StatTicker label="Championship" value="P6" />
            <StatTicker label="Points" value={totalPoints} />
            <StatTicker label="Podiums" value={podiums} />
            <StatTicker label="Wins" value={wins} />
            <StatTicker label="DNFs" value={dnfs} />
          </div>
        )}
        {series === "gtwc" && (
          <div className="ticker">
            <StatTicker label="Sprint Cup (Juncadella)" value="P3" />
            <StatTicker label="Points" value={44.5} />
            <StatTicker label="Race Wins" value={1} />
            <StatTicker label="Rounds Left" value={4} />
          </div>
        )}
        {series === "dtm" && (
          <div className="ticker">
            <StatTicker label="Championship" value="P9" />
            <StatTicker label="Points" value={75} />
            <StatTicker label="Rounds Done" value={5} unit="/8" />
            <StatTicker label="Best Finish" value="P9" />
          </div>
        )}
      </div>

      {/* SUB TABS */}
      <div className="section" style={{ paddingBottom: 0 }}>
        <div className="subtabs">
          <button className={`subtab ${tab === "calendar" ? "subtab-active" : ""}`} onClick={() => setTab("calendar")}>Calendar</button>
          <button className={`subtab ${tab === "results" ? "subtab-active" : ""}`} onClick={() => setTab("results")}>Results</button>
          <button className={`subtab ${tab === "drivers" ? "subtab-active" : ""}`} onClick={() => setTab("drivers")}>Drivers</button>
        </div>
      </div>

      {/* CALENDAR TAB */}
      {tab === "calendar" && (
        <div className="section" style={{ paddingTop: 0 }}>
          <div className="section-head">
            <div className="section-title">{current.label} Calendar</div>
            <div className="section-meta">{current.tag}</div>
          </div>
          <div className="chart-card" style={{ padding: 4 }}>
            {current.calendar.map((item) => (
              <CalendarRow key={item.round} item={item} />
            ))}
          </div>
        </div>
      )}

      {/* RESULTS TAB */}
      {tab === "results" && series === "f1" && (
        <>
          <div className="section" style={{ paddingBottom: 0 }}>
            <div className="section-head">
              <div className="section-title">Points Progression</div>
              <div className="section-meta">CUMULATIVE — ROUNDS 1–11</div>
            </div>
            <div className="chart-card">
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={cumulative} margin={{ top: 10, right: 20, bottom: 0, left: -10 }}>
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="label" stroke="#6E7889" fontSize={11} tickLine={false} axisLine={{ stroke: "rgba(255,255,255,0.1)" }} />
                  <YAxis stroke="#6E7889" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "#131826", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, fontSize: 12 }} labelStyle={{ color: "#9AA4B6" }} itemStyle={{ color: "#FF6A13" }} />
                  <Line type="monotone" dataKey="points" stroke="#FF6A13" strokeWidth={2.5} dot={{ r: 3, fill: "#FF6A13" }} activeDot={{ r: 5 }} isAnimationActive={mounted} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="section" style={{ paddingTop: 0 }}>
            <div className="section-head">
              <div className="section-title">Race Results</div>
              <div className="section-meta">QUALI · GRID · FINISH · Δ · PTS</div>
            </div>
            <div className="race-table-head">
              <div>RND</div><div>RACE</div><div>QUALI</div><div>GRID</div><div>FINISH</div><div>GAIN/LOSS</div><div>PTS</div>
            </div>
            <div>{F1_RACES.map((r) => <F1RaceRow key={r.round} r={r} />)}</div>
          </div>
        </>
      )}

      {tab === "results" && series !== "f1" && (
        <div className="section" style={{ paddingTop: 0 }}>
          <div className="standings-note">
            <div className="standings-note-title">{(series === "gtwc" ? GTWC_STANDINGS : DTM_STANDINGS).series}</div>
            <div className="standings-note-body">{(series === "gtwc" ? GTWC_STANDINGS : DTM_STANDINGS).note}</div>
            <div className="standings-note-team">{(series === "gtwc" ? GTWC_STANDINGS : DTM_STANDINGS).team}</div>
          </div>
          <div className="section-head">
            <div className="section-title">Recent Results</div>
            <div className="section-meta">{current.tag}</div>
          </div>
          <div className="chart-card" style={{ padding: 4 }}>
            {(series === "gtwc" ? GTWC_RESULTS_LOG : DTM_RESULTS_LOG).map((item, i) => (
              <LogRow key={i} item={item} />
            ))}
          </div>
        </div>
      )}

      {/* DRIVERS TAB */}
      {tab === "drivers" && (
        <div className="section" style={{ paddingTop: 0 }}>
          <div className="section-head">
            <div className="section-title">{current.label} Drivers</div>
            <div className="section-meta">{current.tag}</div>
          </div>
          {series === "f1" && (
            <>
              <div className="driver-grid" style={{ marginBottom: 28 }}>
                <div className="driver-cell">
                  <div className="driver-name">{F1_DRIVER.name}</div>
                  <div className="driver-role">#{F1_DRIVER.number} · {F1_DRIVER.team}</div>
                  <div className="driver-points">{totalPoints} pts</div>
                  <div className="driver-pos">P6 in the Drivers' Championship</div>
                </div>
              </div>
              <div className="section-head"><div className="section-title">Career Record</div></div>
              <div className="career-grid">
                {CAREER.map((c) => (
                  <div className="career-cell" key={c.label}>
                    <div className="career-value">{c.value}</div>
                    <div className="career-label">{c.label}</div>
                  </div>
                ))}
              </div>
            </>
          )}
          {series === "gtwc" && (
            <div className="driver-grid">
              {GTWC_DRIVERS.map((d) => (
                <div className="driver-cell" key={d.name}>
                  <div className="driver-name">{d.name}</div>
                  <div className="driver-role">{d.role}</div>
                  <div className="driver-points">{d.points}</div>
                  <div className="driver-pos">{d.pos}</div>
                </div>
              ))}
            </div>
          )}
          {series === "dtm" && (
            <div className="driver-grid">
              {DTM_DRIVERS.map((d) => (
                <div className="driver-cell" key={d.name}>
                  <div className="driver-name">{d.name}</div>
                  <div className="driver-role">{d.role}</div>
                  <div className="driver-points">{d.points}</div>
                  <div className="driver-pos">{d.pos}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="footer">
        Unofficial fan-made dashboard covering Max Verstappen's Formula 1 season with Red Bull Racing, and the
        Verstappen Racing GT3 programme (GT World Challenge Europe with Mercedes-AMG, and DTM support for Thierry
        Vermeulen at Emil Frey Racing). Not affiliated with Max Verstappen, Red Bull Racing, Verstappen Racing,
        Mercedes-AMG, Emil Frey Racing, Formula 1, GT World Challenge Europe, or DTM.
        <br /><br />
        This is a static snapshot of publicly published results and standings as of 15 August 2026 — not a live
        data feed. Wiring it to real-time standings would require a backend proxy to an official timing/results API,
        since browser-based apps can't call most sports-data sources directly.
      </div>
    </div>
  );
}
