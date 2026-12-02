# HRIX

HRIX is a digital growth and technology solutions company serving creators and brands worldwide. The site uses Next.js App Router, TypeScript, Tailwind CSS, Supabase, Framer Motion and Lucide icons.

## Local setup

1. Install Node.js and dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and fill in the required Supabase and admin values below.
3. Run the migration in `supabase/migrations/20261202000000_leads_and_rate_limits.sql` against the Supabase project (paste the full file into the Supabase SQL Editor, or apply it with your Supabase migration workflow).
4. Start the site:

   ```bash
   npm run dev
   ```

   Visit http://localhost:3000.

The public creator and brand forms post to `/api/leads/creator` and `/api/leads/brand`. The server validates and stores each valid lead in Supabase. Row Level Security is enabled with no public table policies; the service-role key is used only by server code.

## Environment variables

Set these in `.env.local` for local work and in Vercel Project Settings → Environment Variables for deployment:

| Variable | Purpose |
| --- | --- |
| `SUPABASE_URL` | Supabase project URL for server-side service-role operations |
| `SUPABASE_SERVICE_ROLE_KEY` | Secret server-only key used to save and read leads |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase URL used by the existing Supabase client |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key used by the existing browser/server client |
| `ADMIN_PASSWORD` | Password for the separate `/admin/leads` inbox |
| `NEXT_PUBLIC_CLIENT_WHATSAPP_NUMBER` | Client-facing number used to open a prefilled `wa.me` link; include country code |
| `WHATSAPP_TOKEN` | WhatsApp Cloud API access token; leave empty until supplied by the client |
| `WHATSAPP_PHONE_NUMBER_ID` | WhatsApp Business phone number ID; leave empty until supplied by the client |
| `WHATSAPP_ADMIN_NUMBER` | Recipient number for automated lead templates, in international digits; leave empty until supplied by the client |
| `WHATSAPP_API_VERSION` | Graph API version, defaults to `v21.0` |

`NEXT_PUBLIC_SITE_URL` is an optional existing setting used as the base URL in `sitemap.xml` and `robots.txt`. `.env.local` is ignored by git. Never put the service-role key, admin password, or WhatsApp credentials in a `NEXT_PUBLIC_` variable.

## Admin lead inbox

Open `/admin/leads` and enter `ADMIN_PASSWORD`. A signed, httpOnly, same-site cookie expires after eight hours. The page and its API require this session; the existing Supabase-authenticated admin dashboard remains separate. Lead data is not included in the public sitemap and `/admin/` is disallowed in `robots.txt`.

## Activating WhatsApp automation

Lead capture and the visitor's optional “Send on WhatsApp” link work without the WhatsApp API credentials. To enable automated lead notifications, the client must provide:

1. A WhatsApp Cloud API access token for `WHATSAPP_TOKEN`.
2. The sending WhatsApp Business phone number ID for `WHATSAPP_PHONE_NUMBER_ID`.
3. The destination admin number, including country code, for `WHATSAPP_ADMIN_NUMBER`.
4. Approval in Meta WhatsApp Manager for both template names and exact English (`en`) placeholder order documented in [`docs/whatsapp-templates.md`](./docs/whatsapp-templates.md).

Add the three credentials to `.env.local` for local testing and to Vercel Project Settings → Environment Variables for production, then redeploy. Keep `WHATSAPP_API_VERSION=v21.0` unless the client's Meta setup requires a newer supported version. Until all three credentials are present, API delivery is skipped and each saved row is marked `not_configured`; provider failures mark the row `failed` without failing the visitor's submission.

## API examples

Run these against the local development server. Valid requests should return `{"success":true}` when Supabase is configured. Invalid requests return HTTP 400. The rate limit is five valid submissions per IP per hour.

### Creator lead — valid

```powershell
curl.exe --% -X POST http://localhost:3000/api/leads/creator -H "Content-Type: application/json" --data-raw "{\"fullName\":\"Jordan Lee\",\"whatsappNumber\":\"+14155552671\",\"socialHandle\":\"@jordancreates\",\"niche\":\"Travel\",\"followerRange\":\"Under 1,000\",\"location\":\"Lisbon, Portugal\",\"planInterest\":\"Not sure\",\"message\":\"Interested in learning more\"}"
```

### Creator lead — invalid (bad phone and missing required fields)

```powershell
curl.exe --% -X POST http://localhost:3000/api/leads/creator -H "Content-Type: application/json" --data-raw "{\"fullName\":\"Jordan Lee\",\"whatsappNumber\":\"555-1234\"}"
```

### Brand lead — valid

```powershell
curl.exe --% -X POST http://localhost:3000/api/leads/brand -H "Content-Type: application/json" --data-raw "{\"brandName\":\"Northstar Studio\",\"contactPerson\":\"Taylor Morgan\",\"whatsappNumber\":\"+442071838750\",\"businessEmail\":\"taylor@northstar.example\",\"websiteInstagram\":\"https://northstar.example\",\"monthlyBudget\":\"Under $1,000\",\"campaignGoal\":\"Launch a new product campaign\",\"message\":\"Please share your approach\"}"
```

### Brand lead — invalid (bad email and missing required fields)

```powershell
curl.exe --% -X POST http://localhost:3000/api/leads/brand -H "Content-Type: application/json" --data-raw "{\"brandName\":\"Northstar Studio\",\"contactPerson\":\"Taylor Morgan\",\"whatsappNumber\":\"+442071838750\",\"businessEmail\":\"not-an-email\"}"
```

## Manual verification checklist

- Submit a creator inquiry and a brand inquiry; confirm each appears in Supabase `public.leads` with the correct `type` and `payload`.
- With the WhatsApp API variables empty, confirm both rows have `whatsapp_status = 'not_configured'` and no `whatsapp_error`.
- Set `NEXT_PUBLIC_CLIENT_WHATSAPP_NUMBER`; verify the success screen's “Send on WhatsApp” opens a chat with the submitted details prefilled. Confirm the button is hidden when the variable is empty.
- Open `/admin/leads`, verify a wrong password is rejected and the correct password opens the inbox; confirm search, filters, details, copy phone, chat link and sign out.
- Check creator and brand forms and the admin inbox at a narrow/mobile viewport.
- Run `npm run lint`, `npm run typecheck`, and `npm run build`.

## Existing application

Existing authentication routes, Supabase tables, creator and brand onboarding, dashboards, and admin tools remain in the repository. Public website navigation now directs creator and brand inquiries to the lead forms; the legacy auth code is not deleted.
