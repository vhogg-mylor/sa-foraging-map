[README.md](https://github.com/user-attachments/files/36957452/README.md)
# Forage SA
A community resource map for South Australia. One responsive, installable Progressive Web App (PWA) for iPhone/iPad, Android, Windows and macOS. No app-store publishing is required.

## What is included
- Google Maps, centred on South Australia, with satellite + labels as default, a road-map switch, location button, and map-based pin placement.
- Search across the name, botanical name, region, plant part, season, notes, cautions and resource type. Food, fibre, dye, and medicinal/historical categories. Search locates **submitted observations**, not every naturally occurring plant.
- Public map browsing without an account. Email magic-link accounts for contributors. Public pins are visible to everyone; private pins are visible only to their owner. Account-based pins sync across devices.
- Add, edit, or delete your observations with exact coordinates, land access, abundance, certainty, and source/cautions. New pins default to private.
- Reporting harvest on a visible pin greys out a 100 m radius and nearby visible pins for seven days. In connected mode, the deadline uses the database's time; the UI restores the colour at expiry, and active harvest locations cannot be moved. The grey area is a community courtesy, not a guarantee of recovery.
- Photo identification via the Pl@ntNet API, using a photo from the phone camera or computer. Shows up to five suggested species and scores, and lets you copy a name to a new unverified pin. It never assigns edibility or a use category automatically.
- Phone navigation and adaptive desktop layout. Installation manifest and service worker; the shell can be opened offline after caching, but Maps, cloud sync and plant ID need internet.

## 1. Put the front end on GitHub Pages
1. Extract this ZIP on your computer. Open the resulting folder.
2. On GitHub create a new **public repository**, for example `sa-foraging`, or use the repository from your previous map.
3. In the repository choose **Add file → Upload files**. Upload the **contents** of this folder, including `index.html`, `styles.css`, `app.js`, `config.js`, `manifest.webmanifest`, `sw.js`, `icons/`, `supabase/` and `.nojekyll`. Do not upload the ZIP itself. Existing files with the same names should be replaced. If `.nojekyll` is hidden on your computer, GitHub's **Add file → Create new file** can create an empty file with that name.
4. Click **Commit changes**.
5. Open **Settings → Pages → Build and deployment** and choose **Deploy from a branch**, branch `main`, folder `/(root)`, then **Save**.
6. Wait for GitHub to show your published URL, usually `https://YOUR-USERNAME.github.io/sa-foraging/`. Open that URL, not the GitHub code tab.

GitHub Pages instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

The map key supplied by you is already in `config.js`. Until backend settings are filled, the app clearly operates in **device-only mode**. You can test private observations locally. These are not shared with others, nor automatically migrated when you enable the backend.

## 2. Google Maps: check your key
You do not need to change the code's key to start. Before publishing, visit https://console.cloud.google.com/ and check the project that owns the key:

1. Confirm **Maps JavaScript API** is enabled and Google Maps Platform billing is attached and active.
2. On the APIs & Services → Credentials page, restrict the key's **application restriction** to Websites (HTTP referrers). Add your exact GitHub Pages site, e.g. `https://YOUR-USERNAME.github.io/*`. For local testing you can add `http://localhost:8000/*`.
3. In **API restrictions**, restrict it to **Maps JavaScript API**.
4. Review API usage quotas and billing alerts. Google Maps may incur costs depending on usage. The key is visible from browser code, so restrictions are essential. If the key has been unrestricted, rotate it and update `config.js` with the replacement.

Google instructions and troubleshooting: https://developers.google.com/maps/documentation/javascript/get-api-key

A Google Maps authorization error is shown in the interface rather than silently switching to another map. Enter latitude and longitude manually if you are testing and the map fails.

## 3. Enable real shared public/private pins
GitHub Pages only serves the application files; it cannot act as the shared database or privately store users' location data. The included Supabase backend provides both accounts and the database. Supabase has a free tier (check its current limits and pricing before public launch).

1. Make a Supabase account at https://supabase.com/ and create a new project. Choose a suitable nearby region if offered. Save your database password somewhere safe; do not add it to GitHub.
2. Open the project's **SQL Editor → New query**.
3. Open the included `supabase/schema.sql` file on your computer. Copy all of its contents into the editor and click **Run**. Use a new project or confirm that these table names are not already in use. It is intended to run once, not as an upgrade to a different schema.
4. In your project's Settings / API Keys (or Connect dialog), copy the **Project URL** and the **publishable key** (the legacy anon key also works).
5. In GitHub, open `config.js` and click the pencil icon. Fill the two empty settings with your copied values, keeping the Google Maps key already present, then commit. For example:
```javascript
window.FORAGE_CONFIG = {
  googleMapsKey: "YOUR_EXISTING_MAPS_KEY",
  supabaseUrl: "https://YOUR-PROJECT-REF.supabase.co",
  supabaseAnonKey: "YOUR-PUBLISHABLE-KEY"
};
```
**Never** use a Supabase service-role key, secret key or database password in this file. Only the publishable/anon key is appropriate for the browser.
6. In Supabase **Authentication → URL Configuration**, set **Site URL** to your actual GitHub Pages URL (with trailing slash). Add the same URL under the redirect allowlist, and if you test at localhost add its URL there too.
7. Under Authentication providers, enable email sign-in and new user signups, with email confirmations. Keep the default magic-link email template, which contains the confirmation URL.
8. **For a public app, set up custom SMTP (email delivery)** in the Authentication settings. Supabase's built-in email service is only intended for tests with approved team emails. An SMTP provider can supply host, port, username, password, and sender details. Follow https://supabase.com/docs/guides/auth/auth-smtp ; set a sensible email rate limit.

Test first with your account, then a different account. Public observations must appear to an anonymous observer; private observations must not. Never publish sensitive locations. Database Row Level Security policies enforce ownership and visibility even if another user bypasses the interface.

## 4. Enable plant identification
**The Google Maps key is not a plant-identification key.** You need a Pl@ntNet developer key for the species matching service.

1. Register at https://my.plantnet.org/ and obtain an API key. Check the quota, use terms and costs for a public app.
2. In Supabase, open **Edge Functions → Secrets** and add:
   - `PLANTNET_API_KEY`: your Pl@ntNet key.
   - `APP_ORIGIN`: your GitHub Pages **origin**, e.g. `https://YOUR-USERNAME.github.io` (no path or trailing slash).
   - `IDENTIFY_DAILY_LIMIT`: optional; default 100 requests per UTC day across the whole app, 10 per signed-in user. Lower this to match your provider quota.
   - `PLANTNET_PROJECT`: optional; default `all`. You can use a supported regional flora from the provider's project list.
3. In Supabase **Edge Functions**, create/deploy a function named exactly `identify-plant` using the dashboard code editor. Replace its example source with the complete contents of `supabase/functions/identify-plant/index.ts`, then deploy. The function reads the Supabase URL and service role key from the platform's built-in server environment variables; don't add those to GitHub.
4. Function JWT settings: if using a legacy JWT verification toggle, you may disable it for this function (the included function explicitly verifies the current user's access token via Supabase Auth, requires a confirmed email, and rate-limits attempts). Do not remove those checks.
5. Open Forage SA, sign in, and use **Identify plant**, choose a photo, and click Identify. A successful result is a shortlist of suggestions, not a confirmed identification or recommendation to use the plant.

Alternative for developers with the Supabase CLI, from this project folder:
```sh
supabase login
supabase link --project-ref YOUR-PROJECT-REF
supabase secrets set PLANTNET_API_KEY=YOUR_PLANTNET_KEY APP_ORIGIN=https://YOUR-USERNAME.github.io
supabase functions deploy identify-plant --no-verify-jwt
```
Avoid saving real secrets in shell history or source code; the dashboard secret entry is simpler.

Pl@ntNet docs: https://my.plantnet.org/doc/api/identify
Supabase function dashboard docs: https://supabase.com/docs/guides/functions/quickstart-dashboard

## 5. Make it a phone app and computer app
Open your **published HTTPS GitHub Pages URL**:

| Device | Install |
|---|---|
| iPhone/iPad | Safari → Share → Add to Home Screen |
| Android | Chrome → menu → Install app or Add to Home screen |
| Windows/macOS | Chrome or Edge → install icon in address bar or Install app in menu |

If installation is not available, the responsive site still works in the browser. The same account and database work across devices. This is a PWA, not a native App Store or Play Store package.

## Developer preview and tests
From the project directory:
```sh
python3 -m http.server 8000
```
Open http://localhost:8000/ (add an authorised Google Maps referrer first).

```sh
node tests/unit.cjs
```
The logic tests cover geographic distance, searching, visibility filters, nearby cooldown and automatic expiry. The supplied browser smoke test uses mocked APIs; install Playwright and its Chromium binary first:
```sh
npm install --no-save playwright
npx playwright install chromium
node tests/smoke.cjs
```
The JavaScript syntax and dependency-free tests were checked during delivery. The browser binary, live credentials and deployed database were not available in the delivery environment, so a true live Maps/SMTP/Pl@ntNet test and database integration test remain required before launch.

## Launch checklist and operational notes
- [ ] Google Maps displays without auth or billing errors at the published URL.
- [ ] An anonymous visitor can search public records, but not see private records.
- [ ] Two separate accounts cannot read/edit each other's private records or their harvest status.
- [ ] Signing out immediately clears private pins. Personal locations are not stored in the public GitHub files; observations are held by Supabase.
- [ ] Mark a public pin as harvested using a signed-in account. A grey zone appears for other users after refresh. Verify the expiry with a test record.
- [ ] Identify a photo successfully; test an invalid image and unauthenticated requests.
- [ ] Install on an Android/iOS device and a desktop. Test map selection, permission prompts, and screen sizes.
- [ ] Review data access, provider terms, branding, privacy notice, email delivery and quotas. Configure monitoring and an administrator/contact process to remove unlawful, false, sensitive or dangerous observations. The app does not yet include a dedicated moderation dashboard.
- [ ] Do not present the map as a legal permission, species identification or safety guide. Grey cooldown zones are not a guarantee of ecological recovery. The bounding box is a broad South Australian region, not a legal boundary.
- [ ] Private status is account protected after database setup, but it is visible to project database administrators; public pins can be copied by others. Photos are resized in the browser to remove metadata and are sent to the identification provider on submission; this application does not save the image itself. Consult provider privacy terms.

Changes to app shell files are loaded network-first; increment the service worker's cache version on a major release. The map does not cache Google imagery. Community data is refreshed when the page gains focus, when manually refreshed, and periodically while open. No live external services have been created, provisioned, or billed by this package.
