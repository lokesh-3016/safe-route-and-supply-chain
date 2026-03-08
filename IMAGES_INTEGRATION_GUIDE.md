# Image Integration Guide for SafeRoute-360

This guide shows you how to integrate the disaster relief and rescue team images into your application for a professional appearance.

## Quick Start

1. Add your images to the appropriate folders:
   - `assets/images/backgrounds/` - Hero backgrounds
   - `assets/images/disaster-relief/` - Relief operation photos
   - `assets/images/rescue-team/` - Rescue team photos
   - `assets/images/icons/` - Custom icons
   - `assets/images/logos/` - Logos and badges

2. Reference images in your HTML using the paths shown below

3. Style with the CSS examples provided

---

## CSS Classes for Image Backgrounds

Add these to your `style.css` for professional image handling:

```css
/* Background Image Containers */
.hero-section {
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  position: relative;
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-overlay {
  background: rgba(27, 58, 125, 0.7);
  padding: 40px;
  border-radius: 8px;
  text-align: center;
  color: white;
}

/* Responsive Images */
.img-fluid {
  max-width: 100%;
  height: auto;
  display: block;
}

.img-cover {
  object-fit: cover;
  width: 100%;
  height: 100%;
}

.img-contain {
  object-fit: contain;
  width: 100%;
  height: 100%;
}

/* Image Cards */
.image-card {
  overflow: hidden;
  border-radius: 8px;
}

.image-card img {
  transition: transform 0.3s ease;
  width: 100%;
  height: 300px;
  object-fit: cover;
}

.image-card img:hover {
  transform: scale(1.05);
}

/* Circular Images (for team photos) */
.img-circle {
  border-radius: 50%;
  width: 120px;
  height: 120px;
  object-fit: cover;
}

/* Image Gallery Grid */
.image-gallery {
  display: grid;
  gap: 16px;
}

.image-gallery.grid-2 {
  grid-template-columns: repeat(2, 1fr);
}

.image-gallery.grid-3 {
  grid-template-columns: repeat(3, 1fr);
}

@media (max-width: 768px) {
  .image-gallery.grid-3 {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .image-gallery.grid-2,
  .image-gallery.grid-3 {
    grid-template-columns: 1fr;
  }
}
```

---

## HTML Examples

### Hero Section with Background Image
```html
<div class="hero-section" style="background-image: url('assets/images/backgrounds/disaster-relief-hero.jpg');">
  <div class="hero-overlay">
    <h1 class="page-title">Disaster Relief Supply Chain</h1>
    <p class="page-subtitle">Coordinated Emergency Response & Distribution System</p>
  </div>
</div>
```

### Card with Image
```html
<div class="card image-card">
  <img src="assets/images/disaster-relief/relief-operation-01.jpg" alt="Relief Operation">
  <div class="p-md">
    <h3 class="card-title">Relief Operations</h3>
    <p class="card-subtitle">Active disaster relief efforts</p>
  </div>
</div>
```

### Rescue Team Profile Card
```html
<div class="card">
  <div class="text-center mb-md">
    <img src="assets/images/rescue-team/team-member-01.jpg" alt="Team Member" class="img-circle">
  </div>
  <h3 class="card-title text-center">Rescue Team Unit</h3>
  <p class="text-center text-secondary">Emergency Response Division</p>
</div>
```

### Image Gallery (3 Columns)
```html
<div class="image-gallery grid-3">
  <div class="card image-card">
    <img src="assets/images/disaster-relief/operation-01.jpg" alt="Operation 1">
    <div class="p-md">
      <h4>Relief Distribution</h4>
    </div>
  </div>
  
  <div class="card image-card">
    <img src="assets/images/rescue-team/rescue-01.jpg" alt="Rescue 1">
    <div class="p-md">
      <h4>Rescue Operations</h4>
    </div>
  </div>
  
  <div class="card image-card">
    <img src="assets/images/disaster-relief/operation-02.jpg" alt="Operation 2">
    <div class="p-md">
      <h4>Supply Management</h4>
    </div>
  </div>
</div>
```

### Full-Width Hero Banner
```html
<div style="background-image: url('assets/images/backgrounds/disaster-response.jpg'); background-size: cover; background-position: center; min-height: 500px; display: flex; align-items: flex-end;">
  <div style="background: rgba(27, 58, 125, 0.8); color: white; width: 100%; padding: 40px; text-align: center;">
    <h2 style="margin: 0; font-size: 32px;">Emergency Response Network</h2>
    <p style="margin: 8px 0 0 0;">Supporting disaster-affected communities worldwide</p>
  </div>
</div>
```

### Dashboard Widget with Image
```html
<div class="card">
  <img src="assets/images/rescue-team/team-coordination.jpg" alt="Team" style="width: 100%; height: 200px; object-fit: cover; border-radius: 6px; margin-bottom: 16px;">
  <div class="card-header">
    <h3 class="card-title">▦ Active Response Team</h3>
  </div>
  <p class="text-secondary">5 teams deployed in 3 locations</p>
  <div class="mt-md">
    <span class="statusTag tagG">✓ Operational</span>
  </div>
</div>
```

### Image with Text Overlay
```html
<div style="position: relative; overflow: hidden; border-radius: 8px; height: 300px;">
  <img src="assets/images/disaster-relief/relief-center.jpg" alt="Relief Center" style="width: 100%; height: 100%; object-fit: cover;">
  <div style="position: absolute; inset: 0; background: rgba(0,0,0,0.4); display: flex; align-items: flex-end; padding: 20px;">
    <div>
      <h3 style="color: white; margin: 0 0 4px 0;">Relief Distribution Center</h3>
      <p style="color: #ddd; margin: 0; font-size: 13px;">Operational status: Active</p>
    </div>
  </div>
</div>
```

