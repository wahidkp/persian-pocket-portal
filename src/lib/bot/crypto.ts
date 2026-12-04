// AES-256-GCM helpers built on Web Crypto so they run in the edge runtime.

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): Uint8Array {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(padded.padEnd(Math.ceil(padded.length / 4) * 4, "="));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function encryptionKey(): Promise<CryptoKey> {
  const secret = process.env["SESSION_SECRET"] ?? process.env["SUPABASE_SERVICE_ROLE_KEY"];
  if (!secret) {
    throw new Error("SESSION_SECRET is required to encrypt server credentials.");
  }
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(secret) as unknown as BufferSource,
  );
  return crypto.subtle.importKey("raw", digest, "AES-GCM", false, ["encrypt", "decrypt"]);
}

export async function encryptSecret(plainText: string): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await encryptionKey();
  const encrypted = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: iv as unknown as BufferSource },
      key,
      new TextEncoder().encode(plainText) as unknown as BufferSource,
    ),
  );
  // Web Crypto appends the 16-byte auth tag to the ciphertext.
  const tag = encrypted.slice(encrypted.length - 16);
  const body = encrypted.slice(0, encrypted.length - 16);
  return `v1:${toBase64Url(iv)}:${toBase64Url(tag)}:${toBase64Url(body)}`;
}

export async function decryptSecret(cipherText: string): Promise<string> {
  const [version, ivText, tagText, encryptedText] = cipherText.split(":");
  if (version !== "v1" || !ivText || !tagText || !encryptedText) {
    throw new Error("Encrypted server credential has an unsupported format.");
  }
  const iv = fromBase64Url(ivText);
  const tag = fromBase64Url(tagText);
  const body = fromBase64Url(encryptedText);
  const joined = new Uint8Array(body.length + tag.length);
  joined.set(body);
  joined.set(tag, body.length);
  const key = await encryptionKey();
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: iv as unknown as BufferSource },
    key,
    joined as unknown as BufferSource,
  );
  return new TextDecoder().decode(plain);
}
