import { readFile } from "node:fs/promises";
import init, { initSync, verify } from "@nostter/nostr-verify";
import { finalizeEvent, generateSecretKey } from "nostr-tools";

const wasm = new URL(
  "./nostr_verify_bg.wasm",
  import.meta.resolve("@nostter/nostr-verify"),
);
const wasmBytes = await readFile(wasm);

// Both initializers return the existing WASM exports once initialized.
await init({ module_or_path: wasmBytes });

Deno.bench("init", async () => {
  await init({ module_or_path: wasmBytes });
});

Deno.bench("initSync", () => {
  initSync({ module: wasmBytes });
});

Deno.bench("verify", (b) => {
  const seckey = generateSecretKey();
  const event = finalizeEvent(
    { kind: 1, content: "", tags: [], created_at: 1 },
    seckey,
  );

  b.start();

  const valid = verify(event);

  b.end();

  if (!valid) {
    throw new Error("Expected the signed event to be valid");
  }
});
