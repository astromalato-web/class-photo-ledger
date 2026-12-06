import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Save, LockKeyhole, Check } from "lucide-react";
import { Btn } from "./Shell";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { adminReadSchoolSetup, adminSaveSchoolStaff } from "@/lib/school-setup.functions";
import { adminApproveAction } from "@/lib/students.functions";
import { schoolStaffSchema, setupRoleLabels, type SetupRole } from "@/lib/school-setup";
import type { SchoolSummary } from "@/lib/schools";

export function SchoolSetup({ school, passcode, onClose }: { school: SchoolSummary; passcode: string; onClose: () => void }) {
  const read = useServerFn(adminReadSchoolSetup);
  const write = useServerFn(adminSaveSchoolStaff);
  const approve = useServerFn(adminApproveAction);
  const client = useQueryClient();
  const queryKey = ["school-staff-setup", school.id];
  const staff = useQuery({ queryKey, queryFn: () => read({ data: { schoolId: school.id, passcode } }), staleTime: 0, gcTime: 0, retry: false });
  const [role, setRole] = useState<SetupRole>("admin");
  const [teacherId, setTeacherId] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [notice, setNotice] = useState("");
  const save = useMutation({ mutationFn: async () => {
    const parsed = schoolStaffSchema.parse({ role, teacherId, fullName, password });
    if (password !== confirm) throw new Error("The passwords do not match.");
    const approval = await approve({ data: { passcode, action: "configure-school", target: school.id } });
    await write({ data: { schoolId: school.id, passcode, approval: approval.token, staff: parsed } });
  }, onSuccess: async () => {
    setPassword(""); setConfirm(""); setNotice("Staff password saved. School remains pending.");
    await client.invalidateQueries({ queryKey });
  } });
  return <Dialog open onOpenChange={(open) => { if (!open && !save.isPending) onClose(); }}>
    <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto">
      <DialogHeader><DialogTitle className="pr-6 break-words">Configure School · {school.name}</DialogTitle><DialogDescription>{school.code} · Setup pending</DialogDescription></DialogHeader>
      {staff.isPending ? <p role="status" className="text-sm text-muted-foreground">Loading staff setup…</p> : staff.error ? <div className="space-y-2"><p role="alert" className="text-sm text-destructive">{staff.error.message}</p><Btn variant="ghost" onClick={() => void staff.refetch()}>Retry</Btn></div> : <>
        <ul className="divide-y divide-border border-y border-border text-sm">{(["admin", "director"] as const).map((r) => <li key={r} className="flex justify-between gap-3 py-2"><span>{setupRoleLabels[r]}</span><span className={staff.data?.some((s) => s.role === r) ? "text-success" : "text-muted-foreground"}>{staff.data?.some((s) => s.role === r) ? "Password saved" : "Not configured"}</span></li>)}
          {staff.data?.filter((s) => s.role === "teacher").map((s) => <li key={s.staff_key} className="flex flex-wrap justify-between gap-2 py-2"><span className="min-w-0 break-words">{s.full_name} · {s.staff_key}</span><Btn variant="ghost" className="px-2 py-1" onClick={() => { setRole("teacher"); setTeacherId(s.staff_key); setFullName(s.full_name); setPassword(""); setConfirm(""); setNotice(""); save.reset(); }}>Change password</Btn></li>)}
        </ul>
        <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); setNotice(""); save.mutate(); }}>
          <fieldset disabled={save.isPending} className="space-y-3">
            <label className="block space-y-1 text-sm">Staff role<select className="field" value={role} onChange={(e) => { const value = e.target.value; if (value === "admin" || value === "director" || value === "teacher") setRole(value); setPassword(""); setConfirm(""); setNotice(""); save.reset(); }}><option value="admin">School IT Admin</option><option value="director">Director</option><option value="teacher">Teacher</option></select></label>
            {role === "teacher" && <><label className="block space-y-1 text-sm">Teacher ID<input className="field" value={teacherId} onChange={(e) => setTeacherId(e.target.value.toUpperCase())} minLength={3} maxLength={40} required autoComplete="off" /></label><label className="block space-y-1 text-sm">Teacher full name<input className="field" value={fullName} onChange={(e) => setFullName(e.target.value)} minLength={3} maxLength={150} required /></label></>}
            <label className="block space-y-1 text-sm">New password<input type="password" className="field" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} maxLength={100} autoComplete="new-password" required /></label>
            <label className="block space-y-1 text-sm">Confirm password<input type="password" className="field" value={confirm} onChange={(e) => setConfirm(e.target.value)} minLength={8} maxLength={100} autoComplete="new-password" required /></label>
            <Btn type="submit" className="w-full"><Save className="h-4 w-4" />{save.isPending ? "Saving…" : "Save staff password"}</Btn>
          </fieldset>
          {save.error && <p role="alert" className="text-sm text-destructive">{save.error.message}</p>}
          {notice && <p role="status" className="flex items-start gap-2 text-sm text-success"><Check className="h-4 w-4 shrink-0" />{notice}</p>}
        </form>
      </>}
      <div className="space-y-2 border-t border-border pt-3 text-sm"><p className="flex items-center gap-2 text-warning"><LockKeyhole className="h-4 w-4" />School activation locked</p><p className="text-muted-foreground">Passwords are saved for setup only; staff cannot sign in yet. Student roster, teacher subjects, photos and school-specific exams still need setup.</p></div>
    </DialogContent>
  </Dialog>;
}