# Deployment

The live site is https://hie.linagupta.com, hosted on Cloudflare. Merging to `main`
does **not** update it. Run `npm run deploy` from an up-to-date `main`.

## How it works on Cloudflare

- `npm run build` copies the public files into `dist/`. Only what's listed in `scripts/build.mjs` is published.
- Pages are static files. `worker/index.js` runs only for `/api/*`, which handles the provider request form.
- Settings are in `cloudflare.config.ts`. `wrangler.config.ts` only names the `dist` folder.
- The form emails the address in the `REQUEST_TO` secret. It's never stored in the repo.

## Commands

```bash
npm install       # once
npm start         # simple local server, without the form
npm run dev       # local copy of the Cloudflare site, with the form
npm test          # tests for the form
npm run preview   # deploy a preview to a separate address
npm run deploy    # deploy to the live site
```

`preview` and `deploy` need a Cloudflare sign-in: `npx cf auth login`.

`npm run dev` needs a `.dev.vars` file containing `REQUEST_TO=you@example.com`. Local
runs don't send real email.

## Secrets

Put `REQUEST_TO` in a file outside the repo, as JSON, and pass it the first time you deploy:

```bash
npm run deploy -- --secrets-file /path/to/secrets.json
```

The address must be a verified destination address in the Cloudflare account.

## Moving to a new domain

1. Add the domain to the Cloudflare account and set it up under Email Sending.
2. Update the address in `cloudflare.config.ts` (three places) and `scripts/build.mjs`.
3. Update the address in `README.md`, `package.json` and this file.
4. Deploy.
5. Turn off the old address: remove its custom domain from the Worker and its Email Sending setup.
