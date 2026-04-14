# Chomsky Hierarchy Visualization Tool

An interactive, single‑page website for exploring the **Chomsky Hierarchy** of formal languages (Type 3 → Type 0).

It includes:
- **Concentric hierarchy rings**: click a ring to open full details for that language class
- **Compare Classes** (left): a full‑screen comparison drawer across all four classes
- **Language Classifier** (right): enter a pattern/description, then classify and view the matching class + reasoning
- **Detail modal**: “full detail” view with consistent sections across all four classes
- **Light/Dark mode**: light green theme + a dark theme based on the original blue/black palette

## Overview

The Chomsky Hierarchy organizes languages by the computational power required to recognize them:
- **Type 3 — Regular** (finite automata / regex)
- **Type 2 — Context‑Free** (pushdown automata / CFG)
- **Type 1 — Context‑Sensitive** (linear bounded automata / CSG)
- **Type 0 — Recursively Enumerable** (Turing machines / unrestricted grammars)

This site focuses on two goals:
- **Understanding**: compare classes, closure/limits, and core properties
- **Applying**: classify example patterns and immediately see where they belong

## UI Guide (what each element does)

### Concentric rings (center)
- Each ring represents a language class in the hierarchy.
- **Click a ring** (or its outside label) to open the **Detail modal** for that class.

### Compare Classes (left arrow)
- Opens a **full‑screen drawer** with a structured table comparing the classes by:
  - grammar type, production rules, machine model, memory, expressive power
  - closure properties, membership complexity, pumping lemma, limitations, applications

### Language Classifier (right arrow)
- Opens a **full‑screen drawer** with:
  - quick examples (chips)
  - a textarea for custom patterns/descriptions
  - a **Classify** button (classification happens only after clicking)
- After classifying, you can click **View Full Detail** to open the modal for the predicted class.

### Detail modal (full detail)
Every class is documented with the same high‑level sections (topic parity), including:
- Definition
- Machine & Grammar Model
- Visual Representations
- Expressive Power — Chomsky Hierarchy
- Property Profile
- Example Languages
- Key Properties
- Closure Properties
- Limitations
- Applications
- Theoretical Laws & Theorems
- Position in Hierarchy

## How it works (implementation)

### Content lives in one place
All educational content is defined in `script.js`:
- **Comparison table** content: `comparisonRows`
- **Classifier examples/results**: `languageData`
- **Modal content for each class**: `languageDetails`

### Classification flow
1. You enter text (or click a quick example).
2. Click **→ Classify**
3. The app normalizes the input and matches it against known examples.
4. If no direct match exists, it falls back to a simple heuristic classifier.

### Theme system
- The document uses `data-theme="light"` / `data-theme="dark"` on the `<html>` element.
- The toggle persists the selection in `localStorage`.

## Quick Start

This is a static site (no build step).

### Run locally (recommended)

From the project folder:

```bash
python -m http.server 8000
```

Open:
- `http://localhost:8000/`

### Run locally (direct file)
- Open `index.html` in your browser.

## Project structure

```text
chomsky-hierarchy-tool/
├── index.html     # Layout: header, rings, drawers, modal
├── style.css      # Themes + layout styling (light/dark, drawers, modal)
├── script.js      # Content + interactions (compare table, classifier, modals)
└── README.md
```

## Keyboard shortcuts
- **Esc**: closes the drawers and the detail modal

## Customization

### Update text/content
Edit the data objects in `script.js`:
- `comparisonRows` (Compare Classes drawer)
- `languageData` (Classifier quick examples + results)
- `languageDetails` (Detail modal content)

### Change colors / themes
Edit CSS variables in `style.css`:
- `:root { ... }` for light theme
- `[data-theme="dark"] { ... }` for dark theme

## Deploy (GitHub Pages)
1. Push this folder to a GitHub repository.
2. In GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`.
5. Save, then open the URL GitHub provides.

## License
Add a license if required by your course or repository policy (e.g., MIT).
