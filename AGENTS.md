<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All app data (users, courses, teachers, plans, attendance, announcements) lives in `src/lib/store.ts`, saved in browser localStorage. Why: the owner asked for a free demo with no paid backend.
- Shared look (header, footer, page hero, button/field classes) lives in `src/components/site/Layout.tsx`; all pages reuse it. Why: one consistent black/gold style.
- Student/teacher/admin views are tabs inside the single `/dashboard` route, chosen by the signed-in user's role.
- Visitor site is one page (`/`) with section ids top/about/courses/works/announcements/contact; nav uses `<Link to="/" hash>`. Only signin/register/dashboard are separate routes.
- Shared logo rendering stays in `Logo.tsx`, with the supplied source and CDN fallback; motion media stays in `LogoMotionCard.tsx` with viewport loading and playback controls. Why: consistent branding without loading video on the home page.
- Dark/bright theme: `.dark`/`.light` class on <html>, light tokens in `html.light` in styles.css, choice in localStorage `biiftu-theme`, applied pre-paint by a script in __root head; toggle in `ThemeToggle.tsx`. Why: no flash, one token set for all pages.
