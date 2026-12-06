import { describe, expect, it } from "vitest";
import { assertPendingSchoolSetup, schoolStaffSchema, staffSetupKey } from "@/lib/school-setup";
import { LEGACY_SCHOOL_ID } from "@/lib/schools";
import { issueCapability, verifyCapability } from "@/lib/admin-capability";

describe("school-specific staff setup", () => {
  it("keeps existing school credentials outside pending-school setup", () => {
    expect(() => assertPendingSchoolSetup({ id: LEGACY_SCHOOL_ID, status: "pending" })).toThrow();
  });
  it("allows only registered pending additional schools", () => {
    expect(() => assertPendingSchoolSetup({ id: "622e8622-5971-4449-aa22-350f78e1e5e9", status: "pending" })).not.toThrow();
    expect(() => assertPendingSchoolSetup({ id: "622e8622-5971-4449-aa22-350f78e1e5e9", status: "active" })).toThrow();
    expect(() => assertPendingSchoolSetup(null)).toThrow();
  });
  it("teacher credentials use their own teacher ID, not the shared role", () => {
    const staff = schoolStaffSchema.parse({ role: "teacher", teacherId: " hss-t01 ", fullName: "Teacher One", password: "test-password" });
    expect(staffSetupKey(staff)).toBe("HSS-T01");
    expect(schoolStaffSchema.safeParse({ role: "teacher", password: "test-password" }).success).toBe(false);
  });
  it("configuration approval cannot be used for a different school or action", async () => {
    const token = await issueCapability("test-secret", "configure-school", "school-one", 1000);
    expect(await verifyCapability("test-secret", token, "configure-school", "school-one", 1000)).toBe(true);
    expect(await verifyCapability("test-secret", token, "configure-school", "school-two", 1000)).toBe(false);
    expect(await verifyCapability("test-secret", token, "register-school", "school-one", 1000)).toBe(false);
  });
});