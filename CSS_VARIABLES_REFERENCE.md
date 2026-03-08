# CSS Variables Quick Reference

## Color Palette

| Variable | Value | Usage |
|----------|-------|-------|
| `--text` | #1A202C | Primary text color |
| `--muted` | #718096 | Secondary text, labels |
| `--bg` | #F3F4F6 | Main background |
| `--bg2` | #E8EDF2 | Secondary background |
| `--card` | #FFFFFF | Card backgrounds |
| `--border` | #E2E8F0 | Borders, dividers |
| `--chip` | #F0F4F8 | Pill/badge backgrounds |
| `--primary` | #7EB398 | Green accent, primary buttons |
| `--primary2` | #5A5C91 | Purple accent, secondary |
| `--safe` | #7EB398 | Green status indicator |
| `--warn` | #E2E8F0 | Light grey warning |
| `--danger` | #EF4444 | Red danger/error |
| `--hub` | #5A5C91 | Purple hub indicator |

## Shadow & Effects

| Variable | Value | Usage |
|----------|-------|-------|
| `--shadow` | 0 2px 8px rgba(0,0,0,0.1) | Card shadows |
| `--shadow-hover` | 0 8px 16px rgba(0,0,0,0.12) | Hover effects |
| `--focus` | rgba(126,179,152,0.18) | Focus outline glow |
| `--radius` | 18px | Card border radius |

## Status Colors in Application

### Shelter Status
- **Green** (#7EB398): Available - "Available" shelters with capacity
- **Yellow** (#F59E0B): Limited - Shelters near capacity
- **Red** (#EF4444): Closed/Full - Unavailable shelters

### Supply Hub Status
- **Purple** (#5A5C91): Hub - Supply hubs and distribution centers

## Button Combinations

### Primary Button
```css
.btn.primary {
  background: linear-gradient(135deg, #7EB398, #5A5C91);  /* Green → Purple */
  color: white;
}
```

### Danger Button
```css
.btn.danger {
  background: linear-gradient(135deg, #EF4444, #FB7185);  /* Red → Pink */
  color: white;
}
```

### Ghost Button
```css
.btn.ghost {
  background: white;
  border: 1px solid #E2E8F0;
  color: #1A202C;
}
```

## Form Elements
- Border: `var(--border)` (#E2E8F0)
- Focus Border: `rgba(126,179,152,0.55)` (Green with opacity)
- Background: #F8FAFC (Light grey-blue)
- Focus Background: `var(--card)` (White)

## Status Tags (`.statusTag`)

| Class | Background | Border | Text Color | Status |
|-------|-----------|--------|-----------|--------|
| `.tagG` | rgba(126,179,152,0.12) | rgba(126,179,152,0.25) | #1d5c3d | Available |
| `.tagY` | rgba(245,158,11,0.12) | rgba(245,158,11,0.25) | #7c2d12 | Limited |
| `.tagR` | rgba(239,68,68,0.12) | rgba(239,68,68,0.25) | #7f1d1d | Closed |
| `.tagB` | rgba(90,92,145,0.12) | rgba(90,92,145,0.25) | #1e3a8a | Hub |

## How to Use in HTML

### Text Colors
```html
<p class="text-primary">Primary text</p>
<p class="text-secondary muted">Muted text</p>
```

### Background Colors
```html
<div class="bg-green">Green background</div>
<div class="bg-purple">Purple background</div>
```

### Status Indicators
```html
<span class="statusTag tagG"><span class="dot g"></span>Available</span>
<span class="statusTag tagR"><span class="dot r"></span>Closed</span>
```

### Buttons
```html
<button class="btn primary">Primary Action</button>
<button class="btn danger">Danger Action</button>
<button class="btn ghost small">Cancel</button>
```

### Spacing
```html
<div class="gap-sm">8px gap</div>
<div class="gap-md">12px gap</div>
<div class="gap-lg">16px gap</div>
```

### Border Radius
```html
<div class="rounded-lg">12px border radius</div>
<div class="rounded-xl">16px border radius</div>
<div class="rounded-2xl">20px border radius</div>
```

## Shadow Usage
```html
<div class="shadow-card">Regular card shadow</div>
<div class="shadow-hover">Enhanced hover shadow</div>
```

## Typography Classes
```html
<p class="text-14">14px font size</p>
<p class="text-16">16px font size</p>
<p class="font-semibold">600 font weight</p>
<p class="font-extrabold">900 font weight</p>
```

## All CSS Variable Names (for reference in CSS)

```css
:root {
  /* Text & Colors */
  --text: #1A202C;
  --muted: #718096;
  
  /* Backgrounds */
  --bg: #F3F4F6;
  --bg2: #E8EDF2;
  --card: #FFFFFF;
  --chip: #F0F4F8;
  
  /* Borders & Effects */
  --border: #E2E8F0;
  --shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  --shadow-hover: 0 8px 16px rgba(0, 0, 0, 0.12);
  --focus: rgba(126, 179, 152, 0.18);
  
  /* Accents */
  --primary: #7EB398;    /* Green */
  --primary2: #5A5C91;   /* Purple */
  --safe: #7EB398;       /* Green */
  --warn: #E2E8F0;       /* Light Grey */
  --danger: #EF4444;     /* Red */
  --hub: #5A5C91;        /* Purple */
  
  /* Sizing */
  --radius: 18px;
}
```

## Implementation Checklist

- [x] CSS variables updated to Gig Share palette
- [x] All color hex values match design system
- [x] Button gradients configured (green→purple, red→pink)
- [x] Shadow system implemented (card, hover)
- [x] Status tags styled with semi-transparent colors
- [x] Form inputs styled with focus states
- [x] Utility classes added for common patterns
- [x] Responsive breakpoints maintained
- [x] All existing HTML IDs preserved
- [x] JavaScript logic unchanged
- [x] No breaking changes to existing functionality

---

**Ready to use**: Your HTML is now styled with the Gig Share design system. All colors, typography, and spacing follow the modern palette.
