# 09 Motion Template

Rules for anything that appears, disappears, moves or changes size.

Motion has a job: it points attention at what matters, explains where something came from and went, gives feedback that an action landed, and sets the product's mood. A motion with no job is cut. The principles below follow Zajno's [UI motion guide](https://motion.zajno.com/) (easing, offset and delay, fade, morph, masking, dimension, parallax, zoom). The numbers come from Material Design's motion spec, which Tailwind's built-in easing classes already match, plus the micro-interaction values that [taste-skill](https://github.com/Leonxlnx/taste-skill) uses. All of them live in `src/theme/motion.ts`: change the feel of a product there, not in components.

For a design pass on motion, the `impeccable` skill's `animate` command plans it (`10-design-skills.template.md`); this file says how it's built here.

---

# 1. The Non-negotiable Rule

Nothing may appear, disappear or change state with a glitch.

That means:

- no layout jumps: showing or hiding something must never shove other content around suddenly
- no instant pop-in or pop-out of visible UI (messages, menus, panels, toasts, badges, skeleton → content)
- no flicker when data loads fast (don't flash a spinner for 50ms)
- content is complete and readable at rest: without JavaScript, under reduced motion, and in a screenshot. Motion only adds to a page that already works.

If something has to take space when it appears, either:

1. **reserve the space up front** (preferred for small, predictable things like field error messages), or
2. **animate the space** (height/grid rows) together with the content, for things whose size can't be known ahead of time (accordions, expanding panels).

---

# 2. Principles

| Principle            | What it means                                                                                                            | Here                                                                                                      |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| **Easing**           | Nothing in the real world moves at constant speed. Things speed up and slow down ("slow in, slow out").                  | Every transition takes an `EASE` curve (§4). Linear only for loops.                                       |
| **Offset and delay** | Neighbors that start and stop at slightly different times feel soft and show hierarchy: the first is the most important. | `STAGGER` between items appearing together (§5).                                                          |
| **Fade + transform** | Opacity alone is flat; pair it with a small move or scale so the eye sees where the thing comes from.                    | Default entrance: fade + `DISTANCE.small` slide. Two neighbors changing at once get different treatments. |
| **Morph**            | One object becomes another (a button into a dialog, a card into a page) so focus stays on one thing.                     | `motion` shared layout (`layoutId`), needs `domMax` (§6).                                                 |
| **Masking**          | A shape reveals or frames a picture; the picture can drift or scale inside its frame.                                    | Image zoom on hover inside `overflow: hidden`; reveals with `clip-path`.                                  |
| **Dimension**        | Depth: layers, cards stacking, things receding.                                                                          | `scale` + shadow on overlays and stacked cards; never 3D tilt on UI controls.                             |
| **Parallax**         | Layers move at different speeds; farther layers move less.                                                               | Storytelling and marketing pages only, never on text, forms or dashboards. Off under reduced motion.      |
| **Zoom**             | Zooming between views shows that one lives inside the other.                                                             | Opening a detail from a thumbnail, dialogs opening from their trigger (`SCALE.popIn`).                    |

---

# 3. Durations

| What                                                         | Duration  | Token (`src/theme/motion.ts`) |
| ------------------------------------------------------------ | --------- | ----------------------------- |
| Tiny feedback: hover, pressed, color/opacity of small parts  | 100–150ms | `DURATION.tiny`               |
| Small elements entering: helper text, tooltip, chip, badge   | 150–200ms | `DURATION.small` (default)    |
| Medium elements: menu, popover, card, snackbar, page content | 200–300ms | `DURATION.medium`             |
| Large surfaces: dialog, drawer, full-width panel             | 300–400ms | `DURATION.large`              |
| Photo zooming inside its frame on hover                      | 600ms in  | `DURATION.image`              |
| Hero or section entrance on marketing pages                  | 700ms     | `DURATION.entrance`           |

Durations in `motion` are in seconds (`0.2`), not milliseconds.

Rules:

- The bigger the element or the farther it travels, the longer it takes.
- Exits are faster than entries (about 75% of the entry time). People don't need to watch something leave.
- Never go over ~500ms for anything the user is waiting on to keep working. Only marketing entrances and image drifts are slower.

---

# 4. Easing

| Situation                            | Easing      | Use                                  | Curve                            |
| ------------------------------------ | ----------- | ------------------------------------ | -------------------------------- |
| Entering (arrives, settles softly)   | ease-out    | `enterTransition()` / `EASE.enter`   | `cubic-bezier(0, 0, 0.2, 1)`     |
| Leaving (accelerates away)           | ease-in     | `exitTransition()` / `EASE.exit`     | `cubic-bezier(0.4, 0, 1, 1)`     |
| Moving / resizing / dimming          | ease-in-out | `moveTransition()` / `EASE.move`     | `cubic-bezier(0.4, 0, 0.2, 1)`   |
| Big entrances: hero, section moments | long settle | `settleTransition()` / `EASE.settle` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Continuous loops (spinners, marquee) | linear      | `ease: 'linear'`                     |                                  |

Never use linear for things entering or leaving: it feels robotic. No bounce or overshoot in UI; springs only where the user drags something.

---

# 5. Which Animation to Use

| Animation                             | Use it for                                                                   |
| ------------------------------------- | ---------------------------------------------------------------------------- |
| Fade + small slide (`DISTANCE.small`) | default for small things appearing: messages, tooltips, dropdown content     |
| Fade only                             | replacing content in place (skeleton → data, tab panels), overlays/backdrops |
| Slide from an edge                    | drawers, sheets, toasts: things that live off-screen                         |
| Scale (`SCALE.popIn` → 1) + fade      | menus, popovers, dialogs: things that open from a trigger                    |
| Height / grid-rows                    | accordions and expandable sections whose size isn't known                    |
| Stagger (`STAGGER.tight`, 40ms apart) | lists or groups appearing together, to show order and hierarchy              |
| Stagger (`STAGGER.loose`, 80ms apart) | a few large blocks: hero headline lines, then its text and buttons           |
| Morph / shared layout                 | keeping one object continuous between two states or screens                  |
| Masked reveal / image drift           | photos and hero pictures, inside a frame that doesn't change size            |
| Parallax / zoom                       | storytelling and marketing pages only, never in forms or dashboards          |

Movement distance stays small: `DISTANCE.small` (6px) for small elements, up to `DISTANCE.large` (16px) for large surfaces.

When two neighbors change at once, give them different treatments (one fades and moves, the other only fades) so they read as separate.

## Micro-interactions

Every control answers: a hover shows a change, a press shows a change, focus is always visible.

| Part                        | Motion                                                                                    | Time                            |
| --------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------- |
| Button                      | background steps darker/lighter; press scales to `SCALE.press`                            | `DURATION.tiny`, press ~90ms    |
| Linked card                 | lifts `DISTANCE.lift` (2px), border or shadow one step stronger                           | ~180ms in, 120ms out            |
| Card without a link         | nothing: only things you can click react                                                  | —                               |
| Photo in a linked card/link | scales to `SCALE.imageHover` inside its frame (`overflow: hidden`); the frame never grows | `DURATION.image` in, ~400ms out |
| Arrow in a link or button   | nudges `DISTANCE.nudge` (3px) toward where it goes                                        | `DURATION.tiny`                 |
| Text link                   | underline draws in left to right                                                          | `DURATION.tiny`                 |
| Menu from a trigger         | fades in with a `DISTANCE.small` drop, closes faster                                      | `DURATION.small` / `tiny`       |
| Focus ring                  | appears at once, no transition                                                            | —                               |

Hover motion only for a real pointer, so a tap on a phone doesn't leave things lifted: `motion`'s `whileHover` already ignores touch; in CSS put movement behind `@media (hover: hover) and (pointer: fine)` (or check it with `useMediaQuery` from `src/hooks`). Everything that reacts to hover also works by tap and keyboard. No tilt, skew, glow or shine sweeps on controls; nothing hovered pushes a neighbor.

## Page entrances and scrolling

- A marketing hero may enter once on load: headline lines rise and fade, `STAGGER.loose` apart, then its text and buttons, then the picture settles from a slight scale, all with `settleTransition()`, about a second in total. Never a loader or a delay before the content can be read, and never a second time on scroll.
- Scrolling moves almost nothing. No stock "fade up every card as it scrolls in". A section may have one deliberate scroll moment (a sticky section whose picture changes, a statement that lights up); that's the exception, planned on purpose.
- Never take over scrolling (scroll-jacking, smooth-scroll libraries), and never move text at a different speed from the page.
- App UI (dashboards, forms, settings) has no entrances beyond the page fade from the layout.

---

# 6. How to Implement

Animations are written with [`motion`](https://motion.dev), not CSS keyframes or `transition` classes. The only CSS transitions allowed are hover/focus changes of color, border, shadow and small transforms on controls (`transition-colors duration-150`, or an SCSS module using the same tokens).

- Import from `motion/react` and use `m.*` components (`m.div`, `m.span`, `m.li`). `MotionProvider` (in `AppProviders`) uses `LazyMotion` in strict mode, so `motion.div` throws.
- Take timing from `src/theme/motion.ts`: `DURATION`, `STAGGER`, `DISTANCE`, `SCALE`, `EASE`, `enterTransition()`, `exitTransition()`, `moveTransition()`, `settleTransition()`. Don't hard-code numbers.
- Most things that appear on mount: use `<FadeIn>` from `src/components/Motion` (`y` for a slide, `delay`, `duration`).
- Animate only `opacity` and `transform` (`x`, `y`, `scale`) whenever possible. They're smooth and don't cause layout work. `clip-path` and `filter` are fine for a single deliberate reveal; never animate `width`, `top`, `margin` or `padding`.
- If size has to animate, animate `height: 0 → 'auto'` with `m.*`, or use MUI `Collapse`.
- Anything that unmounts must stay mounted until its exit animation finishes: wrap it in `AnimatePresence` and give it an `exit` target with `exitTransition()`. A child needs a stable `key`.
- Different timing in and out: put the transition inside the target, `animate={{ opacity: 1, transition: enterTransition() }}` and `exit={{ opacity: 0, transition: exitTransition() }}`.
- Animating between states of something that stays mounted (dimming, highlighting): `initial={false}` and change `animate`, with `moveTransition()`.
- Hover and press with `motion`: `whileHover={{ y: -DISTANCE.lift }}`, `whileTap={{ scale: SCALE.press }}`, each with a `transition`.
- Stagger: `transition: { delay: index * STAGGER.tight }` or variants with `staggerChildren: STAGGER.tight`.
- Layout / shared-element animations (`layout`, `layoutId`) need the `domMax` feature set. Switch `domAnimation` to `domMax` in `MotionProvider` only when you use them.
- MUI components (`Collapse`, `Fade`, `Grow`, `Slide`, `Dialog`, `Menu`, `Drawer`) already animate. Use them as they are; don't rebuild them with `motion`.
- First page load: content in the server HTML must be visible without JavaScript. `FadeIn` skips its animation while the page hydrates and animates everything mounted later. If you use `m.*` directly on something that's in the server HTML, use `initial={false}` or `FadeIn`'s approach (`useIsClient()`).
- Loading states: wait ~200ms before showing a spinner so fast loads never flash one. `LoadingState` already does this.
- Page transitions: both layouts wrap the page in `<FadeIn key={pathname}>`, so pages don't add their own.

```tsx
import { AnimatePresence, m } from 'motion/react';
import { DISTANCE, enterTransition, exitTransition } from 'src/theme/motion';

<AnimatePresence initial={false}>
  {isOpen && (
    <m.div
      key="panel"
      initial={{ opacity: 0, y: -DISTANCE.small }}
      animate={{ opacity: 1, y: 0, transition: enterTransition() }}
      exit={{ opacity: 0, y: -DISTANCE.small, transition: exitTransition() }}
    >
      ...
    </m.div>
  )}
</AnimatePresence>;
```

A linked card:

```tsx
import { m } from 'motion/react';
import { DISTANCE, DURATION, EASE, SCALE } from 'src/theme/motion';

const card = {
  rest: { y: 0 },
  hover: { y: -DISTANCE.lift, transition: { duration: DURATION.tiny, ease: EASE.enter } },
};
const photo = {
  rest: { scale: 1 },
  hover: { scale: SCALE.imageHover, transition: { duration: DURATION.image, ease: EASE.enter } },
};

// The card's hover state flows down to the photo through the variant names.
<m.a
  href={href}
  className="block rounded-lg border"
  variants={card}
  initial="rest"
  whileHover="hover"
  whileTap={{ scale: SCALE.press }}
>
  <div className="overflow-hidden">
    <m.img src={image} alt={alt} variants={photo} />
  </div>
  ...
</m.a>;
```

---

# 7. Accessibility

- `MotionProvider` sets `reducedMotion="user"`: people who ask for less motion get opacity fades only, no movement, scale or parallax. Don't override it.
- For anything decorative that `motion` can't drop on its own (autoplay, parallax driven by scroll), check `useReducedMotion()` and skip it.
- `_core.scss` turns CSS transitions (MUI's included) nearly off for reduced motion.
- Never autoplay looping motion that can't be paused, and nothing flashes more than three times a second.

---

# 8. Reference Implementations

- `src/components/Form/FieldMessage`: reserves one line under each field so an error never pushes content down; fades in with a 4px slide using `enterTransition()`, fades out faster with `exitTransition()`, and `AnimatePresence` keeps the text until the fade finishes. Without the reserved line it animates `height` with the text instead.
- `src/components/Motion/FadeIn.tsx`: mount animation that never hides server-rendered content on the first load.
- The list screen from `npm run gen crud` (and `src/modules/Users/Users.tsx` in the examples pack): dims the current page with `moveTransition()` while the next page loads.
