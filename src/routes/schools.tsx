import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { ArrowRight, Building2, School, Check, Clock3 } from "lucide-react";
import { Btn } from "@/components/Shell";
import { useSchool } from "@/components/SchoolContext";
import { schoolDirectoryOptions } from "@/lib/school-queries";
import { selectSchool } from "@/lib/schools.functions";

export const Route = createFileRoute("/schools")({
  head: () => ({ meta: [
    { title: "Choose Your School — Holeta Exam Portal" },
    { name: "description", content: "Find your school by its unique school ID and enter the Holeta school exam portal." },
    { property: "og:title", content: "Choose Your School — Holeta Exam Portal" },
    { property: "og:description", content: "School-specific access to the Holeta exam portal." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(schoolDirectoryOptions),
  errorComponent: ({ error }) => <main className="mx-auto max-w-lg space-y-4 p-8"><h1 className="text-xl font-bold">Schools could not load</h1><p role="alert">{error instanceof Error ? error.message : "Please try again."}</p><Link to="/">Return home</Link></main>,
  notFoundComponent: () => <main className="p-8">School not found. <Link to="/schools">Choose school</Link></main>,
  component: Schools,
});
function Schools() {
  const { data: schools } = useSuspenseQuery(schoolDirectoryOptions);
  const current = useSchool();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [code, setCode] = useState("");
  const select = useServerFn(selectSchool);
  const choose = useMutation({ mutationFn: (selected: string) => select({ data: { code: selected } }), onSuccess: () => { window.location.assign("/"); } });
  return <main className="mx-auto max-w-3xl space-y-8 px-4 py-8 sm:py-12">
    <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground"><Building2 className="h-4 w-4" />Holeta Education · Exam Portal</Link>
    <header className="space-y-3"><School className="h-10 w-10 text-primary" /><h1 className="text-3xl font-bold sm:text-4xl">Choose your school</h1><p className="text-sm text-muted-foreground">Holeta school exam access</p></header>
    <form className="flex flex-wrap gap-3" onSubmit={(e) => { e.preventDefault(); choose.mutate(code); }}>
      <label htmlFor="school-code" className="w-full text-sm font-semibold">School ID</label>
      <input id="school-code" className="field min-w-0 flex-1 font-mono" placeholder="Enter school ID" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} disabled={!ready || choose.isPending} required minLength={3} maxLength={20} autoComplete="off" />
      <Btn disabled={!ready || choose.isPending}><ArrowRight className="h-4 w-4" />{choose.isPending ? "Opening…" : "Open school"}</Btn>
    </form>
    {choose.error && <p role="alert" className="text-sm text-destructive">{choose.error.message}</p>}
    <section className="space-y-3"><h2 className="text-sm font-semibold text-muted-foreground">Registered schools · {schools.length}</h2>
      <ul className="divide-y divide-border border-y border-border">{schools.map((school) => <li key={school.id} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 py-5 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
        {school.logo_path ? <img src={school.logo_path} alt="" className="h-12 w-12 shrink-0 rounded-full object-cover" /> : <School className="h-10 w-10 shrink-0 text-primary" />}
        <div className="min-w-0 flex-1"><h3 className="break-words font-semibold">{school.name}</h3><div className="mt-1 flex flex-wrap items-center gap-3 text-xs"><span className="font-mono text-muted-foreground">{school.code}</span><span className={`inline-flex items-center gap-1 ${school.status === "active" ? "text-success" : "text-warning"}`}>{school.status === "active" ? <Check className="h-3 w-3" /> : <Clock3 className="h-3 w-3" />}{school.status === "active" ? "Active" : "Setup pending"}</span></div></div>
        <Btn variant="ghost" className="col-start-2 justify-self-start sm:col-start-auto" disabled={!ready || choose.isPending} onClick={() => choose.mutate(school.code)} aria-label={`Open ${school.name}`}><ArrowRight className="h-4 w-4" />{current?.id === school.id ? "Current school" : "Open"}</Btn>
      </li>)}</ul>
    </section>
  </main>;
}
