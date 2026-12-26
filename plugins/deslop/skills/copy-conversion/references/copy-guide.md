# Marketing Site Copy That Converts

A practical guide to writing SaaS marketing copy that sounds like a person, earns trust, and gets the click. Companion to the UI guide in the `ui-deslop` skill: that guide fixes how the page *looks*, this one fixes what it *says*.

---

## The core idea

The research converges on one rule: **clarity beats persuasion.** MECLABS's long-running maxim is that clarity trumps persuasion, and their tests keep showing it. In one experiment, swapping a value-prop headline for a plainer one that just said what you'd get produced a 44.7% lift at 99.5% confidence.

The rule has a second half that vibe-coded sites miss. **Clear for the buyer is different from clear for the engineer.** A page can be precise, honest and hype-free and still fail, because it describes what the system does instead of what the buyer gets. The example in Part 1 is in exactly that spot: it got the honesty right and the audience wrong.

---

## Part 1: A worked example

An early draft for a product that sends small SaaS teams a monthly cloud-cost report. Learn the method from it, not the words:

> **Built for a 30-person SaaS, not a FinOps team**
> `Neon is estimated, and the report says so`
> `Backfilled 12 months of history on connect`
> `Your narrative edit kept, never overwritten`
> `Sample agent output · not live data`

### What's working (keep it)

- **It's specific.** "12 months," "30-person SaaS." Specifics are believable.
- **It's objective.** No "revolutionary," no "seamless." Nielsen Norman Group's classic study found objective language made a site 27% more usable than promotional copy, and that users actively distrusted exaggeration.
- **It's honest about limits.** That's an asset. Part 6 covers how to use it.

### What's hurting conversions

| Problem | Example | Why it costs you |
|---|---|---|
| **The "not X" headline** | "…not a FinOps team" | This contrast construction is now one of the most recognized AI-writing tells. It also backfires cognitively: readers process the negated noun first and often remember it. You've planted "FinOps team" in their head. |
| **System point of view** | "Backfilled 12 months of history on connect" | This reads like a changelog entry. It tells me what your code did, so I have to work out what it means for me. |
| **Caveat as headline proof** | "Neon is estimated…" | The first proof point a visitor reads is a limitation. Admitting weakness builds trust only *after* competence is established (more in Part 6). Here it arrives first. |
| **Internal vocabulary** | "narrative edit," "agent output," "Neon" | These are your team's words. A visitor who doesn't know Neon is a Postgres provider, or what "the narrative" is, stalls. |
| **Machine typography** | Monospace text in bordered chips | Visually this says "log output." It reinforces the mechanical feel and is tell #14 (terminal window) from the design guide. |
| **Debug-label disclosure** | "Sample agent output · not live data" | The disclosure is correct and should stay. The phrasing reads like a dev annotation instead of a caption. |

### A rewrite

> **Cloud cost reports your whole team can actually read**
> Plain-English monthly reports for SaaS teams too small for a FinOps hire.
>
> **A year of history on day one**
> Connect your accounts and see 12 months of spending trends immediately, with no waiting for data to pile up.
>
> **Your edits stick**
> Rewrite any summary in your own words. Next month's report keeps your changes.
>
> **Every number shows its source**
> Exact figures where providers share billing data, and clearly marked estimates where they don't (like Neon). You'll never mistake a guess for a fact.
>
> *Example report with illustrative data*

What changed:
- **Headline** states the outcome positively, in the buyer's words. The audience ("teams too small for a FinOps hire") moves to the subhead as a qualifier rather than a negation.
- **Each proof point** leads with the benefit (bold), then gives the mechanism as support. The facts are identical; the point of view flipped.
- **The Neon limitation** became a trust *feature* ("every number shows its source"), with the limitation as the evidence. It's still fully honest.
- **Typography:** set these in your body sans, not mono. Keep mono for actual code.

---

## Part 2: Research before you write

The copy problems above usually come from writing first. Professional conversion copywriters start with research every time.

### 2.1 Mine the voice of customer (VoC)

The core move of conversion copywriting is reusing the customer's own language from reviews, support tickets and interviews, so the page says what the buyer was already thinking. Joanna Wiebe of Copyhackers built the discipline on this.

