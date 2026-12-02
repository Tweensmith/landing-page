import { Icon } from "../../../../../components/_shared/icons.jsx";
import { Button } from "../../../../../components/button/index.jsx";
import { Badge } from "../../../../../components/badge/index.jsx";
import { UsageBilling } from "../../../../../components/usage-billing/index.jsx";
import { PlanSwitcher } from "../../../../../components/plan-switcher/index.jsx";
import { InvoiceList } from "../../../../../components/invoice-list/index.jsx";
import { Head } from "./Head.jsx";

/* ---------------- billing ---------------- */
export default function Billing({ narrow }) {
  return (
    <>
      <Head title="Billing" sub={<><Badge tone="neutral">Team plan</Badge><span>Renews on 1 January</span></>}
        actions={!narrow && <><Button variant="secondary" size="sm" icon={<Icon name="doc" size={15} />} label="Tax details" /><Button size="sm" label="Add seats" /></>} />
      <div className="sc-grid sc-grid--billing">
        <section className="sc-card sc-a-usage"><UsageBilling demo /></section>
        <section className="sc-card sc-a-plan"><PlanSwitcher demo /></section>
        <section className="sc-card sc-a-inv"><InvoiceList demo /></section>
      </div>
    </>
  );
}

