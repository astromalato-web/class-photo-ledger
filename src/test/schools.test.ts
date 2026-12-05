import { describe, expect, it } from "vitest";
import { assertLegacySchoolCode, LEGACY_SCHOOL, LEGACY_SCHOOL_CODE, newSchoolSchema, schoolCanUsePortal, schoolCodeSchema } from "@/lib/schools";
import { issueCapability, verifyCapability } from "@/lib/admin-capability";

describe("school IDs", () => {
  it("normalizes school IDs before checking uniqueness", () => {
    expect(schoolCodeSchema.parse(" hlt-bhsss ")).toBe("HLT-BHSSS");
  });
  it("rejects unsafe IDs rather than accepting a path as a school", () => {
    expect(schoolCodeSchema.safeParse("../student").success).toBe(false);
    expect(newSchoolSchema.safeParse({ code: "HLT-02", name: "Holeta School" }).success).toBe(true);
  });
});
describe("school rollout access boundaries", () => {
  it("preserves access for existing devices without a school selection", () => {
    expect(() => assertLegacySchoolCode(undefined)).not.toThrow();
  });
  it("keeps Burka Harbu operational under its own school ID", () => {
    expect(LEGACY_SCHOOL_CODE).toBe("HLT-BHSSS");
    expect(() => assertLegacySchoolCode("HLT-BHSSS")).not.toThrow();
    expect(schoolCanUsePortal(LEGACY_SCHOOL)).toBe(true);
  });
  it("rejects another school's selected ID before reaching academic records", () => {
    expect(() => assertLegacySchoolCode("HLT-02")).toThrow();
  });
  it("fails closed on malformed or empty selected IDs", () => {
    expect(() => assertLegacySchoolCode("")).toThrow();
    expect(() => assertLegacySchoolCode("hlt-bhsss")).toThrow();
    expect(() => assertLegacySchoolCode("../../HLT-BHSSS")).toThrow();
  });
  it("does not mount an academic portal for a pending school", () => {
    expect(schoolCanUsePortal({ ...LEGACY_SCHOOL, status: "pending" })).toBe(false);
  });
  it("does not unlock another school merely because its status says active", () => {
    expect(schoolCanUsePortal({ ...LEGACY_SCHOOL, id: "00000000-0000-4000-8000-000000000002", code: "HLT-02" })).toBe(false);
  });
  it("rejects disabled and unknown schools", () => {
    expect(schoolCanUsePortal({ ...LEGACY_SCHOOL, status: "disabled" })).toBe(false);
    expect(schoolCanUsePortal(null)).toBe(false);
  });
  it("requires school-registration approval for the specific school", async () => {
    const approval = await issueCapability("test-secret", "register-school", "HLT-02", 1000);
    expect(await verifyCapability("test-secret", approval, "register-school", "HLT-02", 1000)).toBe(true);
    expect(await verifyCapability("test-secret", approval, "register-school", "HLT-03", 1000)).toBe(false);
    expect(await verifyCapability("test-secret", approval, "reset-face", "HLT-02", 1000)).toBe(false);
    expect(await verifyCapability("other-secret", approval, "register-school", "HLT-02", 1000)).toBe(false);
  });
});
