# 🎯 Images Not Showing - Visual Fix Guide

## The ONE Action You Need to Do

### Step 1: Go to Browser
Open: **http://127.0.0.1:8000**

### Step 2: Find This Section
Scroll down to the bottom of the login page. You'll see:

```
╔════════════════════════════════════════╗
║     Demo Credentials                   ║
║                                        ║
║  Admin              Manager             ║
║  admin              mgr1                ║
║  admin123           manager123          ║
║                                        ║
║  Supplier           User                ║
║  sup1               Type any name       ║
║  supplier123        (no password)       ║
╚════════════════════════════════════════╝

         ┌─────────────────────┐
         │  RESET DEMO DATA    │  ← CLICK THIS BUTTON
         └─────────────────────┘
```

### Step 3: Click "Reset Demo Data"
- You'll see: ✅ "Demo data reset"
- This loads fresh shelter data WITH images

### Step 4: Login
- **For Admin**: Use `admin` / `admin123`
- **For User**: Type any name, leave password blank

### Step 5: You Should Now See Images!

#### In Admin Dashboard:
```
🏛 Shelters (Active)

┌──────────────────┐    ┌──────────────────┐
│   [IMAGE 1]      │    │   [IMAGE 2]      │
│   160px height   │    │   160px height   │
│                  │    │                  │
│ Govt School      │    │ Community Hall   │
│ Open • 12/40     │    │ Open • 8/50      │
└──────────────────┘    └──────────────────┘

┌──────────────────┐    ┌──────────────────┐
│   [IMAGE 3]      │    │   [IMAGE 4]      │
│   160px height   │    │   160px height   │
│                  │    │                  │
│ Relief Camp      │    │ Temple Hall      │
│ Open • 15/60     │    │ Open • 10/40     │
└──────────────────┘    └──────────────────┘
```

#### In User Emergency Panel:
```
Map on left     →    [Shelter Details Panel on right]
                     
                     ┌─────────────────────────┐
Click shelter        │                         │
marker on map        │   [LARGE IMAGE]         │
                     │   200px height          │
                     │                         │
                     │ Govt School Shelter     │
                     │ ID: SH01                │
                     │ Occupied: 12/40         │
                     │ Food: Available         │
                     │ Updated: 2:15 PM        │
                     └─────────────────────────┘

Click different      Image updates in panel
shelter             (shows that shelter's image)
```

## ✅ What Should Happen

**Before Reset Demo Data**:
- Admin dashboard: Shelters show as plain cards (no images)
- User panel: Shelter details (no image)

**After Reset Demo Data**:
- Admin dashboard: Shelter cards WITH images (160px)
- User panel: Shelter details WITH image (200px)
- Each shelter displays a different image

## ❌ If Still No Images

### Check 1: HTTP Server Running?
Open new terminal:
```bash
lsof -i :8000 | grep Python
```
Should show: `Python ... (LISTEN)`

If NOT running:
```bash
cd /Users/gautham_swag/Desktop/2mechovate
python3 -m http.server 8000
```

### Check 2: Using Correct URL?
✓ Correct: `http://127.0.0.1:8000`
❌ Wrong: `file:///Users/...` (file protocol)

### Check 3: Browser Console Errors?
1. Press F12 (open Developer Tools)
2. Click "Console" tab
3. Look for red error messages
4. If 404 error: Images can't be found
5. If CORS error: Protocol issue

### Check 4: Did You Click "Reset Demo Data"?
- Go back to login page
- Scroll to bottom
- Click "Reset Demo Data" button
- Wait for ✅ confirmation
- Try login again

## 🚀 Complete Walkthrough

```
1. Terminal:
   cd /Users/gautham_swag/Desktop/2mechovate
   python3 -m http.server 8000

2. Browser:
   Go to http://127.0.0.1:8000

3. Login Page:
   Scroll down
   Click "Reset Demo Data"
   See ✅ "Demo data reset"

4. Login as Admin:
   Username: admin
   Password: admin123
   Role: Admin
   Area: Madipakkam
   Click Login

5. Admin Dashboard:
   Scroll to "Shelters"
   Should see images in cards
   
6. Test User Dashboard:
   Logout
   Login (type any name)
   Click shelter marker
   See image in details panel
```

## 📱 Expected Images

Your 6-7 images should be different:
- sh1.jpeg: Building/shelter exterior
- sh2.jpeg: Indoor facility/space
- sh3.jpeg: Entryway/entrance
- sh4.jpeg: Main facility
- sh5.jpeg: Shelter area
- sh6.jpeg: Relief area
- sh7.jpeg: Additional facility (optional)

Each will show in the cards and details panel.

## 📞 Final Troubleshooting

| Issue | Solution |
|-------|----------|
| Still see plain cards | Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows) |
| "404" in console | Make sure server is running on port 8000 |
| "CORS" error | Make sure using http:// not file:// |
| Server won't start | Port 8000 in use: `kill $(lsof -t -i:8000)` then restart |
| Still stuck | Clear localStorage: F12 → Console → `localStorage.clear(); location.reload();` |

---

**Summary**: Go to http://127.0.0.1:8000 → Reset Demo Data → Login → See images! ✅