Where to mine, in order of effort:
1. **Reviews of competitors and alternatives** (G2, Capterra, Reddit threads, Hacker News). This is the fastest source.
2. **Your own support tickets, sales calls and onboarding replies.**
3. **A one-question survey** for new signups: "What almost stopped you from signing up?"
4. **Five 20-minute customer interviews.** Ask what they used before, what broke, what they'd tell a peer about you.

Capture verbatim phrases in a sheet with four columns: **pain**, **desired outcome**, **hesitation**, **words they use for the product category**. Headlines, bullets and FAQ answers come straight from that sheet.

### 2.2 Position against real alternatives

April Dunford's positioning method (*Obviously Awesome*) starts from **competitive alternatives**, meaning what customers would do if you didn't exist. That's broader than competitors. The status quo and "do nothing" are often your real competition.

For a small-team cost tool, the alternatives are likely:
- The AWS/GCP billing console nobody opens
- A spreadsheet someone updates when the bill spikes
- An enterprise FinOps platform that's overkill and overpriced
- Ignoring it until the CFO asks

Your differentiated value is what you do better than *those*. Write it down in a one-page messaging doc before touching the homepage. Dunford recommends this so language stays consistent across every page, ad and pitch.

### 2.3 Match the visitor's awareness level

Eugene Schwartz's five stages of awareness (*Breakthrough Advertising*, 1966) decide what the page has to say first:

| Stage | Visitor knows… | Lead with | Copy length |
|---|---|---|---|
| Unaware | Nothing yet | A story or surprising fact about the problem | Long |
| Problem aware | "Our cloud bill is a mystery" | The problem, named in their words | Long |
| Solution aware | Tools exist for this | Why your approach beats the alternatives | Medium |
| Product aware | Your name | Proof, specifics, comparison | Short |
| Most aware | They want it | The offer and the button | Shortest |

Traffic source tells you the stage. Branded search is product-aware; a "why is my AWS bill so high" search is problem-aware. A homepage usually serves problem- and solution-aware visitors, so open with the outcome and the problem, then prove the product.

---

## Part 3: The hero section

You get a few seconds. Visitors decide from the headline alone whether to stay.

### Headline
- **State the outcome the buyer wants**, in their words (from your VoC sheet).
- **Be specific enough that it couldn't belong to another company.** Unbounce's example: "Digital means dollars" could front any business on earth.
- **Say what it is.** If the headline is evocative, the subhead must be literal. If clarity lives only in the subhead, test flipping them.
- **Under ~10 words.** Use "you" and "your" more than "we."

### Subheadline
One sentence: **what it is + who it's for + the key result.**
*"Plain-English monthly cloud cost reports for SaaS teams of 10–50."*

### CTA + microcopy
Covered in Part 7. Place one risk-reducer directly under the button.

### Proof in the first screen
A logo row, a one-line customer quote, or a real product screenshot. Visitors need a reason to believe within the same glance as the claim.

### The five-second test
Show the hero to someone outside your company for five seconds, then ask: *What does this product do? Who is it for? What would you do next?* If they can't answer all three, rewrite before you redesign.

---

## Part 4: The body, features and outcomes

### Lead with the outcome, support with the feature

Each block should run **benefit → how it works → proof**. A common framework is Features → Advantages → Benefits: a feature is what it is, an advantage is the practical result, a benefit is how that feels or what it changes for the buyer.

| Feature (what it does) | Advantage (practical result) | Benefit (why they care) |
|---|---|---|
| Backfills 12 months on connect | Trends visible immediately | "I can answer the CFO's question today, not in three months" |
| Preserves narrative edits | No re-editing each month | "I fix the summary once and it stays fixed" |
| Flags estimated sources | You know which numbers are exact | "I can forward this report without second-guessing it" |

The headline uses the benefit; the body uses the advantage; the details use the feature.

### The counterpoint: don't hide the features

"Sell benefits, not features" is over-applied. Positioning consultants like Fletch PMM argue many homepages swap concrete capability for vague "business outcome" fluff, and PostHog deliberately leads with features because their developer audience trusts specifics more than promises.

The resolution:
- **Technical buyers** (developers, CTOs): Benefit headline → advantages in the subhead → features shown prominently, with real screenshots or code.
- **Business buyers:** Benefit-heavy up top, features lower.
- **Everyone:** a feature *name* should describe the job it does. Rename internal labels ("narrative edit") to the buyer's words ("your summary edits").

