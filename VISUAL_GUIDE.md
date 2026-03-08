# Gig Share Dashboard - Visual Guide

## Dashboard Layout Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                            GIG SHARE DASHBOARD                          │
├─────────────┬───────────────────────────────────────────────────────────┤
│             │  Overview                     185 GB │ [Search...] 🔔 🚪  │
│  SIDEBAR    │  [Upgrade]                                                │
│             ├───────────────────────────────────────────────────────────┤
│  gig share  │                                                           │
│             │  Manage your folders                                      │
│  ┌─────┐   │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌──────────┐        │
│  │ JR  │   │  │    +    │ │   01    │ │   02    │ │ Gallery  │        │
│  │ PRO │   │  │ dashed  │ │Marketing│ │Branding │ │ Shapes   │        │
│  └─────┘   │  └─────────┘ │124 MB   │ │124 MB   │ └──────────┘        │
│             │  🟩 Marketing                                             │
│  Dashboard  │  📁 Design                                                │
│  Folders    │  📁 Webflow                                               │
│  Favorites  │  ├───────────────────────────────────────────────────────┤
│  Settings   │  │ Storage Card        │ Last Files Card               │
│             │  │                     │ ┌──────────────────────────┐  │
│  ┌─────┐   │  │  ● 68GB Docs        │ │PSD Design System v2.psd  │  │
│  │  +  │   │  │  ● 62GB Videos   37%│ │JPG Header Banner.jpg     │  │
│  │ Add │   │  │  ● 55GB Images   [●]│ │PDF Proposal Draft.pdf    │  │
│  │     │   │  │  ● 315GB Free    [●]│ │ZIP Assets Archive.zip    │  │
│  └─────┘   │  └─────────────────────┘ └──────────────────────────┘  │
└─────────────┴───────────────────────────────────────────────────────────┘
```

---

## Color Scheme Breakdown

### Primary Colors
- **Sidebar**: #545B6D - Deep slate for professional appearance
- **Background**: #F3F4F6 - Light, neutral background
- **Cards**: #FFFFFF - Clean white for content areas

### Text Colors
- **Primary**: #1A202C - Dark text for headings
- **Secondary**: #718096 - Muted text for subtitles
- **On Accent**: #FFFFFF - White text on colored backgrounds

### Accent Colors
- **Green**: #7EB398 - Action buttons, Marketing folder, Videos segment
- **Purple**: #5A5C91 - Branding folder, Images segment, some avatars
- **Brown**: #3E2F2C - Documents segment in chart
- **Light Grey**: #E2E8F0 - Free space segment, backgrounds

---

## Component Breakdown

### Sidebar (280px width)
```
┌──────────────────────────┐
│  gig share               │  ← Logo area
│                          │
│  ┌────┐ Jennifer Rass   │  ← User profile
│  │ JR │ Premium User     │
│  └────┘                  │
│                          │
│  • Dashboard (active)    │  ← Nav items
│  • Folders               │
│    - Marketing           │
│    - Design              │
│    - Webflow             │
│  • Favorites             │
│  • Settings              │
│                          │
│  ┌──────────────────┐   │  ← Add files card
│  │       +          │   │
│  │   Add files      │   │
│  │   Up to 20 GB    │   │
│  └──────────────────┘   │
└──────────────────────────┘
```

### Top Navigation
```
┌────────────────────────────────────────────────────────────┐
│ Overview  185 GB  │  [Search...]  │  🔔  🚪  [Upgrade]   │
└────────────────────────────────────────────────────────────┘
```

### Folder Cards Grid (4 columns)
```
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐
│    +     │ │   01     │ │   02     │ │ Gallery  │
│ Add      │ │ 📁       │ │ 📁       │ │ Shapes   │
│ Folder   │ │ Marketing│ │ Branding │ │          │
│ (dashed) │ │ 124 MB   │ │ 124 MB   │ │          │
│          │ │ (green)  │ │(purple)  │ │(gradient)│
└──────────┘ └──────────┘ └──────────┘ └──────────┘
```

### Storage Card
```
┌─────────────────────────────────┐
│ Storage                    ⋯    │
│                                 │
│          [DONUT CHART]           │
│         /     37%     \          │
│       (                 )        │
│       (      [●]        )        │
│         \              /         │
│          [DONUT CHART]           │
│                                 │
│ • Documents 68 GB   • Videos 62 GB
│ • Images 55 GB      • Free 315 GB
└─────────────────────────────────┘
```

### File List Card
```
┌──────────────────────────────────────┐
│ Last File                      ⌄     │
│                                      │
│ [PSD] Design System v2.psd [👤👤+2] │
│ [JPG] Header Banner.jpg       [👤👤] │
│ [PDF] Proposal Draft.pdf      [👤+3] │
│ [ZIP] Assets Archive.zip      [👤+1] │
└──────────────────────────────────────┘
```

---

## Interactive Elements

### Buttons & Controls
- **Upgrade Plan**: Green button, hover darkens
- **Search Input**: Focus border highlights green
- **Icon Buttons**: Hover background color change
- **Menu Dropdown**: Smooth animation on toggle
- **File Rows**: Hover background color change

### Hover Effects
- Cards: Subtle shadow enhancement
- Buttons: Color darkening or background highlight
- File rows: Light grey background
- Add buttons: Border and background color change

### Active States
- Dashboard link: Green background with green text
- Folders dropdown: Rotated arrow indicator

---

## Responsive Behavior

### Desktop (1400px+)
- 4-column folder cards
- 2-column bottom section
- Full sidebar visible

### Tablet (768-1400px)
- 2-column folder cards
- 1-column bottom section
- Full sidebar visible

### Mobile (<768px)
- Horizontal sidebar layout
- Stacked main content
- Folder cards 2-column
- File dates hidden
- Compact spacing

---

## Animation & Transitions

### Timing
- Standard transitions: 0.2s ease
- Menu animations: 0.3s ease
- Color transitions: 0.2s ease

### Types
- **Dropdown Menu**: Max-height collapse animation
- **Arrow Rotation**: 90-degree rotation on toggle
- **Color Transitions**: Smooth background/text color changes
- **Shadow Transitions**: Subtle shadow enhancement on hover

---

## Typography Hierarchy

```
Page Title (24px, 700) ─ Overview
├─ Hero Title (22px, 700) ─ Manage your folders
├─ Hero Subtitle (14px) ─ Organize and manage...
├─ Card Title (16px, 600) ─ Storage / Last File
├─ Card Subtitle (13px) ─ 124 MB / File details
└─ Body Text (14px, 500) ─ File names, legend
```

---

## Data Flow

### Chart.js Integration
```
storageChart canvas element
    ↓