---

## Image Path Reference

### For HTML img tags:
```html
<img src="assets/images/backgrounds/image.jpg" alt="Description">
<img src="assets/images/disaster-relief/image.jpg" alt="Description">
<img src="assets/images/rescue-team/image.jpg" alt="Description">
<img src="assets/images/icons/icon.svg" alt="Icon">
<img src="assets/images/logos/logo.png" alt="Logo">
```

### For CSS background images:
```css
background-image: url('assets/images/backgrounds/image.jpg');
background-image: url('assets/images/disaster-relief/image.jpg');
background-image: url('assets/images/rescue-team/image.jpg');
```

---

## Recommended Image Specifications

### Hero Backgrounds
- **Size**: 1920 x 1080px (16:9 ratio)
- **Format**: JPG
- **File Size**: 150-300KB (compressed)
- **Usage**: Full-width hero sections

### Disaster Relief Photos
- **Size**: 1200 x 800px (4:3 ratio)
- **Format**: JPG
- **File Size**: 100-200KB
- **Usage**: Card images, gallery displays

### Rescue Team Photos
- **Size**: 1200 x 800px (4:3 ratio)
- **Format**: JPG
- **File Size**: 100-200KB
- **Usage**: Team displays, operation cards

### Icons
- **Size**: Flexible (64x64px to 256x256px)
- **Format**: SVG (preferred)
- **Usage**: Action icons, status indicators

### Logos
- **Size**: Variable (200x200px minimum)
- **Format**: PNG with transparency
- **Usage**: Branding, navigation

---

## Image Optimization Workflow

### Before Adding Images:

1. **Resize** - Crop to appropriate dimensions above
2. **Compress** - Use:
   - TinyPNG (tinypng.com)
   - ImageOptim (imageoptim.com)
   - Squoosh (squoosh.app)
   - Target: 100-250KB per image
3. **Format** - JPG for photos, PNG/SVG for graphics
4. **Quality Check** - Verify on mobile and desktop

### File Naming:
```
✓ relief-distribution-center-01.jpg
✓ rescue-team-coordination-mountain.jpg
✓ disaster-response-hero.jpg
✓ icon-ambulance.svg
✓ logo-saferoute.png
```

---

## Accessibility Best Practices

### Always Include Alt Text:
```html
<!-- Good -->
<img src="assets/images/disaster-relief/team.jpg" alt="Relief team distributing medical supplies">

<!-- Poor -->
<img src="assets/images/disaster-relief/team.jpg" alt="image">
```

### Alt Text Guidelines:
- Describe what the image shows
- Include relevant context
- Keep it concise (under 125 characters)
- Don't start with "Image of..." or "Picture of..."

### Color Contrast:
- If using text overlays, ensure 4.5:1 contrast ratio
- Use semi-transparent backgrounds (rgba) for dark overlays
- Test text readability on all image backgrounds

---

## Performance Tips

### Lazy Loading (for below-the-fold images):
```html
<img src="assets/images/disaster-relief/image.jpg" alt="Description" loading="lazy">
```

### Responsive Images:
```html
<picture>
  <source media="(min-width: 1200px)" srcset="assets/images/disaster-relief/large.jpg">
  <source media="(min-width: 768px)" srcset="assets/images/disaster-relief/medium.jpg">
  <img src="assets/images/disaster-relief/small.jpg" alt="Description" class="img-fluid">
</picture>
```

### WebP Format (Modern Browsers):
```html
<picture>
  <source type="image/webp" srcset="assets/images/disaster-relief/image.webp">
  <img src="assets/images/disaster-relief/image.jpg" alt="Description">
</picture>
```

---

## Common Integration Points

### 1. Login Screen Background
```html
<div style="background-image: url('assets/images/backgrounds/login-hero.jpg'); background-size: cover; min-height: 100vh;">
  <!-- Login form here -->
</div>
```

### 2. Dashboard Banner
```html
<div class="hero-section" style="background-image: url('assets/images/backgrounds/dashboard-banner.jpg'); min-height: 250px;">
  <div class="hero-overlay">
    <h1 class="page-title">Dashboard</h1>
  </div>
</div>
```

### 3. Operations Gallery
```html
<div class="image-gallery grid-3">
  <!-- Image cards -->
</div>
```

### 4. Team Section
```html
<div class="grid four">
  <!-- Team member cards with circular images -->
</div>
```

---

## Troubleshooting

### Image Not Showing:
1. Check file path is correct
2. Verify image file exists in folder
3. Check file permissions
4. Inspect browser console for errors
5. Try opening image URL directly in browser

### Image Quality Issues:
1. Re-compress with higher quality settings
2. Use original higher-resolution file
3. Consider using WebP format
4. Check image dimensions match usage area

### Performance Issues:
1. Reduce image file sizes (compress more)
2. Use lazy loading for below-fold images
3. Implement responsive image sizes
4. Consider CDN for large images

---

## Next Steps

1. Collect high-quality disaster relief and rescue team photos
2. Organize into appropriate subfolders in `assets/images/`
3. Compress all images using recommended tools
4. Integrate into HTML using examples above
5. Test on multiple devices and browsers
6. Optimize further if needed

---

**Ready to add images?**  
Place your images in the appropriate folders and reference them using the paths provided above.

For more information, see `assets/README.md`

---

**Version**: 1.0  
**Last Updated**: February 27, 2026
