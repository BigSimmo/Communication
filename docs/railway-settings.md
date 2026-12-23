# Railway settings after 1 January 2027

Railway stops reading `railway.json` on **1 January 2027** (hard cutoff). From then on only the settings stored on the service count.

On 23 December 2026 the stored settings for `@workspace/tc-reference` (production) were set to match `railway.json`: start command, health check, restart policy and watch patterns. Before that the stored start command was the development server, so the first release after the cutoff would have served the wrong thing. The build command already matched.

After the cutoff, editing `railway.json` does nothing by itself. Make the same change to the stored settings: Railway, project Communication, service `@workspace/tc-reference`, Settings. Then check the next release starts with `pnpm --filter @workspace/tc-reference start`.