### Write for scanners

Nielsen's eye-tracking work found 79% of users scan a new page and only 16% read word-by-word. In the same study, concise copy (half the words) scored 58% better, scannable formatting 47% better, and all three changes together 124% better.

- One idea per section; front-load the key word in every heading and bullet.
- Bold the phrase you'd want a skimmer to catch (one per block).
- Cut your first draft by half, then cut again.

---

## Part 5: Proof that persuades

- **Specific beats glowing.** "Cut our AWS bill 18% in the first month" beats "Amazing tool, highly recommend!"
- **Name, role, company, photo.** Anonymous quotes are discounted.
- **Match proof to the claim next to it.** A quote about setup speed goes next to the onboarding section, not in a generic carousel.
- **Numbers you can verify.** Customer count, data processed, uptime. Never round up or invent.
- **No customers yet?** Use a design-partner quote (with permission), a founder note explaining why you built it, or a transparent "early access" framing.
- **Legal floor:** the FTC's 2024 rule bans fake and AI-generated testimonials outright (see the design guide, item #12).

---

## Part 6: Honesty as a conversion tool

Being upfront is good marketing, backed by research. The **pratfall effect** (Elliot Aronson, 1966) shows that admitting a flaw makes a competent source *more* likeable and credible. Brands that concede a minor weakness make their other claims more believable, and negative reviews have even been shown to raise purchase likelihood by establishing authenticity.

It comes with conditions:

1. **Competence first, flaw second.** The effect only amplifies competence that's already established. A limitation as your first proof point (like "Neon is estimated") reads as a weakness, not candor.
2. **Minor and adjacent, never core.** "Limited mobile view" is a pratfall. "Sometimes inaccurate data" is a disqualifier.
3. **Frame it as a trade-off that serves the buyer.** "Clearly marked estimates" makes the limit evidence of rigor.
4. **Put it where the doubt fires,** not in the hero.

### Where honest limits belong
- **A "Who it's for / who it isn't for" section.** "Built for teams of 10–50. If you have a dedicated FinOps team and 200 accounts, you'll want [enterprise tool]." This pre-qualifies leads and reduces churn.
- **Next to the claim it qualifies,** as a short supporting line.
- **In the FAQ,** answered directly.
- **Sample-data labels** as captions in normal type: "Example report with illustrative data."

---

## Part 7: CTAs, objections and risk

### CTA button copy
- **Say what happens next:** "Get my first report," "See a sample report," "Connect AWS." Avoid "Submit" and "Learn more."
- **Keep it to 2–5 words**, starting with a verb.
- **First person ("my") is worth testing, not assuming.** The famous +90% lift from "Start *my* free trial" was one Unbounce page. The same copywriter, Michael Aagaard, saw the reverse (−24.95%) on a payment page, and some languages showed no effect.
- **One primary CTA per page,** repeated after each major section. Secondary actions ("See a sample") get a quieter style.

### Answer objections where they fire
Visitors weigh potential losses about twice as heavily as gains (prospect theory). Perceived risk often blocks the click more than price does, which is why trials, no-card signups and "cancel anytime" lines can outperform discounts.

Map each objection to the spot where it arises:

| Objection | Where it fires | Answer with |
|---|---|---|
| "What happens when I click?" | The button | Microcopy under it: *"Free for 14 days · No card · Read-only access"* |
| "Is my billing data safe?" | Connect step / CTA | One line on access scope + link to security page |
| "Will it work with our stack?" | Value prop | Logo row: "Works with AWS, GCP, Neon, Vercel…" |
| "Is it worth the price?" | Pricing | ROI framing, real customer result |
| "Do I have to migrate anything?" | Features | "Connects in 5 minutes. Nothing to install." |

A single reassurance line under the button outperforms a wall of text, because at the decision point the reader is deciding, not reading. Low-stakes, long-tail questions go in the FAQ.

---

## Part 8: Readability and voice

### Write at a 5th–7th grade reading level
Unbounce's 2024 Conversion Benchmark Report analyzed 57 million conversions. Pages at a 5th–7th grade reading level converted at **11.1%**, versus **7.1%** at 8th–9th grade and **5.3%** at a professional level. Difficult words were the single biggest drag on conversions.

