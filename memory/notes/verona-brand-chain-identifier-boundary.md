---
title: Verona branding preserves chain-precise XION identifiers
type: convention
scope: "**/*.md"
confidence: 0.99
sources: [89]
updated: 2026-12-23
---
Use Verona / $VERONA for current narrative and token display, but preserve exact technical identifiers required by the existing network.
`others/rebrand-from-xion.md:10,27-43` explicitly defines this as a brand/ticker rename, not a token or contract migration: `xiond`, `uxion`, chain IDs, and existing contract addresses remain unchanged.
`developers/tools/daemon-cli.md:125-133,153-157` demonstrates the boundary: Verona instructions still execute `xiond` with `uxion` amounts and fees.
Review rename edits for accidental changes to executable commands or chain configuration rather than treating every remaining XION-derived identifier as stale branding.
Historical explanations and the “Previously $XION” token description are intentional (`others/rebrand-from-xion.md:58`).
