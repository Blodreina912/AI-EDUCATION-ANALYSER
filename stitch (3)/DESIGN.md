# Design System Document: Academic Precision & Data Fluidity

## 1. Overview & Creative North Star: "The Digital Scholar"
The "Digital Scholar" is the Creative North Star for this design system. We are moving away from the cluttered, "spreadsheet-heavy" legacy of education software toward a high-end, editorial experience. This system balances the trustworthiness of a traditional university press with the cutting-edge agility of a modern data lab.

To break the "template" look, we employ **Intentional Asymmetry** and **Tonal Depth**. Instead of centering everything, we use the spacing scale to create wide, breathable margins that allow data visualizations to "float." We replace rigid 1px borders with subtle shifts in surface color, creating a layout that feels organic and meticulously curated rather than boxed in.

---

## 2. Colors: Tonal Architecture
Our palette is anchored by the deep, authoritative `primary` (#003d9b) and its more vibrant relative, the `primary_container` (#0052cc). This creates a sense of academic rigor while maintaining modern energy.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to section off content. Boundaries must be defined solely through background color shifts. For example, a `surface_container_low` sidebar should sit against a `surface` background. This creates a more sophisticated, "seamless" look.

### Surface Hierarchy & Nesting
Treat the UI as a series of layered papers.
- **Base Layer:** `surface` (#f8f9fa)
- **Primary Containers:** `surface_container_lowest` (#ffffff) for high-focus cards.
- **Secondary Containers:** `surface_container` (#edeeef) for grouping related filters or modules.
- **Interactive Layers:** Use `primary_container` for active states or primary calls to action.

### The "Glass & Gradient" Rule
To add visual "soul," use subtle gradients. For hero dashboard metrics or main CTAs, transition from `primary` to `primary_container`. For floating simulation sliders or overlay filters, use **Glassmorphism**: apply a semi-transparent `surface_container_lowest` color with a `backdrop-blur` of 12px-16px.

---

## 3. Typography: Editorial Authority
We utilize **Inter** as our single source of truth. Its neutral, high-readability nature ensures that complex data remains the hero.

*   **Display (lg/md/sm):** Reserved for large-scale data points or welcome headlines. Use `display-md` for "Total Student Growth" numbers to give them an authoritative presence.
*   **Headline (lg/md/sm):** Used for dashboard section titles. These should be set with generous top spacing (`spacing-12`) to allow the layout to breathe.
*   **Body (lg/md):** The workhorse for descriptive analytics. `body-md` is the default for readability.
*   **Label (md/sm):** Critical for data viz legends and slider labels. Always use `on_surface_variant` (#434654) to ensure a clear visual hierarchy against primary titles.

---

## 4. Elevation & Depth: Tonal Layering
We convey hierarchy through **Tonal Layering** rather than structural lines.

*   **The Layering Principle:** Depth is achieved by "stacking." Place a `surface_container_lowest` card on top of a `surface_container_low` section. This creates a natural "lift" that feels tactile and high-end.
*   **Ambient Shadows:** For floating elements (like a multi-select dropdown), use an extra-diffused shadow: `0 4px 24px -2px`. The shadow color must be a 6% opacity tint of `on_surface` rather than pure black, mimicking natural light.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility, use the `outline_variant` token at **20% opacity**. Never use 100% opaque, high-contrast borders.

---

## 5. Components

### Cards & Lists
*   **Forbid the Divider:** Do not use line dividers between list items. Use vertical white space (`spacing-4`) or subtle background shifts.
*   **Radius:** All cards must use the `md` (0.75rem / 12px) roundedness to maintain the "Modern Academic" look.

### Buttons
*   **Primary:** Fill with `primary_container`, text in `on_primary`. Use a subtle `4px` shadow on hover.
*   **Secondary:** No background. Use a `Ghost Border` and `primary` text.
*   **Tertiary:** Text-only, using `primary`. Reserved for "Cancel" or "Go Back" actions.

### Sliders (Simulations)
*   **Track:** Use `surface_container_highest`.
*   **Fill:** Use a gradient from `primary` to `primary_container`.
*   **Handle:** A clean `surface_container_lowest` circle with a subtle `2px` elevation shadow.

### Multi-Select Filters
*   **Inactive:** `surface_container_high` background.
*   **Active:** `primary_fixed` background with `on_primary_fixed` text.
*   **Shape:** Use `full` (9999px) roundedness for chips to distinguish them from square-ish data cards.

### Input Fields
*   **State:** Use `surface_container_lowest` with a 1px `Ghost Border`. On focus, the border transitions to 2px `primary` with no "glow," just a sharp, clean stroke.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace Negative Space:** If a dashboard feels "empty," don't fill it with lines; adjust the `spacing-16` gutters to let the data sit with more confidence.
*   **Use Tonal Shifts:** Define the sidebar from the main content area by changing the background color from `surface` to `surface_container_low`.
*   **Prioritize Typography:** Use the `headline-sm` for card titles to ensure the user's eye follows a clear narrative flow.

### Don’t:
*   **Don't use 100% Black Shadows:** It kills the "clean" aesthetic. Always tint your shadows with the `on_surface` color.
*   **Don't use Borders for Hierarchy:** Borders create visual noise. Use background color nesting first.
*   **Don't Over-round:** Stick to the `12px (md)` standard for cards. Using `24px (xl)` makes the interface look like a toy; using `0px (none)` makes it feel dated and brutalist.