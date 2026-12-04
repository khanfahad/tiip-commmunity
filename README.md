# TIIP Community Website

A mock-up website for the **Traditional Islamically Integrated Psychotherapy (TIIP)** community — built as a fast, dependency-free static site and configured for hosting on **GitHub Pages** at [tiip.community](https://tiip.community).

## Purpose

This site serves three audiences and goals:

1. **Educate** — explain the TIIP model in an accessible, interactive way.
2. **Connect** — act as the home base and private network for clinicians trained in the model (forums, case consultation, mentorship, directory).
3. **Grow the field** — surface resources, recorded trainings, events, and research.

## Pages

| Page | File | What it shows |
|------|------|---------------|
| Home | `index.html` | Overview of the model and community, the open **certification pathway** (Level 0 → full certification), plus the public **TIIP Provider Directory** — searchable by country → state/province → city, specialty, TIIP level, gender (male/female), and free text. The public directory lists only **fully certified clinicians, TIIP supervisors, and Level 3 trainees**; Level 2 trainees appear publicly only after an admin approves their public-profile request; Level 1 members appear only in the members-only portal directory. Each card opens that provider's **full profile page** (`provider.html`); demo data lives in `assets/js/providers.js` |
| The Model | `model.html` | Interactive diagram of the soul's faculties, intervention domains (tabs), the therapeutic process (steps), and FAQ |
| Community | `community.html` | An interactive member-portal preview (feed, forums, case consultation, directory, library) + how to join |
| Sign Up / Login | `join.html` | Member login **and** free registration in one place: benefits of membership, plus a registration form that asks whether a TIIP level (1/2/3) is already completed and, if so, requires a certificate upload for admin verification. Includes the Level 0 practice-scope disclaimer |
| Provider profile | `provider.html?p=<slug>` | Full profile per provider (`assets/js/provider.js`): about, specialties & approach, training & credentials, **workshops / seminars / events they can conduct**, and a **request form** — either *request as my provider* or *request for an event or workshop* (demo; nothing is sent) |
| Events | `events.html` | Featured conference, upcoming events with **List / Calendar views** (`assets/js/events.js`), type filters, and a host-a-training CTA |
| Event page & registration | `event.html?e=<slug>` | Clickable mock-up of how a single TIIP training event is hosted (`assets/js/event.js`, `assets/css/event.css`), modelled on the Khalil Center *TIIP London 2027* page: location, level, instructors, day-by-day schedule (venue time; events are in person), venue & hotels, tuition, textbook, policies. A **mock-up bar** switches persona, event, demo clock, and screen: **Event page** (eligibility-aware registration card), **Attendee profile** (portal "My events" with the paid event's full details and journey), **Admin console** (review queue, registrations, attendance, payments & refunds, hold settings, email log), and **Developer notes** (state machine, eligibility rules, data model, endpoints, open questions). Level 1 = reserve a seat and upload proof of a mental health qualification (required) → seat held (72 h by default) → admin checks the qualification and approves / asks for info / declines → pay within a window → paid. Level 2 = automatic from a completed Level 1 → 15-minute checkout hold → paid. Includes a checkout module (rates, student proof, discount code, card/wallet, declined-card state, receipt) |
| TIIP Trainings | `trainings.html` | The structured training **curriculum** — Level 0 series through Levels 1–3 and the supervisor track — distinct from the dated gatherings on the Events page |
| Resources | `resources.html` | Redirects to the member portal's Resources & Modules area |
| Research | `research.html` | Publications, ongoing studies, and ways to collaborate |
| Member Portal | `portal.html` | Full front-end prototype of the practitioner platform (see below) |

The site's nav CTA is **Sign Up/Login** (→ `join.html`). Every TIIP logo links
"Developed at Khalil Center" out to [khalilcenter.com](https://khalilcenter.com).

## Member Portal prototype (`portal.html`)

The portal is a complete, clickable front-end prototype of the practitioner
platform. It runs entirely in the browser (state persists to `localStorage`)
and includes a **role switcher** (10 personas) to demonstrate access control.

**Trainee (enrolled) status is separate from certified level.** Each member
has two independent facts:

* **Enrolled level** — the training they are currently taking. Gives that
  level's *training files only* (slides, readings, modules, the Level 1 case
  formulation form). Set when they register for a training or when an admin
  enrols them.
* **Certified level** (0, 1, 2, or fully certified) — earned by completing the
  level (attendance + admin passes the case conceptualization) or credited by an
  admin. This is what unlocks **privileges**: Level 1 certified → member
  directory, Case Sandbox, Scholar Desk, library posting, event proposals,
  Intervention Vault (view); Level 2 certified → accept referrals and request a
  public profile; fully certified → upload to the vault.

Admins set both on **Administration → Members** (enrolled / certified selects),
tick **"Level certified"** when adding/inviting someone in the registry (unticked
= enrolled trainee), and "Approve & certify" a verified level-change request.

**Scholar vs Supervisor.** Supervisors are fully certified clinicians: they sit
on Level 3 panels, approve hours and vault uploads, and see shared cases.
Scholars answer the Scholar Desk and have access to the **Level 0 and Level 1
materials** (reference only) but do **not** go through the training, so they have
no Certification Journey, Case Sandbox, vault, or profile/listing.

Registration is open to everyone: new members start as a **TIIP Trainee at
Level 0** (starter modules, events, and forums only — no consultations, no
directory listing) and progress through Levels 1–3 to full certification.
The **Certification Journey** view shows the entire journey and highlights
the member's current stage.

| Module | Spec area | What the prototype demonstrates |
|--------|-----------|--------------------------------|
| Directory (members-only) | Network | Everyone **certified at Level 1 or above** can create a listing visible only to other TIIP members; **Level 2 certified+** can also **accept referrals** (members send a de-identified referral from the directory, the provider accepts/declines and the sender is emailed) and **request a public profile** for the main site. Filters for TIIP level, language, timezone, focus, licensure, and "accepting referrals" |
| Administration (admin only) | User architecture | Tabs for **Reviews & letters** (case conceptualizations — pass or ask to retry, optionally **uploading a graded / commented PDF or Word copy**; verify farḍ al-ʿayn scholar letters), **Trainings & registry** (post a Level 1/2 training and email eligible members; confirm attendance; registry of completed/registered levels with year & location and filtered/bulk invitations), **Directory requests** (approve, request changes, or decline public-profile requests; unpublish), **Level 3 panels** (schedule with 3+ supervisors, record the outcome), **Members** (level-change requests, name search, account type, enrolled & certified level), and the **Email log** |
| My Profile & Listing | Network | Optional sections (bio, credentials, location, languages, specialties, formats, gender, contact, offerings) — **tick "Show" on exactly what others may see**; toggles for the members-only directory and referrals; live preview; request/track a public profile |
| Certification Journey | Certification | Replaces the old Certification Pathway **and** Compliance Vault. A timeline with checkboxes per level: **Level 0 → register for an upcoming Level 1 training**; Level 1 (register · attend · modules · submit & pass case conceptualization — then **register for Level 2**); Level 2 (same); Level 3 (200 hours · 10 cases · written case conceptualization · **scholar letter on farḍ al-ʿayn** → **request a panel presentation to 3+ supervisors**) → fully certified. Registering **enrols you** and unlocks that level's slides & readings (privileges come with certification); Level 3 starts with a **Begin Level 3** step. Compliance records (CEUs / farḍ al-ʿayn) live at the bottom |
| Case Sandbox | Clinical | Conceptualization forms mapped to ʿAql/Nafs/Rūḥ/Iḥsās domains, share-with-supervisor flow, supervisor read view |
| Scholar Desk | Clinical | Threaded consultation tickets with required anonymization confirmation, scholar routing, answered/closed states |
| Intervention Vault | Research/resources | **Two sections:** *Signature TIIP* interventions from the TIIP creators, and *Supervisor-approved* interventions. **Only fully certified clinicians can upload**; each upload waits for a TIIP supervisor's approval (supervisors' own uploads are auto-approved). Search, language/type filters, downloads |
| Research Library | Research/resources | Categorized library of articles, books, and posts on Islamic psychology. **Level 1 certified+ can post/upload** (title, type, category, summary, link or file); members can **like and comment**; filter by category/type, search, sort by newest/most liked/most discussed; admins can remove posts. Level 0 and enrolled trainees can browse only |
| Notifications | Community | An email inbox per member (demo outbox) with per-category preferences. Emails fire for new trainings (to members who completed the previous level), registration/attendance, case-conceptualization results (with feedback + graded copy), scholar letters, panel scheduling and outcome, listing & vault decisions, referrals, invitations, library comments, and event decisions |
| Events Calendar | Community | Month calendar, automatic local-timezone conversion (`Intl`), RSVP tracking, join links, real `.ics` export; **Level 1 certified+ members can propose events**, which enter an **admin approval queue** before appearing on the calendar |
| Tazkiyah Forums | Community | Boards → threads → posts with reply and new-thread forms |

### What requires a real backend before launch

The prototype intentionally stops where a static site must. Production needs:

- **Auth & RBAC enforcement** — real accounts and server-side permission
  checks (e.g., Supabase/Auth0/Keycloak + Postgres row-level security).
- **Encrypted clinical data** — the Case Sandbox and Scholar Desk handle
  PHI-adjacent content; production requires end-to-end encryption, audit
  logging, BAAs, and HIPAA/GDPR review. **Do not enter real patient data
  into the demo.**
- **File storage** — the Compliance and Intervention vaults need encrypted
  object storage (S3/GCS) with signed URLs and server-side version control.
- **Notifications** — expiration reminders and approval alerts need a
  scheduled job + email service (e.g., Postmark/SES).
- **Video conferencing** — event join links should come from a Zoom/Meet
  integration rather than static URLs.
- **File storage** — library uploads and case-conceptualization attachments
  currently record file names only; production needs encrypted object
  storage with malware scanning.
- **Invitations & requests** — registry invitations and the provider request
  form are demo-only; production needs transactional email and a queue.

## Tech

- Pure HTML, CSS, and vanilla JavaScript — no build step, no frameworks.
- TIIP logo (`assets/img/tiip-logo.svg` / `tiip-mark.svg`) — the full TIIP
  emblem: the letters T·I·I·P grown into a rooted tree, a central ogee arch
  sheltering leaves of growth above, roots of tradition spreading below, in
  the TIIP brand palette (deep navy `#1e3468`, teal `#2e847e`). The
  site-wide color scheme is keyed to these two logo colors on warm cream.
- Design system in `assets/css/style.css`; interactions in `assets/js/main.js`.
- Provider directory data + search logic in `assets/js/directory.js`. Portrait
  images use a demo photo service with an automatic initials-avatar fallback,
  so the directory works fully offline too.
- Responsive, accessible, and fast.

## Running locally

Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying to GitHub Pages

This repo includes a GitHub Actions workflow (`.github/workflows/deploy-pages.yml`)
that publishes the site automatically.

**One-time setup in the repository (GitHub UI):**

1. Go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to the configured branch — the workflow builds and deploys the site.

**Custom domain (`tiip.community`):**

- The `CNAME` file already points the site at `tiip.community`.
- In your DNS provider, add the records GitHub specifies for an apex domain:
  - `A` records to GitHub Pages IPs, **or** an `ALIAS`/`ANAME` to `<user>.github.io`,
  - and a `CNAME` for `www` → `<user>.github.io`.
- In **Settings → Pages → Custom domain**, confirm `tiip.community` and enable **Enforce HTTPS**.

> `.nojekyll` is included so GitHub Pages serves the files as-is.

## Content disclaimer

This is a **demonstration mock-up**. Statistics, publications, events, and member
content are illustrative placeholders. Replace them with authoritative copy,
the official TIIP curriculum/bibliography, real event listings, and a real
backend for the member portal before launch.

### Level 1 case formulation

The Level 1 capstone follows the Khalil Center **TIIP Case Formulation Sheet
(2026)**: 13 sections (profile, presenting problem, precipitating event, early
experiences, assessment ratings, additional details, DSM-5, TIIP elements with
"Specify" boxes and Pain/Pleasure options, dominant area, narrative, therapy-plan
table covering all four domains, prognosis, and the two-situation figure with the
heart-and-petals diagram). No section may be empty. It is submitted as a full-text
attachment for the admin's pass / retry review, and can be downloaded as a draft.
