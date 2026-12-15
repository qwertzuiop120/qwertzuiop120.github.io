# VLESS Subscription Builder (GitHub Pages)

GitHub Pages only serves static files, so it CANNOT run the relay/stabilizer
(no Node.js, no WebSocket proxying). This version builds a multi-server subscription instead.

## Setup
1. Create a GitHub repo and upload these files. Use a PRIVATE-looking random file name for subs (the builder does this).
2. Settings -> Pages -> Deploy from branch -> `main` / root.
3. Open `https://<user>.github.io/<repo>/`, paste your VLESS links, click Build.
4. Save the generated file into `sub/`, commit.
5. Give users `https://<user>.github.io/<repo>/sub/<filename>` as a subscription URL.

## Limits
- No relay: users connect straight to your original server(s), and your server addresses/UUIDs are
  visible to anyone who has the sub URL (and to anyone if the repo is public).
- No health checks, expiry, or per-user control. Failover is done by the client app (choose
  auto/fastest server in Hiddify, v2rayNG, etc.).
- Free Pages needs a public repo; a private repo needs a paid GitHub plan. Check GitHub's terms for your use.
