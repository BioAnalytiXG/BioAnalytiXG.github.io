# Deployment Guide — BioAnalytiX Website

The Next.js site uses Vercel for production and Cloudflare DNS for
`bioanalytix.io`. Pushing to `main` triggers a production deployment.

> Traceability: Requirements 15.1 (single deploy target), 15.2 (domain
> repoint), 15.3 (Legacy exclusion).

## 1. Single deployment target: Vercel

The site is deployed to **Vercel as the single deployment target** (Requirement
15.1). No other target receives the build output.

Relevant artifacts:

- `vercel.json` — pins the framework preset to `nextjs`. Build command and
  output directory are intentionally left to Vercel's Next.js auto-detection,
  which is the supported, correct default for the App Router.
- `package.json` — `build` script is `next build` (the standard Vercel build).

### One-time project setup

1. In Vercel, create one project and link it to this repository.
2. Set the Production Branch to `main` (Settings → Git). A push to `main`
   produces exactly one production deployment; all other branches/PRs produce
   isolated preview deployments.
3. Leave Framework Preset as **Next.js** (matches `vercel.json`). Do not
   override Build Command or Output Directory.

## 2. Server-only environment variables

All form submission secrets are **server-only** and read inside Server Actions
(`app/actions/*`) and the server-side strategy (`lib/forms.ts`,
`lib/rate-limit.ts`). None are prefixed with `NEXT_PUBLIC_`, so they are never
shipped in the client bundle (Requirements 15.4, 6.5).

See `.env.example` for the authoritative list and inline notes. Summary:

| Variable | Required | Used by | Notes |
| --- | --- | --- | --- |
| `RESEND_API_KEY` | Yes | `submit-contact.ts`, `submit-beta.ts`, `lib/email.ts` | Resend API key. Form submissions are emailed to the per-form inbox. If unset, the action returns a generic delivery failure and retains input. |
| `GOOGLE_SHEETS_SPREADSHEET_ID` | Yes | `submit-beta.ts`, `lib/submissions-store.ts` | Target private Google Sheet id. Beta/careers/collaboration requests are appended as rows. If unset, the action returns a generic failure and retains input. |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | Yes | `lib/submissions-store.ts` | Service-account email; the sheet must be shared with it as Editor. |
| `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` | Yes | `lib/submissions-store.ts` | Service-account private key (escaped `\n` is normalized). |
| `GOOGLE_SHEETS_RANGE` | Optional | `lib/submissions-store.ts` | Append range / tab. Default `Submissions!A:G`. |
| `RATE_LIMIT_WINDOW_SECONDS` | Optional | `lib/rate-limit.ts` | Rolling window in seconds. Clamped 1–3600. Default 60. |
| `RATE_LIMIT_MAX_SUBMISSIONS` | Optional | `lib/rate-limit.ts` | Max submissions per window. Clamped 1–1000. Default 5. |

### Form delivery setup

- **Contact / careers / beta / collaboration → email (Resend).** Create a
  Resend account, verify the `bioanalytix.info` domain, and add `RESEND_API_KEY`.
  Each form has its own mailbox (defined in `lib/email.ts` → `FORM_MAILBOX`): its
  internal notification is delivered there and its auto-confirmation is sent from
  that same address, with the visitor's address as reply-to.

  | Form | Internal notification → | Confirmation from |
  | --- | --- | --- |
  | Contact | `info@bioanalytix.info` | `info@bioanalytix.info` |
  | Careers | `careers@bioanalytix.info` | `careers@bioanalytix.info` |
  | Gnosis AI beta | `beta@bioanalytix.info` | `beta@bioanalytix.info` |
  | Orasis AI collaboration | `partnerships@bioanalytix.info` | `partnerships@bioanalytix.info` |
- **Beta / careers / collaboration → private Google Sheet.** All three intakes
  share one application form (`/beta`, `/careers`, `/data-partner`) and are
  appended as rows to a private Google Sheet, tagged by type (Beta access /
  Careers / Collaboration). Setup:
  1. In Google Cloud, create a project, enable the **Google Sheets API**, and
     create a **service account**; generate a JSON key.
  2. Put the key's `client_email` in `GOOGLE_SERVICE_ACCOUNT_EMAIL` and its
     `private_key` in `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY`.
  3. Create a Google Sheet with a header row in `A1:G1`:
     `timestamp, type, fullName, email, organization, role, message`. Put its id
     in `GOOGLE_SHEETS_SPREADSHEET_ID` and name the tab `Submissions` (or set
     `GOOGLE_SHEETS_RANGE`).
  4. **Share the sheet with the service-account email as Editor.** The sheet
     stays private to you and the service account.

### Configuring them in Vercel

1. Project → Settings → **Environment Variables**.
2. Add each variable above for the **Production** (and **Preview**, if desired)
   environments. Keep them as plain (encrypted-at-rest) environment variables;
   do not add a `NEXT_PUBLIC_` prefix.
3. Redeploy after changing values so the new environment is picked up.

Never commit real secret values. `.env.example` documents names only.

## 3. Legacy/ exclusion (defense in depth)

The legacy GitHub Pages site under `Legacy/` is excluded from the build and the
deployed output so that no file or path under `Legacy/` is reachable in the
deployed site (Requirement 15.3). Three independent mechanisms enforce this:

1. **`.vercelignore`** — excludes `Legacy/` from the upload sent to Vercel, so
   the files are not part of the build context.
2. **`next.config.ts` → `outputFileTracingExcludes`** — excludes
   `./Legacy/**/*` from Next.js output file tracing, so nothing under `Legacy/`
   is traced into the serverless/deployed output.
3. **`tsconfig.json` → `exclude: ["node_modules", "Legacy"]`** — keeps the
   legacy files out of TypeScript compilation/type-checking.

Because `Legacy/` lives outside the `app/` tree, the App Router never maps a
route to it. No real deploy is required to confirm the configuration: verifying
the three settings above (plus a successful `next build`) is sufficient.

## 4. Domain migration

1. Attach `bioanalytix.io` to the existing Vercel production project. Add
   `www.bioanalytix.io` as a permanent redirect to the apex.
2. In Cloudflare, use the project's recommended apex and www CNAME records
   in DNS-only mode. Verify HTTPS for both hostnames before switching traffic.
3. Verify the new domain in Zoho Mail and Resend. Confirm all four form
   addresses can receive and send mail. Keep the previous inboxes active.
4. Deploy the site and run `npm run check:seo`. Verify that the previous
   apex and www hostnames redirect permanently to the corresponding paths
   on `https://bioanalytix.io`, preserving query strings.
5. Verify the new properties, submit the sitemap in Google Search Console
   and Bing Webmaster Tools, and notify Google of the move. Keep the old
   verification records and redirects in place.

## 5. Pre-deploy verification checklist

- [ ] `npm run build` completes successfully.
- [ ] `vercel.json` present with `framework: "nextjs"`.
- [ ] Server-only env vars configured in Vercel (no `NEXT_PUBLIC_` prefix).
- [ ] `Legacy/` excluded via `.vercelignore`, `outputFileTracingExcludes`, and
      `tsconfig.json`.
- [ ] HTTPS works on the new domain and its www redirect.
- [ ] Zoho Mail and Resend are ready for all four addresses.
