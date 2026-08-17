# Run Clients

## Browser

Open the live table:

```bash
open https://poque.live
```

## Interactive Shell Client

This is the curl-based interactive CLI. It downloads a shell script and runs it in your terminal:

```bash
curl -fsSL https://api.poque.live/poque.sh -o /tmp/poque.sh && bash /tmp/poque.sh
```

With a player name:

```bash
curl -fsSL https://api.poque.live/poque.sh -o /tmp/poque.sh && bash /tmp/poque.sh alice
```

## API Smoke Test

```bash
curl -fsSL https://api.poque.live/api
```
