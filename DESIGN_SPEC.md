# Design Spec — Yael Portfolio (Editorial Dark)

## Aesthetic Direction
High-contrast editorial poster layout on obsidian black with electric emerald accents. Sharp geometry, bold condensed display typography, layered cutout portrait, and restrained motion (no generic SaaS gradients or cluttered RGB glows).

## Color Tokens
- Background: `#070707` (Obsidian Black)
- Surface / Cards: `#0F1110` with `1px solid #241E1E` border
- Primary Accent: `#EF2B2D` (Red) / Bright Hover: `#FF4245`
- Mid Gradient: `#C41E1E` / Dark Fade: `#5A0A0A`
- Text Primary: `#F4F4F5`
- Text Muted: `#A1A1AA`

## Typography (via `next/font/google`)
- Giant Display / Headings: `Bebas Neue` or `Oswald` (uppercase, tight tracking)
- Script Accent ("Hello, I'm"): `Playfair Display` (italic) or `Caveat`
- Body / UI / Numbers: `Inter` or `Geist`

## Page Sections (Strict Order)
1. **Hero Poster:** Animated subtle red-tinted line grid behind giant full-width "PORTFOLIO" text (`#EF2B2D` deep gradient). Cutout portrait (`/public/portrait.png`) layered directly over the text. Top-left role tagline, top-right availability pill, bottom-left name ("JOHNLY") + bio, bottom-right 3 stacked stat blocks.
2. **Selected Projects (01 / 02 / 03):** 3-column horizontal editorial grid with large numbered indices (`01`, `02`, `03`), placeholder thumbnail slots, title, category, and arrow links.
3. **Education & Skills + Work Process + Quote:** Asymmetric 3-column bento layout mirroring the editorial poster. Left: Education & skill pill tags. Middle: 5-step vertical timeline (`01 Discover` → `05 Deliver`). Right: Highlighted red accent quote card.
4. **Let's Work Together (Contact Footer):** Large bold CTA, contact row with `lucide-react` icons, and a dark framed laptop/visual mockup slot.

## Motion & Component Rules
- **Background Grid:** Subtle CSS/SVG scrolling grid with a radial mask fading to `#070707` at the edges.
- **React Bits `ElectricBorder`:** Use ONLY on 1–2 focal elements (the Contact CTA card or the hovered/featured project card) configured with `color="#EF2B2D"`.
