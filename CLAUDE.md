@AGENTS.md

## Claude Code

- **Design work goes through a design skill:** `impeccable` for app UI, critique, audit, polish and motion; `taste-skill` for landing and marketing pages. Which one, how to install them, and how their advice maps onto this stack: `.agent/templates/10-design-skills.template.md`.
- If the skill a design task needs isn't installed, say so once and give the install command from that template, then continue with `PRODUCT.md`, `DESIGN.md` (if there is one) and the rules in `.agent/templates/` instead of improvising a new look.
- Read the files under `.agent/templates/` your task touches before writing code, not after.
- Verify UI changes in the browser (the `run` skill or `npm run dev`) at desktop and phone width (390px), in light and dark mode, with reduced motion on and off. Say so if you couldn't.
