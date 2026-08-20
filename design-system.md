# AssetFlow AI — Anti-Slop Design System (Directive 06)

This document is the SINGLE SOURCE OF TRUTH for all UI/UX decisions in the AssetFlow frontend prototype. It enforces the "Anti-Slop" philosophy combined with an Armory-inspired interaction layer. AssetFlow is a professional, data-dense, industrial asset-lifecycle operating system. It is NOT a generic AI SaaS dashboard.

## 1. Color Tokens (Strict Forest/Teal Palette)

Use EXACTLY this palette. Do not introduce purple, indigo, neon cyan, terracotta, generic Tailwind colors, random grays, or random blues.

- **DEEP INK**: `#051F20` (Backgrounds, primary text, high-contrast areas)
- **FOREST**: `#0B2B26` (Sidebar, major structural elements)
- **DEEP TEAL**: `#163832` (Secondary structural elements, dark borders)
- **ASSET TEAL**: `#235347` (Primary interaction color, highlights, primary buttons)
- **SOFT SAGE**: `#8EB69B` (Borders, inactive states, secondary text)
- **PAPER MINT**: `#DAF1DE` (Primary surface background, bright text on dark elements)

## 2. Typography

*Banned*: Inter, Roboto, Arial, Space Grotesk, Poppins.

- **Display / Headings**: IBM Plex Sans (SemiBold / Bold)
- **Body / UI Text**: IBM Plex Sans (Regular / Medium)
- **Data / Serials / Quantities**: IBM Plex Mono (Regular / Medium)

*Rule*: Asset IDs, serial numbers, financial figures, technical values, and status tags MUST use IBM Plex Mono. They must visually feel like operational system data.

## 3. Corner Radius & Shadows

- **Radius**: Restrained engineering-style radius. `2px` to `6px` maximum.
- **Shadows**: Disabled. No floating-card aesthetic. Use borders (`border-soft-sage`) and background contrast (`bg-paper-mint` vs `bg-white`) to establish hierarchy.

## 4. Status Language (Physical Asset Tags)

Do NOT use generic colored pill badges. Statuses must look like PHYSICAL INVENTORY LABELS.

- **Format**: Bordered label, uppercase, monospace, compact.
- **Example**: `[ ● AVAILABLE ]`, `[ MAINTENANCE ]`

## 5. Layout Philosophy (Armory-Inspired Information Density)

- **Banned**: Huge empty areas, identical three-column card grids, perfectly centered generic layouts.
- **Required**: Large typographic headings, section subtitles, large visual anchors, asymmetric grids, technical panels, thin separators, compact metadata, information-rich sections. Use empty space deliberately.

## 6. Interactive Asset Hover

This is a signature interaction. When the user hovers an asset:
1. SVG subtly scales 1.02–1.04.
2. SVG linework becomes slightly brighter (2px lift).
3. A localized soft light/highlight appears.
4. Asset border transitions to Asset Teal / Soft Sage.
5. Metadata gently rises/reveals.
6. A small CTA becomes visible.
7. No giant glow, no neon, no excessive animation.

## 7. Motion Rules

Primary motion: navigation, state, selection.
Secondary motion: asset hover, table hover, lifecycle transitions.
*Banned*: Decorative motion, bounce, neon glow.
