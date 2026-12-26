---
name: ios-ui-review
description: Use when designing, building or reviewing screens for an iPhone or iPad app in SwiftUI, before a release or App Store submission, or when an app looks generic, web-like or AI-generated. A design and accessibility pass that finishes with a findings table and works alongside the swiftui-pro and swiftui-expert-skill code skills.
---

# ios-ui-review

This skill covers how the app looks, feels and reads. For code quality, also use `swiftui-pro` and `swiftui-expert-skill` when they are installed, and read their reference files instead of relying on memory. For words, use `copy-conversion`.

## The one rule
Start from what iOS already gives you, then add personality on purpose. Two things make an app look machine-made: rebuilding system controls so they feel slightly wrong, and decorating with defaults nobody chose (purple gradients, a card around everything, emoji as icons, the same large corner radius everywhere).

Before building, write down in `DESIGN.md`: three adjectives, the accent color and its job, the type choice, corner radius, spacing, motion, and what is banned.

## Structure
- System navigation: `NavigationStack`, `TabView`, sheets, swipe back. Do not rebuild them.
- One main action per screen, easy to reach with a thumb.
- Lists and forms use `List` and `Form` unless the content needs something else. Not every row needs a card.
- Content respects safe areas, the keyboard, the smallest supported iPhone, and iPad widths if iPad is supported.

## Type and color
- Text styles (`.body`, `.headline`) or custom fonts with `relativeTo:`, so text follows Dynamic Type. No fixed sizes for reading text.
- Semantic colors or asset-catalog colors with light and dark versions. Text contrast at least 4.5:1.
- The accent color marks what can be tapped. Color is never the only signal.
- SF Symbols matched to the weight of the text beside them.

## Materials and motion
- Glass and blur belong to controls that float over content, never behind reading text. Prefer the system's own bars and controls, which adapt to the user's settings.
- Motion explains a change. Honor Reduce Motion and Reduce Transparency.
- Haptics confirm something real, used sparingly.

## States
- Loading, empty, error, offline and success are designed for every screen that loads data. An empty screen says what to do first.
- Ask for a permission when the feature needs it, after saying why. The app still works if the answer is no.
- Offer undo, or a confirmation that names what will be lost, for anything destructive.
- Do not ask for a rating or sign-up before the app has been useful.

## Accessibility
- Touch targets at least 44 by 44 pt.
- Every control has a VoiceOver label; decorative images are hidden from it; the reading order makes sense.
- Screens still work at the largest accessibility text sizes: text wraps, nothing is cut off or overlaps.

## How to review
1. Default scope: the SwiftUI files changed on this branch. If the user names files or a range, review exactly those.
2. Run the app in the Simulator, if you can, and look at each screen in light and dark, on the smallest supported iPhone, and at a large accessibility text size. If you could not, say so.
3. Report a table, worst first:

| Severity | File:Line | What is wrong | Fix |
|---|---|---|---|

Use **blocker** (broken, unreadable, inaccessible or likely to be rejected), **should fix**, and **polish**. If the user asked you to fix things, fix the blockers and confirm the project still builds. Ask before changing the rest. Do not refactor code the review does not flag.

App Store rules change. Check Apple's current App Review Guidelines before saying an app will pass.
