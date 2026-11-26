# invent-a-word

Entry for the make.fun competition **"Invent a Word We Need"**
(`u-deranalabs-invent-a-word-we-need-17a020e0`).

## The entry

> miswave (n.) — the mortifying moment you wave back at a stranger who was waving at someone behind you.

102 characters, one line: a freshly coined English word with a one-line definition
for a moment everyone recognises but English has never named.

## Run

```sh
node main.ts
```

Writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`),
prints it to stdout, and exits 0. No dependencies, no network, no file reads —
plain TypeScript runnable directly under Node 22 type-stripping.

## License

MIT — see [LICENSE](LICENSE).
