# Planora — Life Planner 🌙

Elegant realistic premium life planner (v5.6.0): Today · Plans · Health ·
Money · Family · Library · Journal, plus the full Reminder + Planner.
Every subcategory keeps its own realistic icon and soft colour.

## Reminder
Birthday · Anniversary · Favourite Person · Important Date · Bills & EMI ·
Insurance · Documents Expiry · Medicine/Health · Elder Care · Medicine Reminder ·
Buy Medicine · Vehicle · Subscription · Work · Custom

- Advance remind: same day / 1 / 3 / 7 / 30 days before
- Repeat: weekly / monthly / yearly (marking done rolls to the next date)
- Priority, amount (bills/insurance), person, notes
- Countdown ("in 5 days"), Overdue / Today / Upcoming grouping, snooze +1 day
- Search + category filter

## Planner
Trip with Friends · Places to Go · Buy This Month · Weight Loss · Savings ·
Home/Family · Work/Project · Learning · Route/Stops · Event · Food Routine · Custom

- Checklist steps with auto progress %, target date, budget
- Current → goal value (e.g. 82 kg → 75 kg), status, notes
- Home dashboard: today, next 7 days, active plans, stats, quick add

## What's new in v5.6.0 — iOS installable PWA

Planora can now be installed on an iPhone like a real app — no App
Store needed:

1. Open the live Planora link in **Safari** on the iPhone.
2. Tap **Share** (square with arrow up).
3. Tap **Add to Home Screen**, then **Add**.
4. Planora appears on the Home Screen with its violet icon and opens
   full-screen (standalone), with safe-area padding for the notch /
   Dynamic Island and home indicator.

- **Offline:** a service worker (`public/sw.js`, cache
  `planora-v5.6.0`, registered only on HTTPS — never inside the
  Android `file://` APK) caches the app shell, icons and festival
  images, so the installed app opens without network. The page is
  network-first, so updates still land when online.
- **Install hint:** iPhone Safari (not yet installed) shows a small
  dismissible "Share → Add to Home Screen" banner; it hides once
  installed or dismissed. Profile also has **Install on iPhone**
  instructions.
- **Icons:** `public/icons-app/` — 192/512 (any), 192/512 maskable,
  and a 180px Apple touch icon, all from the violet Planora icon.
  `manifest.webmanifest` declares name/short_name **Planora**,
  `display: standalone`, theme/background `#faf6ef`.

### Honest iOS limits

- There is **no IPA / App Store download**: a native iOS build needs
  an Apple Developer account ($99/year), a Mac/Xcode build and App
  Store review. The PWA above is the installable iOS version.
- iOS **cannot read other apps' notifications**, so Auto Capture on
  iPhone is paste-a-notification only (Android APK does it
  automatically with Notification access).
- iOS **cannot block screenshots/screen recording** from a web app;
  the privacy shield only covers the app when you switch away.
  (The Android APK blocks screenshots at system level.)
- Data stays on the device (localStorage) — the installed PWA has
  its own storage, separate from Safari tabs, the web link on other
  devices, and the Android APK. No sync.
- If iOS storage is cleared or the app is deleted from the Home
  Screen, local data goes with it.

## What's new in v5.5.0

- **PIN fix (Android WebView):** `prompt()`/`confirm()` do not work in
  the Android app, so PIN set/change/remove, logout, delete and
  auto-capture edit now use in-app dialogs — no `prompt(`, `alert(` or
  `confirm(` anywhere.
- **Login page:** name + mobile + **Set PIN + Confirm PIN** on the same
  first page (placeholders "Example name", "Example mobile number",
  "Set 4-digit PIN"). PIN is exactly 4 digits, must match, stored only
  as a hash (SHA-256 where available, salted fallback hash on
  `file://` Android WebView which has no `crypto.subtle`).
- **Unlock:** returning open asks the PIN on a numeric pad screen;
  wrong PIN shakes with an error and attempt count. **Forgot PIN**
  resets locally by entering the profile mobile number + a new PIN.
- Existing users without a PIN can set one in Profile (**Set PIN**);
  Profile also changes/removes it (current PIN required). Logout
  clears name, mobile and PIN; the next login sets a new PIN.

