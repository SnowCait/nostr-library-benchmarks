import {
  EventBuilder,
  Keys,
  Kind,
  loadWasmAsync,
  loadWasmSync,
} from "npm:@rust-nostr/nostr";
import { finalizeEvent } from "nostr-tools";
import { hexToBytes } from "npm:@noble/hashes@2.4.0/utils.js";
import { Event } from "npm:@rust-nostr/nostr";

Deno.bench("loadWasmSync", () => {
  loadWasmSync();
});

Deno.bench("loadWasmAsync", async () => {
  await loadWasmAsync();
});

Deno.bench("generate", async (b) => {
  await loadWasmAsync();

  b.start();

  Keys.generate();

  b.end();
});

Deno.bench("toEvent", async (b) => {
  await loadWasmAsync();
  const keys = Keys.generate();
  const kind = new Kind(1);

  b.start();

  new EventBuilder(kind, "", []).toEvent(keys).asJson();

  b.end();
});

Deno.bench("verify", async (b) => {
  await loadWasmAsync();
  const keys = Keys.generate();
  const kind = new Kind(1);
  const event = new EventBuilder(kind, "", []).toEvent(keys);

  b.start();

  event.verify();

  b.end();
});

Deno.bench("verify with fromJson", async (b) => {
  await loadWasmAsync();
  const keys = Keys.generate();
  const event = finalizeEvent(
    { kind: 1, content: "", tags: [], created_at: 0 },
    hexToBytes(keys.secretKey.toHex()),
  );

  b.start();

  const json = JSON.stringify(event);
  Event.fromJson(json).verify();

  b.end();
});
