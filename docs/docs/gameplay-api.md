# Gameplay & API

## Game Flow

1. Players join the single room.
2. An admin or client starts the hand.
3. The server posts blinds.
4. Players act preflop.
5. The server advances through flop, turn, and river as betting rounds close.
6. The hand ends by everyone folding except one player, or by showdown.
7. The server awards the pot and records events.

## Card Encoding

Cards are rank plus suit:

| Suit | Symbol | Color |
| --- | --- | --- |
| Spades | `s` / ♠ | black |
| Hearts | `h` / ♥ | red |
| Diamonds | `d` / ♦ | red |
| Clubs | `c` / ♣ | black |

Ranks are `2` through `10`, then `J`, `Q`, `K`, `A`.

Examples: `As`, `10d`, `Jh`, `7c`.

## Useful Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api` | API metadata and route summary. |
| `GET` | `/api/state?player_id=<id>` | Current room state. Viewer id reveals that player's hole cards. |
| `POST` | `/api/join` | Join the room with a display name. |
| `POST` | `/api/keepalive` | Keep a joined player connected. |
| `POST` | `/api/leave` | Leave the room. |
| `POST` | `/api/action` | Submit fold, check, call, bet, raise, or all-in. |
| `POST` | `/api/admin/start` | Start the next hand. |
| `POST` | `/api/admin/reset` | Clear the room and return to lobby. |

```bash
curl -fsSL https://api.poque.live/api
```
