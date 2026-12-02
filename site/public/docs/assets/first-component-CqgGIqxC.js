const e=`# First component

Every component is used the same way. Button is the example.

## 1. Import it inside a Theme

\`\`\`tsx
import { Theme } from "./components/_shared/theme";
import { Button } from "./components/button";

export default function App() {
  return (
    <Theme preset="tweensmith" mode="dark" page>
      <Button label="Save changes" />
    </Theme>
  );
}
\`\`\`

With components from the registry, [the import paths](/start/install#import-paths) are different.

The Theme goes around the app once, not around each component, and \`page\` makes it paint the page behind the app. [Button's page](/components/button) has a longer example, with a loading state.

## 2. Tune it through props

Each prop is listed on the component's page with its type, its default and, for a number, the range it was tested in. Stay inside the range. [Button's props](/components/button).

## 3. Reach for a preset first

A component's preset is a named set of prop values. When one fits the brief, use it and change what is left. The MCP server writes a preset into its snippet for you: \`get_component { "slug": "button", "preset": "<name>" }\`.

## 4. Keep its behaviour

Hover, press, keyboard and focus are part of the component. Restyle through the Theme and the props; do not remove an interaction to simplify it.

Next: the [sign-in recipe](/recipes/sign-in), a whole screen built from components.
`;export{e as default};
