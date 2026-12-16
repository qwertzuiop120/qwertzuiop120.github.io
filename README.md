# VLESS Subscription Builder (GitHub Pages)

GitHub Pages only serves static files, so it CANNOT run the relay/stabilizer
(no Node.js, no WebSocket proxying). This version merges VLESS links and subscription URLs
into one subscription file instead.

## Option A: manual (browser page)
1. Create a repo, upload these files, Settings -> Pages -> Deploy from branch (`main`, root).
2. Open `https://<user>.github.io/<repo>/`. Paste vless:// links and/or subscription URLs, click Build.
3. Save the generated file into `sub/`, commit. Sub URL: `https://<user>.github.io/<repo>/sub/<filename>`.
Note: browsers often cannot fetch other sites' sub URLs (CORS). If one fails, use Option B.

## Option B: automatic (GitHub Action, recommended for sub URLs)
Fetches your sub URLs on GitHub's servers every 6 hours, merges, dedupes and commits the result.
1. Repo -> Settings -> Secrets and variables -> Actions -> New repository secret:
   - `SOURCES`: your vless links and/or sub URLs, one per line (stays private)
   - `SUB_NAME`: a random string like `3f9a1c7e5b2d4a60` (becomes the file name)
   - Optional variable `TITLE`: profile name shown in apps
2. Actions tab -> "Build subscription" -> Run workflow (it then runs every 6 hours).
3. Give users `https://<user>.github.io/<repo>/sub/<SUB_NAME>`.
If every source fails, the previous file is kept.

## Limits
- Only vless:// links are kept (other protocols in a sub are dropped).
- No relay: users connect straight to your servers, and anyone with the sub URL can read the
  server addresses and UUIDs. A public repo also makes sub/ files public.
- No expiry, per-user control or server-side health checks. Apps like Hiddify/v2rayNG can auto-pick the fastest server.
- Scheduled Actions on a repo with no activity can be paused by GitHub after a while; re-enable them if so.
- Free Pages needs a public repo. Check GitHub's terms for your use.
