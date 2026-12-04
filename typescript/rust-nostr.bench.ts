import {
  Event,
  EventBuilder,
  Keys,
  Kind,
  SecretKey,
  Timestamp,
  loadWasmAsync,
  loadWasmSync,
} from "@rust-nostr/nostr-sdk";
import { finalizeEvent } from "nostr-tools";
import { hexToBytes } from "@noble/hashes/utils.js";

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

Deno.bench("SecretKey.generate", async (b) => {
  await loadWasmAsync();

  b.start();

  SecretKey.generate();

  b.end();
});

Deno.bench("new Keys", async (b) => {
  await loadWasmAsync();
  const secretKey = SecretKey.generate();

  b.start();

  new Keys(secretKey);

  b.end();
});

Deno.bench("signWithKeys", async (b) => {
  await loadWasmAsync();
  const keys = Keys.generate();

  b.start();

  new EventBuilder(new Kind(1), "")
    .customCreatedAt(Timestamp.fromSecs(1))
    .signWithKeys(keys);

  b.end();
});

Deno.bench("verify", async (b) => {
  await loadWasmAsync();
  const keys = Keys.generate();
  const event = new EventBuilder(new Kind(1), "")
    .customCreatedAt(Timestamp.fromSecs(1))
    .signWithKeys(keys);

  b.start();

  event.verify();

  b.end();
});

Deno.bench("verify with fromJson", async (b) => {
  await loadWasmAsync();
  const keys = Keys.generate();
  const event = finalizeEvent(
    { kind: 1, content: "", tags: [], created_at: 1 },
    hexToBytes(keys.secretKey.toHex()),
  );

  b.start();

  const json = JSON.stringify(event);
  Event.fromJson(json).verify();

  b.end();
});
