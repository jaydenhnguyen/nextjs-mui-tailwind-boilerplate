import type { Transition } from 'motion/react';

// The motion system in one place, on the scale in .agent/templates/09-motion.template.md. Rebrand motion here: a
// calmer or livelier product changes these numbers, never inline values in components.

// Seconds. Exits run at about 75% of the entry time.
export const DURATION = {
  tiny: 0.15,
  small: 0.2,
  medium: 0.3,
  large: 0.4,
  // A photo zooming inside its frame on hover, and a hero's entrance: slow on purpose, so it reads as calm.
  image: 0.6,
  entrance: 0.7,
};

// Seconds between items that appear together, so order and hierarchy show.
export const STAGGER = {
  tight: 0.04,
  loose: 0.08,
};

// Pixels and scales for small movements. Bigger distances look sloppy in UI.
export const DISTANCE = {
  // A linked card lifting on hover.
  lift: 2,
  // An arrow nudging toward where a link goes.
  nudge: 3,
  // Small things entering: messages, tooltips, menus dropping from their trigger.
  small: 6,
  // Large surfaces entering: panels, sections, hero copy.
  large: 16,
};

export const SCALE = {
  // A photo inside a linked card or link, on hover; its frame never grows.
  imageHover: 1.03,
  // Buttons and pressable cards while pressed.
  press: 0.985,
  // Menus, popovers and dialogs opening from their trigger.
  popIn: 0.95,
};

type Bezier = [number, number, number, number];

export const EASE: Record<'enter' | 'exit' | 'move' | 'settle', Bezier> = {
  enter: [0, 0, 0.2, 1],
  exit: [0.4, 0, 1, 1],
  move: [0.4, 0, 0.2, 1],
  // A long, soft landing for big entrances (hero, section moments): fast start, no overshoot.
  settle: [0.22, 1, 0.36, 1],
};

export const enterTransition = (duration = DURATION.small, delay = 0): Transition => ({
  duration,
  delay,
  ease: EASE.enter,
});

export const exitTransition = (duration = DURATION.tiny): Transition => ({ duration, ease: EASE.exit });

export const moveTransition = (duration = DURATION.small): Transition => ({ duration, ease: EASE.move });

export const settleTransition = (duration = DURATION.entrance, delay = 0): Transition => ({
  duration,
  delay,
  ease: EASE.settle,
});
