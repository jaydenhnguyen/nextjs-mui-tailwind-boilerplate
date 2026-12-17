# 10 Design Skills Template

How AI agents do design work here: which design skill to use, when, and how its advice fits this codebase. The skills are optional. Without them, the rules in `04`, `05`, `06` and `09` still apply, and the project still builds.

This file is meant to be edited. Swap a skill, add one, or delete the ones you don't use; the routing table below is the only place that needs to change.

---

# 1. The Skills

| Skill                                                  | What it's good at                                                                                                                                             | License    |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| [impeccable](https://github.com/pbakaus/impeccable)    | Any interface: a direction for a new surface, critique, audit, polish, typography, color, motion, hardening, empty states; keeps `PRODUCT.md` and `DESIGN.md` | Apache-2.0 |
| [taste-skill](https://github.com/Leonxlnx/taste-skill) | Marketing and company sites: landing pages, hero sections, plain copy, real photos and icons, one strong moment per page instead of a generic template        | MIT        |

Neither is vendored in this repo: each installs itself and updates on its own.

```bash
# impeccable: asks whether to install for this project or for you, and offers its design hook (accept it)
npx impeccable install

# taste-skill
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"
# or, inside Claude Code: /plugin marketplace add Leonxlnx/taste-skill, then /plugin install taste-skill@taste-skill
```

Restart the agent after installing. A project install (impeccable's `--scope=project`) puts the skill in the repo so the whole team gets it; commit it only if everyone should.

---

# 2. Which Skill for Which Task

| Task                                                                | Skill                                                                        |
| ------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| App screens, dashboards, forms, settings, tables, components        | impeccable                                                                   |
| A new page or section that needs a direction first                  | impeccable (`shape`)                                                         |
| Landing page, marketing page, pricing, company site, product launch | taste-skill                                                                  |
| "This looks generic / templated / AI-made"                          | taste-skill for marketing pages, impeccable (`bolder`, `critique`) elsewhere |
| Review, accessibility, performance and responsive checks            | impeccable (`critique`, `audit`)                                             |
| Final pass before shipping                                          | impeccable (`polish`)                                                        |
| Adding or fixing motion                                             | impeccable (`animate`), then `09-motion.template.md`                         |
| Capturing the design system from code                               | impeccable (`document` → `DESIGN.md`)                                        |
| Who the product is for, what it must and mustn't say                | impeccable (`init` → `PRODUCT.md`)                                           |

Use one skill per task. If a task spans both (a marketing page inside an app), the page's job decides: persuading a visitor is taste-skill; helping a user get something done is impeccable.

---

# 3. Who Wins When They Disagree

1. **The user's brief.** Pinned colors, fonts, references and constraints beat any skill's taste.
2. **`PRODUCT.md` and `DESIGN.md`** at the repo root: the product's audience, voice and design system.
3. **This repo's rules** for _how_ it's built: the stack, theme tokens (`src/theme/core/_config.ts`), motion tokens (`src/theme/motion.ts`), accessibility, SEO, and no layout jumps.
4. **The skill's defaults** for _what_ it looks like: direction, hierarchy, type, color, copy, composition.

In short: the skill decides the design, this repo decides how it's implemented.

---

# 4. Using a Skill's Output in This Stack

Both skills can write plain HTML/CSS. Here, translate what they produce into the project's own pieces instead of pasting it in:

- Colors, radius, fonts → tokens in `src/theme/core/_config.ts` and `src/theme/fonts`. New colors become new tokens; never raw hex in components.
- Layout and spacing → MUI components with `sx`, Tailwind classes, or SCSS modules (`05-tailwind-style.template.md`).
- Motion → `motion` with the tokens in `src/theme/motion.ts` (`09-motion.template.md`), not a skill's own CSS or JS motion layer. Its numbers (hover lift, image zoom, entrance timing) are already in `09`.
- Copy → `PRODUCT.md` says what's true. Never invent metrics, testimonials, logos or customers to fill a design.
- Images and icons → `public/` or the module that uses them, with real `alt` text. MUI icons (`@mui/icons-material`) for UI icons; real brand icons for brands.
- Link preview image and site icons → `scripts/brand` (`npm run brand`), using the same colors and fonts.

taste-skill specifics: its static-page scaffolding (`starter.html`, `system.css`, `motion.js`, `data-*` hooks) and its finish gate assume a page it builds itself. Take its direction, copy, imagery and numbers; build with this repo's components. Its gate can still check the rendered result: point it at `npm run dev`.

impeccable specifics: run `/impeccable init` once per project to fill `PRODUCT.md` (the template is at the root), and `/impeccable document` once the UI exists to write `DESIGN.md`. Surface briefs in `.impeccable/surfaces/` are committed; its scratch output is ignored (`.gitignore`). `npx impeccable detect src/` runs its checks without an agent, for CI if you want it.

---

# 5. Checks

Whatever skill you use, before calling design work done:

- Open it in the browser (`npm run dev`) at 1440px, 768px and 390px, in light and dark mode, with reduced motion on and off.
- Keyboard: every control reachable, focus visible.
- Nothing pops in or shifts the layout (`09-motion.template.md` §1).
- `npm run check` passes.

Say which of these you couldn't do.
