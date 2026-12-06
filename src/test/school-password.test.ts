import { webcrypto } from "node:crypto";
import { expect, it, vi } from "vitest";
import { hashSchoolPassword } from "@/lib/school-password.server";

it("stores salted password hashes instead of plaintext passwords", async () => {
  vi.stubGlobal("crypto", webcrypto);
  try {
    const first = await hashSchoolPassword("test-password", "test-server-secret");
    const second = await hashSchoolPassword("test-password", "test-server-secret");
    expect(first).toMatch(/^hmac-sha256-pbkdf2\$100000\$[a-f0-9]{32}\$[a-f0-9]{64}$/);
    expect(first).not.toContain("test-password");
    expect(first).not.toBe(second);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("refuses password storage without the server-held secret", async () => {
  await expect(hashSchoolPassword("test-password", "")).rejects.toThrow();
});