import type { WitnessContext } from "@midnight-ntwrk/compact-runtime";
import type { Ledger } from "./managed/lunara/contract/index.js";

/**
 * Local-only state. The secret never leaves the user's machine.
 * Circuits read it through the `localSecretKey` witness.
 */
export type LunaraPrivateState = {
  readonly secretKey: Uint8Array;
};

export const createLunaraPrivateState = (
  secretKey: Uint8Array
): LunaraPrivateState => ({
  secretKey,
});

export const witnesses = {
  localSecretKey: ({
    privateState,
  }: WitnessContext<Ledger, LunaraPrivateState>): [
    LunaraPrivateState,
    Uint8Array,
  ] => [privateState, privateState.secretKey],
};
