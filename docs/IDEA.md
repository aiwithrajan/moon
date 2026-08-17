# Lunara — seeded idea

Program: [New Moon to Full: Monthly Moonshots on Midnight](https://www.risein.com/programs/new-moon-to-full-monthly-moonshots-on-midnight)

Phase: **Level 1 — New Moon** (seed the idea; first Compact contract)

---

## One sentence

Lunara is a **private eligibility pass**: you prove a hidden number clears a public bar, and Midnight never learns the number.

---

## The problem

Access checks are everywhere and they are all over-sharing.

- A club needs “18+”, not a date of birth.
- A landlord needs “income ≥ 3× rent”, not a full payslip.
- A DAO needs “member for 90 days”, not a doxxed wallet graph.
- A student discount needs “enrolled”, not a university email sitting in a CSV.

On transparent ledgers, putting the check on-chain means putting the **evidence** on-chain. Off-chain, the verifier becomes a honey-pot of PII. Neither is acceptable for a privacy-first network.

---

## Why Midnight (not a generic L2)

Compact makes the privacy boundary a compiler rule:

- Circuit inputs are private unless you `disclose()` them.
- Witnesses (`localSecretKey`) never leave the user's machine.
- `persistentHash` with domain separation gives a stable **holder id** and a separate **nullifier** so minting is one-per-secret without publishing the secret.

Lunara is designed around that boundary, not around a public `message` string. If the attribute ever appeared on the ledger, the product would be wrong.

---

## Level 1 product slice

Self-attested attribute + public threshold. Enough to:

- Learn the toolchain.
- Ship a real ZK circuit (`attribute >= threshold`).
- Deploy on Preview/Preprod.
- Show reviewers the privacy split in 40 lines of Compact.

Honest limit: Level 1 does **not** yet have a trusted issuer. Anyone can mint if they feed a number ≥ 18 into the circuit. That is intentional New Moon scope. The Turn / Level 3 adds issuer commitments (hash of `{attribute, issuer_sig, nonce}` in a Merkle tree) so the proof is “an issuer attested this” rather than “I typed 21”.

---

## What is public vs private

**Public (safe to show a block explorer)**

- `threshold` — the bar (18 in this deploy)
- `passCount` — how many passes exist
- `spentNullifiers` — anti-replay set (nullifiers are *meant* to be revealed)
- `holder` — commitment, not an identity
- `passState` — vacant / issued

**Private (must never hit the ledger)**

- Wallet / DApp secret key
- Exact attribute (age, salary, tenure, …)
- Future issuer signatures and raw credentials

---

## Who pays / who uses it

| User | Why they care |
| --- | --- |
| Holder | Walks through a gate without handing over a document |
| Verifier (venue, DAO, landlord) | Gets a cryptographic yes/no, zero PII retention |
| Issuer (school, payroll, DAO) | Level 3+: attest once, reused across verifiers |

Revenue later (not Level 1): issuer subscriptions, verifier API, optional shielded fee per mint.

---

## Why this wins Level 1

1. **Native to Midnight** — range-style eligibility is a textbook ZK product, not a token with a privacy label.
2. **Small enough to finish** — three circuits, one witness, compiles on Compact 0.31.1.
3. **Big enough to finish the moon** — same contract idea scales to Lace UI, CI, 50 test users, and mainnet issuers.
4. **Memorable** — one line: *prove you qualify, never reveal why.*

---

## Non-goals (this month)

- Full identity wallet / DID stack
- Historic Merkle issuer registry (Level 3)
- Multi-attribute compound proofs (age AND residency)
- Mainnet users (Level 6)

---

## Name

**Lunara** — lunar, because the program is a moon cycle; *lar* as in household/guardian. A pass you carry in the dark and show only as light: a proof, not a file.
