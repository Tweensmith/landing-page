import { Icon } from "../../../../../components/_shared/icons.jsx";
import { Button } from "../../../../../components/button/index.jsx";
import { Badge } from "../../../../../components/badge/index.jsx";
import { AvatarGroup } from "../../../../../components/avatar-group/index.jsx";
import { AgentSteps } from "../../../../../components/agent-steps/index.jsx";
import { ChatComposer } from "../../../../../components/chat-composer/index.jsx";
import { Head } from "./Head.jsx";

/* ---------------- the agent desk ---------------- */
export default function Agent({ narrow }) {
  return (
    <>
      <Head title="Agents" sub={<><Badge tone="info" dot>2 working</Badge><span>14 orders left today</span></>}
        actions={<>
          <AvatarGroup size="sm" max={3} people={[{ name: "Ada Osei" }, { name: "Liam Park" }, { name: "Noor Haddad" }, { name: "Sam Ruiz" }]} />
          {!narrow && <Button size="sm" icon={<Icon name="plus" size={15} />} label="New task" />}
        </>} />
      <div className="sc-grid sc-grid--agent">
        <section className="sc-card sc-a-steps"><AgentSteps demo /></section>
        <section className="sc-card sc-a-chat"><ChatComposer demo product="Desk" height={narrow ? 460 : 610} /></section>
      </div>
    </>
  );
}