## What's new in v5.4.0
- **Phone-photo layout fixes:** the festival intro **Skip button and
  countdown/progress are removed entirely** — the small background
  header strip simply auto-fades after 60 seconds (Replay theme in
  Profile remains). The greeting is now **simple and medium on one
  line** ("Good afternoon <name>", 24–28px, weight 600, name in coral
  italic on the same line, long names wrap gracefully), with a medium
  date line and simple subtitle. The **day circle** is responsive
  (`min(240px, 68vw)`) with a thinner ring, and its inner text
  (sky label / time / next) is confined to the middle **62%** with
  centred flex layout, so no text touches the ring at phone widths.
  Header moon/bell/avatar buttons are fixed-size, `flex:none`,
  `aspect-ratio:1` — always perfectly round, never oval.

## What's new in v5.3.0
- **Login identity, no default name:** the hard-coded default name is
  removed everywhere (greeting, avatar, Profile). On first open an
  elegant login screen asks **name + mobile number** (10-digit Indian
  mobile validation, +91/0 prefix accepted), stored device-only in
  `planora_user_v53` as `{name, mobile, created}`. The header greeting
  shows the entered first name, the avatar shows its initial, and
  Profile shows the full name + masked mobile with **Edit** and
  **Log out** (logout confirms, clears identity only — reminders and
  plans stay on the device). Returning users skip login; existing data
  is preserved; the optional PIN lock still applies after login.
  Honest limit: this is a **local login — no OTP or server
  verification yet**, nothing is sent anywhere.
- **Swipe back:** an in-app navigation history stack covers
  Home/Calendar/Tasks/Profile, the Life sections
  (Today/Plans/Health/Money/Family/Library/Journal) and open sheets.
  An **edge swipe** (start within 28px of the left edge, swipe right
  more than 70px, with a slide-in ‹ hint) or the browser/Android
  **back** button returns to the previous view/section, or closes an
  open sheet first — it never closes the app; at the root it shows
  "Already home". Swipes starting on inputs, sliders, drag-your-day
  rows, the section pill row or other horizontally scrollable rows
  are ignored, so dragging, scrolling and forms keep working.

## What's new in v5.2.0
- **Festival theme no longer overlaps text (user correction):** the
  theme is now a **small background-only 72px header strip** at the
  very top edge for every festival (Pongal included). Elements are
  **max 44px**, low opacity (intro 0.72, subtle layer 0.38 after the
  fade), confined to the top corners/edges, behind all content
  (z-index 0; app content z-index 1, header z-index 2) and
  `pointer-events:none`. Reserved top padding pushes the header,
  greeting, title, tabs and cards fully below the strip, so nothing
  overlaps any word. Large emoji clusters are removed — Pongal
  cow/pot/sugarcane/sun are tiny corner elements. The 60-second
  intro on open/login still plays, in the same small strip, with a
  tiny Skip/countdown in the strip corners, then fades softer.
  No footer theme. All other features are unchanged.

## What's new in v5.1.0
- **Festival theme is HEADER ONLY:** the footer festival theme is
  removed entirely for every festival (no Christmas tree/snowman
  footer, no bottom diyas, kolam, pookalam or colour clouds). The
  60-second elaborate intro on open/login now plays in the header
  only — key elements moved up into the header scene (Santa +
  tree + snowman + gifts, Diwali diyas/crackers, Pongal cow /
  sugarcane / pot, Onam boat/lamp/pookalam colours, Independence/
  Republic tricolour flag + band, Ramzan lanterns, Holi colours,
  New Year fireworks) — then fades to the subtle header elements
  and hanging lights. Particles stay in the header zone. Skip,
  countdown, replay and the 7-day festival window are unchanged.
- **Stronger web privacy shield:** opaque blur cover on tab-hide,
  window blur, page-hide, Print Screen key and before-print
  (print output shows only the private cover); right-click /
  long-press menu, copy/cut and image dragging are disabled
  outside form fields, while inputs/textareas/selects stay fully
  usable for entry and paste. Honest limit, stated in the app:
  **web and iPhone cannot block screenshots or screen recording —
  only the Android APK can** (FLAG_SECURE, no screenshot /
  recording / recents preview). Auto Capture and all v5.0.0
  features are unchanged.

