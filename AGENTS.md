<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- All comic/product content lives in `src/lib/catalog.ts`, sourced from the live storyavenuecomics.com; never invent lore, prices or reviews — use labeled placeholders.
- Cart is client-only (localStorage via `src/lib/cart.tsx`) until a payment provider is connected; checkout stays disabled and labeled demo, never simulated.
- Each universe page is a thin route rendering the shared `UniversePage`; per-universe accent comes from `.theme-*` classes setting `--mood`.
- Scope scene-divider typography overrides through an opt-in `SceneCut` prop so requested homepage adjustments do not alter other approved dividers.
