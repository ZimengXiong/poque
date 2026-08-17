---
layout: home

hero:
  name: P-O-Q-U-E
  text: Live Texas Hold'em, documented from deck to deployment.
  tagline: A single-room poker project with a browser table, API server, terminal clients, hand evaluation, and explicit AI-use notes.
  image:
    src: /chip.svg
    alt: POQUE poker chip
  actions:
    - theme: brand
      text: Play the Table
      link: https://poque.live
    - theme: alt
      text: Run a Client
      link: /run
    - theme: alt
      text: View API
      link: /gameplay-api

features:
  - icon: ♠
    title: Poker Architecture
    details: Cards, deck state, players, betting rounds, pots, seats, and turns are modeled in a server-authoritative Python room.
  - icon: ♦
    title: Texas Hold'em Rules
    details: Implements blinds, preflop, flop, turn, river, showdown, folded players, all-ins, side pots, and 5-out-of-7 evaluation.
  - icon: ♣
    title: Multiple Clients
    details: Browser UI, curl-driven interactive shell client, and a downloadable terminal UI all speak to the same live API.
  - icon: ♥
    title: Responsible AI Notes
    details: Documents prompting, verification, debugging, attribution, strategic fairness, and broader limits of generated code.
---

## What This Site Covers

This VitePress site is the project documentation for POQUE. It covers the live game system from the table UI down to the game engine:

- How the poker room is structured.
- How Texas Hold'em rules are represented.
- How to run the web, shell, and TUI clients.
- How the API protects hidden-card state.
- How the clients connect to the same authoritative room.

<div class="poker-callout">
The expected card display is conventional: hearts and diamonds are red; spades and clubs are black. Tens are emitted by the API as <code>10</code>, not display-normalized in the card component.
</div>
