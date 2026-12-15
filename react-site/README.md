# Creative Craft Media: website (React)

The whole site as a React project, deployed on Vercel.

| URL | Page | Source |
|---|---|---|
| `/` | Home | `src/pages/Home.jsx` |
| `/services.html` | Services | `src/pages/Services.jsx` |
| `/testimonials.html` | Testimonials | `src/pages/Testimonials.jsx` |
| `/workshop` | Student workshop videos | `src/workshop/Student.jsx` |
| `/admin` | Workshop admin | `src/workshop/Admin.jsx` |

All URLs are the same as the old site, so Google rankings and shared links keep working.

## How it's built
- **Pages:** each page's markup is a React component, converted 1:1 from the original HTML.
  The build was checked element by element against the old pages, and every element matches.
- **Head / SEO:** `index.html`, `services.html` and `testimonials.html` keep the original `<head>` exactly
  (titles, meta tags, Open Graph, structured data, page styles).
- **Pre-rendering:** `npm run build` renders every page to full HTML, so Google and WhatsApp/Instagram link previews
  see the content without running JavaScript, the same as before. React then takes over in the browser.
- **Animations and effects:** the original `script.js`, the particles, the services popup and the Instagram embeds
  are in `src/legacy/`, unchanged. They run once after React shows the page.
- **Styles:** `public/style.css` is the original file.
- **Images and video:** in `public/`, same file names as before.

### Editing content
Edit the text or links in `src/pages/*.jsx`. Write `className` where HTML uses `class`.

## Deploy on Vercel
1. Push this folder to GitHub. If the repo is the whole `creator craft website` folder, set **Root Directory** to `react-site` in Vercel.
2. Vercel → Add New → Project → import the repo (preset **Vite**).
3. **Environment Variables** (needed for `/workshop` and `/admin`):

   | Name | Value |
   |---|---|
   | `ADMIN_PASSWORD` | your admin password (long) |
   | `STUDENT_CODE` | the one code all students type to open the videos |
   | `SESSION_SECRET` | random text. Generate it with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
   | `GUMLET_API_KEY` | Gumlet → Settings → API Keys (role: Video Admin) |
   | `GUMLET_WORKSPACE_ID` | Gumlet → Video → Workspaces → the workspace id |
   | `GUMLET_ORG_ID` | Gumlet → Settings → DRM Credentials → Organization ID |
   | `GUMLET_SIGN_SECRET` | Gumlet → Settings → DRM Credentials → URL Signing Secret |

4. Deploy. Then go to Settings → Domains → add `creativecraftmedia.in` and `www.creativecraftmedia.in`,
   and update the DNS records at your domain provider as Vercel shows. Don't switch DNS until the Vercel preview URL looks right.

Changing an env variable needs a redeploy (Deployments → ⋯ → Redeploy).

## Local
```
npm install
npm run build && npx vite preview    # the public site only
npx vercel dev                       # everything, including /workshop and /admin (needs a .env, see .env.example)
```

## Workshop portal
- **Admin (`/admin`):** password from `ADMIN_PASSWORD`. Upload a video or add one from a link, set the module and order, show or hide, delete.
  Videos are stored on **Gumlet** (tagged `workshop`). Lesson details are saved on the video itself, so no database is needed.
  After uploading, Gumlet processes the video for a few minutes; it shows "Processing…" until ready.
- **Students (`/workshop`):** type the code (`STUDENT_CODE`) and the videos open. Change the code and redeploy to log everyone out.
- **Protection:**
  - Gumlet DRM (Widevine, FairPlay once set up): downloads are useless because the video is encrypted. Screen recordings show a **black** video on devices with hardware DRM.
    To block playback on devices without hardware DRM (so they can't record), set the workspace's Widevine minimum security level to **L1** and turn on the hardware-acceleration check in Gumlet → Video → Workspaces → Settings. Note: many laptops only have L3, so they will not play at all.
  - Each playback uses a signed key that expires within 5 minutes, so copied links don't work.
  - Optional: turn on Gumlet's dynamic watermark in the workspace settings.
  - The page also pauses and covers the video when the student leaves the tab or window, and blocks right-click, save, print and dev-tools shortcuts.
  - Not stoppable: someone filming the screen with another phone, and some older PCs without hardware DRM.
