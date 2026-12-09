const e=`# Tweensmith

Motion-first React components, free and open source. Each one publishes its props, states, presets and tested ranges as data, and a local MCP server hands that data to your coding agent.

## Components

### Actions

#### Buttons

- [Button](/components/button): Themed button in primary, secondary, ghost, danger and danger-quiet variants.
- [Button Group](/components/button-group): A set of actions that belong together (Save / Save and close; Reply, Forward, Archive; Previous / Next), drawn and behaving as one object that always fits where it is put.
- [Icon Toolbar](/components/icon-toolbar): A row of icon buttons with tooltips and toggle states.
- [Copy Button](/components/copy-button): A value (install command, API key, link) with a copy action.

### Forms

#### Text entry

- [Text Field](/components/text-field): Text input with a floating label (or a static one above the box, to match the rest of a form), validation on blur (never while typing), a gentle shake on error, a check when valid, optional leading icon and character counter.
- [OTP Input](/components/otp-input): One-time code entry: auto-advance, Backspace steps back, paste fills every cell, arrows move, SMS autofill supported.
- [Textarea](/components/textarea): Multi-line text input in the field family: label above the box or floating inside it, a box that grows with a spring as lines are added (up to maxRows, then scrolls), validation on blur, a gentle shake on error and an n/max counter.
- [Password Field](/components/password-field): Password input with a show/hide toggle, a segmented strength meter that fills as rules are met, and a live rule checklist.
- [Hex Field](/components/hex-field): A text field for one colour.
- [Tag Input](/components/tag-input): Chips input with suggestions, paste-to-split, a max count, and two-step Backspace removal.

#### Choices

- [Switch](/components/switch): On/off setting with label and description.
- [Checkbox](/components/checkbox): Checkbox and CheckboxGroup on a real native checkbox: tick boxes for forms, terms agreement, multi-select filters and table row selection, with an indeterminate (mixed) state and a select-all parent.
- [Radio Group](/components/radio-group): Radio buttons for one choice out of a few, all visible, each with a line of explanation, on real native radios (one Tab stop, arrow keys, required, form reset).
- [Segmented Control](/components/segmented-control): Two to five short options that switch a view or a setting in place: Monthly / Yearly, List / Board / Calendar, Day / Week / Month.
- [Mode Switch](/components/mode-switch): The reader's choice of light, dark or their system's setting, drawn as a sun, a moon and a screen and never as words.
- [Swatch Group](/components/swatch-group): A handful of colours to choose one from: a label colour, an accent, a tag.
- [Choice Cards](/components/choice-cards): Radio cards (pick one) or checkbox cards (pick many) on native inputs, so keyboard, screen readers and forms behave natively.
- [Rating](/components/rating): Stars that fill to the pointer in half steps; click commits, leaving reverts.

#### Pickers

- [Select](/components/select): Dropdown select field for picking one value, or several, from a list of options: a country, a role, a time zone, a status.
- [Combobox](/components/combobox): Searchable dropdown field: type to filter a long list and pick from it, or type free text with suggestions (autocomplete).
- [Stepper](/components/stepper): Increment/decrement with odometer digits.
- [Slider](/components/slider): One thumb on a track for one value: a volume, a brightness, a zoom level, a balance around a middle.
- [Range Slider](/components/range-slider): Dual-thumb range with a histogram behind the track that lights up inside the selected range, so people see how much their filter keeps.
- [Date Picker](/components/date-picker): Single-date or range calendar with one or two months.
- [Date Field](/components/date-field): A date someone types, part by part, in the order their language writes it, with the calendar one press away for a date they need to find.

#### Labels and validation

- [Field](/components/field): Label, hint and error for any control, wired for screen readers, plus the parts around it: Fieldset groups fields under a legend with one error and one disabled switch, Label stands alone, and ErrorSummary lists a form's problems at the top after a failed submit.

### Feedback

#### Status

- [Alert Banner](/components/alert-banner): Inline message with a tone, an action pair and dismiss.
- [Badge Counter](/components/badge-counter): A count bubble (or a dot) on your own element: wrap an icon, avatar or tab and it sits on its corner.
- [Badge](/components/badge): A short status label or tag on a row, a card or a heading: Paid, Draft, Beta, 3 new.
- [Kbd](/components/kbd): A keyboard shortcut shown in text, a menu, a tooltip or a button: one key, a combination or a sequence, written once and right for the reader.

#### Loading

- [Progress](/components/progress): Linear bar, ring or segmented steps, determinate or indeterminate.
- [Skeleton](/components/skeleton): Placeholder drawn in the shape of the content it stands in for: whole blocks (card, list, article) or primitives (text lines, circle, rect) you compose into your own row.
- [Loader](/components/loader): Five pure-CSS loaders with their own personalities: orbit for thinking, pulse for listening, bars for audio and data, dots for typing, ring for generic waits.

#### Messages

- [Toast Stack](/components/toast-stack): Render once, call toast() from anywhere.
- [Empty State](/components/empty-state): Generated illustration, one sentence of why, and one clear next action.

### Overlays

#### Dialogs

- [Modal](/components/modal): Dialog that grows out of the button that opened it and shrinks back on close, over a dimmed, blurred background.
- [Drawer](/components/drawer): Side sheet or bottom sheet you can throw closed: release decides by distance and velocity, the bottom sheet snaps between half and full, and the backdrop fades with the drag.

#### Menus

- [Dropdown Menu](/components/dropdown-menu): Action menu with nested submenus, checkbox items and typeahead.

#### Popovers

- [Popover](/components/popover): Small non-modal panel anchored to your own trigger.
- [Tooltip](/components/tooltip): A short hover or focus hint for an icon button, a truncated label or a keyboard shortcut, drawn as a small ink bubble with an arrow and optional keycaps.

### Navigation

#### Page navigation

- [Liquid Tabs](/components/liquid-tabs): Segmented tabs whose indicator behaves like liquid: the leading edge springs ahead, the trailing edge lags, a droplet follows behind, and a goo filter fuses them.
- [Tabs](/components/tabs): Everyday tabs for sections of one page or panel that share a place: Overview / Activity / Files / Settings, Details / Reviews.
- [Page Header](/components/page-header): The top of a page inside an app: breadcrumbs or a back link, the page's title with a badge or two, one line of context, the page's actions and tabs under it.
- [Breadcrumbs](/components/breadcrumbs): A location trail that truncates by meaning.
- [Pagination](/components/pagination): Page numbers with gaps that stay readable.
- [Section Nav](/components/section-nav): The list of a long page's sections that shows where the reader is and takes them to any of them: a settings page, a docs page, a long form.

### Display

#### Containers

- [Card](/components/card): The general surface: a titled card or panel for a block of anything (a settings section, an order summary, a sign-in panel, a feed).
- [Separator](/components/separator): A hairline rule between two groups of content, the same weight as the kit's card edges.
- [Accordion / FAQ](/components/accordion): A searchable FAQ accordion that takes your own questions (the sample content, behind \`demo\`, is the help centre of Northwind, a travel eSIM app: 13 questions in four topics, with numbered steps, a data-use table and a heads-up note).
- [Carousel](/components/carousel): Flat slides in a row that you drag, flick, swipe sideways on a trackpad or step through with arrows, dots and keys.

#### People

- [Avatar](/components/avatar): One person or team: their profile picture when there is one, otherwise initials on a tint that is always the same for the same name (the identity colours, the same hash Avatar Group uses).
- [Avatar Group](/components/avatar-group): An overlapping avatar stack of your people with a "+N" overflow chip.

#### Numbers

- [Number Ticker](/components/number-ticker): Animated number whose digits are physical wheels: pass \`value\` and each column springs on an endless 0–9 reel keyed by place value.

#### Lists

- [List](/components/list): The plain list an app is made of: rows with a leading mark, a title, a line under it and something at the end, and its sibling, the description list of term and value pairs (an account's details, an order summary).

#### Text

- [Text](/components/text): Your own words on the kit's type scale, with no font size written by hand.

#### Colour

- [Swatch](/components/swatch): One colour shown as a chip, with its name and its value beside or under it.

## Recipes

- [Sign in, whole flow on one screen](/recipes/sign-in): A two-half sign-in screen that carries the whole flow as states of one page: email and password, an emailed code instead of a password, the authenticator step, wrong password and locked out, a slow request with a way to stop it, and the hand-off to a password reset.
`;export{e as default};