## What's new in v5.0.0
- **Auto Capture centre (less manual entry):** notification / health
  details are captured automatically where the platform allows it and
  sorted into the right place — UPI/bank debit & credit notifications
  become Money spends/income with merchant + category guess (food,
  bills, shopping, travel, health), step counts update Health, and
  birthday / bill / medicine / meeting messages become reminders in
  the matching category. Captures land in an Auto Capture inbox with
  source, confidence and one-tap **Add / Edit / Dismiss**; turn
  **Auto-add** on and confident captures (≥75%) add themselves.
  Duplicates are deduped by hash. Important reminders and plans are
  still added manually, as before. Parsing and storage are entirely
  on-device — no account, no sync, nothing leaves the phone.
- **Android bridge (`window.PlanoraNative`):** the Android wrapper
  implements `setSecureScreen(true)` (FLAG_SECURE — no screenshots,
  screen recording or recents preview), `requestNotificationAccess()`
  (system notification-listener settings; the user grants it),
  `getPendingNotifications()` (JSON array of
  `{app, package, title, text, time}`, cleared after return) and
  `getTodaySteps()` (Health Connect steps or null). Native code can
  also push live captures via
  `window.PlanoraAuto.ingestNotification({app, package, title, text, time})`
  and `window.PlanoraAuto.ingestSteps(n)`.
- **Web / iOS honesty:** browsers and iOS cannot read other apps'
  notifications or health data, so on web the centre falls back to
  **paste-a-notification** parsing (same parser), clearly labelled.
- **Privacy shield + auto-lock:** a blur cover appears when you leave
  the app (tab hidden / window blur), and the PIN can auto-lock again
  after 1 / 5 / 15 idle minutes. Web pages cannot block screenshots —
  that protection is the Android app's FLAG_SECURE above.
- **Festival intro (1 minute):** on open / login during a festival
  window (7 days before → festival day), an elaborate animated
  header + footer scene plays for **60 seconds** with a subtle
  countdown and Skip, then fades away to the subtle corner elements.
  Re-opening or logging in again shows it again; replay anytime from
  Profile. Christmas: Santa + reindeer roaming the header, tree /
  snowman / gifts in the footer, snowfall. Diwali/Navratri: crackers
  and fireworks, lamps and marigold header + footer. Pongal: cow,
  sugarcane, overflowing pot and kolam. Independence/Republic Day:
  saffron-white-green flag waving with petals. Onam: pookalam, lamp,
  banana leaves, boat. Ramzan/Bakrid: swinging lanterns and crescent.
  Holi: colour clouds. New Year: fireworks. Elegant bright-delicate
  style, text stays readable, pause-animations and reduced-motion
  respected.

## What's new in v4.1.0
- **Bright delicate colours (approved preview):** a little brighter —
  coral / sky / mint / lavender / peach / gold delicate pastel washes
  on the section pills (each section its own colour), Today mini
  cards, calm cards, category tiles, receipt pills and mood faces;
  sunrise-gradient day-clock arc; brighter spending pie, chore
  wheel, bookshelf spines, heatmap, year-in-pixels, savings jar and
  focus garden. Realistic icons/images stay prominent (larger,
  slightly more vivid tiles). Still premium delicate and elegant
  simple — not over colourful, no over lighting; cream Light and
  charcoal Dark both stay readable. All v4.0.0 Life Planner
  categories, features, data, subtle festival elements and modes
  are unchanged.

## What's new in v4.0.0
- **Life Planner sections (approved preview):** a pill row on Home —
  **Today · Plans · Health · Money · Family · Library · Journal** —
  in the same elegant cream/charcoal realistic style, little
  colourful, not over. Existing Reminder/Planner data, categories,
  dynamic fields and bottom nav are kept and mapped into the sections.
- **Today:** sky gradient follows the time of day (morning /
  afternoon / evening / night), circular day clock with Now/next,
  Water / Steps / Reading / Money-left cards, Coming up, and
  **Drag your day** — drag a timed block or use ↑ ↓ to swap times
  (saved). Week strip, mood, plain-words add and the receipt plan stay.
- **Plans:** **Climb your goals** mountain with flags from plan /
  savings / weight progress, and **Flip a trip** postcards that flip
  to a packing checklist.
