<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- All data (roster, registered students, exams, attempts, alerts, results, staff passwords, class tests, bot) lives in `public` tables with every PUBLIC/anon/authenticated privilege revoked; only server functions using the admin client reach them, because there is no user auth.
- Staff access is checked server-side per call: `IT_ADMIN_PASSCODE`, and `staff_credentials` rows override `DIRECTOR_PASSCODE`/`TEACHER_PASSCODE` (`teacher:<id>` per teacher). Verified PINs stay in component memory only.
- Students sign in with ID + result passcode (SHA-256 `hashResultPin`, caller-scoped `bh_pin_guard` lockout); room codes are checked server-side only before creating a new Director exam or class-test attempt, so login and saved-attempt recovery remain independent of room entry. Only IT Admin can read or generate room codes.
- Registration matches `school_roster` canonical names (one per roster ID), needs the IT Admin `registration_code`, a JPEG and face-check quotas in `exam_events`; photos sit in the private `student-photos` bucket.
- Screens poll server state every few seconds; exam attempts keep personal deadlines; time, pause, award, reset and submission changes go through service-role-only RPCs so they are atomic.
- Auto open/close runs `apply_exam_schedule` on reads and from a minute cron armed only while Auto has a future close; silent devices freeze after 60 s (`DISCONNECT_GRACE_SEC`), which must stay above twice the 25 s large-cohort heartbeat.
- Cohort size (`exam_settings.expected_concurrency`, NULL=All) drives `syncPlan`: 60+ uses 25 s heartbeats with per-tick jitter; heartbeats yield to in-flight saves so submissions go first.
- Removal archives instead of deleting marks (rounds, alerts, banks); IT Admin "Delete" is the only hard delete. Batch labels use `academicYear()`.
- Class tests: entry window enforced by a DB trigger; `selected_codes` (NULL = whole sections) limits makeup tests; `bonus_questions` count as correct in `quizScore`; retake deletes one attempt and grants entry permission; extensions use `quiz_extend_time`.
- Teacher marks table receives Director exam papers, class quizzes and hand-recorded tests but defaults to the Director category; use the same browser-side category filter for columns, totals and Excel selection so unrelated tests do not affect official averages. Excel files use the teacher's own returned data, never a public download endpoint.
- Emergency web exam access retains the staff unlock and adds student-specific hashed one-use permission codes issued by IT Admin, redeemed with a verified student session and atomic consume, with expiry and failed-guess throttling; all exam protections remain on.
- Class-test help and reports live in private `quiz_requests`, read and dismissed only by the owning teacher, keeping them separate from Director alerts; inbox removal is archival, including bot help messages.
- Teacher class tests use a selected-test view and an Add Test dialog, preserving copied papers and independent saved marks when switching tests.
- Vercel only proxies to the Lovable-published site (`vercel.json`); Cloud server keys can't leave Lovable.
- The shared student Exam screen owns the `exam-active` body class only while a loaded paper is unfinished, with effect cleanup; global CSS hides the deployment badge in that state to prevent accidental departures without changing visibility elsewhere.
- Multi-school rollout is deliberately staged: `schools` is a private registry, existing academic rows keep their identities and default school, and only the original school is operational; database triggers refuse additional-school academic writes/activation until every query, credential, key, storage path and RPC is tenant-scoped, preventing false isolation.
- School selection uses an HTTP-only same-origin cookie for branding/routing only, never authorization; school context loads through the root query, pending school views never mount legacy portals, and legacy server data helpers reject non-legacy school selections as a second boundary.
- School registration requires the existing IT Admin PIN plus an action/target-bound short-lived approval; additional schools start pending without academic records or shared staff credentials, so onboarding cannot expose existing-school data.
- Pending-school staff setup uses a separate private school-keyed table with server-peppered, salted PBKDF2 hashes (100,000 iterations per Worker-compatible call), central IT Admin verification and configure-school capability approvals; status reads never return hashes, and setup never enables legacy logins or school activation. Hash verification requires the same server secret; key rotation must account for setup passwords.
