# Codex Development Log Summary

This page summarizes how Codex assisted development of POQUE, based on local Codex logs read from:

- `/home/zimengx/.codex/history.jsonl`
- `/home/zimengx/.codex/sessions/2026/05/28/*.jsonl`

The logs show Codex being used as an implementation and operations assistant rather than only as a code generator. It inspected the running services, edited source files, rebuilt assets, restarted containers, configured Caddy routes, and updated Cloudflare DNS/Tunnel settings.

## Main Development Threads

| Area | Codex Assistance |
| --- | --- |
| Backend deployment | Located the POQUE Python service, Caddy routes, Docker Compose services, and Cloudflare Tunnel setup. |
| API/game debugging | Investigated poker API behavior, evaluator errors, restart/reset flow, and client/server state handling. |
| Browser client | Inspected the React/Vite client, diagnosed table layout bugs, patched seat rendering, rebuilt, and restarted `poque-client`. |
| Card rendering | Traced rank and suit display issues from UI symptoms to backend serialization and card component behavior. |
| Terminal clients | Verified the interactive shell client and replaced the publicly served TUI binary with the latest uploaded executable. |
| Documentation | Created this VitePress docs site, added a poker-themed design, deployed it at `docs.poque.live`, and removed presentation-only material. |
| Cloudflare operations | Added `docs.poque.live`, wildcard `*.poque.live`, DNS records, and Tunnel ingress rules. |

## Notable Fixes From The Logs

### Table Layout

Codex inspected `src/App.tsx`, `src/components/PlayerSeat.tsx`, and `src/index.css` after a screenshot showed clipped seats. The root issue was that the UI generated seat classes beyond the defined CSS positions. Codex changed the visual table to use a bounded 8-seat ring and added the missing position styles.

### Card Encoding

The logs show a correction from a display-side workaround to a root fix. Tens were initially showing as `T`; Codex traced this to backend card serialization in `game.py`, changed public card text to emit `10`, and kept evaluator-specific `T` encoding separate for the C evaluator.

### Suit Colors

The UI had four-color-deck assumptions. Codex updated the card renderer/CSS expectations to conventional colors:

- Hearts: red
- Diamonds: red
- Spades: black
- Clubs: black

### TUI Distribution

Codex compared the root `poque-tui` binary with the previously served copy, verified checksums, copied the newer binary into the web client public assets, rebuilt the Vite app, restarted the client container, and confirmed the public download hash matched the new root executable.

### Docs Deployment

Codex created a VitePress docs app, started a `poque-docs` service, added a Caddy route for `docs.poque.live`, then used the Cloudflare API to add the missing DNS and Tunnel ingress records. It later added wildcard `*.poque.live` routing so future subdomains can be handled mostly by Caddy/service configuration.

## Verification Work

The logs show Codex repeatedly verified changes with:

- `npm run build`
- `docker compose restart`
- `docker compose ps`
- container health checks
- `curl` checks against `poque.live`, `api.poque.live`, and `docs.poque.live`
- file hash comparisons for the TUI binary
- `rg` searches to confirm removed documentation text was no longer present

## Boundaries

Codex did not replace the project owner’s design direction. The logs show the user steering product decisions, including:

- switching docs from MkDocs to VitePress
- requiring a poker theme
- replacing presentation material with product documentation
- updating the served TUI binary
- requesting wildcard subdomain support

Codex handled implementation, deployment, debugging, and verification steps in response to those directions.
