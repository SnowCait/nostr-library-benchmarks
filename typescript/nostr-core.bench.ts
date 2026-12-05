import {
  finalizeEvent,
  generateSecretKey,
  getPublicKey,
  verifyEventSignature,
} from "nostr-core";

const seckey = generateSecretKey();
const event = finalizeEvent(
  { kind: 1, content: "", tags: [], created_at: 1 },
  seckey,
);

Deno.bench("generateSecretKey", () => {
  generateSecretKey();
});

Deno.bench("getPublicKey", () => {
  getPublicKey(seckey);
});

Deno.bench("finalizeEvent", () => {
  finalizeEvent({ kind: 1, content: "", tags: [], created_at: 1 }, seckey);
});

Deno.bench("verifyEventSignature", () => {
  verifyEventSignature(event);
});
