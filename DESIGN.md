# Design System: High-End Minimalist Task Management

## 1. Overview & Creative North Star: "The Silent Orchestrator"
This design system is built on the philosophy of **"The Silent Orchestrator."** In a world of digital noise, a task manager should not demand attention; it should provide a serene, editorial landscape where the user’s intent is the only focus. 

We are moving away from the "generic SaaS" look. There are no harsh grids here. Instead, we use **intentional asymmetry** and **tonal depth** to guide the eye. By leveraging high-contrast typography scales (Manrope for structure, Inter for utility) and a "Slate-950" foundation, we create an interface that feels less like a tool and more like a premium workspace. The experience is defined by breathing room, sophisticated layering, and the absence of structural clutter.

---

## 2. Colors: Tonal Depth & The "No-Line" Rule
The palette is rooted in a deep, atmospheric slate. We do not use borders to define space; we use light.

### The "No-Line" Rule
**Strict Mandate:** Designers are prohibited from using 1px solid borders for sectioning. Boundaries must be defined solely through background color shifts. A `surface-container-low` task card sitting on a `surface` background provides all the definition needed.

### Surface Hierarchy & Nesting
Treat the UI as stacked sheets of obsidian glass. 
- **Base Layer:** `surface` (#0c1324) for the main application background.
- **Secondary Sections:** Use `surface-container-low` to define sidebars or navigation areas.
- **Actionable Elements:** Use `surface-container-high` or `highest` for cards or modals to "lift" them toward the user.

### Glass & Texture
- **Glassmorphism:** Floating elements (like a task-creation FAB or a quick-view modal) must use `surface-bright` at 60% opacity with a `20px` backdrop blur.
- **Signature Gradients:** For primary CTAs (e.g., "Yeni Görev"), use a linear gradient from `primary` (#bdc2ff) to `primary_container` (#7c87f3) at a 135° angle. This adds "soul" to the minimalist frame.

### Status Palette (Priority)
- **Düşük (Low):** Emerald (`#10b981`) - used sparingly in labels.
- **Orta (Medium):** Amber (`#f59e0b`) - used for subtle urgency.
- **Yüksek (High):** Rose (`#f43f5e`) - used for immediate attention.

---

## 3. Typography: Editorial Authority
We utilize a dual-font strategy to balance character with legibility.

- **Display & Headlines (Manrope):** This is our "Editorial" voice. Used for headers like "Bugün" (Today) or "Projeler." The generous x-height and geometric curves of Manrope convey modern authority.
- **Body & Labels (Inter):** This is our "Functional" voice. Inter is used for task descriptions, metadata, and settings to ensure maximum readability at small sizes.

**Hierarchy Tip:** Use `display-md` for empty state titles and `headline-sm` for list category headers. Always maintain a minimum of `24px` bottom margin after a headline to respect the "breathing room" principle.

---

## 4. Elevation & Depth: The Layering Principle
We reject traditional drop shadows. We create depth through **Tonal Layering.**

- **The Layering Principle:** To lift a task card, do not add a shadow. Instead, place a `surface-container-highest` card on top of a `surface-container-low` background. The shift in value creates a natural, soft lift.
- **Ambient Shadows:** If a floating element (like a context menu) requires a shadow, use a large blur (32px) at 8% opacity. The shadow color must be a tinted version of the surface, never pure black.
- **The "Ghost Border" Fallback:** For accessibility in task inputs, use a "Ghost Border": `outline-variant` at 15% opacity. It should be felt, not seen.

---

## 5. Components: Precision & Purpose

### Buttons (Butonlar)
- **Primary:** Gradient fill (`primary` to `primary_container`), `lg` (1rem) rounded corners. Text is `on_primary`.
- **Secondary:** `surface-container-highest` fill with no border. Soft and integrated.
- **Tertiary:** Ghost style. No background, `primary` text color.

### Task Cards (Görev Kartları)
- **Rule:** Forbid the use of divider lines between tasks. 
- **Implementation:** Use `8px` of vertical white space and a subtle background shift on hover (`surface-bright` at 5% opacity).
- **Layout:** Asymmetric. The task title (`title-md`) sits top-left, while the priority chip and due date sit bottom-right to create a dynamic visual flow.

### Priority Chips (Öncelik Etiketleri)
Small, pill-shaped (`full` roundedness) using `label-sm`. Use a 10% opacity background of the status color with 100% opacity text for a "soft glow" effect.

### Input Fields (Giriş Alanları)
- **Minimalist Focus:** On focus, the field should not gain a heavy border. Instead, the background should transition from `surface-container-low` to `surface-container-highest` with a subtle `primary` glow.

### Checkboxes (Onay Kutuları)
Custom-designed. Unchecked is a `0.125rem` thick ring of `outline`. Checked state is a solid `primary` circle with a `surface` checkmark. The animation must be a soft "pop" (300ms elastic).

---

## 6. Do's and Don'ts

### Do
- **Do** use Turkish terminology naturally (e.g., "Tamamlandı" instead of "Done").
- **Do** use `xl` (1.5rem) rounded corners for large containers to soften the "tech" feel.
- **Do** prioritize "Negative Space." If a layout feels crowded, remove a background color rather than adding a line.

### Don't
- **Don't** use pure black (#000000). Always use the `surface` tokens to maintain the deep slate depth.
- **Don't** use 1px dividers to separate list items. Use spacing.
- **Don't** use high-contrast white text for body copy. Use `on_surface_variant` to reduce eye strain in the dark theme.
- **Don't** use standard "system" icons. Use high-quality, thin-stroke (1.5pt) custom iconography that matches the Manrope geometry.