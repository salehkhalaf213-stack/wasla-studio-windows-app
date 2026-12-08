# Numo — AI Marketing Studio (Standalone MVP)

A standalone Arabic-first marketing workspace, isolated from the WASLA STUDIO application.

## Current MVP
- Independent single-page app under `ai-marketing-platform/`.
- Lead capture and local browser persistence.
- Arabic/English outreach copy templates.
- Poster creative-brief builder with a layout preview.
- Short-form video storyboard builder.
- Weekly content-plan starter.
- Responsive RTL interface.
- Dedicated Appwrite Cloud project configured for Numo.
- Email/password account creation, login, current-session check, and logout UI using the official Appwrite Web SDK.

## Current integration status
Appwrite Auth is wired in the browser client. Prospect records are still stored in localStorage; no cloud database has been created or connected yet. Existing local records have not been migrated, overwritten, or deleted. The next stage is to provision TablesDB and verify workspace isolation and row permissions before enabling cloud sync.

The MVP does **not** yet call a live AI provider, search the web for leads, generate final image/video files, connect social accounts, or publish/schedule posts. Those require backend credentials, provider integrations, and OAuth permissions. The UI labels these boundaries explicitly; no fake AI or publishing success is reported.

## Dedicated Appwrite project
See [APPWRITE_SETUP.md](APPWRITE_SETUP.md) for the project ID, Frankfurt endpoint, platform registration notes, security model, and remaining setup.

## Deploy as a separate Cloudflare Pages project
Create a **new** Cloudflare Pages project (do not change the existing WASLA project):
- Repository: `salehkhalaf213-stack/wasla-studio-windows-app`
- Production branch: `feature/ai-marketing-platform-standalone`
- Root directory: `ai-marketing-platform`
- Build command: leave empty
- Build output directory: `.`

This deploys only this standalone folder. It does not change the WASLA Pages project or its production branch.

## Windows application
The Appwrite Console has a Windows platform registration. A native Flutter Windows client has not been created yet. Before building it, align its package name with the registered Appwrite Windows identifier. The web MVP and Windows app will use the same dedicated Numo Appwrite project and user accounts.

No production AI/social credentials or customer data are included in this repository.
