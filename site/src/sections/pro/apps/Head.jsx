/** The app's header: its title, a line under it and its actions (Showcase.jsx). */
export function Head({ title, sub, actions }) {
  return (
    <header className="sc-head">
      <div className="sc-head__t"><h3>{title}</h3><p>{sub}</p></div>
      <div className="sc-head__act">{actions}</div>
    </header>
  );
}
