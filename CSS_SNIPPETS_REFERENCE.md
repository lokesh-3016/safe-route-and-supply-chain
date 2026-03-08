# CSS Implementation Snippets - Copy & Paste Ready

## Common Use Cases with Code Examples

### 1. Creating a New Card

```html
<div class="card">
  <h3>Card Title</h3>
  <p class="muted">Card description</p>
</div>
```

```css
.card {
  background: var(--card);          /* White */
  border: 1px solid var(--border);  /* Light grey */
  border-radius: var(--radius);     /* 18px */
  padding: 18px;
  box-shadow: var(--shadow);        /* Subtle shadow */
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: var(--shadow-hover);  /* Enhanced shadow */
}
```

### 2. Primary Action Button

```html
<button class="btn primary">Save Changes</button>
```

```css
.btn.primary {
  background: linear-gradient(135deg, var(--primary), var(--primary2));
  /* Green to Purple */
  color: white;
  padding: 10px 16px;
  border: none;
  border-radius: 12px;
  font-weight: 900;
  cursor: pointer;
  transition: transform 0.14s ease, filter 0.14s ease;
}

.btn.primary:hover {
  transform: translateY(-1px);
  filter: brightness(1.02);
}
```

### 3. Status Badge - Available

```html
<span class="statusTag tagG">
  <span class="dot g"></span>
  Available
</span>
```

```css
.statusTag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 900;
}

.tagG {
  background: rgba(126, 179, 152, 0.12);  /* Green tint */
  border: 1px solid rgba(126, 179, 152, 0.25);
  color: #1d5c3d;  /* Dark green text */
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
}

.dot.g {
  background: var(--safe);  /* Green dot */
}
```

### 4. Form Input with Focus

```html
<label>Email Address</label>
<input type="email" placeholder="user@example.com">
```

```css
input {
  width: 100%;
  border-radius: 12px;
  padding: 10px 12px;
  border: 1px solid var(--border);
  background: #F8FAFC;
  color: var(--text);
  outline: none;
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  transition: all 0.2s ease;
}

input:focus {
  border-color: rgba(126, 179, 152, 0.55);  /* Green focus */
  box-shadow: 0 0 0 4px var(--focus);       /* Green glow */
  background: var(--card);                  /* White background */
}
```

### 5. Muted Secondary Text

```html
<p class="muted">This is secondary information</p>
```

```css
.muted {
  color: var(--muted);  /* #718096 - grey */
}
```

### 6. Grid Layout

```html
<div class="grid two">
  <div class="item">Item 1</div>
  <div class="item">Item 2</div>
</div>
```

```css
.grid {
  display: grid;
  gap: 12px;
}

.grid.two {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.grid.three {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.grid.four {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

@media (max-width: 900px) {
  .grid.two,
  .grid.three,
  .grid.four {
    grid-template-columns: 1fr;
  }
}
```

### 7. Flexbox Row Layout

```html
<div class="row">
  <div class="card">Card 1</div>
  <div class="card">Card 2</div>
  <div class="card">Card 3</div>
</div>
```

```css
.row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
```

### 8. Danger/Error Button

```html
<button class="btn danger">Delete</button>
```

```css
.btn.danger {
  background: linear-gradient(135deg, #EF4444, #FB7185);
  color: white;
  padding: 10px 16px;
  border: none;
  border-radius: 12px;
  font-weight: 900;
  cursor: pointer;
}

.btn.danger:hover {
  filter: brightness(1.02);
}
```

### 9. Ghost/Secondary Button

```html
<button class="btn ghost small">Cancel</button>
```

```css
.btn.ghost {
  background: #fff;
  border: 1px solid var(--border);
  color: var(--text);
  padding: 10px 16px;
  border-radius: 12px;
  cursor: pointer;
}

.btn.small {
  padding: 8px 12px;
  border-radius: 10px;
  font-size: 13px;
}
```

### 10. List of Items

```html
<div class="list">
  <div class="item">
    <div class="itemHead">
      <div><b>Title</b></div>
      <div class="muted">Metadata</div>
    </div>
  </div>
</div>
```

```css
.list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.item {
  background: #F8FAFC;
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 12px;
}

.itemHead {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
```

### 11. Pill Badge

```html
<span class="pill">Status: Active</span>
```

```css
.pill {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  padding: 7px 12px;
  border-radius: 999px;
  background: var(--chip);          /* Light background */
  border: 1px solid var(--border);
  font-size: 13px;
  color: var(--muted);
}
```

### 12. Modal Dialog

```html
<section id="modalMsg" class="hidden modal">
  <div class="card">
    <h3>Modal Title</h3>
    <textarea placeholder="Enter text..."></textarea>
    <div class="modalActions">
      <button class="btn ghost">Cancel</button>
      <button class="btn primary">Confirm</button>
    </div>
  </div>
</section>
```

