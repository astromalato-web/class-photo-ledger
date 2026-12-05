import { queryOptions } from "@tanstack/react-query";
import { getSchoolContext, getSchoolDirectory } from "./schools.functions";

export const schoolContextOptions = queryOptions({ queryKey: ["school-context"], queryFn: () => getSchoolContext(), staleTime: Infinity });
export const schoolDirectoryOptions = queryOptions({ queryKey: ["school-directory"], queryFn: () => getSchoolDirectory(), staleTime: 30_000 });
