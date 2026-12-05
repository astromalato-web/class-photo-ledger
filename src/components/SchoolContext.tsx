import { createContext, useContext, type ReactNode } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, useRouterState } from "@tanstack/react-router";
import { School, ArrowLeft, Clock3 } from "lucide-react";
import { schoolContextOptions } from "@/lib/school-queries";
import { LEGACY_SCHOOL, schoolCanUsePortal, type SchoolSummary } from "@/lib/schools";

const SchoolContext = createContext<SchoolSummary | null>(LEGACY_SCHOOL);
export const useSchool = () => useContext(SchoolContext);

export function SchoolProvider({ children }: { children: ReactNode }) {
  const { data } = useSuspenseQuery(schoolContextOptions);
  return <SchoolContext.Provider value={data}>{children}</SchoolContext.Provider>;
}
export function SchoolPending() {
  const school = useSchool();
  return <main className="mx-auto flex min-h-[75vh] max-w-lg flex-col items-center justify-center gap-5 px-5 text-center">
    <School className="h-12 w-12 text-primary" />
    <p className="text-sm font-semibold text-accent">Holeta · School Exam Portal</p>
    <h1 className="text-2xl font-bold">{school?.name ?? "Select your school"}</h1>
    {school && <span className="status-pill font-mono">{school.code}</span>}
    <p className="flex items-center gap-2 text-warning"><Clock3 className="h-4 w-4" />{school?.status === "disabled" ? "School access unavailable" : school ? "School setup pending" : "School not found"}</p>
    <p className="text-sm text-muted-foreground">{school ? "Your school is not open for sign-in yet. Please contact your school administrator." : "Choose your school to continue."}</p>
    <Link to="/schools" className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-primary"><ArrowLeft className="h-4 w-4" />Choose school</Link>
  </main>;
}
/** Do not mount legacy polling, sign-in or exam views for a pending/unknown school. */
export function SchoolAccessGate({ children }: { children: ReactNode }) {
  const school = useSchool();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const academic = ["/student", "/teacher", "/director", "/it-admin"].some((p) => path === p || path.startsWith(`${p}/`));
  return academic && !schoolCanUsePortal(school) ? <SchoolPending /> : children;
}