This is about clarity, not dumbing down. Your technical buyers are smart *and* busy.
- Short words, short sentences (average under 15 words).
- Active voice. "We backfill 12 months" beats "12 months are backfilled."
- Check with Hemingway Editor or any Flesch-Kincaid tool. Aim for grade 7 or lower on hero and feature copy.

### Sound like a person: AI copy tells to cut
| Tell | Example | Fix |
|---|---|---|
| Negation reframe | "It's not a tool, it's a teammate" | State what it is |
| Staccato fragments | "No fluff. No filler. Just results." | One plain sentence |
| Triplets | "Fast, simple, powerful" | Pick the one that's true and prove it |
| Setup phrases | "The best part?" / "Here's the thing" | Delete; start at the point |
| Buzzwords | leverage, seamless, robust, unlock, elevate, empower | The concrete verb |
| Fake questions | "Sound familiar?" / "Ready to level up?" | A direct statement |
| Em dashes everywhere | "Reports — built for you — in minutes" | Periods and commas |

The test: **does this sound like a founder explaining the product to a peer over coffee, or like someone performing "good writing"?**

### Use the reader's words, not your architecture
Scan for words that come from your codebase: *agent, pipeline, narrative, ingest, backfill, sync, entity, workspace*. Replace each with what the customer calls it, or explain it in five words.

---

## Part 9: A homepage structure that works

