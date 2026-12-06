import { createServerOnlyFn } from "@tanstack/react-start";
import { setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireLegacySchool } from "./schools.server";
import { requireAdminPin } from "./identity";
import { verifyCapability } from "./admin-capability";
import { assertPendingSchoolSetup, staffSetupKey, type schoolSetupAccessSchema, type saveSchoolStaffSchema, type SchoolStaffSummary } from "./school-setup";
import { hashSchoolPassword } from "./school-password.server";

const setupAccess = createServerOnlyFn(async (input: z.infer<typeof schoolSetupAccessSchema>) => {
  requireLegacySchool();
  requireAdminPin(input.passcode, process.env["IT_ADMIN_PASSCODE"]);
  setResponseHeader("Cache-Control", "private, no-store");
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: school, error } = await supabaseAdmin.from("schools").select("id,status").eq("id", input.schoolId).maybeSingle();
  if (error) throw new Error("Could not check this school's setup status.");
  assertPendingSchoolSetup(school);
  return supabaseAdmin;
});

export const readSchoolStaffSetup = createServerOnlyFn(async (input: z.infer<typeof schoolSetupAccessSchema>) => {
  const sb = await setupAccess(input);
  const { data, error } = await sb.from("school_staff_setup").select("role,staff_key,full_name,updated_at").eq("school_id", input.schoolId).order("role").order("staff_key");
  if (error) throw new Error("Could not load staff setup. Please try again.");
  return (data ?? []) as SchoolStaffSummary[];
});

export const saveSchoolStaffSetup = createServerOnlyFn(async (input: z.infer<typeof saveSchoolStaffSchema>) => {
  const sb = await setupAccess(input);
  const secret = process.env["SUPABASE_SERVICE_ROLE_KEY"];
  if (!secret || !(await verifyCapability(secret, input.approval, "configure-school", input.schoolId))) throw new Error("School setup approval expired. Please try again.");
  const passwordHash = await hashSchoolPassword(input.staff.password, secret);
  const { error } = await sb.from("school_staff_setup").upsert({
    school_id: input.schoolId,
    role: input.staff.role,
    staff_key: staffSetupKey(input.staff),
    full_name: input.staff.role === "teacher" ? input.staff.fullName : "",
    password_hash: passwordHash,
    updated_at: new Date().toISOString(),
  }, { onConflict: "school_id,role,staff_key" });
  if (error) throw new Error("Could not save staff setup. Please try again.");
  return { saved: true };
});