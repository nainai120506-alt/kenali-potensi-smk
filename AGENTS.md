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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture
- Preserve the five public TanStack routes and Indonesian educational content; use validated URL search for the shared field → major → detail flow so browser history and direct links remain usable.
- Keep the fixed major catalogue in src/lib/jurusan.ts (new-major specifications in src/lib/jurusan-baru.ts) and scoring in src/lib/quiz.ts, with rule tests under src/test; synchronize catalogue releases with Lovable Cloud major_catalog so static quiz definitions and stored details agree.
- Read public major details one row at a time through catalog.functions.ts using a publishable-key client and SELECT-only RLS; cache by major ID with TanStack Query to avoid privileged or whole-table detail reads.
- Store photographs, illustrations, and logos as original-format binary files under public/images and reference them with /images paths so Git clones and external deployments need no Lovable asset service; keep the favicon at public/favicon.png.
