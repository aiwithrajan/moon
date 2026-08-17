# Lunara

**Private eligibility passes on Midnight.**

Prove you qualify. Never reveal why.

This repo is the **Level 1 — New Moon** seed for
[New Moon to Full: Monthly Moonshots on Midnight](https://www.risein.com/programs/new-moon-to-full-monthly-moonshots-on-midnight).

Start in the dark. Ship in the light.

---

## Why this idea

Public chains are bad at the most common real-world check: *are you allowed in?*

Venues, DAOs, landlords, and student discounts all need a yes/no. Today that yes/no is bought with a photocopy of a passport, a payslip, or a Discord screenshot. The verifier learns **who you are** and **the exact number**, not just that you cleared the bar.

Midnight is built for the opposite shape:

| Stays private (witness / circuit input) | Goes on-chain (ledger) |
| --- | --- |
| Secret key | Holder commitment (domain-separated hash) |
| Exact age, income, tenure, GPA | Public threshold (e.g. 18) |
| Why you qualify | Pass count + spent nullifiers |

**Lunara** is a reusable pass: one Compact pattern, many bars. Level 1 ships an adult-eligibility pass (`threshold = 18`). Later phases swap the bar (income band, membership score, years of service) without changing the privacy model.

This is not a Hello World message store. It is the smallest contract that is still a **product**: a zero-knowledge door.

---

## Level 1 deliverable

Program bar: *toolchain, first Compact contract, deploy on Preview/Preprod, seed initial idea.*

| Requirement | This repo |
| --- | --- |
| Toolchain | Compact `0.31.1`, language `0.23` (see `.compact-version`) |
| First contract | `contracts/lunara.compact` — `mintPass`, `proveHolder`, `retirePass` |
| Compile | `npm run compile` (verified: 3 circuits, ZK keys generated) |
| Deploy path | Preview / Preprod steps below |
| Seeded idea | This README + [docs/IDEA.md](docs/IDEA.md) |

### Privacy that the contract actually enforces

`mintPass(attribute)` takes a **private** `Uint<32>`. Compact circuit parameters are private by default. The attribute is compared to `threshold` inside the circuit and **never assigned to a ledger field**. The chain only learns:

1. A proof that `attribute >= threshold` held.
2. A **nullifier** so that secret cannot mint twice.
3. A **holder id** (`persistentHash("lunara:holder:v1" || sk)`) so the same person can later prove ownership without doxxing a wallet.

`proveHolder` regenerates the holder id from the local witness. If it matches, you are the holder. The secret key never appears on-chain.

---

## Toolchain

Requires [Compact](https://docs.midnight.network/getting-started/installation) and Node 22+.

```bash
curl --proto '=https' --tlsv1.2 -LsSf \
  https://github.com/midnightntwrk/compact/releases/latest/download/compact-installer.sh | sh

# reload PATH, then pin the compiler this repo was built against
compact update 0.31.1
compact --version
compact compile --version
```

Compile the contract:

```bash
npm run compile
```

Expected:

```
Compiling 3 circuits:
```

Artifacts land in `contracts/managed/lunara/` (`contract/`, `keys/`, `zkir/`, `compiler/`). That folder is gitignored; compile locally before deploy.

---

## Deploy on Preview / Preprod

Follow the same wallet + proof-server path as Midnight's
[Hello World Preprod guide](https://docs.midnight.network/guides/deploy-mn-app).

1. Create a Midnight wallet (Lace / 1AM) on **Preview** or **Preprod**.
2. Fund **tNIGHT** from the faucet:
   - Preview: https://midnight-tmnight-preview.nethermind.dev/
   - Preprod: https://midnight-tmnight-preprod.nethermind.dev/
3. Delegate **tDUST** in the wallet (required to pay for proving/compute).
4. Copy the env template and put **one** secret in it:

```bash
cp .env.preprod.example .env.preprod   # or .env.preview.example
```

5. Compile (`npm run compile`), start a proof server, and submit deploy + `mintPass` against the public indexer — same flow as `example-hello-world` `yarn test:preprod` / `yarn test:preview`.

Record the contract address in `deployment.json` (gitignored) once it lands. Level 2 wires Lace to that address.

---

## Contract map

```text
mintPass(attribute)   private attribute >= public threshold
                      spend nullifier, write holder commitment, bump passCount

proveHolder()         regenerate holder id from local secret; assert match

retirePass()          holder clears the visible slot; nullifier stays spent
```

Source of truth: [`contracts/lunara.compact`](contracts/lunara.compact).  
Witness (local secret): [`contracts/witnesses.ts`](contracts/witnesses.ts).

---

## Moon cycle (how this grows)

| Phase | Program | Lunara |
| --- | --- | --- |
| 🌑 L1 New Moon | First contract | This repo |
| 🌒 L2 Waxing Crescent | Frontend + Lace | Mint / prove / retire UI, never show the attribute |
| 🌓 L3 First Quarter | Production dApp | Tests, CI, issuer-signed attestations instead of self-asserted attributes |
| 🌓 Idea The Turn | Commit to a problem | Selective-disclosure access (see [docs/IDEA.md](docs/IDEA.md)) |
| 🌔 L4 Waxing Gibbous | MVP on Preprod | Live pass for one real gate (age **or** income band **or** DAO tenure) |
| 🌕 L5 Full Moon | 50 Preprod users | Feedback loop, pass explorer that only shows counts + nullifiers |
| 🌝 L6 Supermoon | Mainnet | 20 real users, brand, issuer onboarding |

---

## License

Apache-2.0. Compact contract and product copy are original to this moonshot.
