import { Icon } from "../../../../../components/_shared/icons.jsx";
import { Button } from "../../../../../components/button/index.jsx";
import { Badge } from "../../../../../components/badge/index.jsx";
import { AvatarGroup } from "../../../../../components/avatar-group/index.jsx";
import { Kanban } from "../../../../../components/kanban/index.jsx";
import { Head } from "./Head.jsx";

/* ---------------- projects ---------------- */
export default function Projects({ narrow }) {
  return (
    <>
      <Head title="Hiring" sub={<><Badge tone="warning" dot>3 interviews this week</Badge><span>Senior Product Designer</span></>}
        actions={<>
          <AvatarGroup size="sm" max={3} people={[{ name: "Mira Chen" }, { name: "Tom Achebe" }, { name: "Iris Vale" }, { name: "Jo Brandt" }, { name: "Kai Moss" }]} />
          {!narrow && <Button size="sm" icon={<Icon name="plus" size={15} />} label="Add candidate" />}
        </>} />
      <div className="sc-grid sc-grid--projects">
        <section className="sc-card sc-a-board"><Kanban demo title="Candidates" /></section>
      </div>
    </>
  );
}

