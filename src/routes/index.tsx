import { createFileRoute, Link } from "@tanstack/react-router";
import { Crown, Cpu, BookOpen, GraduationCap, Building2 } from "lucide-react";
import { AppDownload, HelpLink, visibleRoles } from "@/components/Shell";
import { usePublicState } from "@/lib/live";
import { useSchool, SchoolPending } from "@/components/SchoolContext";
import { schoolCanUsePortal } from "@/lib/schools";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "School Exam Portal — Holeta Education" },
      { name: "description", content: "School-specific access to Grade 12 exams and results in Holeta, including Burka Harbu Special Secondary School." },
      { property: "og:title", content: "School Exam Portal — Holeta Education" },
      { property: "og:description", content: "Choose your school to access its exam portal and results." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const roles = [
  { to: "/student", label: "Students", desc: "Grade 12 · exams & results", icon: GraduationCap },
  { to: "/teacher", label: "Teachers", desc: "Question banks", icon: BookOpen },
  { to: "/director", label: "Director", desc: "Exam control", icon: Crown },
  { to: "/it-admin", label: "IT Admin", desc: "Dashboard", icon: Cpu },
] as const;

function Index() {
  const school = useSchool();
  const { data } = usePublicState();
  const shown = visibleRoles(roles, data?.hiddenStaffRoles);
  const cols = shown.length >= 4 ? "md:grid-cols-4" : shown.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  if (!schoolCanUsePortal(school) || !school) return <SchoolPending />;
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <div className="mb-6 flex justify-end"><Link to="/schools" className="inline-flex items-center gap-2 text-sm text-primary"><Building2 className="h-4 w-4" />{school.code} · Change school</Link></div>
      <div className="flex flex-col items-center text-center">
        {school.logo_path && <img src={school.logo_path} alt={`${school.name} logo`} className="h-28 w-28 rounded-full ring-2 ring-primary/50 glow sm:h-40 sm:w-40" />}
        <h1 className="mt-6 text-2xl font-bold sm:text-3xl md:text-4xl">{school.name}</h1>
        <p className="mt-3 text-muted-foreground">Grade 12 Exam Portal</p>
      </div>
      <div className={`mx-auto mt-10 grid max-w-xl grid-cols-2 gap-3 sm:gap-4 md:max-w-none ${cols} ${shown.length === 1 ? "max-w-xs grid-cols-1" : ""}`}>
        {shown.map((r) => (
          <Link key={r.to} to={r.to} className="tile tile-hover">
            <span className="tile-icon"><r.icon className="h-5 w-5" /></span>
            <h2 className="mt-4 text-lg font-semibold">{r.label}</h2>
            <p className="text-sm text-muted-foreground">{r.desc}</p>
          </Link>
        ))}
      </div>
      <p className="mt-8 text-center text-muted-foreground">Choose who you are to enter the exam portal.</p>
      <div className="mt-6"><AppDownload /></div>
      <div className="mt-6 flex justify-center"><HelpLink /></div>
    </div>
  );
}
