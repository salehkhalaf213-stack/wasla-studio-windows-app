# Numo — Appwrite setup

This Appwrite project is dedicated to Numo. It must not connect to, import from, or modify any WASLA/QENTRIVO Supabase project.

## Provisioned project

- Provider: Appwrite Cloud
- Target plan: Free ($0/month); no paid resources approved
- Project name: `numo-ai-marketing`
- Project ID: `6b1811870013d0402ec6`
- Region: Frankfurt (`fra`)
- API endpoint: `https://fra.cloud.appwrite.io/v1`
- Registered client apps: Numo Web and Numo Windows
- Browser SDK: official Appwrite Web SDK `29.0.0`
- No API keys, payment method, or AI/social provider credentials are stored in this repository.

The endpoint above is copied from the Appwrite-generated Windows setup instructions. Do not use the concatenated project/region label shown in the console header as the API endpoint.

## Client configuration

The public project configuration is stored in `appwrite-config.js`:
- endpoint
- projectId

These are public identifiers required by a browser SDK, not secrets. Never place an Appwrite API key, AI provider key, OAuth client secret, or social publishing token in this file or any browser bundle.

The page loads the official SDK from:
`https://cdn.jsdelivr.net/npm/appwrite@29.0.0`

Then it loads `appwrite-config.js` and `appwrite-client.js`.

The current implementation supports:
- Create account with email/password
- Create email/password session
- Read current account session
- Delete current session (logout)

This is an authentication connection only. Prospect records still remain in browser localStorage. No local records have been migrated, uploaded, overwritten, or deleted. Cloud database sync remains disabled until the database schema and row-level permissions are provisioned and tested.

## Registered platform notes

- Web platform: registered through Appwrite Console; `localhost` is used for local testing. Add only the dedicated Numo production hostname when it is deployed.
- Windows platform: registered in the Console as `Numo Windows`. Appwrite's Flutter Windows setup expects the registered package name to match the Flutter app's `pubspec.yaml` package name. The current MVP is still a static HTML app and no Flutter Windows source has been created yet. Before enabling native Windows SDK traffic, verify and if necessary update the registered package identifier to the exact value used by the Windows build.

Do not add the WASLA production domain or change the existing WASLA Cloudflare Pages project.

## Initial database design — pending

Create one TablesDB database named `numo_main` and these tables only after confirming the Free project resource limits. Use generated unique row IDs.

| Table | Purpose | Important columns |
|---|---|---|
| workspaces | Customer workspaces | name, ownerUserId, plan, createdAt |
| memberships | User-to-workspace roles | workspaceId, userId, role, status |
| prospects | Leads and business research | workspaceId, name, company, website, email, phone, industry, status, notes, source |
| campaigns | Outreach and marketing campaigns | workspaceId, name, channel, objective, status, scheduledAt |
| assets | Poster/video metadata | workspaceId, campaignId, kind, storageFileId, mimeType, sizeBytes, status |
| content_items | Content calendar entries | workspaceId, campaignId, assetId, channel, caption, scheduledAt, status |

Use typed columns and indexes for `workspaceId`, `userId`, `status`, and `scheduledAt` where appropriate. The database has not yet been created.

## Security rules — mandatory before real customer data

- Require Appwrite authentication for all private workspace data.
- Enforce workspace membership and role checks for every read/write.
- Never enable broad public read/write permissions on prospect, campaign, asset, or content tables.
- Set row-level permissions and validate workspace membership on the server for sensitive operations.
- Never trust a client-supplied `workspaceId` without checking the signed-in user's membership.
- Use private storage permissions for generated assets.
- Keep AI provider keys, social OAuth client secrets, and Appwrite API keys in Function/server environment variables only.

## Function allocation under the Free plan

Two functions are proposed, not deployed:
1. `numo-ai-gateway`: server-side AI provider calls, quota checks, and secret handling.
2. `numo-social-jobs`: approved publishing/scheduling jobs and provider callbacks.

Actual social publishing depends on each platform's API review and OAuth approval.

## Media limitation

The Free plan's 50 MB per-file limit is not a dependable home for full-length generated video. Store video metadata in Appwrite and choose a separate media-storage/CDN provider before enabling larger video exports.

## Safe next steps

1. Confirm Appwrite email/password authentication from the Numo login panel.
2. Create the database and tables in the Console.
3. Configure and test row-level permissions with two separate test users/workspaces.
4. Add cloud persistence only after the permission tests pass.
5. Migrate local prospects only after an explicit backup/export and user confirmation.
6. Add AI/media/social providers only after their credentials and budgets are explicitly approved.
