import { createServerFn } from "@tanstack/react-start";
import { schoolSetupAccessSchema, saveSchoolStaffSchema } from "./school-setup";

export const adminReadSchoolSetup = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => schoolSetupAccessSchema.parse(d))
  .handler(async ({ data }) => {
    const { readSchoolStaffSetup } = await import("./school-setup.server");
    return readSchoolStaffSetup(data);
  });

export const adminSaveSchoolStaff = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => saveSchoolStaffSchema.parse(d))
  .handler(async ({ data }) => {
    const { saveSchoolStaffSetup } = await import("./school-setup.server");
    return saveSchoolStaffSetup(data);
  });