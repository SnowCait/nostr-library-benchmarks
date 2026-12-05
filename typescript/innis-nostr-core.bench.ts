import {
  createLocalSigner,
  generateSecretKey,
  verifyEventSignature,
} from "@innis/nostr-core";

const seckey = generateSecretKey();
const signer = createLocalSigner(seckey);
const signed = await signer.signEvent({
  kind: 1,
  content: "",
  tags: [],
  created_at: 1,
});
if (!signed.success) {
  throw new Error("Failed to prepare signed event");
}
const event = signed.value;

Deno.bench("generateSecretKey", () => {
  generateSecretKey();
});

Deno.bench("createLocalSigner", () => {
  createLocalSigner(seckey);
});

Deno.bench("signEvent", async () => {
  await signer.signEvent({ kind: 1, content: "", tags: [], created_at: 1 });
});

Deno.bench("verifyEventSignature", () => {
  verifyEventSignature(event);
});
