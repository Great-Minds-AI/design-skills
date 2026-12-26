# Design skills

Skills that teach Claude to build websites and iPhone apps that look like a person designed them, instead of the usual AI look. One install gets you our own skills plus the best public ones, straight from their authors.

## Install

You need [Claude Code](https://claude.com/claude-code). Open it and paste these one at a time:

```
/plugin marketplace add Great-Minds-AI/design-skills
```

**For websites:**

```
/plugin install web-kit@design-skills
```

**For iPhone and iPad apps:**

```
/plugin install ios-kit@design-skills
```

You can install both. If Claude asks where to install, choose **user**, which makes the skills available in all your projects. Then run `/reload-plugins`, or close Claude Code and open it again.

**In the Claude app or on claude.ai:** go to [Customize > Plugins](https://claude.ai/customize/plugins), choose **Add > Add marketplace**, and enter `Great-Minds-AI/design-skills`. We have only tested the Claude Code steps, and some of the skills need tools that chat doesn't have.

## Use

Ask for what you want in plain words. Claude picks the right skills by itself.

- "Build a landing page for my pottery studio. Ask me about the brand first."
- "This page looks AI-generated. Find out why and fix it."
- "Review my sign-up form."
- "Rewrite this homepage so it's clear and doesn't sound like AI."
- "Review the screens in this iPhone app before I submit it."

To call a skill directly, type `/` and its name, such as `/deslop:ui-deslop`.

**The best first step in a new project:** ask Claude to "write a DESIGN.md with me". It's a short file with your colors, fonts and style. Claude reads it before each design change, so every page matches.

## What's inside

### Our skills (the `deslop` plugin, in both kits)

| Skill | What it does |
|---|---|
| `ui-deslop` | 30 signs of AI-generated web design with the fix for each, a scanner and a checklist |
| `forms-ux` | Forms that are easy to fill in, especially on a phone |
| `copy-conversion` | Clear words that sound like a person and don't overpromise |
| `ios-ui-review` | A design and accessibility review for iPhone and iPad apps |
| `kids-app-design` | Apps and games for young children |

### Skills by other people

These install from their authors' own repositories, so credit and thanks go to them.

| Plugin | By | What it does | In |
|---|---|---|---|
| [impeccable](https://github.com/pbakaus/impeccable) | Paul Bakaus | Design, critique and polish, with many commands | web-kit |
| [frontend-design](https://github.com/anthropics/claude-plugins-official) | Anthropic | A distinctive visual direction | web-kit |
| [web-design-guidelines](https://github.com/vercel-labs/agent-skills) | Vercel | Checks UI code against interface guidelines | web-kit |
| [web-quality-skills](https://github.com/addyosmani/web-quality-skills) | Addy Osmani | Speed, accessibility and search | web-kit |
| [swiftui-pro](https://github.com/twostraws/SwiftUI-Agent-Skill) | Paul Hudson | Reviews SwiftUI code | ios-kit |
| [swiftui-expert](https://github.com/AvdLee/SwiftUI-Agent-Skill) | Antoine van der Lee | SwiftUI structure and performance | ios-kit |
| [react-best-practices](https://github.com/vercel-labs/agent-skills) | Vercel | React and Next.js performance | optional |
| [svelte](https://github.com/sveltejs/ai-tools) | Svelte | Svelte 5 help | optional |

To add an optional one: `/plugin install svelte@design-skills`.

## Update

Type `/plugin`, open **Marketplaces**, choose `design-skills` and turn on auto-update. To update by hand, choose a plugin in `/plugin` and select **Update now**.

Plugins by other people follow their authors' latest versions, which we don't review. Plugins can run code on your computer (impeccable, for example, includes an automatic hook), so install only what you trust.

## Credits

The CSS craft details in the UI guide are adapted from [Ania Kubow's](https://www.instagram.com/aniakubow/) reels, with a link to each one. Both guides list their sources at the end.
