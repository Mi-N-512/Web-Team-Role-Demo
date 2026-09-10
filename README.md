# Team Role Demo

A small browser JavaScript module exercise that prompts for a member name and role, adds them to five sample entries, and displays the resulting list.

## Implemented behavior

- Separate team and role arrays imported into `main.js`.
- Name and role collected with browser prompts; state lasts only for the current page load.
- Renderer warns about unequal array lengths and uses “No role” for missing roles.
- User-provided text is rendered using text nodes, avoiding HTML injection.

This is a revision exercise, not a persistent team-management system. There is no database, login, editing UI, server API or multi-user synchronization. Cancelled prompts are not specially handled.

## Structure and setup

`index.html` is the entry point. `main.js`, `team.js`, `roles.js` and `utils.js` use native ES modules. No third-party dependencies or build step are required. Use a current browser; Python 3 can serve the files locally. Node.js 22+ runs the regression test.

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080`. Serve over HTTP so module loading works reliably.

```powershell
npm test
```

## Verification and repairs

The Node test passed for literal rendering of HTML-shaped input and the missing-role fallback, using a small DOM stub. This is not a real-browser end-to-end test. The original `innerHTML` insertion in the renderer was replaced with `textContent`, and the document title now describes the exercise. No external configuration is needed.

## Source preparation and security

Published as a clean snapshot. No original Git history was found for this exercise. Originals remain untouched. Only the new sanitized snapshot is published, with a GitHub noreply author; original commit hashes are not preserved. No existing remote history is rewritten.

Local environment files, old TLS certificates/private keys, personal account bindings, machine settings, dependency installations and build output are excluded. Configuration templates intentionally contain no working credentials. Supply resources belonging to you; discovered original credentials were never used. Only a credential's owner can revoke it. The presence of credential-shaped data does not establish that it is active.
