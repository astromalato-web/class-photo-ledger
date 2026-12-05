import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { newSchoolSchema, schoolCodeSchema } from "./schools";

export const getSchoolDirectory = createServerFn({ method: "GET" }).handler(async () => {
  const { readSchools } = await import("./schools.server");
  return readSchools();
});
export const getSchoolContext = createServerFn({ method: "GET" }).handler(async () => {
  const { readSelectedSchool } = await import("./schools.server");
  return readSelectedSchool();
});
export const selectSchool = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ code: schoolCodeSchema }).parse(d))
  .handler(async ({ data }) => {
    const { chooseSchool } = await import("./schools.server");
    return chooseSchool(data.code);
  });
export const adminRegisterSchool = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => newSchoolSchema.extend({ passcode: z.string().min(1).max(200), approval: z.string().min(1).max(200) }).parse(d))
  .handler(async ({ data }) => {
    const { createPendingSchool } = await import("./schools.server");
    return createPendingSchool(data);
  });
