# ⚠️ Images Not Showing - Fix Guide

## Problem
Images and backgrounds aren't displaying even though files exist.

## Root Cause
When opening `index.html` directly as `file://`, the browser blocks loading local assets due to security restrictions (CORS). The file paths `assets/images/disaster-relief/sh1.jpeg` are treated as cross-origin requests and fail.

## Solution: Use HTTP Server

### Option 1: Quick Start (Recommended)

**macOS/Linux:**
```bash
cd /Users/gautham_swag/Desktop/2mechovate
bash start-server.sh
```

Then open in browser: **http://127.0.0.1:8000**

### Option 2: Manual Python Server

```bash
cd /Users/gautham_swag/Desktop/2mechovate
python3 -m http.server 8000
```

Then open: **http://127.0.0.1:8000**

### Option 3: Node.js HTTP Server

```bash
cd /Users/gautham_swag/Desktop/2mechovate
npx http-server -p 8000
```

Then open: **http://127.0.0.1:8000**

### Option 4: VS Code Live Server

1. Install Live Server extension in VS Code
2. Right-click `index.html`
3. Click "Open with Live Server"
4. Browser opens automatically

## What This Fixes

✓ Loads `style.css` correctly
✓ Loads `script.js` correctly  
✓ Loads **all images** from `assets/images/disaster-relief/`
✓ Loads **background images** if any
✓ Loads **logos** and **icons**
✓ Enables all interactive features

## Verification

After starting server and opening http://127.0.0.1:8000:

### Admin Dashboard
- **Role:** admin
- **Password:** admin123
- ✓ Should see shelter cards **with images** (160px height)
- ✓ Each shelter should display a different image
- ✓ Images appear in 2-column grid

### User Emergency Panel
- Click any shelter marker on the map
- ✓ Shelter details panel should show **full image** (200px)
- ✓ Image updates when clicking different shelters

## Common Issues

### Still No Images?
1. **Check browser console** (F12 → Console)
   - Look for 404 errors
   - Look for "Cross-Origin" errors
   
2. **Verify file paths:**
   ```bash
   ls -la /Users/gautham_swag/Desktop/2mechovate/assets/images/disaster-relief/
   ```
   Should show: sh1.jpeg, sh2.jpeg, sh3.jpeg, sh4.jpeg, sh5.jpeg, sh6.jpeg

3. **Check server is running:**
   ```bash
   curl http://127.0.0.1:8000/assets/images/disaster-relief/sh1.jpeg
   ```
   Should return image data (binary)

### Port 8000 Already In Use?
```bash
# Find process using port 8000
lsof -i :8000

# Kill it
kill -9 <PID>

# Or use different port
python3 -m http.server 9000
```

## Important

❌ **DON'T** open as `file:///Users/...` (file protocol)
✅ **DO** use `http://127.0.0.1:8000` (HTTP protocol)

## Image Locations

All images stored in proper structure:
```
assets/
└── images/
    └── disaster-relief/
        ├── sh1.jpeg (269 KB)
        ├── sh2.jpeg (401 KB)
        ├── sh3.jpeg (81 KB)
        ├── sh4.jpeg (536 KB)
        ├── sh5.jpeg (267 KB)
        ├── sh6.jpeg (38 KB)
        └── sh7.jpeg (17 KB)
```

## File Permissions

All image files have correct read permissions:
```
-rw-r--r--@ 1 gautham_swag staff #### Feb 27 ###:## sh#.jpeg
```

If you see permission errors:
```bash
chmod -R 755 /Users/gautham_swag/Desktop/2mechovate/assets/
```

## Testing Command

Verify server can serve images:
```bash
curl -I http://127.0.0.1:8000/assets/images/disaster-relief/sh1.jpeg
```

Should return:
```
HTTP/1.0 200 OK
Content-Type: image/jpeg
Content-Length: 269000
```

## Next Steps

1. Start HTTP server using one of the options above
2. Open http://127.0.0.1:8000 in browser
3. Login and navigate to dashboards
4. Verify images display correctly
5. Test all interactive features

---

**Status:** Images are present and ready - just need proper HTTP serving  
**Action Required:** Start HTTP server and access via http:// not file://
