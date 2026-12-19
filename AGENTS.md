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

## Linting

The `lint` script runs Oxlint with the rules in `oxlint.config.ts`.
Run it after changing code and fix each finding in the code: do not disable a
rule, add an ignore or add a cast. Fix type errors first.

Common findings:

- Unhandled promise: `await` it, return it or give it a `.catch()`. Use `void`
  only when a failure needs no handling.
- `as` cast: check the value instead.
- `sort()` or `reverse()`: use `toSorted()` or `toReversed()`.
- Impure render: read the clock, random values and refs in an effect or a
  handler.
- Component defined inside a component: move it to module level.
- File over 600 lines: move a component, hook or helper into its own file.

## Project rules
- Shared header/footer live in src/components/site-chrome.tsx and wrap <Outlet /> in __root.tsx. Why: one place for site navigation.
- The header uses a current-page dropdown linking to the six separate routes; ScrollToTop handles page-top resets and any remaining hash links. Why: each topic stays on its own page instead of collecting all content on the homepage.
- Contact details live only in src/lib/site.ts. Why: one place to swap demo details for real ones.
- All marketing copy, plans and checklists live in src/lib/content.ts; page sections are components under src/components/home/ that take a `heading` flag. Why: one page can show a section once or twice without repeating its title.
- Use BrandLogo from src/components/logo.tsx for the same uploaded logo lockup in every placement, without recoloring or retyping its wordmark; derive the favicon from its standalone symbol. Why: preserve consistent owner-approved artwork.
- Keep page content fully opaque; do not add scroll-reveal opacity animations or initially hidden content. Why: sections must stay readable while scrolling in either direction on desktop and mobile.
