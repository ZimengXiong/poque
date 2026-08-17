# Architecture

POQUE uses a server-authoritative architecture. Clients do not decide winners, deal cards, or inspect hidden cards. They join, keep alive, submit actions, and render the state returned by the API.

## Main Components

| Component | Role |
| --- | --- |
| `game.py` | Authoritative poker room: seats, deck, players, betting state, turns, pots, and showdown. |
| `main.py` | HTTP API boundary and simple admin/script endpoints. |
| `evaluator.c` | Fast hand evaluator used at showdown for 7-card Texas Hold'em hands. |
| `client-web` | React/Vite browser client for the live table UI. |
| `poque.sh` | Interactive curl/bash client for terminal demos. |
| `poque-tui` | Downloadable terminal UI binary. |

## Core Game Model

The room tracks:

- `players`: id, display name, seat, stack, cards, bet, invested chips, folded/all-in/connected state.
- `deck`: shuffled integer card ids.
- `community`: flop, turn, and river cards.
- `pot`, `current_bet`, and per-player invested amounts.
- `to_act` and `pending`: turn ownership and players who must respond.
- `stage`: lobby, preflop, flop, turn, river, showdown.

Cards, decks, players, chip pools, betting rounds, and state transitions are explicit program structures rather than client-side assumptions.

## Server Trust Boundary

Clients receive only the hole cards they are allowed to see. The API reveals:

- Your own cards when you request state with your `player_id`.
- Other players' cards only at showdown.
- Unknown cards as hidden placeholders before reveal.

This prevents a bot or UI client from gaining hidden-card information through normal API use.

## Hand Evaluation

At showdown, the Python room sends each live player's two hole cards plus the five community cards to the C evaluator. The evaluator chooses the best 5-card hand out of 7 and returns a ranked score plus hand name.

This covers the Texas Hold'em requirement: community cards, flop/turn/river structure, and accurate 5-out-of-7 evaluation.
