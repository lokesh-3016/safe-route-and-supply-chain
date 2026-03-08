# Icon & Symbol Quick Reference

## Professional Unicode Icons (No Emojis)

Use these Unicode characters throughout your application for a professional, clean appearance.

---

## Navigation & Controls

| Symbol | Unicode | Usage |
|--------|---------|-------|
| ✓ | `&#10003;` | Success, approved, checkmark |
| ✕ | `&#10005;` | Close, cancel, delete |
| ☰ | `&#9776;` | Menu, hamburger icon |
| ⋯ | `&#8943;` | More options, ellipsis |
| ↑ | `&#8593;` | Up arrow, increase |
| ↓ | `&#8595;` | Down arrow, decrease |
| ← | `&#8592;` | Back, previous |
| → | `&#8594;` | Forward, next |
| ⟲ | `&#10162;` | Refresh, reload |

---

## Status & Indicators

| Symbol | Unicode | Usage |
|--------|---------|-------|
| ● | `&#9679;` | Active status (use with class) |
| ○ | `&#9675;` | Inactive status (outline) |
| ◉ | `&#9673;` | Filled circle (attention needed) |
| ◇ | `&#9671;` | Diamond (neutral indicator) |
| ◆ | `&#9830;` | Filled diamond (important) |
| ■ | `&#9632;` | Square (alternative indicator) |
| ▪ | `&#9642;` | Small square (compact) |

---

## Alerts & Warnings

| Symbol | Unicode | Usage |
|--------|---------|-------|
| ⚠ | `&#9888;` | Warning, caution |
| ⚡ | `&#9889;` | Critical alert, urgent |
| ℹ | `&#8505;` | Information notice |
| ✦ | `&#10726;` | Important, priority |
| ★ | `&#9733;` | Star, featured, important |
| ✧ | `&#10247;` | Sparkle, highlight |

---

## Document & File Operations

| Symbol | Unicode | Usage |
|--------|---------|-------|
| ✎ | `&#9998;` | Edit, pencil, write |
| ✉ | `&#9993;` | Message, envelope |
| ✍ | `&#9997;` | Writing, document edit |
| ⊙ | `&#8857;` | Document, page |
| ≡ | `&#8801;` | List, menu, document list |
| § | `&#167;` | Section, details |
| ¶ | `&#182;` | Paragraph, text block |

---

## Analytics & Data

| Symbol | Unicode | Usage |
|--------|---------|-------|
| ▦ | `&#9638;` | Grid, analytics, dashboard |
| ◐ | `&#9680;` | Pie chart, percentage |
| ◆ | `&#9830;` | Data point, metric |
| ▲ | `&#9650;` | Up trend, increase |
| ▼ | `&#9660;` | Down trend, decrease |
| ═ | `&#9553;` | Line chart, separator |

---

## System & Settings

| Symbol | Unicode | Usage |
|--------|---------|-------|
| ⚙ | `&#9881;` | Settings, configuration |
| ⚒ | `&#9874;` | Tools, maintenance |
| ⚙ | `&#9881;` | Gear, system |
| ◐ | `&#9680;` | Loading, spinner alternative |
| ⟳ | `&#10163;` | Rotate, refresh cycle |

---

## Practical HTML Examples

### Status Badge with Icon
```html
<span class="statusTag tagG">
  <span class="dot g"></span> ✓ Active
</span>

<span class="statusTag tagY">
  <span class="dot y"></span> ⚠ Pending
</span>

<span class="statusTag tagR">
  <span class="dot r"></span> ⚡ Critical
</span>
```

### Info Boxes
```html
<div class="infoBox">
  <div class="infoBox-title">ℹ Information</div>
  <div class="infoBox-text">System message here</div>
</div>

<div class="infoBox warning">
  <div class="infoBox-title">⚠ Warning Alert</div>
  <div class="infoBox-text">Please take note of this</div>
</div>

<div class="infoBox danger">
  <div class="infoBox-title">⚡ Critical</div>
  <div class="infoBox-text">Immediate action required</div>
</div>

<div class="infoBox success">
  <div class="infoBox-title">✓ Success</div>
  <div class="infoBox-text">Operation completed</div>
</div>
```

### Buttons with Icons
```html
<!-- Action buttons -->
<button class="btn primary">✓ Approve</button>
<button class="btn danger">✕ Reject</button>
<button class="btn secondary">✎ Edit</button>
<button class="btn ghost">⋯ More</button>

<!-- Settings button -->
<button class="btn primary icon-only" title="Settings">⚙</button>

<!-- Navigation buttons -->
<button class="btn ghost">← Back</button>
<button class="btn ghost">Next →</button>
```

