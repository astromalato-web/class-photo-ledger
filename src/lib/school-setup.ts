import { z } from "zod";
import { LEGACY_SCHOOL_ID } from "./schools";

export const setupRoles = ["admin", "director", "teacher"] as const;
export type SetupRole = (typeof setupRoles)[number];
export const setupRoleLabels: Record<SetupRole, string> = { admin: "School IT Admin", director: "Director", teacher: "Teacher" };
export const schoolSetupAccessSchema = z.object({ schoolId: z.string().uuid(), passcode: z.string().min(1).max(200) });
export const schoolStaffSchema = z.object({
  role: z.enum(setupRoles),
  teacherId: z.string().trim().toUpperCase().max(40).default(""),
  fullName: z.string().trim().max(150).default(""),
  password: z.string().min(8, "Use at least 8 characters for the password.").max(100),
}).superRefine((data, ctx) => {
  if (data.role !== "teacher") return;
  if (!/^[A-Z0-9][A-Z0-9-]{2,39}$/.test(data.teacherId)) ctx.addIssue({ code: "custom", path: ["teacherId"], message: "Teacher ID must be 3–40 letters, numbers or hyphens." });
  if (data.fullName.length < 3) ctx.addIssue({ code: "custom", path: ["fullName"], message: "Enter the teacher's full name." });
});
export const saveSchoolStaffSchema = schoolSetupAccessSchema.extend({
  approval: z.string().min(1).max(200), staff: schoolStaffSchema,
});
export function staffSetupKey(staff: { role: SetupRole; teacherId: string }) {
  return staff.role === "teacher" ? staff.teacherId : staff.role;
}
export function assertPendingSchoolSetup(school: { id: string; status: string } | null) {
  if (!school || school.id === LEGACY_SCHOOL_ID || school.status !== "pending") throw new Error("Only additional schools awaiting setup can be configured here.");
}
export type SchoolStaffSummary = { role: SetupRole; staff_key: string; full_name: string; updated_at: string };