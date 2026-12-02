import { useState } from "react";
import { Icon } from "../../../../../components/_shared/icons.jsx";
import { Button } from "../../../../../components/button/index.jsx";
import { Badge } from "../../../../../components/badge/index.jsx";
import { Avatar } from "../../../../../components/avatar/index.jsx";
import { AlertBanner } from "../../../../../components/alert-banner/index.jsx";
import { List } from "../../../../../components/list/index.jsx";
import { SegmentedControl } from "../../../../../components/segmented-control/index.jsx";
import { StatCard, StatGroup } from "../../../../../components/stat-card/index.jsx";
import { AreaChart } from "../../../../../components/area-chart/index.jsx";
import { DataTable } from "../../../../../components/data-table/index.jsx";
import { ActivityFeed } from "../../../../../components/activity-feed/index.jsx";
import { Head } from "./Head.jsx";

/* ---------------- a gym with four locations, from the owner's own gym dashboard ---------------- */
// An amount and its sign never part: a no-break space between them, and the cell does not wrap.
const rand = (amount, d = 0) => `R ${amount.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d })}`;

// thirty days of takings, this period and the one before, in rand per day
const DAYS = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(2026, 3, 12 + i);
  const wave = Math.sin(i * 1.7) * 2600 + Math.cos(i * 0.9) * 1500;
  return { date, now: Math.round(19000 + i * 1080 + wave), before: Math.round(24500 + i * 530 - wave * 0.6) };
});
const SERIES = [{ key: "now", label: "This period" }, { key: "before", label: "Previous" }];
const spark = (f) => DAYS.map((r, i) => ({ value: f(r, i) }));

const STATE = { "Active": "success", "Refund req.": "danger", "Payment retry": "warning" };
const MEMBERS = [
  { id: "js", name: "Jamal Sutherland", plan: "Studio · monthly", where: "Sea Point", joined: "May 02", state: "Active", ltv: 850 },
  { id: "lm", name: "Linda Mokoena", plan: "Pro · annual", where: "Foreshore", joined: "May 01", state: "Active", ltv: 9200 },
  { id: "wc", name: "Wei Chen", plan: "Studio · monthly", where: "Sea Point", joined: "Apr 30", state: "Active", ltv: 1700 },
  { id: "pb", name: "Pier Botha", plan: "Day pass", where: "Woodstock", joined: "Apr 28", state: "Refund req.", ltv: 180 },
  { id: "tn", name: "Thandi Nkosi", plan: "Studio · monthly", where: "Camps Bay", joined: "Apr 27", state: "Active", ltv: 2550 },
  { id: "mk", name: "Mike Khumalo", plan: "Studio · monthly", where: "Foreshore", joined: "Apr 25", state: "Payment retry", ltv: 0 },
];
const COLUMNS = [
  { key: "name", header: "Member", rowHeader: true, render: (r) => <span className="sc-who-row"><Avatar name={r.name} size="sm" aria-hidden="true" /><span className="sc-dev"><b>{r.name}</b><small>{r.where}</small></span></span> },
  { key: "plan", header: "Plan" },
  { key: "joined", header: "Joined", render: (r) => <span className="sc-nowrap">{r.joined}</span> },
  { key: "state", header: "Status", render: (r) => <span className="sc-nowrap"><Badge tone={STATE[r.state]} dot>{r.state}</Badge></span> },
  { key: "ltv", header: "LTV", align: "right", numeric: true, render: (r) => <span className="sc-nowrap">{rand(r.ltv)}</span> },
];

const minsAgo = (m) => new Date(Date.now() - m * 60e3);
const EVENTS = [
  { id: "a1", actor: { name: "Sarah O." }, verb: "checked in at", target: "Sea Point", timestamp: minsAgo(0.2), icon: "check", tone: "success", unread: true },
  { id: "a2", actor: { name: "Jamal S." }, verb: "took out", target: "Studio monthly", timestamp: minsAgo(2), icon: "star", tone: "accent" },
  { id: "a3", actor: { name: "Coach Themba" }, verb: "is running 4 min late for", target: "the 18:00 class", timestamp: minsAgo(4), icon: "clock", tone: "warning" },
  { id: "a4", actor: { name: "Aisha A." }, verb: "booked", target: "Olympic basics, Tue 19:00", timestamp: minsAgo(8), icon: "calendar" },
  { id: "a5", actor: { name: "Pier B." }, verb: "asked for a refund of", target: rand(850), timestamp: minsAgo(14), icon: "alert", tone: "danger" },
  { id: "a6", actor: { name: "14 members" }, verb: "checked in at", target: "Foreshore", timestamp: minsAgo(22), icon: "users" },
];

