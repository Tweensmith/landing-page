const e=`# Sign in, whole flow on one screen

A two-half sign-in screen that carries the whole flow as states of one page: email and password, an emailed code instead of a password, the authenticator step, wrong password and locked out, a slow request with a way to stop it, and the hand-off to a password reset. The left half is the form; the right half follows the step and tells the person exactly what they should see next (the email that is coming, the authenticator entry and its 30-second window, when a pause lifts) and how to tell it is really the product, so it earns its space instead of holding an illustration.

With the MCP server: \`get_recipe { "slug": "sign-in" }\` returns this page's data.

Theme: \`<Theme preset="forest" mode="dark">\`

## Components it uses

- [Alert Banner](/components/alert-banner): Inline message with a tone, an action pair and dismiss.
- [Text Field](/components/text-field): Text input with a floating label (or a static one above the box, to match the rest of a form), validation on blur (never while typing), a gentle shake on error, a check when valid, optional leading icon and character counter.
- [Password Field](/components/password-field): Password input with a show/hide toggle, a segmented strength meter that fills as rules are met, and a live rule checklist.
- [Button](/components/button): Themed button in primary, secondary, ghost, danger and danger-quiet variants.
- [OTP Input](/components/otp-input): One-time code entry: auto-advance, Backspace steps back, paste fills every cell, arrows move, SMS autofill supported.
- [Loader](/components/loader): Five pure-CSS loaders with their own personalities: orbit for thinking, pulse for listening, bars for audio and data, dots for typing, ring for generic waits.
- [Toast Stack](/components/toast-stack): Render once, call toast() from anywhere.

## Sections

| Section | Built from | Layout |
|---|---|---|
| \`page\` | hand-written | Hand-written. Wrap everything in <Theme preset="forest" mode> with an explicit background var(--ts-bg) and min-height 100dvh. CSS grid, two equal columns at 861px and wider: areas "main panel" / "foot panel". At 860px and under one column in the order main, panel, foot, 16px side gutter, form top-aligned (not vertically centred) so the primary button sits high on a phone. |
| \`step-heading\` | hand-written | Hand-written h1 (22px, 650, -0.03em, tabIndex -1) and one muted 14px line under it, inside the sliding step container, form column max-width 400px centred in the left half. Steps slide horizontally 36px with the settle spring (stiffness 220, damping 24), opacity on a 0.2s fade; under reduced motion opacity only. Use AnimatePresence mode="popLayout" with custom={direction} and put the focus ref on a plain div inside the motion child (popLayout replaces the motion child's own ref). |
| \`locked-banner\` | [Alert Banner](/components/alert-banner) | Credentials step only, between the heading and the form, as a direct child of the step's flex column (24px gap). Keep it mounted and drive \`open\` from lockedUntil: it folds its own height open when the account locks and closed when the pause lifts, and folds the column's gap with it. Closed, it takes no slot in the gap, so heading to form stays 24px; no wrapper or margin. The danger tone gives it role=alert. With no action labels it renders no buttons. On a phone it spans the column. |
| \`email\` | [Text Field](/components/text-field) | First field of a <form noValidate onSubmit={submit}>, full column width. labelPlacement 'above' so it matches the password field and the form reads as one style. It shakes when \`error\` appears and again on every bump of \`revealErrors\` while an error shows. Pass ref={emailRef}: text-field forwards it to the <input>, so emailRef.current.focus() works. |
| \`password\` | [Password Field](/components/password-field) | Credentials step with method 'password' only, in your own fold that animates height with the settle spring (padding 4px / margin -4px so the focus ring is not clipped). With showRules and showStrength off it is a plain password box: autocomplete="current-password", a lock icon, a show/hide button (aria-pressed, aria-controls, 44px under 640px or on touch), and \`error\` shown under it with aria-invalid and aria-describedby. It shakes when \`error\` appears and again on every bump of \`revealErrors\` (not under reduced motion), so 'Enter your password' twice shakes twice. Pass ref={pwRef}: it is the <input>, for focus() and select(). Both fields use labelPlacement='above' so the form reads as one style. Under it, right-aligned, a text button 'Forgot password?' (type=button, 44px tall). |
| \`primary\` | [Button](/components/button) | Pass ref={actionRef} (Button forwards its ref to the <button>) for the keyboard check and for focusing it on lock. Directly under the fields. While loading it shrinks to a 52px spinner circle, centred in the full width it held, so it needs no centring wrapper. scroll-margin-bottom 16px. Under it, the slow-request line (hand-written, role=status, 12px muted) folding in after 2.5 s, plus a ghost lg button 'Stop' after 8 s. |
| \`method-switch\` | [Button](/components/button) | Under a hand-written 'or' divider (12px muted, hairline rules either side). Hidden while locked. |
| \`code\` | [OTP Input](/components/otp-input) | Code and totp steps, inside its own <form> so Enter never reloads. Pass ref={otpRef} (the first cell) to focus it. On a rejected code set \`error\` and set \`value\` to '': the cells empty, turn red and shake once, the message replaces the hint (announced through aria-live=assertive), and the kit puts the caret in the first cell (no manual focus). \`busy\` makes the cells read-only and aria-busy while you check, so onComplete cannot fire twice. Under it, a Loader ring with 'Checking code' while verifying. Then a column of full-width lg buttons. 46px cells on a phone so six cells and the separator fit inside the 16px gutters. |
| \`checking\` | [Loader](/components/loader) | Inline beside a 12px muted 'Checking code' (aria-hidden, the loader carries the label) while a code is verified; again in the done state with label 'Opening your workspace'. The panel's done view uses size 24. |
| \`code-actions\` | [Button](/components/button) | Code step only. Followed by a ghost lg fullWidth button with an arrowLeft icon: 'Use a different email' on the code step, 'Back to sign in' on totp and reset (variant secondary on reset). Back keeps the email filled and puts focus in it. |
| \`toasts\` | [Toast Stack](/components/toast-stack) | Mounted once at the root. Only for passing events: toast({ title: 'New code sent', description: 'The earlier code no longer works.', tone: 'success' }) on resend, and toast({ title: "We couldn't send the code", description: 'Check your connection and try again.', tone: 'danger' }) if sending fails. Errors that belong to a field never go in a toast. |
| \`panel\` | hand-written | Hand-written <aside aria-label="What to expect">: var(--ts-surface), radius-lg, 1px var(--ts-line) inset ring, 16px margin, content vertically centred with 44px/64px padding, max-width 440. Its content is keyed by kind = step, or 'password' / 'code' / 'locked' on the credentials step, and swaps with AnimatePresence mode="popLayout": y 18 -> 0 on the settle spring, opacity fade; opacity only under reduced motion. On a phone it becomes a card under the form (margin 0 16px 16px, padding 24/20, title 16px). It owns no state, only clocks (a 1 s tick; 250 ms for the authenticator ring). |
| \`foot\` | hand-written | Hand-written footer in the 'foot' grid area: 12px muted line about how accounts are created, and two text links (44px tall, 44px min width). |

## What is hand-written

- \`page\`
- \`step-heading\`
- \`panel\`
- \`foot\`

## State the page owns

- step: 'credentials' | 'code' | 'totp' | 'reset' | 'done'. Owned by the page. The step container slides between steps (direction +1 forward, -1 back) and the panel follows it; no component owns it.
- method: 'password' | 'code'. Owned by the page; switched by the secondary button in the form. The password field folds in or out with it, the primary button's label follows, the panel follows.
- email: owned by the page and passed to text-field as value/onChange. It survives every step change, so 'Back to sign in' and 'Use a different email' return with it filled. The panel and the code step's sentence read it.
- password: owned by the page and passed to password-field as value/onChange. Cleared when the account is locked.
- emailError, passwordError: owned by the page, computed on submit and from the server. text-field shows emailError and password-field shows passwordError, each through its \`error\` prop. Each clears as soon as its field changes, and passwordError is also cleared when a submit starts.
- submits: a counter the page bumps on every submit, passed to both text-field and password-field as \`revealErrors\`. Each bump shakes a field that shows an error, so a second submit with the same message shakes again.
- pending: null | 'password' | 'send' | 'verify' | 'reset'. Owned by the page. Drives the primary button's \`loading\`, disables the fields and the secondary actions, sets otp-input's \`busy\` while a code is checked, and starts the slow-request timers.
- slow: 0 | 1 | 2. Derived from pending by timers: 1 after 2.5 s (a status line), 2 after 8 s (adds Stop). Stop aborts the request through its AbortController.
- lockedUntil: a timestamp from the server's 'locked' answer. Owned by the page. While it is in the future the alert banner shows, method is forced to 'code', the 'use password' button is hidden and the panel shows the countdown.
- expiresAt, resendAt: when the emailed code or reset link expires, and when 'Send a new code' unlocks (30 s). Owned by the page; the panel shows expiresAt, the resend button counts down resendAt.
- code, codeError: the code step's digits and error text, passed to otp-input as \`value\`/\`onChange\` and \`error\`. A rejected code sets codeError and sets code to '' (the cells empty); otp-input puts the caret back in the first cell itself, so the page does not focus it. Typing clears codeError.
- workspace: returned by the final verify call; shown in the done state.

## Acceptance list

- Submitting the empty form shows 'Enter the email you use for <Product>' under the email field, sets aria-invalid on it, ties the message with aria-describedby, and moves focus into the email field.
- With an email filled and the password empty, pressing Enter in the email field submits the form, shows 'Enter your password' under the password field, shakes it (not under reduced motion) and moves focus to it.
- A wrong password turns the primary button into a spinner (aria-busy) with the fields disabled, then shows one message under the password field that does not say which of email or password was wrong; focus returns to the password with its text selected.
- The fifth wrong password folds the password field away, shows the danger alert banner with the time the pause lifts (role=alert), changes the primary to 'Email me a code' and focuses it; the panel shows a live countdown. 'Email me a code' still works while locked.
- 'Email me a sign-in code' swaps the password field out and the primary label in place; submitting moves to the code step with focus in the first cell, a sentence that does not confirm the account exists, and 'Send a new code' disabled with a 30-second countdown.
- Pasting a 6-digit code (spaces allowed) into the first cell fills every cell and submits it; a rejected code clears the cells, shows the error (announced through aria-live=assertive) and puts focus back in the first cell; a right code reaches the done state with focus on its heading.
- The right password leads to the authenticator step with focus in the first cell; the panel ring and 'New code in Ns' match the 30-second window of an authenticator app; the right code signs in.
- 'Forgot password?' with no email focuses the email field with 'Enter your email and we'll send a reset link there'; with an email it shows the reset state and the email preview; 'Back to sign in' returns with the email still filled and focused.
- A request slower than 2.5 s adds 'Still working on it…' under the button; after 8 s a Stop button appears, and Stop ends the wait and re-enables the form without changing step.
- At 390px: no horizontal scroll, every tap target at least 44px (password-field's show/hide button is 44px under 640px), the six code cells inside the 16px gutters, and the primary button's bottom above the top of a typical on-screen keyboard (under 508px from the top) on the credentials step. Keyboard only, the tab order is email, password, show/hide, Forgot password, primary, method switch, footer links, each with a visible focus ring.

## Notes

- For the sign-in password use Password Field with \`showRules={false}\` and \`showStrength={false}\`: it becomes a plain password box with autocomplete="current-password". Give it \`name="password"\` and \`value\`/\`onChange\`, and show the wrong-password message through \`error\`.
- Validate the email in the page and pass the message through text-field's \`error\`, with \`validate="none"\`. With \`validate="email"\` text-field draws a green check on a well-formed address, which next to a wrong-password error reads as 'this account exists' (\`showSuccess={false}\` also removes the check).
- otp-input has no built-in right code; leave \`expected\` and \`demo\` off. Check the code in \`onComplete\`, set \`busy\` while it is checked, and on a rejection set \`error\` and set \`value\` to "" to empty the cells (the caret returns to the first cell by itself); clear \`error\` in \`onChange\`.
- Leave Button's \`demo\` (old name \`simulate\`) off; drive \`loading\` from the request. Button renders type="button" unless you pass type="submit", and only a submit button lets Enter submit from any field. Keep every other button type="button".
- Never reveal whether an email has an account: the same wrong-password message for unknown emails, 'If <email> has an account…' after sending a code or reset link, lockout counted per address whether or not it exists, and the same response time on the server.
- Autofill: email input type=email (text-field sets autocomplete="email"), password autocomplete="current-password" (password-field sets it when showRules and showStrength are off), code cells come with autocomplete="one-time-code" and inputmode=numeric from otp-input. Put the fields in a real <form> and do not clear or re-render fields under a password manager while it fills.
- Focus moves on every change of step: to the first code cell on code and totp, to the email field on the way back, to the heading on reset and done, to the first invalid field on a failed submit, and to the primary button when the account locks. After a rejected code otp-input moves the caret itself. Fields are disabled while a request runs, so focus them in a timeout after pending clears.
- One accent: the primary button, the brand mark and the panel's small accents. The alert banner is the only danger colour block. Hand-written parts use the type scale 12 / 14 / 16 / 22 / 44 and radii var(--ts-radius-sm / md / lg) only; one type voice, monospace only for the URL chip, masked codes and countdowns.
- Phone: single column, form top-aligned, panel below the form and footer last. On visualViewport resize, if focus is in the form and the primary button is under the keyboard, scroll it into view (block 'end'). otp-input cellSize 46 under 640px.
- Motion explains: steps slide in the direction of travel, the password field folds out of the way when it stops being needed (method switch or lock), the button becomes a spinner in place, errors slide out from under the field they belong to, the panel's content rises into place when the step changes. Nothing loops except the authenticator ring, which is a clock. Read useReducedMotion and fall back to opacity only.
- The proof's state switcher (bottom strip with ?state=default|slow|wrong|locked|code|code-error|totp|reset|done and the test values) is a harness, not part of the screen. Replace the api object's timeouts with real calls that accept an AbortSignal.
`;export{e as default};
