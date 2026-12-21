# Website discovery

## Before a release

Run `npm run build` and `npm start`. In another terminal run
`npm run check:seo -- http://127.0.0.1:3000`.
The check fetches the sitemap, visits every listed page, reads JSON-LD and
canonical metadata, checks the social images, and tests the product redirect,
FAQ, partnership form markup and public text and JSON summaries. It never submits forms.

Keep the following files in sync with approved public information.

- `lib/site-config.ts` holds page metadata, partners and dated press releases.
- `lib/team.ts` holds the bios and profile links.
- `lib/discovery.ts` supplies the product FAQ, development status and AI summaries.
- `app/share/[slug]/route.tsx` generates 1200 × 630 social previews.

Check product availability and certification wording against the company's approved
status before publication. Keep the talent pool separate from open positions.
Only use job markup on real vacancy pages.

## After deployment

1. Run `npm run check:seo` against production. The site uses
   [www.bioanalytix.info](https://www.bioanalytix.info/) as the canonical host.
2. Use the existing verified property in [Google Search Console](https://search.google.com/search-console)
   and [Bing Webmaster Tools](https://www.bing.com/webmasters/). If HTML verification
   is needed, set the public meta tag content values in Vercel as
   `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION`, then redeploy.
3. Submit [the sitemap](https://www.bioanalytix.info/sitemap.xml) to both.
   Request recrawls for the homepage, About, Orasis AI and Terms pages. Inspect
   the old products path for a 308 redirect and retired product paths for a 404.
   Check the chosen canonical and monitor stale snippets after recrawling.
4. Check the homepage, product and a press release in the
   [Schema Markup Validator](https://validator.schema.org/). Check mobile
   performance on [PageSpeed Insights](https://pagespeed.web.dev/).
5. In Vercel traffic and firewall logs, review successful requests and 403/429
   responses for Googlebot, Bingbot, OAI-SearchBot, PerplexityBot and Claude-SearchBot.
   Public robots rules alone cannot confirm successful visits. Keep training
   permissions a separate decision and verify crawler identity before changing
   firewall rules.

## Reporting

GA4 uses the existing consent banner. In DebugView check `generate_lead` on
successful contact and partnership submissions, `job_interest` on careers,
`ai_referral` on recognized referring domains, and `web_vital` for LCP, INP and CLS.
Register event-scoped dimensions for `form_type`, `provider`, `metric_name` and
`metric_rating`, and a custom metric for `metric_value`. Separate CLS (unitless)
from LCP and INP (milliseconds). Mark `generate_lead` as a key event.
AI referral counts miss visits without a referrer. Review monthly alongside
search clicks, impressions, branded queries and partnership inquiries.

The **Website discovery checks** workflow runs monthly on the first day at
07:15 UTC when enabled on the default branch. It can also run manually.
The optional citation job makes four billable [web search requests](https://developers.openai.com/api/docs/guides/tools-web-search)
per run only when configured. Set the GitHub Actions secret `OPENAI_API_KEY` and
then the variable `DISCOVERY_MODEL` to an available model supporting web search.
Remove the variable to disable it. Review the citation-samples artifact for
source URLs, accuracy of development status, company mentions and official site
citations. Treat responses as untrusted text. The samples represent that model
and those questions only. Compare the same questions manually on other services.
