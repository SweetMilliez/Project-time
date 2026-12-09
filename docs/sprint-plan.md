# Phase 3 Sprint Plan (PlanX)

Team: Goofy Goobers (Millie Taylor, Raina Moody, Yassine Ouzzi)

Goal of Phase 3: build a working MVP that runs on an Android phone or emulator, using our Phase II flows, mockups and design standards.

## Sprint

We had less time than planned, so we did one sprint with the work split by area. Each ticket below is an issue on the project board, with the design files it comes from.

| # | Ticket | Owner | Done when | Design links | Status |
|---|---|---|---|---|---|
| 1 | README: description, team, install and run steps, attributions | Yassine | README has all four parts the brief asks for | none | Done |
| 2 | Connect the repo to the project board | Millie | Repo shows the project under Projects | none | To do |
| 3 | Supabase project, tables and Row Level Security (`supabase/supabase-setup.sql`) | Yassine | Tables exist, each user only sees their own rows | docs/Architecture document.docx | Done |
| 4 | Theme: colours, fonts, spacing, light and dark (`src/theme`, `ThemeContext`) | Yassine | Matches design standards Sections 2, 3, 4, 12 | design/design-standards.md | Done |
| 5 | Shared components: Button, Sticker card, CategoryChip, EmptyState, ErrorBox, TextField, Screen | Yassine | Used on every screen | design/design-standards.md Section 5, Figma Design System page | Done |
| 6 | Navigation: tabs (Schedule, Tasks, Record, Settings) and stack screens | Yassine | All tabs open, back arrow on stack screens | design/flows, design/screen-template.md | Done |
| 7 | Login and sign up with AuthContext and AuthGuard | Yassine | Sign up, log in, log out, stays logged in | flow-create-account, login mockup | Done |
| 8 | Tasks tab: list, filter, check off; Add/Edit task screens | Yassine | Saved in Supabase, empty, loading and error states | Tasks and Add task mockups | Done |
| 9 | Schedule tab: day strip and items by day | Yassine | Today marked, empty state, add on a day | Schedule mockup | Done |
| 10 | Record tab: speech to text, typed fallback, saved notes | Yassine | Works in a development build, falls back in Expo Go | Record mockup, flow-record-meeting | Done |
| 11 | Review screen: notes to tasks and meetings | Yassine | User can pick, edit and save items | Transcript review mockup | Done |
| 12 | Settings: theme and log out | Yassine | Theme is remembered, log out goes to login | Settings mockup | Done |
| 13 | Test every flow on an Android emulator or phone, log bugs as issues | Raina | Every flow tested, bugs logged | design/flows | To do |
| 14 | Compare the screens with the mockups and list differences | Raina | Differences listed on the ticket | design/mockups | To do |
| 15 | Create the Phase 3 issues on the board and link the design files | Millie | Every ticket in this table is an issue | none | To do |
| 16 | Scope changes document (`docs/scope-changes.md`) | Yassine | Lists every change and why | none | Done |
| 17 | Submission: repo link, env variables, board link, scope changes | Yassine | Submitted on Brightspace | none | To do |

## Definition of done (every ticket)

- Works on Android (phone or emulator)
- Matches the mockup and design standards, or the scope changes file says what is different and why
- `npx expo lint` and `npx tsc --noEmit` pass
- Pushed to GitHub and linked on the ticket
