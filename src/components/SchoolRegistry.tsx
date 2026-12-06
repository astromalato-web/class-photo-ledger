import { useState } from "react";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Building2, Plus, Check, Clock3, Settings2 } from "lucide-react";
import { Btn } from "./Shell";
import { adminRegisterSchool } from "@/lib/schools.functions";
import { adminApproveAction } from "@/lib/students.functions";
import { schoolDirectoryOptions } from "@/lib/school-queries";
import { newSchoolSchema, LEGACY_SCHOOL_ID, type SchoolSummary } from "@/lib/schools";
import { SchoolSetup } from "./SchoolSetup";

export function SchoolRegistry({ passcode }: { passcode: string }) {
  const { data: schools } = useSuspenseQuery(schoolDirectoryOptions);
  const register = useServerFn(adminRegisterSchool);
  const approve = useServerFn(adminApproveAction);
  const client = useQueryClient();
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [notice, setNotice] = useState("");
  const [selected, setSelected] = useState<SchoolSummary | null>(null);
  const save = useMutation({ mutationFn: async () => {
    const parsed = newSchoolSchema.safeParse({ code, name });
    if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Check the school details.");
    const approval = await approve({ data: { passcode, action: "register-school", target: parsed.data.code } });
    return register({ data: { ...parsed.data, passcode, approval: approval.token } });
  }, onSuccess: async (school) => {
    setCode(""); setName(""); setNotice(`${school.name} registered — setup pending.`);
    await client.invalidateQueries({ queryKey: schoolDirectoryOptions.queryKey });
  } });
  return <section className="mb-8 space-y-4 border-b border-border pb-7">
    <div className="flex items-center gap-2"><Building2 className="h-5 w-5 text-primary" /><h2 className="text-xl font-semibold">Holeta school registry</h2><span className="status-pill">{schools.length}</span></div>
    <ul className="divide-y divide-border">
      {schools.map((school) => <li key={school.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
        <div className="min-w-0"><p className="break-words font-semibold">{school.name}</p><p className="font-mono text-xs text-muted-foreground">{school.code}</p></div>
        <span className={`inline-flex items-center gap-1 text-xs ${school.status === "active" ? "text-success" : "text-warning"}`}>{school.status === "active" ? <Check className="h-4 w-4" /> : <Clock3 className="h-4 w-4" />}{school.status === "active" ? "Active" : "Setup pending"}</span>
        {school.id !== LEGACY_SCHOOL_ID && school.status === "pending" && <Btn variant="ghost" onClick={() => setSelected(school)}><Settings2 className="h-4 w-4" />Configure School</Btn>}
      </li>)}
    </ul>
    <form className="grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto]" onSubmit={(e) => { e.preventDefault(); setNotice(""); save.mutate(); }}>
      <label className="min-w-0 space-y-1 text-sm">School ID<input className="field" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="School's unique ID" required minLength={3} maxLength={20} autoComplete="off" /></label>
      <label className="min-w-0 space-y-1 text-sm">School name<input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Official school name" required minLength={3} maxLength={150} /></label>
      <Btn disabled={save.isPending}><Plus className="h-4 w-4" />{save.isPending ? "Registering…" : "Register school"}</Btn>
    </form>
    <p className="text-xs text-muted-foreground">New schools remain pending. Student registration and exams are not yet enabled for additional schools.</p>
    {save.error && <p role="alert" className="text-sm text-destructive">{save.error.message}</p>}
    {notice && <p role="status" className="text-sm text-success">{notice}</p>}
    {selected && <SchoolSetup key={selected.id} school={selected} passcode={passcode} onClose={() => setSelected(null)} />}
  </section>;
}
