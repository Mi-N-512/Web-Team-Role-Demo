<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/banner-dark.png">
    <img src="docs/images/banner-light.png" width="820" alt="Team Role Demo: A small browser JavaScript module exercise that prompts for a member name and role, adds them to five sample entries, and displays the resulting list.">
  </picture>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-d97706?logo=javascript&logoColor=white" alt="JavaScript">
</p>

<p align="center">
  <a href="#see-it-in-action">See it in action</a> ·
  <a href="#main-features">Features</a> ·
  <a href="#build-and-run">Build and run</a>
</p>

A small browser JavaScript module exercise that prompts for a member name and role, adds them to five sample entries, and displays the resulting list.

## See it in action

<table>
  <tr>
    <td align="center" width="100%"><img src="docs/screenshots/team.png" width="640" alt="The team list: The browser asks for a name and a role, then adds that person to five sample members. Here, &quot;Sam&quot; and &quot;Tester&quot; were entered."></td>
  </tr>
  <tr>
    <td align="center"><b>The team list.</b> The browser asks for a name and a role, then adds that person to five sample members. Here, &quot;Sam&quot; and &quot;Tester&quot; were entered.</td>
  </tr>
</table>

<details>
<summary><b>About these pictures</b></summary>

- The pictures come from the real pages, running on a local computer.

</details>

## Main features

- Separate team and role arrays imported into `main.js`.
- Name and role collected with browser prompts; state lasts only for the current page load.
- Renderer warns about unequal array lengths and uses “No role” for missing roles.
- User-provided text is rendered using text nodes, avoiding HTML injection.

This is a revision exercise, not a persistent team-management system. There is no database, login, editing UI, server API or multi-user synchronization. Cancelled prompts are not specially handled.

## Build and run

`index.html` is the entry point. `main.js`, `team.js`, `roles.js` and `utils.js` use native ES modules. No third-party dependencies or build step are required. Use a current browser; Python 3 can serve the files locally. Node.js 22+ runs the regression test.

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080`. Serve over HTTP so module loading works reliably.

```powershell
npm test
```

<details>
<summary><b>Technical notes</b></summary>

### Verification and repairs

The Node test passed for literal rendering of HTML-shaped input and the missing-role fallback, using a small DOM stub. This is not a real-browser end-to-end test. The original `innerHTML` insertion in the renderer was replaced with `textContent`, and the document title now describes the exercise. No external configuration is needed.

### Source preparation and security

Published as a clean snapshot. No original Git history was found for this exercise. Originals remain untouched. Only the new sanitized snapshot is published, with a GitHub noreply author; original commit hashes are not preserved. No existing remote history is rewritten.

Local environment files, old TLS certificates/private keys, personal account bindings, machine settings, dependency installations and build output are excluded. Configuration templates intentionally contain no working credentials. Supply resources belonging to you; discovered original credentials were never used. Only a credential's owner can revoke it. The presence of credential-shaped data does not establish that it is active.

</details>
