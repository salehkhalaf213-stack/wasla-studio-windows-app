# Numo — Appwrite setup

This backend is dedicated to Numo. It must not connect to, import from, or modify any WASLA/QENTRIVO Supabase project.

## Current provisioning status

- Provider selected: Appwrite Cloud
- Target plan: Free ($0/month)
- Cloud project: **not created yet**
- Project ID / endpoint: pending creation by the account owner
- No API keys, payment method, or credentials are stored in this repository.

Create the project at https://cloud.appwrite.io/console and name it `numo-ai-marketing`. Select the Free plan. Choose a region close to the expected users and record the exact endpoint shown by Appwrite; do not guess the region hostname.

Add a Web platform with these hostnames:
- `localhost` for local testing
- The dedicated Numo production hostname after it is deployed

Do not add the WASLA production domain unless Numo is intentionally hosted there (it should remain a separate Pages project).

## Connect the static MVP

1. Copy `appwrite-config.example.js` to `appwrite-config.js`.
2. Set the endpoint and project ID from the Numo Appwrite Console.
3. Load the official Appwrite Web SDK before `appwrite-client.js`:
   `https://cdn.jsdelivr.net/npm/appwrite@29.5.0`
4. Load `appwrite-config.js`, then `appwrite-client.js`.
5. Do not commit a real config file if it contains anything beyond the public endpoint and project ID. Keep API keys and provider credentials server-side.

The browser client scaffold exposes Appwrite Account, TablesDB, Storage, ID, and Query only after valid project configuration is supplied. It does not claim a live connection until then.

## Free plan budget

Current published limits checked 2026-12-08:
- $0/month
- 2 GB storage, 5 GB bandwidth
- 1 database and 1 bucket per project
- 500,000 database reads and 250,000 writes per month
- 75,000 monthly active users
- 2 Functions and 750,000 executions per month
- 50 MB maximum file size
- No daily database backups on Free
- Free projects may pause after one week of inactivity

Limits can change; re-check https://appwrite.io/pricing before production launch. At the free limit, Appwrite may freeze/deny affected operations; do not assume unlimited overage.

## Initial database design (one TablesDB database)

Create one database named `numo_main` and these tables. Use a generated unique row ID for every row.

| Table | Purpose | Important columns |
|---|---|---|
| workspaces | Customer workspaces | name, ownerUserId, plan, createdAt |
| memberships | User-to-workspace roles | workspaceId, userId, role, status |
| prospects | Leads and business research | workspaceId, name, company, website, email, phone, industry, status, notes, source |
| campaigns | Outreach and marketing campaigns | workspaceId, name, channel, objective, status, scheduledAt |
| assets | Poster/video metadata | workspaceId, campaignId, kind, storageFileId, mimeType, sizeBytes, status |
| content_items | Content calendar entries | workspaceId, campaignId, assetId, channel, caption, scheduledAt, status |

Use typed columns and indexes for `workspaceId`, `userId`, `status`, and `scheduledAt` where appropriate. Add optional columns only as features are implemented.

## Security rules — mandatory before real customer data

- Require Appwrite authentication for all private workspace data.
- Enforce workspace membership and role checks for every read/write.
- Never enable broad public read/write permissions on prospect, campaign, asset, or content tables.
- Set row-level permissions and validate workspace membership on the server for sensitive operations.
- Keep AI provider keys, social OAuth client secrets, and Appwrite API keys in Function/server environment variables only.
- Do not trust a client-supplied workspaceId without checking the signed-in user's membership.
- Use private storage permissions for generated assets.

## Function allocation under the Free plan

Only two functions are available per project:
1. `numo-ai-gateway`: server-side AI provider calls, quota checks, and secret handling.
2. `numo-social-jobs`: approved publishing/scheduling jobs and provider callbacks.

This is a proposed allocation, not deployed functions. Actual social publishing depends on each platform's API review and OAuth approval.

## Media limitation

The Free plan's single bucket and 50 MB per-file limit are suitable for early poster assets and small previews, but not a dependable home for full-length generated video. Store video metadata in Appwrite and choose a separate media-storage/CDN provider before enabling larger video exports.

## Safe next steps

1. Owner creates the Appwrite Cloud account/project and shares only the region endpoint and Project ID (never an API key).
2. Add the public project configuration and verify authentication.
3. Create the database/tables and test permissions with two separate test users/workspaces.
4. Only then migrate the MVP's local prospect records to authenticated cloud persistence.
5. Add AI/media/social providers after their credentials and budget are explicitly approved.
