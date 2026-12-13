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

- Keep the booking flow client-side and explicitly demonstrative until official inventory, payment QR and payment approval are connected; never imply payment or receipt delivery happened from a local upload.
- Share booking calculations and travel rules in a browser-safe module with concrete unit tests so all eight screens use the same fare.
- Use dedicated content routes for institutional information and help, and semantic glass tokens for the mobile booking shell.
