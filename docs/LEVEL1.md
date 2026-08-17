# Level 1 checklist — New Moon

Matches the Rise In phase: *Setup & First Contract: Toolchain, first Compact contract, deploy on Preview/Preprod, seed initial idea.*

- [x] Idea seeded: private eligibility pass ([docs/IDEA.md](./IDEA.md))
- [x] Compact toolchain documented (compiler **0.31.1**, language **0.23**)
- [x] First contract: [`contracts/lunara.compact`](../contracts/lunara.compact)
- [x] Local compile: `npm run compile` (circuits `mintPass`, `proveHolder`, `retirePass`)
- [x] Witness for local secret: [`contracts/witnesses.ts`](../contracts/witnesses.ts)
- [x] Preview / Preprod env templates and faucet links in the README
- [ ] Record Preview or Preprod contract address in local `deployment.json` after faucet + DUST
