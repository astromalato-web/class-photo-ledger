/** Versioned, salted password hashes for pending-school onboarding; never legacy plaintext credentials. */
// Workers cap a PBKDF2 call at 100,000 iterations; a server-held HMAC pepper
// additionally prevents password guessing from a database-only disclosure.
const ITERATIONS = 100_000;
const hex = (bytes: Uint8Array) => Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");

export async function hashSchoolPassword(password: string, serverSecret: string) {
  if (!serverSecret) throw new Error("School credential protection is unavailable.");
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const pepper = await crypto.subtle.importKey("raw", new TextEncoder().encode(serverSecret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const material = await crypto.subtle.sign("HMAC", pepper, new TextEncoder().encode(`school-staff-password:${password}`));
  const key = await crypto.subtle.importKey("raw", material, "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: ITERATIONS, hash: "SHA-256" }, key, 256);
  return `hmac-sha256-pbkdf2$${ITERATIONS}$${hex(salt)}$${hex(new Uint8Array(bits))}`;
}