import { initNostrWasm } from "nostr-wasm";
import { bytesToHex } from "@noble/hashes/utils.js";

Deno.bench("initNostrWasm", async () => {
  await initNostrWasm();
});

Deno.bench("generateSecretKey", async (b) => {
  const nostr = await initNostrWasm();

  b.start();

  nostr.generateSecretKey();

  b.end();
});

Deno.bench("getPublicKey", async (b) => {
  const nostr = await initNostrWasm();
  const seckey = nostr.generateSecretKey();

  b.start();

  nostr.getPublicKey(seckey);

  b.end();
});

Deno.bench("finalizeEvent", async (b) => {
  const nostr = await initNostrWasm();
  const seckey = nostr.generateSecretKey();
  const pubkey = bytesToHex(nostr.getPublicKey(seckey));

  b.start();

  nostr.finalizeEvent({
    kind: 1,
    pubkey,
    content: "",
    tags: [],
    created_at: 1,
    id: "",
    sig: "",
  }, seckey);

  b.end();
});

Deno.bench("verifyEvent", async (b) => {
  const nostr = await initNostrWasm();
  const seckey = nostr.generateSecretKey();
  const pubkey = bytesToHex(nostr.getPublicKey(seckey));
  const event = {
    kind: 1,
    pubkey,
    content: "",
    tags: [],
    created_at: 1,
    id: "",
    sig: "",
  };
  nostr.finalizeEvent(event, seckey);

  b.start();

  nostr.verifyEvent(event);

  b.end();
});
