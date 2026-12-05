import { PrivateKeySigner } from "applesauce-signers";

const signer = new PrivateKeySigner();

Deno.bench("new PrivateKeySigner", () => {
  new PrivateKeySigner();
});

Deno.bench("getPublicKey", async () => {
  await signer.getPublicKey();
});

Deno.bench("signEvent", async () => {
  await signer.signEvent({ kind: 1, content: "", tags: [], created_at: 1 });
});
