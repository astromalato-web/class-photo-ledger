import { getCookie, getRequestUrl, setCookie, setResponseHeader } from "@tanstack/react-start/server";
import { createServerOnlyFn } from "@tanstack/react-start";
import { SCHOOL_COOKIE, LEGACY_SCHOOL_CODE, assertLegacySchoolCode, type SchoolSummary } from "./schools";

/** Selection is branding/routing context, never proof of staff or student identity. */
export const requireLegacySchool = createServerOnlyFn(() => {
  assertLegacySchoolCode(getCookie(SCHOOL_COOKIE));
});

const registry = createServerOnlyFn(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  setResponseHeader("Cache-Control", "private, no-store");
  return supabaseAdmin;
});
export const readSchools = createServerOnlyFn(async (): Promise<SchoolSummary[]> => {
  const sb = await registry();
  const { data, error } = await sb.from("schools").select("id,code,name,logo_path,status").neq("status", "disabled").order("name");
  if (error) throw new Error("Could not load schools. Please try again.");
  return (data ?? []) as SchoolSummary[];
});
export const readSelectedSchool = createServerOnlyFn(async (): Promise<SchoolSummary | null> => {
  const sb = await registry();
  const code = getCookie(SCHOOL_COOKIE) ?? LEGACY_SCHOOL_CODE;
  const { data, error } = await sb.from("schools").select("id,code,name,logo_path,status").eq("code", code).maybeSingle();
  if (error) throw new Error("Could not load your school. Please try again.");
  return data as SchoolSummary | null;
});
export const chooseSchool = createServerOnlyFn(async (code: string) => {
  const schools = await readSchools();
  const school = schools.find((s) => s.code === code);
  if (!school) throw new Error("School not found. Check the school ID with your school.");
  setCookie(SCHOOL_COOKIE, school.code, { httpOnly: true, secure: getRequestUrl().protocol === "https:", sameSite: "lax", path: "/", maxAge: 365 * 24 * 60 * 60 });
  return { code: school.code };
});
export const createPendingSchool = createServerOnlyFn(async (input: { code: string; name: string; passcode: string; approval: string }) => {
  requireLegacySchool();
  const { requireAdminPin } = await import("./identity");
  const { verifyCapability } = await import("./admin-capability");
  requireAdminPin(input.passcode, process.env["IT_ADMIN_PASSCODE"]);
  const secret = process.env["SUPABASE_SERVICE_ROLE_KEY"];
  if (!secret || !(await verifyCapability(secret, input.approval, "register-school", input.code))) throw new Error("School registration approval expired. Please try again.");
  const sb = await registry();
  const { data, error } = await sb.from("schools").insert({ code: input.code, name: input.name, status: "pending" }).select("id,code,name,logo_path,status").single();
  if (error?.code === "23505") throw new Error("That school ID is already registered.");
  if (error || !data) throw new Error("Could not register this school. Please try again.");
  return data as SchoolSummary;
});
