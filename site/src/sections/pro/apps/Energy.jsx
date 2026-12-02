import { useState } from "react";
import { Icon } from "../../../../../components/_shared/icons.jsx";
import { Button } from "../../../../../components/button/index.jsx";
import { Badge } from "../../../../../components/badge/index.jsx";
import { SegmentedControl } from "../../../../../components/segmented-control/index.jsx";
import { StatCard, StatGroup } from "../../../../../components/stat-card/index.jsx";
import { AreaChart, DEMO_DATA } from "../../../../../components/area-chart/index.jsx";
import { RadialGauge } from "../../../../../components/radial-gauge/index.jsx";
import { DataTable } from "../../../../../components/data-table/index.jsx";
import { ActivityFeed } from "../../../../../components/activity-feed/index.jsx";
import { Head } from "./Head.jsx";

/* ---------------- the home's energy ---------------- */
const year = Array.from({ length: Math.floor(DEMO_DATA.length / 7) }, (_, w) => {
  const days = DEMO_DATA.slice(w * 7, w * 7 + 7), avg = (k) => Math.round((days.reduce((s, r) => s + r[k], 0) / days.length) * 10) / 10;
  return { date: days[0].date, solar: avg("solar"), battery: avg("battery"), offpeak: avg("offpeak"), peak: avg("peak") };
});
const month = DEMO_DATA.slice(-30);
const sum = (k) => Math.round(month.reduce((s, r) => s + r[k], 0));
const spark = (k) => month.map((r) => ({ value: r[k] }));
const SERIES = [{ key: "solar", label: "Solar" }, { key: "battery", label: "Battery" }, { key: "offpeak", label: "Grid, off-peak" }, { key: "peak", label: "Grid, peak" }];
const kwh = (v) => `${Math.round(v * 10) / 10} kWh`;
const STATE = { Charging: "info", Running: "success", Waiting: "warning", Scheduled: "neutral" };
const DEVICES = [
  { id: "ev", name: "Car charger", room: "Driveway", state: "Charging", kwh: 11.8, until: "Full by 06:40" },
  { id: "hp", name: "Heat pump", room: "Garden", state: "Running", kwh: 7.4, until: "Holding 20.5°" },
  { id: "wm", name: "Washer", room: "Utility", state: "Waiting", kwh: 0, until: "Starts when the sun is out" },
  { id: "dw", name: "Dishwasher", room: "Kitchen", state: "Scheduled", kwh: 0, until: "Off-peak at 01:00" },
  { id: "hw", name: "Hot water", room: "Airing cupboard", state: "Running", kwh: 2.1, until: "Heating from surplus" },
];
const COLUMNS = [
  { key: "name", header: "Device", rowHeader: true, render: (r) => <span className="sc-dev"><b>{r.name}</b><small>{r.room}</small></span> },
  { key: "state", header: "Now", render: (r) => <Badge tone={STATE[r.state]}>{r.state}</Badge> },
  { key: "until", header: "Next", hideBelow: 560 },
  { key: "kwh", header: "Today", align: "right", numeric: true, format: (v) => (v ? `${v} kWh` : "–") },
];
const hoursAgo = (h) => new Date(Date.now() - h * 3600e3);
const EVENTS = [
  { id: "e1", actor: { name: "Battery" }, verb: "reached", target: "78%", timestamp: hoursAgo(0.3), icon: "zap", unread: true },
  { id: "e2", actor: { name: "Car charger" }, verb: "switched to", target: "solar surplus", timestamp: hoursAgo(1.2), icon: "zap" },
  { id: "e3", actor: { name: "Tariff" }, verb: "peak rate ends at", target: "19:00", timestamp: hoursAgo(2.5), icon: "clock" },
  { id: "e4", actor: { name: "Heat pump" }, verb: "finished", target: "the morning warm-up", timestamp: hoursAgo(9), icon: "check" },
  { id: "e5", actor: { name: "Roof" }, verb: "made a record", target: "31.4 kWh", timestamp: hoursAgo(26), icon: "sun" },
];

export default function Energy({ narrow, picture }) {
  const [range, setRange] = useState("month");
  return (
    <>
      <Head title="Elm Cottage" sub={<><Badge tone="success" dot>Exporting 2.4 kW</Badge><span>Updated a minute ago</span></>}
        actions={<>
          <SegmentedControl label="Range" size="sm" options={[{ value: "week", label: "Week" }, { value: "month", label: "Month" }, { value: "year", label: "Year" }]} value={range} onChange={(v) => setRange(String(v))} />
          {!narrow && <Button variant="secondary" size="sm" icon={<Icon name="download" size={15} />} label="Export" />}
        </>} />
      <div className="sc-grid sc-grid--energy">
        <div className="sc-a-stats">
          <StatGroup>
            <StatCard animate={!picture} label="Made by the roof" value={sum("solar")} suffix=" kWh" delta={0.12} deltaFormat={{ style: "percent" }} comparison="vs last month" data={spark("solar")} />
            <StatCard animate={!picture} label="From the battery" value={sum("battery")} suffix=" kWh" delta={0.06} deltaFormat={{ style: "percent" }} comparison="vs last month" data={spark("battery")} />
            <StatCard animate={!picture} label="Bought at peak" value={sum("peak")} suffix=" kWh" delta={-0.18} deltaFormat={{ style: "percent" }} goodWhen="down" comparison="vs last month" data={spark("peak")} />
            <StatCard animate={!picture} label="Saved" value={64} format="currency" currency="GBP" decimals={0} delta={0.09} deltaFormat={{ style: "percent" }} comparison="vs last month" />
          </StatGroup>
        </div>
        <section className="sc-card sc-a-chart"><AreaChart title="Where the power came from" data={year} xKey="date" series={SERIES} formatValue={kwh} height={narrow ? 200 : 168} showOverview={false} showModeToggle={false} /></section>
        <section className="sc-card sc-a-gauge"><RadialGauge label="Battery" value={78} unit="%" maxWidth={narrow ? 0 : 230} target={40} targetLabel="Kept for the evening"
          zones={[{ to: 20, tone: "danger", label: "Low" }, { to: 40, tone: "warning", label: "Reserve" }, { tone: "success", label: "Ready" }]} /></section>
        <section className="sc-card sc-a-table"><DataTable title="Devices" description="3 running" columns={COLUMNS} rows={DEVICES} stackBelow={520} /></section>
        <section className="sc-card sc-a-feed"><ActivityFeed title="Today" items={EVENTS} grouping="none" /></section>
      </div>
    </>
  );
}

