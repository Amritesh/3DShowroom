# 3D Mini-Showroom — Furniture & Electronics

A production-ready MVP web app for sharing a 3D product showroom via WhatsApp. Customers open a link, instantly explore 3D models of top-selling products (rotate/zoom), check specs/dimensions, and enquire via WhatsApp or call.

---

## Live Demo Routes

| Route | Description |
|---|---|
| `/` | Product grid — search, filter by category/price |
| `/p/:slug` | Product detail — 3D viewer, specs, CTAs |
| `/admin` | Admin dashboard (CRUD, export/import JSON) |
| `/admin/edit/:id` | Create / edit a product |
| `/admin/metrics` | Analytics dashboard (localStorage-based) |

> Uses **hash routing** (`/#/`, `/#/p/...`) for maximum static-host compatibility.

---

## Quick Start (Local)

```bash
# Prerequisites: Node.js 18+

git clone <your-repo-url>
cd 3DShowroom

# Copy env file (optional — defaults work out of the box)
cp .env.example .env

npm install
npm run dev
# → http://localhost:5173
```

**Default admin password:** `admin123`
Change it in `.env` → `VITE_ADMIN_PASSWORD=yourpassword`

---

## Deploy

### Vercel (Recommended — zero config)

```bash
npm install -g vercel
vercel
# Follow prompts — deploys in ~60 seconds
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) → Import → Deploy.

### GitHub Pages

1. In `vite.config.ts`, set `base: '/your-repo-name/'`
2. Build: `npm run build`
3. Push the `dist/` folder to the `gh-pages` branch:

```bash
npm install -g gh-pages
gh-pages -d dist
```

4. Enable GitHub Pages in repo Settings → Pages → Branch: `gh-pages`

> Hash routing (`HashRouter`) ensures deep links work without server-side configuration on both platforms.

---

## Adding / Editing Products

### Via Admin UI
1. Go to `/#/admin` → sign in
2. Click **Add Product** to create a new product
3. Fill in name, category, price, GLB model URL, dimensions, specs, and license
4. Click **Save Changes**

### Via JSON Import
1. Admin → **Export JSON** to download current products
2. Edit the JSON file on your computer
3. Admin → **Import JSON** to upload it back

### Via `src/data/products.json` (developer)
Edit directly in the source repo. The app reads this file as seed data. Admin edits are stored in `localStorage` and take precedence over the seed file.

### Data Model

```jsonc
{
  "id": "sofa-01",             // unique identifier
  "slug": "modern-sofa-01",    // URL slug (lowercase, hyphens only)
  "name": "Modern 3-Seater Sofa",
  "category": "Sofa",          // Sofa | Chair | Bed | Wardrobe | Table | TV | Fridge | WashingMachine
  "price": 18999,
  "mrp": 24999,                // optional — shows strikethrough + discount %
  "model": {
    "glbUrl": "https://...",   // GLB 3D model URL (remote or /public path)
    "posterUrl": "https://..." // optional — shown before 3D model loads
  },
  "dimensionsCm": { "l": 180, "w": 85, "h": 75 },
  "weight": 35,                // optional, kg
  "specs": [                   // max 5 bullet points
    "Premium fabric upholstery"
  ],
  "description": "...",
  "cta": {
    "whatsappNumber": "919876543210",  // country code + number, no spaces
    "phoneNumber": "+919876543210"
  },
  "license": {
    "type": "CC0",
    "attribution": "Model by Author, CC0 via Source",
    "sourceUrl": "https://github.com/..."
  },
  "colorOptions": ["Beige", "Grey"],  // optional
  "status": "active"           // active | inactive
}
```

---

## Swapping 3D Models

1. Download your GLB file
2. Place it in `/public/models/your-product.glb`
3. Update `glbUrl` in the product to `/models/your-product.glb`
4. Optionally add a poster image to `/public/models/posters/` for the loading thumbnail

**Performance tip:** Compress large GLBs before upload:
```bash
# Install gltf-transform
npm install -g @gltf-transform/cli

# Draco-compress a GLB
gltf-transform draco input.glb output.glb

# Or use glTFpack (CLI)
gltfpack -i input.glb -o output.glb -cc
```

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [Vite](https://vitejs.dev) + React + TypeScript | Frontend framework |
| [TailwindCSS](https://tailwindcss.com) | Mobile-first styling |
| [React Router v6](https://reactrouter.com) | Client-side routing (hash mode) |
| [Zod](https://zod.dev) | Product JSON schema validation |
| [`<model-viewer>`](https://modelviewer.dev) | GLB 3D rendering + AR (Google) |
| `localStorage` | Admin auth, product CRUD, analytics |

---

## 3D Model License & Attribution

All demo 3D models are from the **KhronosGroup glTF Sample Assets** repository, used under open licenses. Individual attribution is shown on each product page under "3D Model License".

| Model | License | Source |
|---|---|---|
| GlamVelvetSofa | CC0 (Wayfair LLC) | [KhronosGroup](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/GlamVelvetSofa) |
| SheenChair | CC0 (Wayfair LLC) | [KhronosGroup](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/SheenChair) |
| ChairDamaskPurplegold | CC0 (Wayfair LLC) | [KhronosGroup](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/ChairDamaskPurplegold) |
| BoomBox | CC0 | [KhronosGroup](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/BoomBox) |
| IridescenceLamp | CC0 (UX3D) | [KhronosGroup](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/IridescenceLamp) |
| WaterBottle | CC0 | [KhronosGroup](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/WaterBottle) |
| ToyCar | CC0 | [KhronosGroup](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/ToyCar) |
| Duck | CC0 | [KhronosGroup](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/Duck) |
| AntiqueCamera | CC0 | [KhronosGroup](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/AntiqueCamera) |

> **Policy:** Every product in this app must include a `license` object with `type`, `attribution`, and `sourceUrl`. This is enforced by the Zod schema at import time.

---

## Demo Script

1. **Open product page** — visit `/#/p/glam-velvet-sofa`
2. **Rotate the model** — click and drag inside the 3D viewer; scroll/pinch to zoom
3. **WhatsApp enquiry** — click "WhatsApp Enquiry" → pre-filled message opens in WhatsApp
4. **Delivery estimate** — click "Delivery Estimate" → enter pincode `400001` + Floor 3 + Lift
5. **Edit price in admin**:
   - Visit `/#/admin` → password: `admin123`
   - Click edit (pencil icon) on "Glam Velvet 3-Seater Sofa"
   - Change price → Save
   - Visit `/#/` → see updated price
6. **View metrics** — `/#/admin/metrics` → see view and click counts

---

## Performance Notes

- **3D models load lazily** via Intersection Observer — the `<model-viewer>` is only activated when the product page is visible
- **Poster images** (from KhronosGroup screenshots) are shown before the 3D model loads for fast first paint
- **Code splitting**: React and routing are in a separate chunk (`react` chunk ~163 kB gzip: 53 kB)
- **Total JS bundle**: ~298 kB uncompressed / ~87 kB gzip — well within performance budget
- GLB files are served from GitHub raw URLs for the demo; move to `/public/models/` + CDN for production

---

## Optional Upgrades

| Upgrade | How |
|---|---|
| Real backend | Replace `localStorage` with Firebase Firestore or Supabase |
| Rich analytics | Uncomment Plausible script in `index.html` |
| AR on iOS | Convert GLBs to USDZ and set `ios-src` on `<model-viewer>` |
| Image hosting | Upload poster images to Cloudinary or Imgix |
| Search | Integrate Fuse.js for fuzzy search |

---

## License

MIT — app code only. 3D model licenses vary per asset; see attribution table above.
