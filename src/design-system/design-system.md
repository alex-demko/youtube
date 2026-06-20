# Design System

## Purpose

The design system exists so AI agents reuse stable UI primitives instead of inventing new styles for every feature.

## Tokens

Tokens live in `src/design-system/tokens.css`.

- Color: ink, muted, surface, primary, danger, warning, info
- Radius: `--radius-sm`
- Shadows: panel and visual shadows
- Spacing: `--space-1` through `--space-7`

## Components

- `BaseButton.vue`: shared button state and radius
- `BaseCard.vue`: shared card surface

## Agent Rule

Before adding new UI, search for an existing component or token. Add a new primitive only when it removes repeated styling or captures a stable product pattern.
