import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getPublicState } from "@/lib/exam.functions";
import { useSchool } from "@/components/SchoolContext";
import { schoolCanUsePortal } from "@/lib/schools";

/** Shared exam status, refreshed every few seconds so every screen stays in sync. */
export function usePublicState(enabled = true) {
  const school = useSchool();
  const allowed = enabled && schoolCanUsePortal(school);
  const fn = useServerFn(getPublicState);
  return useQuery({ queryKey: ["public-state", school?.id], queryFn: () => fn(), enabled: allowed, staleTime: 8000, refetchInterval: allowed ? 12000 : false });
}