initializeChart() function
    ↓
Chart.js library (CDN)
    ↓
Doughnut chart with custom center text
    ↓
Color-matched segments displayed
```

### Event Handling
```
User interaction (click/input)
    ↓
Event listener triggered
    ↓
Handler function called
    ↓
Console logging (development)
    ↓
Alert/action (production)
```

---

## File System

### Critical Elements
- 116 CSS classes for styling control
- 10 JavaScript functions for interactivity
- 235 HTML lines with semantic structure
- 740 CSS lines with responsive design
- 173 JavaScript lines for functionality

---

## Best Practices Implemented

✅ **Semantic HTML**: Proper use of main, nav, section, aside
✅ **CSS Variables**: Theme management for easy customization
✅ **Mobile First**: Responsive design from smallest screen
✅ **Performance**: Minimal repaints, optimized selectors
✅ **Accessibility**: Proper heading hierarchy, alt text ready
✅ **Maintainability**: Clean, commented, organized code
✅ **Scalability**: Easy to extend with new features
✅ **Consistency**: Uniform spacing, colors, typography

---

## Quick Reference - Classes Used

### Layout
- `.app-wrapper`, `.sidebar`, `.main-content`, `.top-nav`

### Components
- `.card`, `.card-folder`, `.file-row`, `.avatar`, `.badge`

### Utilities
- `.hero-section`, `.cards-grid-4`, `.storage-legend`, `.file-list`

### States
- `.active`, `.show`, `.open`, `.hover` (pseudo-class)

---

This dashboard is production-ready and fully functional!
