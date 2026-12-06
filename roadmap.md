# Roadmap

- [x] Move app, database, 106 students (with PINs), 106 photos, papers, class tests and bot history into this project
- [x] Per-section room codes (12A/12B/12C) at exam/test start; view/copy/regenerate in IT Admin only
- [x] Emergency web exam unlock by teacher/IT Admin passcode on the phone block screen
- [x] Class tests: selected students, +5/+10 min (all or one), retake reset, award-mark bonus
- [x] IT Admin Live Sign-in Monitor and cohort speed optimizer (20/40/60/80/All)
- [x] Unified teacher marks table with section tabs, Test 1… columns, Add Test, multi-test Excel with total/average
- [x] Separate teacher marks by Director Exams, Class Quizzes and Manual Tests, with category-scoped totals and Excel export
- [x] Paper scanner on GPT-5.6 Terra (GPT-5 Mini replacement)
- [x] Staff passwords and Telegram bot token saved
- [x] Published; bot webhook re-pointed at the new live address (class-photo-ledger.lovable.app)
- [ ] Redeploy the Vercel project so bhsss-exam-portal.vercel.app forwards to the new live address — waiting on the user

- [x] Move room-code validation from sign-in to exam/test start; IT Admin only code management
- [x] Glass-style Live monitor with section filter and student-specific phone permission codes
- [x] Remove bot help messages from inbox without destroying history
- [x] Class-test Help and Report question, visible to the owning teacher
- [x] Add Test action and individual test selector
- [x] One exit = one warning (1, 2, then block); right-click blocked on exam screen
- [x] Delete manual tests and class tests from the marks table and quiz list; bold visible Remove buttons
- [x] Textbook unit + explanation per question; Download Exam PDF after results release (class tests)
- [ ] Director exam review/PDF for students (no student answer review exists yet for Director exams)

## Multi-school rollout — foundation
- [x] Create a private school registry and assign existing data to Burka Harbu without changing existing identities or credentials
- [x] Add school-code selection, school branding and administrator school registration
- [x] Keep new schools pending and reject their access to legacy academic data until full school-specific exam controls are ready
- [x] Verify preservation, access boundaries, school selection and existing regression tests

This foundation does not activate additional schools: school-specific credentials, composite identities, private media ownership and all exam-control RPCs must be isolated before a future activation release.

## School configuration
- [x] Add Configure School with saved staff setup status and school-specific administrator, director and teacher passwords
- [x] Protect configuration with existing IT Admin approval; store only password hashes separately from live legacy credentials
- [x] Verify save/reopen, school isolation, unchanged existing access and clearly locked activation
