# MyInsure web portal prototype

A high-fidelity, interactive prototype of the MyInsure web portal, built from the "Web Portal" Figma file (Prototype 3). It covers Home and Policy details, and includes a Design notes view.

Everything is in `index.html`: one self-contained page with no build step. Open it in a browser. Inter is loaded from Google Fonts.

## Views

- `#start` (or no hash): start screen recreated from the registration frame. "Test Prototype 1" opens Home; "Test Prototype 2" is disabled for now
- `#overview`: Home dashboard with stat cards, policy cards and a Cards/Timeline switch
- `#policy-hm-0047193`: Policy details (any policy id works)
- `#design-notes`: type scale, colour tokens with contrast, motion tokens, design-system additions and an interaction checklist

## Interactions (tested at 1440 px)

1. Progress bars fill left to right every time Overview opens, 80 ms apart, over 800 ms with ease-out.
2. Dock-style magnification on card hover and keyboard focus (1.04 for the card, 1.015 for its neighbours). It uses transforms only, so nothing else moves.
3. The policy card icon slides up once on hover or focus.
4. The header search expands across the header, with recent searches and suggestions. Press / to open it; Esc or a click outside closes it.
5. A month-scrollable timeline: wheel, trackpad, drag, buttons or arrow keys. It snaps to months and opens centred on the current month. Below it, a one-month calendar highlights dates that need attention in #9FD89F, with details on hover or keyboard focus.
6. A shared-element transition from a policy card to Policy details: the card, icon, title and progress bar move into the page header. Back reverses it.

Motion respects `prefers-reduced-motion`.

## Notes

- Sample data only, no customer data. The prototype date is fixed at 30 Nov 2026.
- Dates are shown as "06 Nov 2026" and amounts as €1,234.56.
- Jira: none yet.
- Laferla Insurance Agency Limited is regulated by the MFSA as an insurance agent. The exact disclaimer wording should be checked against org canon before any external use.


## Test Prototype 2

Opened from **Test Prototype 2** on the start screen (`#p2`, policy pages at `#p2-policy-<id>`). Built from the Figma frame "Mockup for Test Prototype 2" (207:4881).

- Collapsed sidebar, styled as in Prototype 1.
- Header with only search (the same search as Prototype 1) and notifications, which hold one renewal reminder.
- Quick actions with dock-style magnification.
- Active policy cards with the mockup's hover (the background cross-fades, 300 ms ease-out), plus Open claim and Renew buttons.
- Progress bars show start and end dates in "06 Nov 2026" format.
- Clicking a policy opens Policy details, laid out like the reference screenshots and styled in the mockup's design system: cover at a glance, quick links, details, payments, documents, important dates, shortcuts, FAQ and help.


## Test Prototype 1 updates (06 Dec 2026)

- Settings: the sidebar settings icon opens a Settings dialog. It has one section, General:
  - Alerts toggle, on by default.
  - Email and SMS checkboxes, both checked by default.
  - Alert 1 (default 1 month before expiry) and Alert 2 (default 2 days before), each with a stepper and a unit picker.

  Turning Alerts off disables everything below it.
- Policy icons are exported from the Figma icon collection. Health now uses heart-pulse-line, so every icon is a line icon.
- The header search is removed from Prototype 1. The Overview filter stays, and Prototype 2 keeps its header search.
- Policy details: the underlined link now reads "Update policy details", and Payments and Documents have collapse buttons.


## Test Prototype 2: approved study changes (06 Dec 2026)

1. Active policies are sorted by days left by default, with the next to expire first.
4. Every card has the same fields, led by one distinguishing detail. The fields are payment frequency, excess, policy number, premium, the term bar and dates.
5. Policy details has a per-policy "Remind me" switch with a timing choice. Auto-renewal is not added yet.
8. Each row has a draggable scroll bar and an "x–y of n" count between its arrows.
9. Plain labels: "Get a quote" and "family members / people covered".
10. (Reverted) Quick actions are back to the photo cards. Each button icon matches its call to action.
11. Status is colour-coded everywhere: green Active, yellow Expiring soon, red Expired. Bars are coloured by status.

## Log out

The Log out button in both prototypes returns to the start screen.

## Prototype 1: closing expired policies

Each expired card has a close button next to its Expired label. A closed card stays hidden in this browser. Use "Show hidden" in the section header to bring closed cards back.

## Updates (09 Dec 2026)

- Prototype 1, policy details:
  - The property, vehicle, cover, trip or pet details section can be collapsed.
  - Every policy has a new "People covered" section listing the policyholder and fictional family members, each with an avatar and relationship. GBX 207 now lists 1 named driver.
- Prototype 2, overview: policy cards no longer show the policy number or the excess tag.

## Prototype 1 updates (09 Dec 2026, afternoon)

- The header no longer has the notification icon or the avatar.
- The sidebar Overview, Settings and Log out icons now come from the Figma icon collection (dashboard-line, settings-3-line, logout-box-r-line) and are 20 px.
- Design notes are no longer inside Prototype 1. They open from the "Prototype 1 design notes" link at the bottom of the start screen (#design-notes) and have a Back to start link.
- Payments shows the premium and payment method, then a payment schedule timeline: paid instalments are ticked, the next payment is ringed and upcoming ones are grey, plus claim payouts. Long schedules show 4 payments, with a "Show all" button.

## Prototype 1 updates (10 Dec 2026)

- Every policy has a payment timeline. Single annual payments show the payment plus the renewal payment (or "Policy ended"). Only settled claims appear as payouts.
- Three new active policies, Prototype 1 only: Lucy, Corgi (pet), Comprehensive Plus, Toyota Corolla NBK 412 (motor), and Sliema Apartment, 120 m² (property). Each has a full details page.
- Removed "Update people covered" and "Update dependents".
- Open claims: a count next to the Active chip on Triplex Penthouse (2) and In Patient & Day-Care (1), with a tooltip. Clicking the count opens the policy at its new collapsible Claims section.
- Sorting no longer offers "Name A to Z".
- Settings: rebuilt the Alerts switch. It was clashing with the design-notes swatch class.

## Questionnaire (10 Dec 2026)

A "Questionnaire" button under Test Prototype 2 on the start screen opens a five-question comparison. Each criterion is rated on a 5-point scale from "Prototype 1 much better" (-2) to "Prototype 2 much better" (+2):

- finding a policy
- telling a policy status at a glance
- getting into a policy details
- understanding payments and renewal
- overall look and feel

There is also an optional participant code. Submit opens the mail app with the answers addressed to kevish@laferla.com, and the participant presses Send. A "Copy answers" fallback is included. The page cannot send email by itself.

### Questionnaire responses in a Google Sheet

`questionnaire/apps-script.gs` receives each questionnaire response and adds it as a row in a Google Sheet.

1. Create a Google Sheet. Go to Extensions > Apps Script, replace the code with `apps-script.gs`, and save.
2. Run `setup` once and allow access when asked.
3. Go to Deploy > New deployment > Web app. Set "Execute as" to Me and "Who has access" to Anyone, then deploy.
4. Put the Web app URL (it ends in `/exec`) in `QN_SHEET_URL` in `index.html`.

The row columns are: Received, Participant code, the five criteria scores (-1 = Prototype 1, 0 = No difference, +1 = Prototype 2), Average, and Submitted from.

Until `QN_SHEET_URL` is set, or if saving fails, Submit falls back to email (kevish@laferla.com).

Update (10 Dec 2026): each question is now worded as a question ("Which prototype made it easier to...") with three choices, Prototype 1, No difference and Prototype 2, shown with small thumbnails of each prototype.
