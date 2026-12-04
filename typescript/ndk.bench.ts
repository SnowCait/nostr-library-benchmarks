import NDK, { NDKEvent, NDKPrivateKeySigner } from "@nostr-dev-kit/ndk";
import { generateSecretKey } from "nostr-tools";

const signerSecretKey = generateSecretKey();

Deno.bench("NDKPrivateKeySigner.generate", () => {
  NDKPrivateKeySigner.generate();
});

Deno.bench("new NDKPrivateKeySigner", () => {
  new NDKPrivateKeySigner(signerSecretKey);
});

Deno.bench("sign", async (b) => {
  const seckey = generateSecretKey();
  const signer = new NDKPrivateKeySigner(seckey);
  const ndk = new NDK({ signer });

  b.start();

  const event = new NDKEvent(ndk);
  event.kind = 1;
  event.content = "";
  event.tags = [];
  event.created_at = 1;
  await event.sign(); // Internally, call finalizeEvent of nostr-tools

  b.end();
});

Deno.bench("verifySignature", async (b) => {
  const seckey = generateSecretKey();
  const signer = new NDKPrivateKeySigner(seckey);
  const ndk = new NDK({ signer });
  const event = new NDKEvent(ndk);
  event.kind = 1;
  event.content = "";
  event.tags = [];
  event.created_at = 1;
  await event.sign();

  b.start();

  event.verifySignature(false);

  b.end();
});
