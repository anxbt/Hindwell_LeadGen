# Radix UI Windows Scrollbar Layout Shift & "White Bar" Bug

## Background
In modern React applications leveraging Radix UI (which underpins Shadcn UI components like `Select`, `Dialog`, `DropdownMenu`, etc.), users frequently report two interconnected visual bugs when these components are opened, especially on Windows and Linux machines:
1. **Layout Shifting:** The entire page content "jumps" or "jitters" horizontally.
2. **The "White Bar":** A solid block of white/grey color appears on the right edge of the screen, cutting through dark sections like navbars or footers.

## Why This Happens Under the Hood
This issue is caused by a dependency Radix UI uses called `react-remove-scroll`.

When a dropdown or modal opens, standard web accessibility dictates that the background page should not be scrollable (to trap focus and prevent users from accidentally losing their place on the page). 

To achieve this, `react-remove-scroll` does the following:
1. It injects a dynamic `<style>` block into the DOM.
2. It adds a `data-scroll-locked` attribute to the `<body>` (or `<html>`).
3. It sets `overflow: hidden !important` on the body, which removes the native browser scrollbar.
4. Because removing the scrollbar on Windows frees up ~17px of horizontal viewport space (which forces the page content to aggressively reflow/expand rightwards), the script attempts to compensate by simultaneously applying `padding-right: 17px !important` (or margin-right).

### Why the "White Bar" Specifically Hits Windows?
- **macOS:** Scrollbars are floating and translucent by default; they don't take up layout width. Removing them causes no reflow.
- **Windows / Linux:** Scrollbars are physical, opaque elements occupying layout width. When Radix hides the scrollbar and applies the `padding-right: 17px`, it effectively creates a 17px dead zone at the right edge of the `<body>`.
- If your `<body>` background is white, but you have dark full-width elements (like a dark footer), that 17px padded zone exposes the white `<body>` background underneath. To the user, this looks like an ugly "white bar" cleanly slicing through the dark footer.

---

## Why Common Fixes Fail

During debugging, we encountered the failure of standard "modern" CSS fixes. Here is why they failed:

### Failed Fix 1: `scrollbar-gutter: stable`
Using `html { scrollbar-gutter: stable; }` is frequently recommended online. It tells the browser to *always* reserve space for the scrollbar. 
* **The failure:** When Radix locked the scroll, it still injected its manual 17px padding. This resulted in `[Scrollbar Space] + [17px Padding]`, essentially doubling the problem. Furthermore, on Windows, forcing a scrollbar gutter without active overflow often results in the browser rendering a disabled, solid grey/white scrollbar track.

### Failed Fix 2: Forcing `overflow-y: scroll`
We attempted to force the scrollbar to stay visible by setting `overflow-y: scroll !important` on the `[data-scroll-locked]` elements.
* **The failure:** On Windows, if a container is explicitly told to render a scrollbar (`scroll`) but no longer has overflowing content (because Radix trapped it), it renders an *empty, disabled scrollbar track*. This empty track is a thick, impenetrable grey/white bar perfectly matching the visual bug we were trying to eliminate.

### Failed Fix 3: Standard CSS Specificity
We initially tried a standard CSS override: 
```css
body[data-scroll-locked] { padding-right: 0 !important; }
```
* **The failure:** `react-remove-scroll` injects its styles directly into `<head>` dynamically at runtime, using `!important`. Due to CSS source order rules, their injected styles load *after* external CSS stylesheets, meaning their injected `!important` overwrote our stylesheet `!important`.

---

## The Definitive Solution

To permanently resolve this, we must completely disable the visual consequences of Radix's scroll lock by enforcing a CSS rule with **higher specificity** than the library's injected code.

By targeting `html body[data-scroll-locked]` and `html[data-scroll-locked]`, we achieve a higher specificity weight than the library's basic `body` selector. This ensures our `!important` declarations consistently win the specificity war.

### The Correct CSS to Add:
```css
/* 
 * Definitive fix for Windows scrollbar/layout shift:
 * By default, Radix removes the scrollbar and adds padding, which exposed
 * the white body background next to the dark footer. We force the native 
 * scrollbar to stay exactly as-is so no shifting or padding is needed.
 */
html body[data-scroll-locked],
html[data-scroll-locked] {
  overflow: visible !important;
  padding-right: 0 !important;
  margin-right: 0 !important;
}
```

### Result:
- `padding-right: 0` stops the library from shrinking the content layout.
- `margin-right: 0` removes alternative margin compensation.
- `overflow: visible` prevents the library from hiding the scrollbar.
- The user's system scrollbar remains visible and untouched, layout width does not change by a single pixel, and the white bar glitch is permanently eliminated.