1. **Hero:** outcome headline, literal subhead, one CTA with risk-reducer microcopy, real product visual.
2. **Proof strip:** customer logos or one specific quote.
3. **Problem:** name the pain in customer language ("the bill arrives and nobody can explain the spike").
4. **How it works:** three steps, each a verb ("Connect → Read → Share").
5. **Benefit blocks:** 3–4, each benefit → mechanism → proof, with a real screenshot.
6. **Honest fit:** who it's for, who should use something else.
7. **Deeper proof:** case study or detailed testimonial with numbers.
8. **Pricing or pricing teaser** (see design guide #17).
9. **FAQ:** real objections from support and sales, answered plainly.
10. **Final CTA:** restate the outcome, repeat the button and microcopy.

---

## Part 10: Test, don't guess

- **Five-second test** the hero with 5 people outside the company before launch.
- **One change per test,** so you know what moved the number. Headlines, CTA copy and the microcopy under the button are the highest-leverage tests.
- **Know your baseline.** Unbounce's cross-industry median is 6.6%; SaaS landing pages commonly run lower.
- **Use enough traffic** before calling a winner, and re-test "proven" tactics on your own page. The CTA "my vs your" story shows results don't always transfer.
- **Re-mine VoC every quarter.** New customers bring new words.

---

## Copy checklist

**Foundation**
- [ ] VoC sheet with 30+ verbatim customer phrases (pain, outcome, hesitation, category words)
- [ ] One-page messaging doc: alternatives, differentiated value, target customer
- [ ] Awareness stage identified for each major traffic source

**Hero**
- [ ] Headline states the outcome positively, in customer words, under ~10 words
- [ ] Subhead says what it is, who it's for, and the result
- [ ] Passes the five-second test (what / who / next step)

**Body**
- [ ] Every block leads with benefit, supports with feature and proof
- [ ] No internal vocabulary; every feature name describes a customer job
- [ ] Copy cut to half of first draft; headings front-loaded for scanners

**Trust**
- [ ] Testimonials are real, named and specific
- [ ] Limitations appear after competence is shown, framed as trade-offs, placed where the doubt fires
- [ ] "Who it's for / who it isn't" section present

**Conversion**
- [ ] One primary CTA saying what happens next, repeated per section
- [ ] Risk-reducer microcopy under every primary button
- [ ] Top 5 objections mapped and answered in place

**Voice**
- [ ] Grade 7 or lower on hero and feature copy
- [ ] Zero "not X, it's Y," staccato triplets, setup questions or buzzwords
- [ ] Monospace reserved for actual code

---

## Sources

- [How clarity in the headline trumps a persuasive headline (NextAfter experiment)](https://www.nextafter.com/?p=13619)
- [Copywriting chart: clarity trumps persuasion (MarketingSherpa)](https://marketingsherpa.com/article/chart/copywriting-chart)
- [Increase Conversions by Improving the Clarity of Your Value Proposition (Unbounce)](https://unbounce.com/landing-pages/increase-conversions-by-improving-the-clarity-of-your-value-proposition/)
- [Why clarity matters more than cleverness in website copy (Lean Labs)](https://www.leanlabs.com/faq/b2b-websites/why-clarity-matters-more-than-cleverness-in-website-copy)
- [2024 Conversion Benchmark Report (Unbounce)](https://unbounce.com/conversion-benchmark-report/?trk=s-bl)
- [Unbounce report coverage (DMN)](https://dmn.ca/unbounces-2024-conversion-benchmark-report-proves-that-attention-spans-are-declining-and-so-are-conversion-rates/)
- [New Report Reveals An 8% Mobile Landing Page Conversion Gap (Search Engine Journal)](https://searchenginejournal.com/new-report-reveals-an-8-mobile-landing-page-conversion-gap/557513)
- [How Users Read on the Web (Jakob Nielsen, 1997)](https://paginaspersonales.deusto.es/abaitua/konzeptu/sgml/9710a.html)
- [Concise, Scannable, and Objective: How to Write for the Web (NN/g)](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/?pp=iaqb)
- [Copywriting research (Copyhackers)](https://copyhackers.com/2022/06/copywriting-research/)
- [Use Voice-of-Customer Research to Boost Conversions (CXL)](https://cxl.com/voice-of-customer/)
- [Conversion Copywriting glossary (WiserReview)](https://wiserreview.com/glossary/conversion-copywriting/)
- [Positioning with April Dunford (podcast)](https://podcasts.apple.com/podcast/positioning-with-april-dunford/id1690104435)
- [Positioning Canvas summary](https://agentskills.so/skills/wdavidturner-product-skills-positioning-canvas)
- [The 5 Stages of Awareness (Indie Hackers)](https://indiehackers.com/post/the-5-stages-of-awareness-are-the-ultimate-marketing-framework-803519dffc)
- [5 Levels of Customer Awareness (Adbeat)](https://blog.adbeat.com/5-levels-customer-awareness/)
- [Features vs. Advantages vs. Benefits (Tiny Frog)](https://tinyfrog.com/features-vs-advantages-vs-benefits/)
- [Features vs. Benefits with Anthony Pierri (Forget the Funnel)](https://forgetthefunnel.com/resources/ep-18-features-vs-benefits)
- [Why we sell features, not benefits (PostHog)](https://newsletter.posthog.com/p/why-we-sell-features-not-benefits)
- [Outcome-driven SaaS messaging examples (SaaS Hero)](https://www.saashero.net/strategy/carema-saas-product-messaging-examples/)
- [The Pratfall Effect: Why Showing Your Product's Weakness Builds Trust](https://atticusli.com/blog/posts/pratfall-effect-showing-product-weakness-builds-trust/)
- [Why admitting a weakness makes people like you more (World Economic Forum / Richard Shotton)](https://www.weforum.org/stories/2018/02/why-admitting-a-weakness-makes-people-like-you-more/)
- [Call to Action Tips: What the Test Data Actually Shows](https://resources.review42.com/call-to-action-tips/)
- [4 Parts of a Must-Click Call to Action (Convince & Convert)](https://www.convinceandconvert.com/social-media/4-parts-of-a-must-click-call-to-action/)
- [Objection-Handling Copy Swipe File (Landing Doctor)](https://landingdoctors.com/guides/objection-handling-copy-swipe-file)
- [The Objection Map (Landing Doctor)](https://landingdoctors.com/guides/objection-map-landing-page)
- [Perceived risk, not price, is usually the real objection](https://t.me/s/AboveFoldLab/75)
- [Why the "It's not X, it's Y" AI tic backfires (Boing Boing)](https://boingboing.net/2026/05/05/why-the-its-not-x-its-y-ai-tic-backfires-on-its-writers.html)
- [The structure of this sentence is a dead giveaway that AI wrote it (Fast Company)](https://www.fastcompany.com/91469729/structure-sentence-dead-giveaway-that-ai-wrote-it)
- [AI Tells skill](https://skills.sh/cdeistopened/content-os/ai-tells)
