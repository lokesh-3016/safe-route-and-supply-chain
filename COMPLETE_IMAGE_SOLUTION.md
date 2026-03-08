# Images Not Showing - Complete Debug Guide

## ✅ What We've Verified

### 1. HTTP Server Status
- **Port**: 8000 (Running ✓)
- **PID**: 29680 (Process active ✓)
- **URL**: http://127.0.0.1:8000

### 2. Image Files
- **Location**: `assets/images/disaster-relief/`
- **sh1.jpeg**: 269 KB ✓
- **sh2.jpeg**: 401 KB ✓
- **sh3.jpeg**: 81 KB ✓
- **sh4.jpeg**: 536 KB ✓
- **sh5.jpeg**: 267 KB ✓
- **sh6.jpeg**: 38 KB ✓

### 3. Server Can Serve Images
```
HTTP/1.0 200 OK
Content-type: image/jpeg
Content-Length: 275503
```
Image is accessible via HTTP ✓

## 🔴 The Problem

Your browser is showing OLD shelter data stored in localStorage that was created **before** images were added to the code.

**Old Data**: Shelters without `image` property
**New Code**: References `s.image` for each shelter
**Result**: Property is undefined, so no `<img src>` tag is created

## 🟢 The Solution

### Step 1: Open Application
```
http://127.0.0.1:8000
```

### Step 2: Find Demo Credentials Section
Scroll to the bottom of the login page. You should see a box with:
```
Demo Credentials

Admin           Manager         Supplier        User
admin/...       mgr1/...        sup1/...        Type any name
```

### Step 3: Click "Reset Demo Data" Button
- Click the "Reset Demo Data" button
- You'll see popup: ✅ "Demo data reset"
- This loads FRESH shelter data with images

### Step 4: Try Login
**For Admin Dashboard:**
- Username: `admin`
- Password: `admin123`
- Role: Admin
- Area: Madipakkam (or any area)
- Click Login

**For User Emergency Panel:**
- Type any name
- No password
- Click Login

### Step 5: Check for Images

#### Admin Dashboard
1. After login, scroll down
2. Find section: **"🏛 Shelters (Active)"**
3. You should see a 2-column grid of cards
4. **Each card should have an image** at the top (160px height)
5. Below image: Shelter name, status, capacity info

#### User Emergency Panel
1. After login, go to **"Emergency Services Portal"**
2. On the map, click any shelter marker
3. In the **"Shelter Details"** panel on the right
4. Should show: **Large shelter image** (200px height)
5. Below image: Shelter name, ID, capacity, status

## 📋 Verification Checklist

### Before Reset
- [ ] Navigate to http://127.0.0.1:8000
- [ ] Scroll to Demo Credentials section
- [ ] See "Reset Demo Data" button clearly

### After Reset
- [ ] Click "Reset Demo Data"
- [ ] See ✅ confirmation popup
- [ ] Login as Admin
- [ ] Navigate to Shelters section
- [ ] See shelter cards **WITH IMAGES**
- [ ] Images are 160px tall
- [ ] Images have rounded corners
- [ ] Each shelter has a different image
- [ ] Logout and login as User
- [ ] Click shelter on map
- [ ] See large image in details panel (200px)
- [ ] Image updates when clicking different shelters

## 🛠️ If Still Not Working

### Option 1: Hard Refresh Browser
1. Press `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. Clears cache and reloads page
3. Retry steps above

### Option 2: Clear LocalStorage Manually
1. Open Developer Tools: F12
2. Go to **Application** or **Storage** tab
3. Click **Local Storage**
4. Select http://127.0.0.1:8000
5. Delete all entries
6. Refresh page
7. Click "Reset Demo Data"

### Option 3: Console Method
1. Open Developer Tools: F12
2. Go to **Console** tab
3. Paste this code:
```javascript
localStorage.clear();
location.reload();
```
4. Press Enter
5. Wait for page to reload
6. Click "Reset Demo Data"

### Option 4: Check Browser Console for Errors
1. Open Developer Tools: F12
2. Go to **Console** tab
3. Look for any red error messages
4. Take a screenshot of any errors
5. Check for "404" errors or "CORS" errors

## 📊 Expected Result

### Admin Dashboard Shelters Section
```
┌─ Govt School Shelter ─────┬─ Community Hall Shelter ─────┐
│                           │                              │
│ [IMAGE: Shelter Photo     │ [IMAGE: Shelter Photo       │
│  160px height]            │  160px height]               │
│                           │                              │
│ Status: Open              │ Status: Open                 │
│ Capacity: 12/40 • Food... │ Capacity: 8/50 • Food...    │
│ Updated: 2:15 PM          │ Updated: 2:14 PM             │
└───────────────────────────┴──────────────────────────────┘
```

### User Shelter Details
```
┌─ Shelter Details ─────────────┐
│                               │
│ [IMAGE: Shelter Photo         │
│  200px height, full width]    │
│                               │
│ Govt School Shelter           │
│ Status: Open                  │
│ ID: SH01                       │
│ Occupied: 12 / 40             │
│ Food: Available | Water: Avai.│
│ Medical: Limited              │
│ Updated: 2:15 PM             │
└───────────────────────────────┘
```

## 🔍 Technical Details

### How Images Load
1. `makeShelters()` creates shelter objects with `image` property
2. `DEMO.shelters` contains these objects
3. On first load or "Reset Demo Data": Stored to localStorage
4. `getShelters()` retrieves from localStorage
5. `adminRender()` creates `<img>` tag: `<img src="${s.image}" ...>`
6. Browser fetches from `assets/images/disaster-relief/sh#.jpeg`
7. HTTP server on port 8000 serves the file
8. Image displays in browser

### Image File Properties
- **Path**: `assets/images/disaster-relief/sh1.jpeg` through `sh7.jpeg`
- **Format**: JPEG (compressed, optimized)
- **Display Size**: 160px (admin cards) or 200px (user details)
- **CSS**: `object-fit: cover` (maintains aspect ratio)
- **Responsive**: Works on mobile, tablet, desktop

## 📞 Still Need Help?

Check these files for more info:
- `IMAGES_INTEGRATION_COMPLETE.md` - Technical implementation details
- `IMAGES_INTEGRATION_GUIDE.md` - Integration guide
- `IMAGE_QUICK_REFERENCE.md` - Quick reference
- `IMAGES_NOT_SHOWING_FIX.md` - HTTP server setup

All documentation includes verification steps and troubleshooting.

---

**Next Action**: Go to http://127.0.0.1:8000 and click "Reset Demo Data"
