import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Skeleton } from "../../../../components/skeleton/index.jsx";
import { ChoiceCards } from "../../../../components/choice-cards/index.jsx";
import { TagInput } from "../../../../components/tag-input/index.jsx";
import { Progress } from "../../../../components/progress/index.jsx";
import { Rating } from "../../../../components/rating/index.jsx";

/*
 * What each job builds, in the app half of the Brief band. Each is a free component that no other band on the page
 * shows (owner, 2026-12-02), with only its own props. A pane is drawn at one of three moments:
 *   plan    the agent has its match: the kit's Skeleton stands where the component will go, in its shape
 *   built   the files are in: the Skeleton crossfades to the real component
 *   tune    a number after built, 1 then 2: the component doing what it is for (a plan chosen, a tag added,
 *           an upload finishing, a recipe rated)
 * Before plan the pane is empty. The products, the people and the figures are made up.
 */

/** One part of the screen: the kit's Skeleton, in the part's shape, until the files are in. */
function Part({ built, h, layout = "rect", rows, children }) {
  return (
    <Skeleton loading={!built} layout={layout} rows={rows} width="100%" height={h} framed={false} avatar={false} trailing={false} label="">
      {children}
    </Skeleton>
  );
}

const Head = ({ title, sub }) => <div className="bapp__copy"><b>{title}</b>{sub && <span>{sub}</span>}</div>;

const PLANS = [
  { value: "solo", title: "Solo", description: "One cook, every recipe.", meta: "Free", icon: "user" },
  { value: "household", title: "Household", description: "Shared lists for up to six.", meta: "€4 / month", icon: "users" },
  { value: "kitchen", title: "Kitchen", description: "Menus, costing, a team.", meta: "€19 / month", icon: "sparkle" },
];
function Plan({ built, tune }) {
  return (
    <div className="bapp bapp--wide">
      <Head title="Choose a plan" sub="Larder, the recipe box. Change it any time." />
      <Part built={built} h={150}>
        <ChoiceCards items={PLANS} columns={3} value={tune >= 1 ? "household" : "solo"} onChange={() => {}} legend="Plan" />
      </Part>
    </div>
  );
}

function Tags({ built, tune }) {
  const value = ["React", "Motion", ...(tune >= 1 ? ["Accessibility"] : []), ...(tune >= 2 ? ["Design systems"] : [])];
  return (
    <div className="bapp bapp--card">
      <Head title="Your profile" sub="What you can help a team with" />
      <Part built={built} h={84}>
        <TagInput label="Skills" value={value} onChange={() => {}} showSuggestions={false} portal={false} maxWidth={0} hint="" />
      </Part>
    </div>
  );
}

function Upload({ built, tune }) {
  const reduce = !!useReducedMotion();
  const target = tune >= 2 ? 100 : tune >= 1 ? 68 : 14;
  const [value, setValue] = useState(target);
  // the upload climbs to each figure rather than jumping to it
  useEffect(() => {
    if (reduce) { setValue(target); return; }
    const t = setInterval(() => setValue((v) => (v >= target ? target : Math.min(target, v + 2))), 28);
    return () => clearInterval(t);
  }, [target, reduce]);
  return (
    <div className="bapp bapp--card">
      <Head title="Photos for the spring menu" sub="24 photos, 186 MB" />
      <Part built={built} h={56}>
        <Progress label="Uploading" value={value} width="100%" doneLabel="Uploaded" doneHint="24 photos are in the menu" />
      </Part>
    </div>
  );
}

function Rate({ built, tune }) {
  const value = tune >= 2 ? 4.5 : tune >= 1 ? 3 : 0;
  return (
    <div className="bapp bapp--card">
      <Head title="How was the lemon tart?" sub="Your rating helps other cooks" />
      <Part built={built} h={64}>
        <Rating value={value} onChange={() => {}} size="lg" label="Your rating" />
      </Part>
    </div>
  );
}

export const APPS = { plan: Plan, tags: Tags, upload: Upload, rating: Rate };