### Card Headers with Icons
```html
<div class="card">
  <div class="card-header">
    <div>
      <h3 class="card-title">✦ Critical Supplies</h3>
      <p class="card-subtitle">Items requiring attention</p>
    </div>
    <div class="card-actions">
      <div class="card-icon">▦</div>
    </div>
  </div>
  <div class="item">
    <span class="dot r"></span> Medical Equipment - Status: Low Stock
  </div>
</div>
```

### List Items with Icons
```html
<div class="item">
  <div class="itemHead">
    <div>
      <div class="item-title">✓ Inventory Approved</div>
      <div class="item-subtitle">Batch ID: INV-2026-001</div>
    </div>
    <span class="statusTag tagG">Active</span>
  </div>
</div>

<div class="item">
  <div class="itemHead">
    <div>
      <div class="item-title">⚠ Pending Review</div>
      <div class="item-subtitle">Batch ID: INV-2026-002</div>
    </div>
    <span class="statusTag tagY">Pending</span>
  </div>
</div>
```

### Tables/Lists with Status
```html
<div class="list">
  <div class="item">
    <span class="dot g"></span> Supply: Medical Kits - ✓ In Stock
  </div>
  <div class="item">
    <span class="dot y"></span> Supply: Blankets - ⚠ Low Stock
  </div>
  <div class="item">
    <span class="dot r"></span> Supply: Generators - ⚡ Critical
  </div>
</div>
```

---

## Inline Icon Usage

Insert icons directly into text:

```html
<!-- In headings -->
<h3>✓ Verified Suppliers</h3>

<!-- In labels -->
<label>✎ Edit Organization Name</label>

<!-- In navigation -->
<a href="#admin">⚙ Administration Panel</a>

<!-- In status -->
<p>Status: <span class="text-success">✓ Active</span></p>

<!-- In badges -->
<span class="pill">★ Premium User</span>
```

---

## CSS Styling Icons

Icons can be styled using color utilities:

```html
<!-- Colored icons -->
<span class="text-primary">✦ Important</span>
<span class="text-success">✓ Approved</span>
<span class="text-warning">⚠ Warning</span>
<span class="text-danger">⚡ Critical</span>

<!-- Icon with background -->
<span class="bg-primary text-white p-sm rounded">✓</span>
<span class="bg-success text-white p-sm rounded">✔</span>
```

---

## Government-Friendly Alternatives to Emojis

| Concept | Instead Of | Use |
|---------|-----------|-----|
| Success | ✅ | ✓ or ✔ |
| Error | ❌ | ✕ |
| Warning | ⚠️ | ⚠ |
| Info | ℹ️ | ℹ |
| User | 👤 | ⊙ or ◉ |
| Settings | ⚙️ | ⚙ |
| Search | 🔍 | ⊚ |
| Menu | ☰ | ☰ (same) |
| Star | ⭐ | ★ |
| Check | ✅ | ✓ |

---

## Pro Tips

1. **Consistency**: Use the same icon for the same action throughout the app
2. **Spacing**: Add `margin: 0 4px;` around inline icons for better readability
3. **Sizing**: Icons inherit parent text size - use `.text-lg` class for larger icons
4. **Accessibility**: Pair icons with text labels (not icon-only except for obvious cases like close button)
5. **Color**: Use CSS color utilities (`.text-primary`, `.text-danger`, etc.) to color icons
6. **Professional**: In government websites, symbols are more professional than emojis

---

## Testing on Your Application

Copy this into your HTML to test icons display correctly:

```html
<div class="card">
  <div class="card-header">
    <h3 class="card-title">✦ Icon Test Suite</h3>
  </div>
  
  <div class="mt-md">
    <h4>Status Icons</h4>
    <span class="statusTag tagG">✓ Success</span>
    <span class="statusTag tagY">⚠ Warning</span>
    <span class="statusTag tagR">⚡ Critical</span>
  </div>
  
  <div class="mt-md">
    <h4>Buttons</h4>
    <button class="btn primary">✓ Approve</button>
    <button class="btn danger">✕ Delete</button>
  </div>
  
  <div class="mt-md">
    <h4>Navigation</h4>
    <p>← Back | Next → | ⟲ Refresh</p>
  </div>
</div>
```

---

**Reference Version**: 1.0  
**Updated**: February 27, 2026  
**Standard**: Government-Website Professional Design  
**Accessibility**: High contrast, text-paired icons, semantic HTML