const CLASSES = [
  ["06:00", "Strength · Lower", "Coach K", 60, 14, 14],
  ["07:30", "HIIT · Full body", "Coach Themba", 45, 11, 14],
  ["12:15", "Mobility flow", "Marcus B.", 30, 4, 12],
  ["17:00", "Strength · Upper", "Coach K", 60, 12, 14],
  ["18:00", "Olympic basics", "Coach Themba", 60, 12, 12],
  ["19:15", "Conditioning", "Sarah O.", 45, 7, 16],
].map(([time, name, coach, mins, booked, places]) => ({
  id: time, leading: <span className="sc-time">{time}</span>, title: name, description: `${coach} · ${mins} min`,
  trailing: booked === places ? <Badge tone="warning">Full {booked}/{places}</Badge> : <span className="sc-places">{booked}/{places}</span>,
}));

const RANGES = ["1D", "7D", "30D", "QTD", "YTD"].map((v) => ({ value: v, label: v }));

export default function Fitness({ picture }) {
  const [range, setRange] = useState("30D");
  return (
    <>
      <Head title="Good morning, Lerato" sub={<span>Iron Lab · all 4 locations · ZAR</span>}
        actions={<>
          <SegmentedControl label="Range" size="sm" options={RANGES} value={range} onChange={(v) => setRange(String(v))} />
          <Button size="sm" icon={<Icon name="plus" size={15} />} label="New plan" />
        </>} />
      <div className="sc-grid sc-grid--fitness">
        <div className="sc-a-stats">
          <StatGroup>
            <StatCard density="compact" animate={!picture} label="Revenue, 30 days" value={1084200} format="currency" currency="ZAR" decimals={0} options={{ currencyDisplay: "narrowSymbol" }}
              delta={0.124} deltaFormat={{ style: "percent" }} comparison="vs previous" data={spark((r) => r.now)} />
            <StatCard density="compact" animate={!picture} label="Active members" value={1284} delta={38} comparison="net new" data={spark((r, i) => 1246 + i + Math.round(Math.sin(i) * 3))} />
            <StatCard density="compact" animate={!picture} label="Check-ins today" value={412} suffix=" / 1,284" delta="32%" direction="flat" goodWhen="neutral" comparison="attendance" data={spark((r, i) => 360 + Math.round(Math.sin(i * 0.45) * 22 + i * 1.6))} />
            <StatCard density="compact" animate={!picture} label="Churn, 30 days" value={0.021} format="percent" decimals={1} delta={-0.4} deltaFormat={(d) => `${d} pts`} goodWhen="down" comparison="vs previous" data={spark((r, i) => 2.6 - i * 0.017 + Math.sin(i) * 0.08)} />
          </StatGroup>
        </div>
        <section className="sc-card sc-a-chart">
          <AreaChart title="Revenue, last 30 days" subtitle="ZAR · all locations" data={DAYS} xKey="date" series={SERIES} mode="overlap"
            formatValue={(v) => rand(v)} formatAxis={(v) => `R ${Math.round(v / 1000)}k`} height={150} showOverview={false} showModeToggle={false} />
        </section>
        <section className="sc-card sc-a-feed"><ActivityFeed title="Live activity" items={EVENTS} grouping="none" height={268} /></section>
        <section className="sc-card sc-a-table">
          <DataTable title="Recent members" description="Joined or upgraded in the last 30 days" columns={COLUMNS} rows={MEMBERS}
            toolbar={<Button variant="secondary" size="sm" icon={<Icon name="download" size={15} />} label="Export CSV" />} />
        </section>
        <section className="sc-card sc-a-classes">
          <header className="sc-cardhead"><b>Today’s classes</b><small>Mon · May 11 · Sea Point</small></header>
          <AlertBanner tone="warning" surface="soft" fullWidth appear={false} dismissible={false} description={<><b>Coach Themba</b> is 4 minutes late for 18:00. The 12 people booked have been told.</>} />
          <List items={CLASSES} density="compact" dividers="inset" label="Today’s classes" />
        </section>
      </div>
    </>
  );
}
