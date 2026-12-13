# switchroom-web

Landing page for Switchroom. *Your own agent. Built on Hermes.* Switchroom is an opinionated distribution of [Hermes Agent](https://github.com/NousResearch/hermes-agent); source lives in [`switchroom/switchroom`](https://github.com/switchroom/switchroom).

## Stack

[Astro](https://astro.build) static output — inline CSS, self-hosted fonts and small scripts for the mobile menu, linked switchboard keys and a simulated Bot Desktop handoff. `src/examples.ts` supplies the fictional walkthroughs. The capture gallery at `/shots/` uses its own legacy CSS for older screenshots and produces the current social images. See [brand guidelines](docs/BRAND.md).

```bash
npm install
npm run dev      # local dev server
npm run build    # → dist/
npm run preview  # serve dist/ locally
# Optional, with Playwright installed per scripts/capture.mjs, from a second shell
node scripts/test-interactions.mjs http://localhost:4321
```

## Deploy

Static files behind nginx. Deployed via Coolify → Cloudflare Tunnel → Pixsoul server. The `Dockerfile` is multi-stage: `node:22-alpine` builds `dist/`, `nginx:1.27-alpine` serves it (config in `nginx.conf`). Coolify just builds the Dockerfile — no pipeline change needed.

- **Primary:** https://switchroom.ai
- **Alias:** https://switchroom.io

## Copy

Product claims come from the Switchroom source README and `reference/` docs (`switchroom/switchroom`). Don't invent product claims here: if the source repo doesn't ship it, it doesn't go on the page. Chat mockups use synthetic data only; never paste real chats, household names or chat IDs.

Outbound product links live in `src/site.ts`; `REPO` is the single place to change them.
