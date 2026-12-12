# Meeticulous — A warm introduction

**A warm introduction before a paid conversation.** A responsive redesign of **Explore (Category 1)** and **Host Badges (Category 2)**, built with React, TypeScript, and Vite.

**Private hosted preview:** [Explore](https://meeticulous-warm-introduction.limbersaffron17.chatgpt.site/explore) · [Host Badges](https://meeticulous-warm-introduction.limbersaffron17.chatgpt.site/sndatarkar/badges) · [Component guide](https://meeticulous-warm-introduction.limbersaffron17.chatgpt.site/design-system). Kept owner-only at the author's request; evaluator access must be granted separately before submission.

**Review comments:** [GitHub Issues](https://github.com/maithili39/Meeticulous/issues/new/choose) is enabled. The source, rationale, and screenshots in this public repository can be reviewed without access to the private preview.

## Run locally

Requires Node.js 20.15+ and npm.

```sh
npm ci
npm run dev
npm test
npm run build
```

| Route | Purpose |
| --- | --- |
| `/explore` | Search, compare, filter, sort, and shortlist services |
| `/sndatarkar/badges` | Understand Shubham's verification and hosting history |
| `/design-system` | Component states, design tokens, and the rationale |

The root route also renders Explore. Use an SPA fallback to `index.html` on static hosting. Vercel and Netlify configuration are included.

## Design rationale

### Explore — five lines

1. The live listing repeats large placeholder images, provides only search, and moves visitors toward booking before comparison.
2. For guests seeking guidance, the redesign makes the service, host, price, and next step consistently scannable.
3. Categories, combined price filters, sorting, and a saved shortlist help people narrow their choice.
4. Topic illustrations replace repeated placeholder images; “View session” leads to the real service details.
5. The original wordmark, Poppins, burgundy, and warm conversational copy preserve Meeticulous's identity.

### Host Badges — five lines

1. The original badge grid hides criteria and earned dates in dialogs and leaves verification scope unclear.
2. This page serves guests checking a host before investing their time or money.
3. A host summary and visible criteria and dates make the evidence easy to compare.
4. Account verification and hosting consistency are distinguished, with limitations in expandable explanations.
5. Links back to the host and Explore connect reassurance with the next step.

## Submission screens

Actual browser captures, with viewport widths of 375px and 1280px. These are full-page JPGs, not mockups. The browser export excludes its scrollbar, so image pixel width is narrower than the tested viewport.

| Page | Mobile | Desktop |
| --- | --- | --- |
| Explore | [375px](docs/screenshots/explore-375.jpg) | [1280px](docs/screenshots/explore-1280.jpg) |
| Host Badges | [375px](docs/screenshots/badges-375.jpg) | [1280px](docs/screenshots/badges-1280.jpg) |

## Components and useful states

| Pattern | Implementation / variations |
| --- | --- |
| Header / Footer | Shared brand, active route, collapsible mobile navigation, live external links |
| ServiceCard | Paid/free, saved/unsaved, optional host badge link, avatar fallback |
| ServiceArt | Six reusable SVG topic illustrations, six pastel surface variants |
| Avatar | Source host image or initials; initials remain if the image fails |
| Search control | Empty, entered query, clear control, form submit to results |
| Filter controls | Four categories; selected state via `aria-pressed`; price dialog; reset |
| Results controls | Announced count, three sorting options, clear all, progressive disclosure |
| EmptyState | No search matches / empty shortlist, recovery button |
| BadgeCard | Account verification / consistency, published criteria, earned date, expandable context |
| Native dialog / details | Browser focus trap, Escape, focus return / keyboard disclosure |

See `/design-system` for rendered examples. Shared components live in `src/main.tsx`; content is in `src/data.ts`; search/filter/sort logic is isolated in `src/discovery.mjs`.

## Evidence, scope, and limitations

- Reviewed the live [Explore](https://meeticulous.com/explore) and [Host Badges](https://meeticulous.com/sndatarkar/badges) pages on **12 December 2026**. Opened all three badge details to verify criteria and dates.
- Nine public services are included from the first source results page, which reported 21 services. The redesign labels this as a curated snapshot and reports only the included count.
- Prices, host names, service titles, locations, and badge records are source snapshots. Categories, the displayed order, illustrations, and some descriptive copy are editorial design decisions.
- No invented availability, duration, reviews, professional credentials, or guarantees. Confirm current terms and price on the host's live page.
- This is a frontend prototype with local data, not a booking backend. Saved sessions use browser local storage and do not sync between devices.
- Live Meeticulous handles booking, registration, privacy, and terms. This app never collects payments or personal data.
- No user study was conducted. Usability improvements are design hypotheses supported by the audit and interaction checks, not measured conversion claims.
- Meeticulous branding, host avatar, and badge artwork remain the property of their owners and are used for this evaluation concept. Poppins is under the SIL Open Font License; see `public/assets/OFL.txt`.

## Validation

`npm run build` checks TypeScript and creates the production bundle. `npm test` covers combined filters, search normalization, zero-results recovery, saved subsets, free pricing, the inclusive price boundary, and non-mutating sort.

Manual browser checks: both routes at 375px, 768px, and 1280px; combined search/category/price selection; sorting; loading all nine cards; shortlist add/remove; empty-state recovery; mobile navigation; Escape and focus return; expanded badge explanation; broken-image and console-error checks. See [QA notes](docs/QA.md).

## Review comments

Use this repository's **Issues** for comments, mentioning the route, viewport, and component. Do not submit personal booking information in a public issue. A lightweight feedback issue template is included. If the evaluator requires Figma-style annotations, confirm their preferred review platform; the assignment did not name one.

## Deployment

`npm run build` outputs `dist/`. The included Vercel config builds and rewrites deep links to the SPA; Netlify reads `netlify.toml`. `.openai/hosting.json` identifies the separately hosted Sites preview. Keep the preview's actual sharing settings in mind when sharing with evaluators.
