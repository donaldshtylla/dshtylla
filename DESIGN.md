# DESIGN.md: Fasadat

The portfolio is built like one of Tirana's painted apartment blocks: whole walls of flat colour, a big painted name, and a floor of windows where each window holds a project.

## Colour (full palette, flat fields, no gradients)
| Role | Hex | Text on it |
|---|---|---|
| Concrete (ground, frames, plaques) | `#ECE6DC` | Ink |
| Ink | `#19171C` | Concrete |
| Ochre (facade wall) | `#F3B21B` | Ink |
| Red | `#EE5537` | Ink |
| Cobalt (floor of windows) | `#2747C9` | Concrete |
| Mint | `#43B99A` | Ink |
| Pink | `#F29BB8` | Ink |
| Sky | `#8FC6E8` | Ink |

Every section owns one wall colour (`data-paint`). The wall behind the page repaints as each section reaches the middle of the screen: a new coat wipes up from the bottom (750ms, expo ease-out). Under reduced motion it switches instantly.

## Type
- Display: **Anybody** (variable, self-hosted), condensed `font-stretch` 58–80%, weight 760–880, uppercase only for the name.
- Text: **Hanken Grotesk** (variable, self-hosted), 400–700.

## Components
- **Window**: concrete frame (8–16px), artwork inside, soft offset shadow; lifts 6px on hover or focus.
- **Plaque**: concrete panel with ink text, used for the role, tagline and primary action.
- **Pills**: 2px `currentColor` border, used for tags, social links and the SQ/EN toggle.
- Project covers are crisp geometric SVG drawn in `main.js`; they stand in for real work.