- **Health:** water bottle tracker, manual walk/steps log (8,000
  goal, no health-app sync), sleep target slider, weight card.
- **Money:** this-month spending pie + bars by category (manual
  spends + bill reminders), add a spend, daily budget / money left,
  and a **savings jar** that fills (jar + savings plans).
- **Family:** birthday countdown cakes (tap to light, count the
  sleeps), **spin-for-chores** wheel, and a plants watering checklist.
- **Library:** reading now with tap-to-log pages, reading goal,
  bookshelf spines, and a last-12-weeks heatmap.
- **Journal:** **year in pixels** mood grid, **focus garden** flowers
  that grow with finished focus sessions, and a one-line journal.
- **One-click dark/light** toggle in the header (Light/Dark/System
  still in Profile). All new logs are manual and device-only
  (localStorage) — no account, no sync. Festival corner elements,
  7-day rule, PIN, pause-animations and reduced-motion kept.

## What's new in v3.0.0
- **Elegant realistic premium (approved preview):** soft warm cream
  page in Light mode (now the default) and soft charcoal in Dark
  mode, muted sage / terracotta / brown accents, serif greeting
  ("Good morning, Srinath"), lots of space and soft shadows. No
  background image, no banner, no over lighting or over colouring;
  festival elements are now subtle, small and corner-only, with the
  small hanging lights kept during a festival.
- **Realistic category icons:** every one of the 27 Reminder +
  Planner categories maps to a realistic icon image
  (`public/icons/*.webp`, relative paths so the Android APK works
  offline) on a soft pastel tile — a little colourful, not over
  colourful, each icon relatable to its category. Home shows 12
  realistic tiles; See all expands all 27. Cards and the add-form
  category picker use the same realistic icons.