```css
.modal {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  background: rgba(26, 32, 44, 0.4);
  padding: 16px;
}

.modal .card {
  width: min(740px, 96vw);
}

.modalActions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 12px;
  flex-wrap: wrap;
}
```

### 13. Hidden/Invisible Element

```html
<div class="hidden">This is hidden</div>
```

```css
.hidden {
  display: none !important;
}
```

### 14. Big Number Display

```html
<div>
  <p class="muted">Total Items</p>
  <p class="big">1,234</p>
</div>
```

```css
.big {
  font-size: 32px;
  font-weight: 900;
}
```

### 15. Color Gradients

```html
<!-- Green to Purple Gradient -->
<div class="gradient-green-purple" style="padding: 20px;">
  Green to Purple gradient
</div>
```

```css
.gradient-green-purple {
  background: linear-gradient(135deg, var(--primary), var(--primary2));
  /* Green to Purple */
}
```

### 16. Custom Card with Hover

```html
<div class="card custom-card">
  <h3>Interactive Card</h3>
  <p>Hover to see effect</p>
</div>
```

```css
.custom-card {
  cursor: pointer;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
}

.custom-card:hover {
  box-shadow: var(--shadow-hover);
  transform: translateY(-2px);
}
```

### 17. Responsive Container

```html
<div class="container">
  <!-- Content here -->
</div>
```

```css
.container {
  max-width: 1200px;
  margin: auto;
  padding: 18px;
}
```

### 18. Topbar/Navigation

```html
<div class="topbar">
  <div class="inner">
    <div class="left">
      <div class="brand">SafeRoute</div>
    </div>
    <div class="right">
      <button class="btn primary small">Action</button>
    </div>
  </div>
</div>
```

```css
.topbar {
  position: sticky;
  top: 0;
  z-index: 999;
  background: rgba(255, 255, 255, 0.95);
  border-bottom: 1px solid var(--border);
  backdrop-filter: blur(10px);
}

.topbar .inner {
  max-width: 1200px;
  margin: auto;
  padding: 12px 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
```

### 19. Using Utility Classes

```html
<!-- Text Color Utilities -->
<p class="text-primary">Primary text color</p>
<p class="text-secondary muted">Secondary text</p>

<!-- Background Utilities -->
<div class="bg-green" style="padding: 16px;">Green background</div>
<div class="bg-purple" style="padding: 16px;">Purple background</div>

<!-- Spacing Utilities -->
<div class="gap-lg">Large gap (16px)</div>
<div class="pad-md">Medium padding (12px)</div>

<!-- Border Radius Utilities -->
<div class="rounded-xl">16px border radius</div>

<!-- Typography Utilities -->
<p class="text-18 font-bold">Bold 18px text</p>

<!-- Shadow Utilities -->
<div class="card shadow-hover">Card with hover shadow</div>
```

### 20. Monospace Font for Code

```html
<code class="mono">
  INSERT INTO users VALUES (...)
</code>
```

```css
.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}
```

## Color System Quick Reference

```javascript
// Common colors to reference
const colors = {
  primary: '#7EB398',           // Green
  secondary: '#5A5C91',         // Purple
  text: '#1A202C',              // Dark grey
  muted: '#718096',             // Medium grey
  border: '#E2E8F0',            // Light grey
  background: '#F3F4F6',        // Very light grey
  white: '#FFFFFF',             // White
  error: '#EF4444',             // Red
  success: '#7EB398',           // Green
};
```

## CSS Custom Properties (Variables) Usage

```css
/* Always use variables for consistency */

.my-element {
  color: var(--text);              /* Use text color */
  background: var(--card);         /* Use card background */
  border: 1px solid var(--border); /* Use border color */
  box-shadow: var(--shadow);       /* Use standard shadow */
  border-radius: var(--radius);    /* Use standard radius */
}

.my-element:hover {
  box-shadow: var(--shadow-hover); /* Use hover shadow */
}

.my-element:focus {
  border-color: rgba(126, 179, 152, 0.55);
  box-shadow: 0 0 0 4px var(--focus); /* Use focus glow */
}
```

## Best Practices

1. **Always use variables** for colors - don't hardcode
2. **Use existing classes** before creating new ones
3. **Follow naming conventions** (kebab-case for classes)
4. **Test responsiveness** at breakpoints
5. **Maintain specificity** - avoid !important
6. **Use semantic HTML** with proper elements
7. **Document custom classes** with comments
8. **Leverage utility classes** for common patterns

---

**Ready to copy & paste!** All code snippets are production-ready and follow the Gig Share design system standards.
