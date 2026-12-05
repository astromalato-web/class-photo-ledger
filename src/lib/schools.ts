import { z } from "zod";

export const LEGACY_SCHOOL_ID = "00000000-0000-4000-8000-000000000001";
export const LEGACY_SCHOOL_CODE = "HLT-BHSSS";
export const SCHOOL_COOKIE = "holeta_school";
export const normalizeSchoolCode = (code: string) => code.trim().toUpperCase();
export const schoolCodeSchema = z.string().transform(normalizeSchoolCode).pipe(z.string().regex(/^[A-Z0-9][A-Z0-9-]{2,19}$/, "Use 3–20 letters, numbers or hyphens."));
export const newSchoolSchema = z.object({ code: schoolCodeSchema, name: z.string().trim().min(3).max(150) });
export type SchoolSummary = { id: string; code: string; name: string; logo_path: string | null; status: "active" | "pending" | "disabled" };
export const LEGACY_SCHOOL: SchoolSummary = { id: LEGACY_SCHOOL_ID, code: LEGACY_SCHOOL_CODE, name: "Burka Harbu Special Secondary School", logo_path: "/school-logo.jpg", status: "active" };

/** Fail closed: no new school may reach the legacy exam engine during rollout. */
export function assertLegacySchoolCode(code: string | undefined) {
  if (code !== undefined && code !== LEGACY_SCHOOL_CODE) throw new Error("This school's exam portal is not enabled yet. Return to school selection.");
}
export function schoolCanUsePortal(school: SchoolSummary | null) {
  return school?.id === LEGACY_SCHOOL_ID && school.code === LEGACY_SCHOOL_CODE && school.status === "active";
}
