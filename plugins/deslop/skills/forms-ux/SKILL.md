---
name: forms-ux
description: Use when building, editing or reviewing any web form or data entry (sign-up, login, contact, checkout, file upload, settings, search). Rules for labels, mobile keyboards, validation, consent, uploads and states.
---

# forms-ux

Design every form for a thumb and a small screen first. Ask for as little as possible: each field needs a reason. How the form looks follows `ui-deslop`; its words follow `copy-conversion`.

## Inputs
- Native `<input>`, `<select>` and `<textarea>` with a visible `<label for>`. A placeholder is never the label.
- Font size 16px or larger, or iOS zooms the page. Never `maximum-scale` or `user-scalable=no`.
- Set `autocomplete`, `inputmode` and `enterkeyhint`, and `type="email"`, `tel`, `url` or `number` where true. Use `number` only for quantities, not for codes, cards or phone numbers.
- Tap targets at least 44 by 44 px, with space between them. The label is clickable too.
- Never block paste, including in password and code fields. Never move focus unexpectedly.
- Say which fields are optional.

## Keyboard and focus
- Enter submits a single-field form; Cmd/Ctrl+Enter submits from a textarea.
- Focus order follows reading order, with a visible focus ring. Never `outline: none` without a replacement.

## Validation
- Validate when a field loses focus and on submit, not on every keystroke.
- Put the error beside its field in plain words that say how to fix it, linked with `aria-describedby` and marked `aria-invalid`. On submit, move focus to the first error.
- Keep everything the person typed. Accept spaces and dashes in phone and card numbers and tidy them yourself.
- Disable the button only while submitting. Show progress after about 300 ms.
- Check everything again on the server.

## Consent and privacy
- Separate, unticked boxes for separate things (email, SMS, terms). Never pre-ticked, never bundled.
- Say what will be sent and how often. Put the privacy link beside the form, not only in the footer.

## Uploads
- Offer a drop zone and a file picker. State the accepted types, the size limit and what happens next before the person picks.
- Show the name, size and progress, with a way to cancel. If it fails, keep the file selected and say why.
- Check the type and size on the server too.

## States
Loading (a skeleton that matches the layout), empty (what to do first), error (what failed and what to do), success (what was received and what happens next). For anything destructive, offer undo, or ask for confirmation that names what will be lost.

## Avoid
- "Submit" as a label. Say what happens: "Create my account", "Send my message".
- Pop-ups for the main task, browser `alert()` and `confirm()`, and enabled buttons that look disabled.
- Multi-step forms that do not show how many steps there are.
- CAPTCHA puzzles. Try a hidden honeypot field or an invisible check first.
