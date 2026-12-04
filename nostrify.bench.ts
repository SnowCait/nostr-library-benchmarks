import { NSecSigner } from "npm:@nostrify/nostrify@0.55.1";
import { generateSecretKey } from "nostr-tools";

const seckey = generateSecretKey();

Deno.bench("NSecSigner", () => {
    new NSecSigner(seckey);
});

Deno.bench("getPublicKey", async (b) => {
    const seckey = generateSecretKey();
    const signer = new NSecSigner(seckey);

    b.start();

    await signer.getPublicKey(); // Internally, call getPublicKey of nostr-tools

    b.end();
});

Deno.bench("signEvent", async (b) => {
    const seckey = generateSecretKey();
    const signer = new NSecSigner(seckey);

    b.start();

    await signer.signEvent({ kind: 1, content: "", tags: [], created_at: 0 }); // Internally, call finalizeEvent of nostr-tools

    b.end();
});