- **Calm planner features:** selectable week strip, mood check
  (Calm / Good / Okay / Low / Tired, saved per day on this device),
  water tracker (10 glasses = 2.5 L goal, + Add or tap a glass,
  saved per day), habits mini card (Walk / Learn / Calm mind chips;
  the plant grows 🌱→🌳 with today's habits and a day streak), and a
  receipt-style "Today's Plan" list for the selected day.
- **Plain-words quick add:** type "Pay bill tomorrow 6pm",
  "Birthday Amma Jan 5" or "Medicine tonight" and Planora parses the
  date, time and category keywords into a reminder, confirming what
  it understood. Anything unrecognised falls back to today.
- **Kept intact:** all data, categories and dynamic per-category
  fields, bottom nav (Home / Calendar / + / Tasks / Profile),
  Light/Dark/System modes, PIN lock, search/filter, repeat/snooze,
  checklist progress, the 7-days-before-through-festival-day rule,
  and pause-animations / `prefers-reduced-motion`. Mood, water and
  habits are device-only, like everything else — no account, no sync.

## What's new in v2.2.0
- **Exact preview home UI:** plain deep-navy gradient background (soft
  light gradient in Light mode) with no background image, banner or
  toy/cartoon art, and the realistic festival elements from v2.1.0
  still moving only at the edges. Home now matches the approved
  preview layout: Planora logo + wordmark header with bell (due-count
  badge) and avatar, "Good morning / afternoon / evening" greeting,
  big "Srinath" with a wave, date pill with the full date and festival
  icon, three glass stat cards (Due today with progress and "X left",
  Completed with "Great job!", Coming up with the next item),
  "Categories" with See all and four colourful glass tiles (Birthday,
  Bills, Trip, Weight — tap opens that category, or the add form when
  empty; See all expands all 27 Reminder + Planner categories), and
  "Today's Focus" with a glass checklist (checkbox completes/reopens,
  High / Medium / Personal priority pills) plus View all.
- **Glass bottom navigation:** Home, Calendar, centre **+** (choose
  Add Reminder or Add Plan), Tasks (Reminder/Planner switch inside),
  and Profile (appearance Light/Dark/System, pause animations, PIN
  lock, theme and data note). Calendar shows a month grid with
  reminder/plan dots; tap a day to see its items.
- **Kept intact:** 7 hanging festival lights under the date pill
  during a festival (light up on completion, tap to toggle), all
  categories and dynamic per-category fields, data, search/filter,
  repeat/snooze, checklist progress, the 7-days-before-through-
  festival-day rule, and pause-animations / `prefers-reduced-motion`.

## What's new in v2.1.0
- **Approved preview style — realistic elements only, no background
  image:** the village background photos from v1.9.0/v2.0.0 are removed
  entirely (files deleted). The plain premium gradient app background
  stays (deep navy in Dark mode, soft light gradient in Light mode),
  with realistic festival elements moving only at the edges, top strip
  and corners — behind content on one layer, in front on another —
  centre kept clear so greeting, text and categories are never covered.
  No banner box, no toy/cartoon art.
- **Every festival:** Christmas — Santa sleigh flies the top edge, pine
  branches sway in the corners, snowflake crystals, snowfall and fairy
  bokeh; Diwali/Navratri — diya corners with flickering flame glow,
  marigold corners, rising embers and fireworks; Pongal — kolam along
  the bottom edge, sugarcane side glow, sun glow and petal drift; Onam —
  pookalam flower rings on the bottom edge, lamp-glow corners and
  petals; Ramzan/Bakrid — lanterns swinging from the top corners,
  crescent and star twinkle; Holi — colour-powder clouds at the edges
  with colour petal flow; New Year — fireworks with gold confetti;
  Independence/Republic Day — silk tricolour flag waving in the top
  corner, tricolour petals and fireworks.
- **Kept from v2.0.0:** greeting + full date festival hero, 7 hanging
  themed lights that light up with completed reminders + plans and
  toggle on tap, cozy glass cards, all tabs/categories/dynamic fields/
  data, Light/Dark/System modes, the 7-days-before-through-festival-day
  rule, and pause-animations / `prefers-reduced-motion`.

## What's new in v2.0.0
- **Cozy tiny festival village home, like the reel:** while a festival is
  active, Home opens with a time greeting ("Good morning / afternoon /
  evening, Srinath") and the full date over the HD village scene sky,
  a festival greeting chip, and a row of **7 hanging themed lights** —
  red/gold/green ornaments for Christmas, diyas for Diwali/Navratri,
  lanterns for Ramzan/Bakrid, sun-petal lights for Pongal, and themed
  lights for Onam, Holi, New Year and Independence/Republic Day. The
  lights sway gently; how many are lit follows your completed reminders
  + plans (up to 7), and tapping a light toggles its glow with a sparkle
  (remembered on this device). Cozy glass cards show due today,
  completed, coming in 7 days and active plans, with the village houses
  glowing along the bottom and all the moving elements from v1.9.0
  (snow, embers, petals, glints, Santa, twinkle, fireworks) still
  flowing. No banner box, no toy/cartoon art, text and categories stay
  clear in Light/Dark/System modes, and pause-animations /
  `prefers-reduced-motion` stop the motion. Normal Home returns when no
  festival is active; tabs, dynamic category fields, data and the
  7-days-before-through-festival-day rule are unchanged.

## What's new in v1.9.0
- **HD realistic festival village themes with moving elements:** like a cozy
  planner village, each major festival now fills the app with an HD
  realistic village scene fixed behind everything — snow-covered houses
  with warm windows, pine trees and fairy lights for Christmas
  ((image removed in v2.1.0)); diya-lit village houses,
  marigold and fireworks sky for Diwali/Navratri ((image removed in v2.1.0));
  sunrise harvest village with pongal pot, sugarcane and kolam for Pongal
  ((image removed in v2.1.0)); mosque, crescent and lantern-lit houses for
  Ramzan/Bakrid ((image removed in v2.1.0)). Houses sit in the lower half with
  calm sky above, the scene drifts very slowly (Ken Burns), and a scrim
  stronger at the top/middle and lighter at the bottom plus glass
  cards/tabs/header keep every word and category readable in Light and
  Dark modes. No banner box, no toy/cartoon art.
- **Elements in the picture move:** snowfall layers, twinkling fairy
  lights, branch/ornament sway and Santa roaming the top edge with
  window-glow pulses for Christmas; rising embers, diya flame-glow flicker
  and firework sparkle bursts for Diwali; petal drift and sun glow for
  Pongal; swinging lanterns, star twinkle and crescent glow for Ramzan.
  Onam, Holi, New Year and Independence/Republic Day get rich animated
  animated gradient backgrounds with petal/colour/firework/confetti
  flows. All animation is pointer-events none with the centre kept clear,
  and pause-animations / `prefers-reduced-motion` stop the motion.
  Light/Dark/System modes, dynamic category fields, the
  7-days-before-through-festival-day rule and the greeting chip are
  unchanged.

## What's new in v1.8.0
- **Festival elements only — no banner, no background image:** the full-screen
  festival photo and scrim from v1.7.0 are removed, and the old scene images
  (`christmas.webp`, `diwali.webp`, `pongal.webp`, `ramzan.webp`) are deleted.
  The normal category-theme background stays exactly as it is. Realistic
  transparent festival elements in `public/festival/` (`santa.webp`,
  `branch.webp`, `diya.webp`, `lantern.webp`) flow/overlap only at the
  edges, top strip and corners — one layer behind the content, one in
  front, pointer-events none, centre kept clear so text and categories are
  never disturbed: Santa's sleigh roams slowly across the very top edge with
  pine-branch corners and detailed snowflake crystals + soft snow + bokeh
  for Christmas; glowing diyas in the bottom corners with ember flow for
  Diwali/Navratri; swinging brass lanterns in the top corners with star
  glints for Ramzan/Bakrid; kolam rings + petal flow for Pongal; refined
  particle flow only for Onam, Holi, New Year and Independence/Republic
  Day. Small greeting/countdown chip, Light/Dark/System modes, dynamic
  category fields, the 7-days-before festival rule, pause-animations and
  `prefers-reduced-motion` are unchanged.

## What's new in v1.7.0
- **No festival banner — full realistic background:** the reserved banner
  card from v1.6.0 is removed. The photorealistic festival image now fills
  the whole app as a fixed full-screen background behind everything (cover,
  slow 30s Ken Burns pan/zoom): Christmas, Diwali/Navratri, Pongal and
  Ramzan/Bakrid use the real photos in `public/festival/`; Onam, Holi,
  New Year and Independence/Republic Day get a rich animated gradient full
  background. A readability scrim (dark in Dark mode, light in Light mode,
  stronger behind the header) plus more opaque glass cards/tabs/header keep
  every word and category readable over the photo, and the selected
  category theme blends in as a translucent tint without hiding the scene.
- **Animated flow, nothing over words:** tiny soft particles drift behind
  the content over the background (snow for Christmas, warm embers for
  Diwali, petals for Pongal, star glints for Ramzan), pointer-events none,
  never obscuring text; no toy/cartoon elements. The festival greeting and
  countdown are now just a small elegant chip near the header. Pause-
  animations stops the Ken Burns motion and particles;
  `prefers-reduced-motion` keeps a static background. Light/Dark/System
  modes, dynamic category fields and the 7-days-before festival rule are
  unchanged.

## What's new in v1.6.0
- **Realistic festival banner, no toy graphics:** all cartoon SVG scene
  elements (characters, trees, gifts, silhouettes) are removed — nothing is
  ever drawn over the title, controls, words or categories. Each festival
  now shows a photorealistic scene inside a reserved cinematic banner card
  under the header controls (slow Ken Burns pan/zoom, gradient fade,
  greeting + countdown chip on a readable scrim): Christmas, Diwali/
  Navratri, Pongal and Ramzan/Bakrid use real banner photos in
  `public/festival/` (`christmas.webp`, `diwali.webp`, `pongal.webp`,
  `ramzan.webp`, relative paths so the APK assets work too). Onam, Holi,
  New Year and Independence/Republic Day get an elegant animated gradient
  banner with refined particle flow inside the banner only.
- **Subtle ambient flow:** tiny soft particles drift BEHIND the content
  (snow for Christmas, warm embers for Diwali, petals for Pongal, star
  glints for Ramzan) at very low opacity, so text stays fully readable.
  Pause-animations and `prefers-reduced-motion` stop the Ken Burns motion
  and particles (banner stays as a static scene). Light/Dark/System modes,
  dynamic category fields and the 7-days-before festival rule are unchanged.
- Server serves `.webp` as `image/webp` with a 7-day image cache.

## What's new in v1.5.0
- **FULL rich festival scenes:** the festival layer is now a complete,
  colourful scene per festival (front layer, never blocks taps, centre kept
  readable). Christmas: dense lively multi-depth snowfall, a large detailed
  Santa in red suit with white trim/beard/hat riding a red sleigh with gold
  runners, gift sack and colourful gift boxes, pulled by two brown reindeer
  with antlers, red harness and gold bells (galloping legs, sparkle trail,
  gifts dropping by parachute), decorated green Christmas trees with
  baubles/twinkling lights/star/gifts at both bottom corners, red-green-gold-
  white fairy-light strings across the top, hanging ornaments, candy canes,
  holly and snow ground — full red/white/green/gold everywhere. Diwali/
  Navratri: diya rows, marigold garlands, rangoli, fireworks, lanterns.
  Pongal: sun, sugarcane + pongal pot, kolam. Ramzan/Bakrid: crescent,
  mosque silhouette, hanging lanterns, stars. Onam: pookalam rings, boat,
  flower garlands. Holi: colour powder clouds + splashes. New Year:
  fireworks, confetti, balloons. Independence/Republic Day: tricolour
  waves, Ashoka chakra, kites, balloons. Inline SVG/CSS art only — no
  external images, no unicode glyph particles. Festival rule unchanged:
  starts 7 days before, runs through the festival day, auto-removes after.

## What's new in v1.4.0
- **Light / Dark / System modes:** prominent segmented control in the header.
  Light is a premium light-glass theme (category backgrounds adapt to lighter
  gradients), Dark keeps the premium dark look, System follows the phone's
  dark/light setting live. Choice remembered on device; default System.
- **No example items:** new installs start empty with a guided empty state;
  upgrading removes the original seeded examples, keeping items you added.
- **Clean footer:** long device-storage/TypeScript footer text removed —
  just "Planora v1.4.0".
- **Premium festival animation, redesigned:** no unicode glyph particles.
  Christmas is soft multi-depth glowing snow orbs with gentle sway, warm
  fairy-light bokeh, an aurora light wash and a small elegant Santa sleigh
  silhouette with a fading sparkle trail; Diwali/Navratri diya flames with
  breathing halos, Ramzan crescent + hanging lanterns, Pongal petals and
  sun shimmer, New Year confetti, Holi colour-powder clouds, Onam petals —
  layered glow/blur/bokeh in a front layer that never blocks taps or hides
  content. Festival rule: animation starts 7 days before, runs through the
  festival day, and removes itself the day after.

## What's new in v1.3.0
- **Dynamic per-category form fields:** the add/edit form now changes fully
  with the selected category — heading, title label and example, person/date/
  time/amount labels, remind-before and repeat defaults, and 2–5 extra fields
  only that category needs. Medicine Reminder asks Medicine name (e.g.
  Paracetamol 500mg), Dosage, When (Morning/Afternoon/Night), Before/After
  food and Tablets left, repeating daily; Birthday asks Whose birthday, gift
  plan and turning age, repeating yearly; Vehicle asks vehicle type, number,
  work type (Service/PUC/Insurance/FC) and service centre; Elder Care asks
  the elder person's name and care type (BP/Sugar/Doctor visit…). All 15
  Reminder + 12 Planner categories have their own schema (Trip: destination/
  members/travel; Weight Loss: current/goal kg + daily walk; Savings: saved/
  target ₹ + monthly save; Route: from/to/stops; …). Irrelevant fields
  (person, amount, budget, current/goal) are hidden per category, switching
  category keeps typed title/date, extra values are saved per item and shown
  as chips on cards, and v1.2 saved items load unchanged.

## What's new in v1.2.0
- **New Reminder categories:** Elder Care (elder people's doctor visits, BP/sugar
  checks, care tasks), Medicine Reminder (tablet timings — morning/afternoon/
  night) and Buy Medicine (pharmacy/medical things to buy & refill). Reminder
  now has 15 categories, each with its own icon, colour and theme background.
  Existing saved reminders (including Medicine/Health) keep working unchanged.
- **Shining category lights:** category tiles and card icons glow brightly on
  hover, focus, touch and when selected — category-colour glow ring, a light
  sweep across the tile, a pulsing halo behind the icon, and ambient background
  lights that intensify in the selected category's colour.
- **Premium front festival layer:** festival animation now floats in front of
  the app (above cards, below menus/modals) with pointer-events none, so it
  never blocks icons, text or taps; particles hug the edges and stay
  translucent over the centre. Christmas gets multi-depth snow (blurred far
  flakes, medium flakes, large soft near flakes with sway), fairy-light bokeh
  and Santa's sleigh with a sparkle trail; Diwali diya halos, Pongal petals,
  Ramzan lantern halos and the other festivals get layered glow/bokeh too.
  GPU-friendly transform/opacity animation, pause toggle and
  `prefers-reduced-motion` respected.

## Category themes & festival animations (v1.1.0)
- **Tap any category** (filter, add/edit category picker, or a card's icon) and the
  whole app background smoothly changes to that category's themed design — all
  27 categories have their own gradient, pattern and floating motifs (Birthday
  party balloons/confetti, Anniversary hearts, Bills ₹ stripes, Trip sunset
  route, Weight Loss green waves, …). Home / "All categories" returns to the
  default Planora violet theme. A small chip shows the current theme.
- **Festival mode:** from 7 days before through the festival day, an animated
  festival layer floats in front of the app with a banner chip (e.g. "Christmas
  in 1 day"): Christmas snowflakes + Santa flying across + twinkling lights,
  Diwali flickering diyas + sparkles, Pongal sun rays + harvest motifs,
  Ramzan/Eid crescent moon + stars + swaying lanterns, New Year confetti,
  Holi colour powder, Onam pookalam rings, Navratri diyas + garlands,
  Independence/Republic Day tricolour waves. Festivals: Christmas, New Year,
  Pongal, Republic Day, Independence Day (fixed dates) and Diwali, Ramzan/Eid,
  Bakrid, Onam, Navratri/Dussehra, Holi (2026–2028 date table in code; lunar
  dates may shift by a day). Preview any date with `?date=YYYY-MM-DD`.
- Animations are pure CSS/JS (no external assets), pointer-events none,
  performance-light, pausable with the "Pause animations" button, and respect
  `prefers-reduced-motion`.

## Privacy & security
- **Your data stays on your device** (browser `localStorage`). The server only
  serves the app files; no reminder/plan data is sent to or stored on a server,
  so it does not sync between phones. Clearing browser data deletes it.
- Optional PIN lock (only a SHA-256 hash is stored, never the PIN).
- All user input is HTML-escaped before rendering (XSS-safe).
- Server sends CSP, `X-Content-Type-Options`, `Referrer-Policy`,
  frame protection and other security headers; path-traversal protected.
- `core/` holds the strict-TypeScript clean-architecture domain core
  (domain / application / infrastructure, AES-256-GCM + scrypt helpers, tests).
  See [SECURITY.md](SECURITY.md) for the honest security picture.

## Run locally
```bash
node server.js          # http://localhost:3000  (PORT env to change)
npm test                # core TypeScript tests (Node 22+)
```
No dependencies, no build step.

## Deploy on Render (free)
1. Push this repo to GitHub.
2. Render → **New → Web Service** → connect the repo
   (or **New → Blueprint** to use `render.yaml`).
3. Settings: Runtime **Node**, Region **Singapore**, Plan **Free**,
   Build Command: *(leave empty)*, Start Command: `node server.js`,
   Health Check Path: `/health`. `PORT` is provided by Render automatically.
4. Deploy → open the `https://…onrender.com` URL. Free tier sleeps when idle,
   so the first open after a while can take ~30–60s.

## Android APK
Wrap the deployed URL in a WebView/TWA shell with `public/icon-512.png` as the
launcher icon (debug-signed sideload build for testing; Play Store needs a
signed release + store listing).

## Structure
```
server.js               dependency-free Node server (security headers, /health)
public/index.html       premium single-file PWA (Home / Reminder / Planner)
public/manifest.webmanifest, icon-192.png, icon-512.png
core/src/               TypeScript clean architecture (domain/application/infrastructure)
core/tests/             node:test suites
render.yaml             Render Blueprint (free, Singapore, /health)
```
