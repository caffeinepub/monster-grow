# Design Brief

## Direction

Monster Grow — Bold, energetic Instagram growth service platform with dark modern aesthetic and vibrant interactive accents.

## Tone

High-confidence growth platform: dark charcoal foundation with vivid purple primary and electric lime green accents for energy and upward momentum.

## Differentiation

Every pricing metric and action button highlights in lime green — instant visual clarity on growth potential and conversion points.

## Color Palette

| Token      | OKLCH           | Role                              |
| ---------- | --------------- | --------------------------------- |
| background | 0.145 0.015 280 | Dark charcoal foundation (dark)   |
| foreground | 0.95 0.01 280   | High-contrast text (dark)         |
| card       | 0.18 0.02 280   | Elevated surfaces (dark)          |
| primary    | 0.65 0.25 300   | Vivid purple CTAs & focus (dark)  |
| accent     | 0.75 0.22 120   | Electric lime for growth & price  |
| muted      | 0.25 0.03 280   | Secondary surfaces (dark)         |

## Typography

- Display: Plus Jakarta Sans — friendly, confident headings and hero text
- Body: Plus Jakarta Sans — navigation, forms, content density
- Mono: JetBrains Mono — wallet balance, pricing, transaction clarity
- Scale: Hero `text-5xl font-bold tracking-tight`, H2 `text-3xl font-bold`, Label `text-sm font-semibold uppercase`, Body `text-base`

## Elevation & Depth

Cards use subtle shadows with dark backgrounds for depth; elevated surfaces on secondary cards; header/footer borders define zones.

## Structural Zones

| Zone    | Background           | Border             | Notes                                            |
| ------- | -------------------- | ------------------ | ------------------------------------------------ |
| Header  | card (0.18 0.02 280) | border-border      | Navigation, logo, user menu with border-bottom   |
| Content | background           | —                  | Alternating card-elevated & muted sections       |
| Footer  | card (0.18 0.02 280) | border-top         | Links, copyright, support info                   |

## Spacing & Rhythm

Balanced density with 1.5rem gaps between sections, 1rem card padding, tighter 0.5rem micro-spacing inside forms — rhythm supports scanning and focus.

## Component Patterns

- Buttons: Primary (purple) for destructive/main actions, Accent (lime green) for growth/purchase CTAs with bold hover opacity shift
- Cards: Medium rounded (12px), dark elevated background, subtle border
- Price displays: Mono font with lime green accent for ₹ symbol and quantity

## Motion

- Entrance: Fade-in 0.3s ease-out on load
- Hover: All interactive elements use opacity shift (90%) with smooth 0.3s transition
- Decorative: Subtle accent pulse on active order status

## Constraints

- Maintain AA+ contrast on all text-on-background pairs
- Never use primary/accent without strong hierarchy intent
- Pricing metrics must always highlight in accent green
- Wallet balance always prominent with accent styling

## Signature Detail

Lime green accent used exclusively for growth metrics and conversion actions — every ₹ symbol, quantity selector, and "Order Now" button signals the core value proposition.
