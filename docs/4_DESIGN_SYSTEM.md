# EditorialLens — Design System & UI Specifications (DESIGN_SYSTEM)

**Version:** 1.0.0  
**Status:** Approved for Blueprint  

---

## 1. Design Philosophy
EditorialLens adopts a **Mobile-First Editorial Aesthetic** inspired by elite long-form reading platforms like Substack, Medium, and The Economist. Key pillars:
1. **Typography First:** Generous line heights, optimized measure (max-width for text containers), and crisp editorial serif/sans pairings.
2. **Zero Clutter:** Distraction-free reading environment with minimal chrome.
3. **Calm Color Palette:** Warm parchment tones, deep charcoal text, and soothing accent colors designed for extended reading sessions without eye strain.
4. **Fluid Gestures:** Native feel on mobile devices via smooth bottom sheet drawers, instant tab switching, and haptic-like visual feedback.

---

## 2. Color Tokens & Theme Modes

EditorialLens supports 3 distinct user-selectable themes persisted in `localStorage`:

| Token | Light Mode | Dark Mode | Sepia Mode | Purpose |
|---|---|---|---|---|
| **Background (`bg-primary`)** | `#F9F9FB` (Off-white) | `#121212` (True Dark) | `#F4ECD8` (Warm Parchment) | Canvas background |
| **Surface (`bg-surface`)** | `#FFFFFF` (Pure White) | `#1E1E1E` (Elevated Dark) | `#FAF3E0` (Card Parchment) | Cards, modals, drawers |
| **Text Primary (`text-main`)** | `#111827` (Gray 900) | `#F3F4F6` (Gray 100) | `#2C221E` (Dark Espresso) | Headlines & body copy |
| **Text Muted (`text-muted`)** | `#4B5563` (Gray 600) | `#9CA3AF` (Gray 400) | `#6B5B52` (Muted Brown) | Subtitles, metadata |
| **Accent / Brand** | `#1D4ED8` (Blue 700) | `#3B82F6` (Blue 500) | `#9A3412` (Amber/Rust) | Primary buttons & highlights |
| **Highlight / Dotted** | `#FEF3C7` (Amber 100) | `#374151` (Gray 700) | `#EAD8B1` (Warm Gold) | Vocabulary word highlight |
| **Border (`border-color`)** | `#E5E7EB` (Gray 200) | `#2D2D2D` (Gray 800) | `#E6D5BC` (Parchment Border) | Dividers & card outlines |

---

## 3. Typography Scale & Font Families

- **Sans-Serif (UI & Metadata):** Inter, system-ui, -apple-system, sans-serif.
- **Serif (Editorial Reader Body):** Merriweather, Georgia, Cambria, serif.

| Scale Token | Font Size (Mobile) | Font Size (Desktop) | Line Height | Usage |
|---|---|---|---|---|
| `text-xs` | 12px / 16px | 12px / 16px | 1.4 | Badges, timestamps, captions |
| `text-sm` | 14px / 20px | 14px / 20px | 1.5 | Metadata, quiz options, hints |
| `text-base` | 16px / 24px | 16px / 24px | 1.6 | Plain English explanations |
| `text-lg` | 18px / 28px | 20px / 30px | 1.65 | Original article body paragraphs |
| `text-xl` | 20px / 28px | 24px / 32px | 1.4 | Section headers, card titles |
| `text-2xl` | 24px / 32px | 30px / 38px | 1.25 | Article title in reader view |
| `text-3xl` | 30px / 36px | 36px / 44px | 1.2 | Home banner headline |

### Font Scaling Controls (`A-` / `A+`)
Users can toggle font size modifier:
- `compact`: `-2px` on body paragraphs
- `normal`: Default scale (`text-lg`)
- `large`: `+2px` (`text-xl`)
- `extra-large`: `+4px` (`text-2xl`)

---

## 4. Mobile Bottom Sheet Drawer Specs (Vocabulary Popover)

When a user taps a highlighted vocabulary token on mobile:
1. **Backdrop:** Semi-transparent black overlay (`bg-black/40`, backdrop-blur-xs) covering viewport withfade-in transition (`duration-200`).
2. **Sheet Container:** Slide-up panel anchored to bottom, pinned to max-width on tablets.
   - Rounded top corners (`rounded-t-2xl`).
   - Padding: `p-6`.
   - Drag handle: Centered top pill (`w-12 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full my-2`).
3. **Gesture Interaction:** Supports vertical swipe down to dismiss (>100px drag threshold) and backdrop tap to close.
4. **Content Hierarchy:**
   - Header: Word (Bold Serif, 22px), Part of Speech badge, Phonetic pronunciation.
   - Section 1: *In this Context* (Highlighted callout box with warm accent border).
   - Section 2: *General Definition & Standard Meaning*.
   - Section 3: Synonyms & Antonyms pills.
   - Footer: Button ("View in Global Dictionary").
