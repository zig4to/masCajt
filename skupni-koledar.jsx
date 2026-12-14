import {
  useState,
  useEffect,
  useLayoutEffect,
  useCallback,
  useMemo,
  useRef,
} from "react";
import {
  Users,
  ChevronRight,
  ChevronLeft,
  MapPin,
  Pencil,
  Eraser,
  Trash2,
  MessageSquare,
  Settings,
  Menu,
  Archive,
  Chrome,
  Compass,
  Share,
  SquarePlus,
  MoreVertical,
  Download,
  ImageDown,
  Smartphone,
  Check,
  Link,
  FolderDown,
  ListChecks,
  Car,
  Mountain,
  Megaphone,
  RefreshCw,
  Sparkles,
  ArrowLeft,
  AlertTriangle,
  CalendarDays,
  Sun,
  Moon,
  Pause,
  Plus,
  Star,
  X,
  CloudLightning,
  Info,
  Mail,
  LogOut,
  KeyRound,
  Bell,
  ShieldCheck,
  LayoutGrid,
} from "lucide-react";
import {
  styles,
  chipAnimation,
  CHIP_ENTER_MS,
  CHIP_EXIT_MS,
  GREEN,
  GREEN_BG,
  ORANGE,
  RED,
  RED_BG,
  PINK,
  NEUTRAL_BG,
  NEUTRAL_TEXT,
} from "styles";

const THEME_CSS = `
  :root[data-theme="light"] {
    --bg: #FAF9F6;
    --card-bg: #FFFFFF;
    --input-bg: #FDFCFA;
    --text: #233029;
    --text-heading: #1B2E24;
    /* --text-heading, held back from opaque. The name bubble covers the
       chips beside the one it belongs to, and letting a little of them
       through says it is passing rather than part of the row. Spelled out
       as rgba rather than mixed from the token above, so nothing depends
       on how well a browser handles colour functions. */
    --tooltip-bg: rgba(27, 46, 36, 0.86);
    --text-strong: #374840;
    --text-secondary: #5B6862;
    --text-muted: #8A9A91;
    --text-faint: #9AA5A0;
    --text-note: #7C8A83;
    --text-fainter: #B3BBB5;
    --neutral-text: #AEB4AC;
    --surface-strong: #1B2E24;
    --border: #EEEDE7;
    --border-input: #E3E1D9;
    --divider: #F1F0EA;
    --divider-soft: #F5F4EF;
    --avatar-border: #CFE4DA;
    --green: #2F6F5E;
    --green-bg: #E4F1EC;
    --red: #B23434;
    --red-bg: #F7E9E4;
    --orange: #C6862F;
    --orange-bg: #F6EEDD;
    --pink: #B85C7A;
  }
  :root[data-theme="dark"] {
    --bg: #14181A;
    --card-bg: #1D2321;
    --input-bg: #191F1D;
    --text: #E7EBE6;
    --text-heading: #F4F6F2;
    --tooltip-bg: rgba(244, 246, 242, 0.88);
    --text-strong: #D6DDD6;
    --text-secondary: #A6B0A9;
    --text-muted: #8A968E;
    --text-faint: #7C8983;
    --text-note: #93A099;
    --text-fainter: #63706A;
    --neutral-text: #57635D;
    --surface-strong: #2E3733;
    --border: #2A302E;
    --border-input: #3A423E;
    --divider: #262C2A;
    --divider-soft: #232928;
    --avatar-border: #34443C;
    --green: #4FA88E;
    --green-bg: #1D2E28;
    --red: #E15A5A;
    --red-bg: #34211C;
    --orange: #E0A855;
    --orange-bg: #332A1B;
    --pink: #E08FA8;
  }

  /* The chip is a circle, but the ring a browser draws around a clicked
     button follows its box, so it comes out square -- and Opera GX draws it
     in a cyan that belongs to no palette here. It was always there; it only
     became visible once withdrawing animated instead of vanishing on the
     spot. Suppressed on click, then given back as a round ring for anyone
     navigating by keyboard, who is the one it exists for. */
  .chipButton:focus {
    outline: none;
  }
  .chipButton:focus-visible {
    outline: 2px solid var(--green);
    outline-offset: 2px;
  }

  /* Every tick box the app draws for itself -- the "Kva rabmo" list, and
     the switch in the event form that turns that list on. A native checkbox
     is drawn by the operating system -- a grey Windows square, a blue
     Android tick, a different thing again on a Mac -- and none of them
     belong to this app.
     accent-color only recolours what the platform already decided to draw;
     appearance: none takes the drawing back entirely.

     It lives here rather than in styles.js because a box that fills in is
     two states and a mark inside it, and neither :checked nor ::after can be
     written as an inline style. */
  .appCheck {
    -webkit-appearance: none;
    appearance: none;
    position: relative;
    flex-shrink: 0;
    width: 19px;
    height: 19px;
    margin: 0;
    background: var(--input-bg);
    /* Green while it is still empty, not the quiet grey the input fields
       wear. An empty box on this list is the one thing on the card still
       waiting on somebody, and it should look like it is asking. */
    border: 1.5px solid var(--green);
    border-radius: 6px;
    cursor: pointer;
    transition: background 150ms ease, border-color 150ms ease,
      transform 120ms ease;
  }
  /* The ring is already green, so hover has to say it some other way: the
     box tints towards the colour it is about to become. Ahead of :checked,
     which sets the same property and has to win once the box is filled. */
  .appCheck:hover {
    background: var(--green-bg);
  }
  /* Under the finger, not after it: on a phone there is no hover to say the
     box is live, and this is the whole of the feedback before the row
     re-sorts itself. */
  .appCheck:active {
    transform: scale(0.9);
  }
  .appCheck:checked {
    background: var(--green);
    border-color: var(--green);
    animation: appCheckPop 200ms ease;
  }
  /* The tick itself: an empty box wearing two of its four borders, turned
     through 45 degrees. Drawn rather than set in an image so it stays crisp
     at any zoom, and so it costs no request. */
  .appCheck:checked::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 46%;
    width: 4.5px;
    height: 9px;
    border: solid #fff;
    border-width: 0 2px 2px 0;
    /* Centred first, then turned -- the other order would swing it out of
       the box on its way round. */
    transform: translate(-50%, -50%) rotate(45deg);
  }
  .appCheck:focus {
    outline: none;
  }
  .appCheck:focus-visible {
    outline: 2px solid var(--green);
    outline-offset: 2px;
  }
  @keyframes appCheckPop {
    0%   { transform: scale(0.85); }
    55%  { transform: scale(1.1); }
    100% { transform: scale(1); }
  }
  /* Asked for less motion: the box still fills in, it just stops springing
     to get there. The colour change is the answer; the bounce was only ever
     the flourish on it. */
  @media (prefers-reduced-motion: reduce) {
    @keyframes appCheckPop {
      0%, 100% { transform: none; }
    }
    .appCheck:active {
      transform: none;
    }
  }

  /* The profile drawer sliding in from the right edge, over a dimming
     backdrop. Keyframes, like the ones below, because they cannot be an
     inline style. Less motion: it appears without travelling. */
  @keyframes profileSlideIn {
    0%   { transform: translateX(100%); }
    100% { transform: translateX(0); }
  }
  @keyframes profileFadeIn {
    0%   { opacity: 0; }
    100% { opacity: 1; }
  }
  @media (prefers-reduced-motion: reduce) {
    @keyframes profileSlideIn {
      0%, 100% { transform: none; }
    }
  }

  /* Attendee chips joining and leaving an event -- see chipAnimation() in
     styles.js, which picks between these and owns their durations. They live
     here because @keyframes cannot be expressed as an inline style. */
  @keyframes chipIn {
    0%   { transform: scale(0.4); opacity: 0; }
    100% { transform: scale(1);   opacity: 1; }
  }
  @keyframes chipOut {
    0%   { transform: scale(1);   opacity: 1; }
    100% { transform: scale(0.4); opacity: 0; }
  }
  /* Someone who asked for less motion still needs to see that the click
     registered, so the chip appears and disappears -- it just stops moving
     to get there. The exit keeps its duration either way, since the click
     handler waits that long before dropping the chip from state. */
  @media (prefers-reduced-motion: reduce) {
    @keyframes chipIn {
      0%   { opacity: 0; }
      100% { opacity: 1; }
    }
    @keyframes chipOut {
      0%   { opacity: 1; }
      100% { opacity: 0; }
    }
  }

  /* Sparkles, for the one name that has them. Drawn as pseudo-elements
     rather than extra markup, so every place a chip already appears gets
     them without a single render site learning about it. */
  .sparkleChip {
    position: relative;
    /* The chip is a 26px circle and these sit outside it. Anything that
       clipped its own overflow would shear them off. */
    overflow: visible;
  }
  /* Two layers, each an SVG holding several stars, rather than one star per
     pseudo-element -- there are only two to be had, and nine were wanted.
     Drawing them into the image also means each one can be placed exactly,
     including the few that sit on the circle's edge and overlap it.

     The box is inset -8px on a 26px chip, so it is 42x42 -- which is the
     viewBox the coordinates below are in. Change one and the other has to
     follow. */
  .sparkleChip::before,
  .sparkleChip::after {
    content: "";
    position: absolute;
    inset: -8px;
    background-repeat: no-repeat;
    background-size: 100% 100%;
    /* Breathing, not travelling. The scale is applied to the whole layer, so
       it is taken about the layer's centre and stars further out do shift a
       little -- at this range the furthest moves about a pixel, which reads
       as size rather than movement. A wider range is what made the earlier
       version look like the sparkles were orbiting the chip. No rotation for
       the same reason: a turning star reads as a moving star. */
    animation: chipSparkle 2.4s ease-in-out infinite;
    pointer-events: none;
  }
  /* The larger four, including one over the bottom-left of the circle. */
  .sparkleChip::before {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 42 42'%3E%3Cg fill='%23ffc2e2'%3E%3Cpath d='M9 7.5Q9 11.5 13 11.5Q9 11.5 9 15.5Q9 11.5 5 11.5Q9 11.5 9 7.5Z'/%3E%3Cpath d='M35 9.5Q35 13 38.5 13Q35 13 35 16.5Q35 13 31.5 13Q35 13 35 9.5Z'/%3E%3Cpath d='M11 27Q11 31 15 31Q11 31 11 35Q11 31 7 31Q11 31 11 27Z'/%3E%3Cpath d='M28 1Q28 4 31 4Q28 4 28 7Q28 4 25 4Q28 4 28 1Z'/%3E%3C/g%3E%3C/svg%3E");
  }
  /* The smaller five, two of which sit on the circle's edge. Half a cycle
     behind the larger set, so the two groups take turns rather than the
     whole ring swelling at once. */
  .sparkleChip::after {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 42 42'%3E%3Cg fill='%23ffd6ec'%3E%3Cpath d='M32 9.2Q32 12 34.8 12Q32 12 32 14.8Q32 12 29.2 12Q32 12 32 9.2Z'/%3E%3Cpath d='M33 28.6Q33 31 35.4 31Q33 31 33 33.4Q33 31 30.6 31Q33 31 33 28.6Z'/%3E%3Cpath d='M4 21.4Q4 24 6.6 24Q4 24 4 26.6Q4 24 1.4 24Q4 24 4 21.4Z'/%3E%3Cpath d='M8 14.8Q8 17 10.2 17Q8 17 8 19.2Q8 17 5.8 17Q8 17 8 14.8Z'/%3E%3Cpath d='M20 34.8Q20 37 22.2 37Q20 37 20 39.2Q20 37 17.8 37Q20 37 20 34.8Z'/%3E%3C/g%3E%3C/svg%3E");
    animation-delay: 1.2s;
  }
  /* Narrow on purpose. The visible change is mostly the fade; the size shift
     is small enough that a star never appears to leave where it sits. */
  @keyframes chipSparkle {
    0%, 100% { transform: scale(0.92); opacity: 0.55; }
    50%      { transform: scale(1);    opacity: 1; }
  }
  @media (prefers-reduced-motion: reduce) {
    .sparkleChip::before,
    .sparkleChip::after {
      animation: none;
      opacity: 0.9;
    }
  }

  /* The loader: a green bar that runs the length of its track and starts
     again. Indeterminate on purpose -- the window query has no progress to
     report, so a bar that filled would be inventing one. It lives here
     because @keyframes cannot be written as an inline style.

     The translate percentages are of the bar's own width, not the track's,
     which is why crossing a track at 34% wide takes it past 300%. */
  .appLoaderBar {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 34%;
    border-radius: 999px;
    /* Solid through the middle with only the ends feathered. Fading from
       nothing to green and back left the bar almost invisible whenever it
       was near either end of its run. */
    background: linear-gradient(
      90deg,
      transparent 0%,
      var(--green) 28%,
      var(--green) 72%,
      transparent 100%
    );
    animation: appLoaderSweep 1250ms ease-in-out infinite;
  }
  @keyframes appLoaderSweep {
    0%   { transform: translateX(-110%); }
    100% { transform: translateX(310%); }
  }
  /* Motion is the whole point of a loader, so it cannot simply be removed.
     It slows to something that reads as alive without racing. */
  @media (prefers-reduced-motion: reduce) {
    .appLoaderBar { animation-duration: 3200ms; }
  }
`;

const HOURS = Array.from({ length: 24 }, (_, i) => i);
const AUTH_CODE = "122333";
const ADMIN_NAME = "žiga tomše";
const TIME_ZONE = "Europe/Ljubljana";

// Days are plain "YYYY-MM-DD" strings anchored to Ljubljana rather than Date
// objects in the viewer's timezone. The druženje happens in Ljubljana, so
// "Danes" has to mean today *there* even if someone opens this from abroad --
// and calendar-date strings can't drift the way timestamps can.
const ljubljanaParts = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function todayIso() {
  const parts = ljubljanaParts.formatToParts(new Date());
  const part = (type) => parts.find((p) => p.type === type)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

// Date maths is done at UTC midnight so Ljubljana's DST switch (where a local
// day is 23 or 25 hours long) can never add or drop a day.
export function utcFromIso(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function addDays(iso, n) {
  const dt = utcFromIso(iso);
  dt.setUTCDate(dt.getUTCDate() + n);
  return dt.toISOString().slice(0, 10);
}

export function dayNumber(iso) {
  return Number(iso.slice(8, 10));
}

export function monthNumber(iso) {
  return Number(iso.slice(5, 7));
}

const WEEKDAY_NAMES = ["ned", "pon", "tor", "sre", "čet", "pet", "sob"];

// Monday to Thursday: the evenings the club mostly stays in. Their rows in
// the week list are drawn shorter, so the weekend -- where the plans are --
// gets the room. Friday counts as weekend here, on purpose.
export function isQuietWeekday(iso) {
  const day = utcFromIso(iso).getUTCDay();
  return day >= 1 && day <= 4;
}

export function weekdayAbbrev(iso) {
  return WEEKDAY_NAMES[utcFromIso(iso).getUTCDay()];
}

// Lower-case, unlike the month names: these run inside a phrase ("nedelja,
// 21.8 ob 21:00"), not as a card title.
const WEEKDAY_NAMES_FULL = [
  "nedelja",
  "ponedeljek",
  "torek",
  "sreda",
  "četrtek",
  "petek",
  "sobota",
];

export function weekdayFull(iso) {
  return WEEKDAY_NAMES_FULL[utcFromIso(iso).getUTCDay()];
}

// Capitalised because these are card titles rather than words in a sentence,
// which is the one place Slovenian writes a month with a capital.
const MONTH_NAMES_SL = [
  "Januar",
  "Februar",
  "Marec",
  "April",
  "Maj",
  "Junij",
  "Julij",
  "Avgust",
  "September",
  "Oktober",
  "November",
  "December",
];

// "2026-08". The archive groups by this, and it is also what addresses a
// month's picture, so it has a name rather than a slice() at each use.
export function monthOf(iso) {
  return iso.slice(0, 7);
}

export function monthLabel(month) {
  const name = MONTH_NAMES_SL[Number(month.slice(5, 7)) - 1];
  return name ? `${name} ${month.slice(0, 4)}` : month;
}

// "dec" -- lower-case, because it sits under a weekday abbreviation on a day
// row rather than heading anything.
export function monthShort(iso) {
  const name = MONTH_NAMES_SL[monthNumber(iso) - 1];
  return name ? name.slice(0, 3).toLowerCase() : "";
}

// The month before this one, as a first-of-month date. Written out rather
// than done with a Date: the archive walks backwards past January, and a
// month arithmetic bug there would silently skip a year of history.
export function prevMonthStart(month) {
  const year = Number(month.slice(0, 4));
  const m = Number(month.slice(5, 7));
  const py = m === 1 ? year - 1 : year;
  const pm = m === 1 ? 12 : m - 1;
  return `${py}-${String(pm).padStart(2, "0")}-01`;
}

// The month after this one, as a month ("2026-12" -> "2027-01"). Written out
// for the same reason as prevMonthStart: the month view steps forward past
// December, and a Date-based version is one DST or timezone slip away from
// landing on the wrong month.
export function nextMonth(month) {
  const year = Number(month.slice(0, 4));
  const m = Number(month.slice(5, 7));
  const ny = m === 12 ? year + 1 : year;
  const nm = m === 12 ? 1 : m + 1;
  return `${ny}-${String(nm).padStart(2, "0")}`;
}

export function prevMonth(month) {
  return monthOf(prevMonthStart(month));
}

export function lastDayOfMonth(month) {
  return addDays(`${nextMonth(month)}-01`, -1);
}

// One month laid out for a seven-column grid, Monday first the way a
// Slovenian wall calendar is: leading nulls for the weekdays before the 1st,
// then every date of the month. No trailing padding -- the grid simply ends
// on the last row, which reads fine and saves rendering empty cells.
export function monthGridCells(month) {
  const first = `${month}-01`;
  const lead = (utcFromIso(first).getUTCDay() + 6) % 7;
  const cells = Array.from({ length: lead }, () => null);
  const last = lastDayOfMonth(month);
  for (let iso = first; iso <= last; iso = addDays(iso, 1)) cells.push(iso);
  return cells;
}

// Scroll target for a day, shared by the mobile accordion card and the
// desktop detail panel so one lookup works in either layout.
export function dayAnchorId(iso) {
  return `day-${iso}`;
}

// Breathing room left above a day scrolled to from the event strip. Landing
// flush against the top edge reads as clipped rather than as arrival. Matches
// the day list's horizontal padding, so the gap is the same on every side.
const SCROLL_ANCHOR_MARGIN = 16;

// Deliberately arithmetic rather than scrollIntoView + scroll-margin-top: the
// margin is simply ignored here (measured -- the day lands flush at any
// scroll-margin, including 100px), and scroll-margin is the newer property of
// the two on iOS Safari besides.
//
// alignTop is for the mobile accordion, where the day is a row part-way down
// a long list and pulling it to the top is the point. The desktop panel sits
// beside the day grid and is usually already on screen, so there it only gets
// nudged, and only as far as it takes to see it.
function scrollDayIntoView(iso, alignTop) {
  const el = document.getElementById(dayAnchorId(iso));
  if (!el) return;
  const rect = el.getBoundingClientRect();

  if (alignTop) {
    window.scrollTo({
      top: rect.top + window.scrollY - SCROLL_ANCHOR_MARGIN,
      behavior: "smooth",
    });
    return;
  }

  if (rect.top >= SCROLL_ANCHOR_MARGIN && rect.bottom <= window.innerHeight) return;
  const delta =
    rect.top < SCROLL_ANCHOR_MARGIN
      ? rect.top - SCROLL_ANCHOR_MARGIN
      : // Scroll down far enough to reveal the bottom, but never so far that
        // the panel's own top slides above the margin.
        Math.min(rect.bottom - window.innerHeight, rect.top - SCROLL_ANCHOR_MARGIN);
  window.scrollTo({ top: window.scrollY + delta, behavior: "smooth" });
}

export function dayLabel(iso, today) {
  if (iso === today) return "Danes";
  if (iso === addDays(today, 1)) return "Jutri";
  return weekdayAbbrev(iso);
}

// "ned. 12.2" -- short weekday + day.month, no leading zeros. The two days
// that have a name are given it in place of the weekday: "Danes 12.2" says
// at a glance what "ned. 12.2" makes you work out, and keeping the numbers
// means a card still answers "which day is that" without being tapped.
//
// No full stop after Danes and Jutri, unlike the weekday beside them: those
// are abbreviations and these are words.
//
// `today` is optional: without it every day gets its weekday, which is what
// a caller with no notion of today wants.
export function shortDateLabel(iso, today) {
  const date = `${dayNumber(iso)}.${monthNumber(iso)}`;
  if (today) {
    if (iso === today) return `Danes ${date}`;
    if (iso === addDays(today, 1)) return `Jutri ${date}`;
  }
  return `${weekdayAbbrev(iso)}. ${date}`;
}

export function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

// The full "Ime Priimek" string is the identity, so it gets normalised on the
// way in: without this, "tina brdnik" and "Tina Brdnik" would become two
// different people with two separate sets of entries.
export function normalizeName(first, last) {
  const clean = (s) => (s || "").trim().replace(/\s+/g, " ");
  return `${capitalize(clean(first))} ${capitalize(clean(last))}`.trim();
}

export function splitName(full) {
  const parts = (full || "").trim().split(/\s+/).filter(Boolean);
  return { first: parts[0] || "", last: parts.slice(1).join(" ") };
}

export function hasSurname(full) {
  return (full || "").trim().split(/\s+/).filter(Boolean).length >= 2;
}

// The calendar name a Bitneverse account already carries, or "" when it has
// none. Reads user_metadata in the same shapes the hub's fullNameFor does --
// first_name/last_name from its sign-up form, else given/family or a single
// full_name/name/display_name -- so the two never disagree about who you are.
// Only a name with a surname counts: a first name alone is what the name
// screen exists to refuse, and two "Žiga"s would share one row of entries.
export function accountName(user) {
  const meta = (user && user.user_metadata) || {};
  let first = String(meta.first_name || meta.given_name || "").trim();
  let last = String(meta.last_name || meta.family_name || "").trim();
  if (!first && !last) {
    ({ first, last } = splitName(
      String(meta.full_name || meta.name || meta.display_name || "")
    ));
  }
  const full = normalizeName(first, last);
  return hasSurname(full) ? full : "";
}

// A timestamp from the account (created_at, last_sign_in_at) the way the
// profile shows it: "22. 8. 2026". Empty for a missing or unreadable value
// rather than "Invalid Date", so the row can simply be left out.
export function formatAccountDate(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}`;
}

// What is wrong with a new password, in the words the form shows, or "" when
// it can be sent. Six characters is Supabase's own minimum: checking it here
// only saves a round trip to be told the same thing in English.
export function passwordProblem(pw, again) {
  if (!pw || pw.length < 6) return "Geslo mora imeti vsaj 6 znakov.";
  if (pw !== again) return "Gesli se ne ujemata.";
  return "";
}

// Keys look like "avail:2026-08-20:Ime Priimek"; everything past the second
// colon is the person, so names containing a colon survive the round trip.
export function personFromKey(key) {
  const parts = key.split(":");
  return parts.length >= 3 ? parts.slice(2).join(":") : null;
}

export function isoFromKey(key) {
  return key.split(":")[1] || null;
}

export function blankHours() {
  return Array(24).fill(null);
}

// Encode hours array -> compact 24-char string: 'f' free, 'b' busy, '.' unset
export function encodeHours(hours) {
  return hours.map((h) => (h === "free" ? "f" : h === "busy" ? "b" : ".")).join("");
}

// Decode storage value -> 24-length hours array. Handles the current
// 24-char format plus a couple of older formats for backward compatibility.
export function decodeHours(raw) {
  if (!raw) return blankHours();
  if (raw.length === 24 && /^[fb.]+$/.test(raw)) {
    return raw.split("").map((c) => (c === "f" ? "free" : c === "b" ? "busy" : null));
  }
  if (raw === "free") return Array(24).fill("free");
  if (raw === "busy") return Array(24).fill("busy");
  try {
    const parsed = JSON.parse(raw);
    const hours = blankHours();
    if (parsed?.type === "free") return Array(24).fill("free");
    if (parsed?.type === "busy") return Array(24).fill("busy");
    if (parsed?.type === "window") {
      const from = parseInt(parsed.from, 10);
      const to = parseInt(parsed.to, 10);
      for (let h = from; h < to && h < 24; h++) hours[h] = parsed.mode;
    }
    return hours;
  } catch (e) {
    return blankHours();
  }
}

// Encode { hours, note } -> storage string: hours, plus an optional
// '|'-separated, URI-encoded note (so raw '|' or newlines in the note
// can't break parsing).
export function encodeEntry(entry) {
  const hoursPart = encodeHours(entry.hours);
  const note = (entry.note || "").trim();
  return note ? `${hoursPart}|${encodeURIComponent(note)}` : hoursPart;
}

export function decodeEntry(raw) {
  if (!raw) return { hours: blankHours(), note: "" };
  const sep = raw.indexOf("|");
  if (sep === -1) return { hours: decodeHours(raw), note: "" };
  let note = "";
  try {
    note = decodeURIComponent(raw.slice(sep + 1));
  } catch (e) {
    note = "";
  }
  return { hours: decodeHours(raw.slice(0, sep)), note };
}

// The Supabase RLS policies (see supabase-schema.sql) only grant access to
// keys matching "avail:%", so a day's group events piggyback on that same
// prefix using a reserved "person" segment that can never collide with a
// real "Ime Priimek" identity (real names always contain a space). A day
// can have several events, so the marker carries a per-event id suffix
// (a creation timestamp, which also gives events their display order).
const EVENT_MARKER = "__event__";

export function eventKey(iso, id) {
  return `avail:${iso}:${EVENT_MARKER}${id}`;
}

// Deep link to a single event. Hash, not query string: it matches the "#<iso>"
// convention push notifications already use (see the auto-open effect in App),
// and a static host does nothing with a query string anyway. Shape "#e=<iso>:<id>".
// The event id is a plain millisecond timestamp, so a bare "\d+" is enough to
// tell it apart from the "#<iso>" form.
export function eventShareHash(iso, id) {
  return `#e=${iso}:${id}`;
}
export function parseEventShareHash(hash) {
  const m = /^#?e=(\d{4}-\d{2}-\d{2}):(\d+)$/.exec(hash || "");
  return m ? { iso: m[1], id: m[2] } : null;
}

// Copy to the clipboard, returning whether it took. The async Clipboard API
// needs a secure context and is missing or blocked in some in-app webviews
// (Messenger, Instagram), so a hidden-textarea + execCommand fallback covers
// the rest; if both fail the caller shows the link for a manual copy.
async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

// Identifies one person's chip on one event, so an in-flight join or leave
// animation is pinned to that chip alone -- the same person attending two
// events must be able to animate on one without twitching on the other.
export function attendeeChipId(iso, id, person) {
  return `${iso}:${id}:${person}`;
}

// One event's worth of chips, used to park names that have left the attendee
// list but are still playing their exit.
export function eventChipGroup(iso, id) {
  return `${iso}:${id}`;
}

// Copy without one key. The animation bookkeeping is all "set a flag, drop it
// when the animation lands", and doing that inline every time buried what the
// surrounding code was actually for.
export function omitKey(obj, key) {
  const next = { ...obj };
  delete next[key];
  return next;
}

export function encodeEvent(ev) {
  return JSON.stringify(ev);
}

// What someone types into a link field is a URL only by intention. A bare
// "example.com" is a relative path as far as the browser is concerned, and a
// "javascript:" one is a script waiting for somebody to press it -- which
// matters here, because anyone holding the link to this calendar can create
// an event. So: fill in a missing scheme, and let nothing but http and https
// through.
export function safeEventLink(raw) {
  const text = (raw || "").trim();
  if (!text) return "";
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(text) ? text : `https://${text}`;
  try {
    const url = new URL(withScheme);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : "";
  } catch (e) {
    return "";
  }
}

// An event's picture is a path in the photo bucket, the same place the
// archive keeps its uploads. Absolute addresses are passed through unchanged
// so an event that ever stored one still renders.
export function eventImageUrl(image) {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;
  return window.photos ? window.photos.publicUrl(image) : "";
}

export function decodeEvent(raw, id) {
  try {
    const parsed = JSON.parse(raw);
    return {
      id,
      title: parsed.title || "",
      description: parsed.description || "",
      // Where it happens. Free text ("Pri Jerneju", "Šmarna gora") rather
      // than an address or a map link -- the link field is there for that.
      place: parsed.place || "",
      keyword: parsed.keyword || "",
      link: parsed.link || "",
      image: parsed.image || "",
      // Off unless the event says otherwise, events saved before this
      // existed included: the button used to be on every event, and the
      // point of making it a setting was that it should not be.
      checklist: parsed.checklist === true,
      // "Prevoz": off unless asked for, the same as the list above.
      transport: parsed.transport === true,
      duration: parsed.duration || "",
      createdBy: parsed.createdBy || "",
      // The creator's account id, so the push sender can recognise them by
      // account rather than by a name that may be spelled differently on
      // another device. Empty on events from before it was stored.
      createdById: parsed.createdById || "",
      attendees: Array.isArray(parsed.attendees) ? parsed.attendees : [],
      // Set when the event was last moved to another day. moveNote is the
      // free-text reason, movedFrom/movedTo are ISO days, movedAt is when.
      // moveSkipNotify suppressed the push about the move; moveHideBanner
      // keeps it off the home page (calendar only). All empty/false on an
      // event that has never been moved.
      moveNote: parsed.moveNote || "",
      movedFrom: parsed.movedFrom || "",
      movedTo: parsed.movedTo || "",
      movedAt: parsed.movedAt || "",
      moveSkipNotify: parsed.moveSkipNotify === true,
      moveHideBanner: parsed.moveHideBanner === true,
    };
  } catch (e) {
    return null;
  }
}

// duration is stored as a single "HH:MM–HH:MM" display string; split it back
// into the two <input type="time"> values when re-opening the edit form.
// Accepts a plain hyphen too, since some events were saved before the en
// dash format was standardized.
// Comments live in their own rows rather than inside the event JSON. Posting
// one is then an insert of a fresh key instead of a read-modify-write of the
// event, so two people commenting in the same moment cannot overwrite each
// other -- and text someone typed is a worse thing to lose than a toggle.
// An event carries two separate threads. The calendar's is for arranging it
// beforehand; the archive's is for what it turned out to be. They are two
// stores rather than one list with a flag because an event leaves the
// calendar the day after it happens -- the arranging is over, and the point
// of the archive thread is a clean page to write on.
// Feedback about the app itself is one thread with no day and no event, so
// it hangs off a pseudo-day. "feedback" is not a date and sorts past every
// real one, which keeps it out of the window query and every archive slab
// -- both are bounded by dates -- and lets it reuse the comment machinery
// whole rather than growing a second copy of it.
const FEEDBACK_ISO = "feedback";

const COMMENT_MARKER = "__comment__";
const RECAP_MARKER = "__recap__";

// "plan" is the default everywhere, so every existing call site and every
// row already written keeps meaning what it meant.
const THREAD_MARKERS = { plan: COMMENT_MARKER, recap: RECAP_MARKER };

export function commentKey(iso, eventId, commentId, kind = "plan") {
  return `avail:${iso}:${THREAD_MARKERS[kind]}${eventId}:${commentId}`;
}

// One event's thread, addressed the same way everywhere it is held. The kind
// goes last so that whatever splits the iso off the front still can.
export function commentGroup(iso, eventId, kind = "plan") {
  return `${iso}:${eventId}:${kind}`;
}

// Splits the person part of a comment key back into its two ids, on the last
// colon rather than the first. A comment id is always a timestamp and carries
// no colon, so everything before the final one is the event id -- including
// nothing at all, which is what events created before per-day ids existed
// have. Splitting on the first colon would leave those events unable to hold
// a comment at all.
export function parseMarkedPerson(person, marker) {
  if (!person.startsWith(marker)) return null;
  const rest = person.slice(marker.length);
  const at = rest.lastIndexOf(":");
  if (at < 0 || at === rest.length - 1) return null;
  return { ownerId: rest.slice(0, at), itemId: rest.slice(at + 1) };
}

// Which thread a comment key belongs to, along with its two ids. Tries each
// marker rather than being told which to expect, so one call handles a row
// arriving from the window query, the archive query or the live feed alike.
export function parseCommentPerson(person) {
  for (const kind of Object.keys(THREAD_MARKERS)) {
    const parsed = parseMarkedPerson(person, THREAD_MARKERS[kind]);
    if (parsed) return { kind, eventId: parsed.ownerId, commentId: parsed.itemId };
  }
  return null;
}

// When a comment was written, read straight off its id -- ids here are the
// millisecond the post was made, so nothing extra had to be stored and every
// comment ever written already carries one.
//
// Ljubljana, like every other time in this app: the druženje happens there,
// and a comment written at half eleven should say so to whoever reads it from
// abroad. Day and month only, no year -- a thread is read within days of
// being written, and the year is four characters saying nothing.
const ljubljanaStamp = new Intl.DateTimeFormat("sl-SI", {
  timeZone: TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  day: "numeric",
  month: "numeric",
});

export function commentStamp(id) {
  const at = Number(id);
  // Guarded rather than assumed: an id that is not a timestamp would render
  // as "Invalid Date" across every row of the thread.
  if (!Number.isFinite(at) || at <= 0) return "";
  const parts = ljubljanaStamp.formatToParts(new Date(at));
  const part = (type) => parts.find((p) => p.type === type)?.value;
  const hour = part("hour");
  const minute = part("minute");
  const day = part("day");
  const month = part("month");
  if (!hour || !minute || !day || !month) return "";
  return `${hour}:${minute} – ${day}. ${month}.`;
}

export function encodeComment(comment) {
  return JSON.stringify({ author: comment.author, text: comment.text });
}

export function decodeComment(raw, id) {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.text !== "string") return null;
    return { id, author: parsed.author || "", text: parsed.text };
  } catch (e) {
    return null;
  }
}

// Oldest first, so a thread reads downwards. Ids are timestamps; the string
// compare is the tie-break for two posted in the same millisecond.
export function sortComments(list) {
  return [...list].sort((a, b) => Number(a.id) - Number(b.id) || a.id.localeCompare(b.id));
}

// Photos take the same shape as comments -- a row of their own per item, so
// adding one is an insert rather than a read-modify-write of the event -- but
// the row holds only a path. The file itself lives in Supabase Storage, for
// the reason spelled out beside window.photos in index.html.
// A month's own picture for the archive. It lives on the first of the month
// under a marker of its own, rather than under a prefix of its own, because
// the database only lets this app write keys beginning "avail:" -- see the
// row-level security policies in supabase-schema.sql.
const MONTH_MARKER = "__month__";

export function monthCoverKey(month) {
  return `avail:${month}-01:${MONTH_MARKER}`;
}

export function encodeMonthCover(image) {
  return JSON.stringify({ image });
}

export function decodeMonthCover(raw) {
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed.image === "string" ? parsed.image : "";
  } catch (e) {
    return "";
  }
}

const PHOTO_MARKER = "__photo__";

export function photoKey(iso, eventId, photoId) {
  return `avail:${iso}:${PHOTO_MARKER}${eventId}:${photoId}`;
}

export function photoGroup(iso, eventId) {
  return `${iso}:${eventId}`;
}

export function parsePhotoPerson(person) {
  const parsed = parseMarkedPerson(person, PHOTO_MARKER);
  return parsed && { eventId: parsed.ownerId, photoId: parsed.itemId };
}

// Dimensions travel with the path so a thumbnail can hold its shape before
// the image arrives, which stops the archive jumping as each one lands.
export function encodePhoto(photo) {
  return JSON.stringify({
    author: photo.author,
    path: photo.path,
    w: photo.w,
    h: photo.h,
  });
}

export function decodePhoto(raw, id) {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.path !== "string" || !parsed.path) return null;
    return {
      id,
      author: parsed.author || "",
      path: parsed.path,
      w: Number(parsed.w) || 0,
      h: Number(parsed.h) || 0,
    };
  } catch (e) {
    return null;
  }
}

// One album per person who uploaded, newest album first, and inside each
// the photos in the order they were taken. Grouping by author rather than
// laying every photo in one row is what keeps an outing where four people
// each emptied their camera roll down to four things to look at.
export function photoAlbums(photos) {
  const byAuthor = new Map();
  for (const photo of photos) {
    const author = photo.author || "";
    if (!byAuthor.has(author)) byAuthor.set(author, []);
    byAuthor.get(author).push(photo);
  }
  return [...byAuthor.entries()]
    .map(([author, list]) => ({ author, photos: list }))
    // Ranked by each album's newest photo: whoever added something last is
    // the album someone opening the card is most likely looking for.
    .sort((a, b) => {
      const newest = (album) =>
        album.photos.reduce((max, p) => (p.id > max ? p.id : max), "");
      return newest(b).localeCompare(newest(a));
    });
}

// Filenames have to survive leaving the browser. Diacritics and spaces are
// what a Windows share or an Android file manager mangles, so a name is cut
// down to plain ascii before it becomes one.
export function slugName(name) {
  const map = { č: "c", ć: "c", š: "s", ž: "z", đ: "d" };
  return (
    (name || "")
      .toLowerCase()
      .replace(/[čćšžđ]/g, (c) => map[c])
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "neznano"
  );
}

// Dated and named, because a photo saved out of here lands in a folder with
// everyone else's and "1787431617661.jpg" tells nobody anything.
export function photoFileName(iso, author, n) {
  return `${iso}-${slugName(author)}-${n}.jpg`;
}

// Filename for a "Deli sliko" card snapshot -- same dated-and-named reasoning
// as photoFileName, keyed on the event's title instead of an author.
export function eventImageFileName(iso, title) {
  return `${iso}-${slugName(title)}.png`;
}

export function sortPhotos(list) {
  return [...list].sort((a, b) => Number(a.id) - Number(b.id) || a.id.localeCompare(b.id));
}

// "Kva rabmo" -- the things an event needs somebody to bring. Rows of their
// own, the shape comments and photos already take: adding one is an insert
// rather than a read-modify-write of the event, so two people writing into
// the list in the same moment cannot overwrite each other. Only on events
// that asked for it, which is what event.checklist marks.
const NEED_MARKER = "__need__";

export function needKey(iso, eventId, needId) {
  return `avail:${iso}:${NEED_MARKER}${eventId}:${needId}`;
}

export function needGroup(iso, eventId) {
  return `${iso}:${eventId}`;
}

export function parseNeedPerson(person) {
  const parsed = parseMarkedPerson(person, NEED_MARKER);
  return parsed && { eventId: parsed.ownerId, needId: parsed.itemId };
}

// `by` is whoever took the item on, and doubles as the ticked flag: nobody
// has claimed it while it is "". Who *typed* the item is deliberately not
// stored -- the list is what the group needs, not a record of who thought of
// what, and a name against every line would read as an assignment.
export function encodeNeed(need) {
  return JSON.stringify({ text: need.text, by: need.by || "", cat: need.cat || "" });
}

export function decodeNeed(raw, id) {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.text !== "string" || !parsed.text.trim()) return null;
    return {
      id,
      text: parsed.text,
      by: typeof parsed.by === "string" ? parsed.by : "",
      // Which tab it is filed under, "" for none. Everything written before
      // categories existed decodes to "", which is exactly where it belongs:
      // the unfiled tab.
      cat: typeof parsed.cat === "string" ? parsed.cat : "",
    };
  } catch (e) {
    return null;
  }
}

// Still needed first, already covered at the bottom. Inside each half the
// order they were added, so ticking one item moves that item and leaves
// every other line where the person reading it last saw it.
export function sortNeeds(list) {
  return [...list].sort(
    (a, b) =>
      Number(!!a.by) - Number(!!b.by) ||
      Number(a.id) - Number(b.id) ||
      a.id.localeCompare(b.id)
  );
}

// A tab on that list -- "Hrana", "Pijača", "Za na plažo". Rows of their own
// rather than a field on the event, for the same reason the items are: two
// people naming a tab at once must not overwrite each other. They also have
// to exist while still empty, which a list derived from the items could
// never do -- making a tab and then filling it is the whole gesture.
const CATEGORY_MARKER = "__cat__";

export function categoryKey(iso, eventId, catId) {
  return `avail:${iso}:${CATEGORY_MARKER}${eventId}:${catId}`;
}

export function parseCategoryPerson(person) {
  const parsed = parseMarkedPerson(person, CATEGORY_MARKER);
  return parsed && { eventId: parsed.ownerId, catId: parsed.itemId };
}

export function encodeCategory(cat) {
  return JSON.stringify({ name: cat.name });
}

export function decodeCategory(raw, id) {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.name !== "string" || !parsed.name.trim()) return null;
    return { id, name: parsed.name };
  } catch (e) {
    return null;
  }
}

// The order they were made, and it never changes: a strip that reshuffled
// itself would move the tab under a thumb already on its way down.
export function sortCategories(list) {
  return [...list].sort((a, b) => Number(a.id) - Number(b.id) || a.id.localeCompare(b.id));
}

// What the strip shows, left to right. The unnamed tab at the front is where
// everything nobody filed lives -- items written before there were any tabs,
// and anything added while that tab was the one open. It earns its place by
// holding something; on a list that has no tabs at all it is the list, and
// the strip shows nothing but the button that starts one.
export const LOOSE_TAB = { id: "", name: "Splošno" };

export function needTabs(needs, cats) {
  const named = sortCategories(cats);
  if (named.length === 0) return [LOOSE_TAB];
  return needs.some((n) => !n.cat) ? [LOOSE_TAB, ...named] : named;
}

// Which tab is open, given what somebody chose and what is actually there.
// A choice can outlive its tab -- somebody else deletes it while you have it
// open -- and falling back to the first tab is what stops the panel coming
// up empty with no way to tell why.
export function activeTabId(chosen, tabs) {
  if (chosen != null && tabs.some((t) => t.id === chosen)) return chosen;
  return tabs.length ? tabs[0].id : "";
}

// "Prevoz" -- who rides in which car. Cars are rows of their own for the
// same reason needs are: two people adding a car at once must both land.
// No driver is recorded; whoever drives takes a seat like everybody else,
// so `seats` is the whole car, not the passengers on top of a driver.
const CAR_MARKER = "__car__";
const SEAT_MARKER = "__seat__";
export const MAX_CAR_SEATS = 9;

export function carKey(iso, eventId, carId) {
  return `avail:${iso}:${CAR_MARKER}${eventId}:${carId}`;
}

export function parseCarPerson(person) {
  const parsed = parseMarkedPerson(person, CAR_MARKER);
  return parsed && { eventId: parsed.ownerId, carId: parsed.itemId };
}

export function encodeCar(car) {
  return JSON.stringify({ name: car.name, seats: car.seats });
}

// Clamped rather than rejected: a seat count somebody fat-fingered to 40
// still describes a real car the group is counting on, and dropping the
// whole row would lose the people already sitting in it.
export function decodeCar(raw, id) {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.name !== "string" || !parsed.name.trim()) return null;
    const n = Math.round(Number(parsed.seats));
    const seats = Number.isFinite(n) ? Math.min(MAX_CAR_SEATS, Math.max(1, n)) : 1;
    return { id, name: parsed.name, seats };
  } catch (e) {
    return null;
  }
}

export function sortCars(list) {
  return [...list].sort((a, b) => Number(a.id) - Number(b.id) || a.id.localeCompare(b.id));
}

// One row per person per event, with the person *in the key*. That is what
// makes "one car at a time" hold even when two taps race: moving to another
// car is an upsert of the same row, never a delete here plus an insert
// there that could leave somebody in both. The name is URI-encoded because
// names can hold a colon, and parseMarkedPerson splits on the last one.
export function seatKey(iso, eventId, person) {
  return `avail:${iso}:${SEAT_MARKER}${eventId}:${encodeURIComponent(person)}`;
}

export function parseSeatPerson(person) {
  const parsed = parseMarkedPerson(person, SEAT_MARKER);
  if (!parsed) return null;
  try {
    return { eventId: parsed.ownerId, person: decodeURIComponent(parsed.itemId) };
  } catch (e) {
    return null;
  }
}

// `guest` marks a name typed in by hand for somebody without the app; left
// out of the row entirely otherwise, so ordinary seats stay as they were.
export function encodeSeat(seat) {
  return JSON.stringify(
    seat.guest ? { car: seat.car, at: seat.at || 0, guest: true } : { car: seat.car, at: seat.at || 0 }
  );
}

export function decodeSeat(raw, person) {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.car !== "string" || !parsed.car) return null;
    return { person, car: parsed.car, at: Number(parsed.at) || 0, guest: parsed.guest === true };
  } catch (e) {
    return null;
  }
}

// Each car with whoever sits in it, first to sit down first. A seat whose
// car is gone (deleted while somebody was mid-tap) is dropped rather than
// shown, and two people racing for the last place both stay in: the car
// then reads as over-full, which the group can sort out out loud, instead
// of one of them being quietly thrown out.
export function carsWithSeats(cars, seats) {
  return sortCars(cars).map((car) => {
    const inCar = seats
      .filter((s) => s.car === car.id)
      .sort((a, b) => a.at - b.at || a.person.localeCompare(b.person));
    return {
      ...car,
      riders: inCar.map((s) => s.person),
      // The ones typed in by hand, for the "ročno" tag beside their name.
      guests: inCar.filter((s) => s.guest).map((s) => s.person),
    };
  });
}

// Straight off a phone a photo is 3-5 MB, and every archive view pulls all of
// them down again against a 5 GB/month egress budget -- about a dozen full
// browses before it is spent. Longest side capped at 1600px takes that to
// roughly 300 KB, still more detail than the archive ever displays, and the
// budget lasts hundreds of browses instead.
// Push notifications, browser side: everything needed to hand us a
// subscription, and somewhere to keep it -- one "push:" row per device.
// Sending is server-side: the notify_new_event trigger in supabase-schema.sql
// calls the notify-event Edge Function (supabase/functions/notify-event) on a
// new dogodek, which holds the private half of this key pair and web-pushes
// everyone but the creator.
//
// The public key is meant to ship in client code; it is what the push service
// checks a message was signed by. The private half is not in this repo and
// must never be -- it lives only in the Edge Function's secrets and a password
// manager, and must match the VAPID_PUBLIC_KEY secret set alongside it.
//
// Replaced on 2026-12-14: the old pair's private half was never set in the
// shared Supabase project and could not be found, so nothing was being sent.
// A subscription is bound to the key it was made with, which is why
// pushKeyMatches() below exists -- devices still on the old key renew
// themselves instead of silently never hearing anything again.
const VAPID_PUBLIC_KEY =
  "BJjQr1jPrpxSm_BZRDEIqSnBCm7SiqMdLDnvpTt5HgzHsqjaeXat2m80aGMVBnZNHQLDWfJGTKsb8PkzMcYvvQA";

// Subscriptions are per device, not per person: one name can be on a phone
// and a laptop and needs telling on both. The id is generated once and kept
// in this browser's own storage, so re-subscribing replaces that device's row
// instead of leaving a dead one behind every time.
export function pushKey(deviceId) {
  return `push:${deviceId}`;
}

// pushManager wants the key as bytes, and hands it over as base64url.
export function urlBase64ToUint8Array(base64) {
  const padded = (base64 + "=".repeat((4 - (base64.length % 4)) % 4))
    .replace(/-/g, "+")
    .replace(/_/g, "/");
  const raw = atob(padded);
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
}

// True only where every piece exists. Checked as a set rather than assumed,
// because the interesting case is a browser that has some of them: iOS Safari
// exposes Notification in a tab but refuses to subscribe unless the app was
// installed to the home screen.
export function pushSupported() {
  return (
    typeof window !== "undefined" &&
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    "Notification" in window
  );
}

// iOS grants push to installed web apps only. Detecting the installed state
// is what lets the UI say so, instead of showing a button that fails.
export function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true
  );
}

// Whether a subscription was made with the current VAPID key. A push signed
// with one key to a subscription made for another is refused by the push
// service, so a mismatch means the device is subscribed in name only.
export function pushKeyMatches(sub, base64) {
  const key = sub && sub.options && sub.options.applicationServerKey;
  if (!key) return true; // browsers that do not expose it: assume fine
  const have = new Uint8Array(key);
  const want = urlBase64ToUint8Array(base64);
  return have.length === want.length && have.every((b, i) => b === want[i]);
}

export function isIos() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent);
}

export const PHOTO_MAX_EDGE = 1600;
const PHOTO_QUALITY = 0.82;

export function scaledSize(w, h, maxEdge) {
  const longest = Math.max(w, h);
  if (!longest || longest <= maxEdge) return { w, h };
  const ratio = maxEdge / longest;
  return { w: Math.round(w * ratio), h: Math.round(h * ratio) };
}

// Re-encodes as JPEG whatever came in, which also gets HEIC off an iPhone
// into something every browser can display -- iOS hands over a decodable
// image even when the file on disk is HEIC, so the conversion happens here
// rather than being asked of the viewer.
async function downscaleImage(file) {
  const bitmap = await createImageBitmap(file);
  const { w, h } = scaledSize(bitmap.width, bitmap.height, PHOTO_MAX_EDGE);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d").drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  const blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", PHOTO_QUALITY)
  );
  if (!blob) throw new Error("toBlob returned nothing");
  return { blob, w, h };
}

export function splitDuration(duration) {
  if (!duration) return { start: "", end: "" };
  const [start, end] = duration.split(/\s*[–-]\s*/);
  return { start: (start || "").trim(), end: (end || "").trim() };
}

// The "when" line under an event's title: full weekday, day.month, then the
// time. "Nedelja, 21.8 ob 21:00" for a single time, "Nedelja, 21.8 od 20:00 –
// 21:00" for a from--to slot, and just "Nedelja, 21.8" when no time is set.
// The weekday leads the line, so it takes a capital. The date is spelled out
// here even inside an already-dated day card so the same line also reads
// correctly in the "jutri" reminder copy, where the event stands on its own.
export function eventWhenLabel(iso, duration) {
  const date = `${capitalize(weekdayFull(iso))}, ${dayNumber(iso)}.${monthNumber(iso)}`;
  const { start, end } = splitDuration(duration);
  if (!start) return date;
  if (end) return `${date} od ${start} – ${end}`;
  return `${date} ob ${start}`;
}

// Flattens the per-day event map into one list ordered nearest-date-first.
// The visible window only ever runs from today forward, so ascending ISO is
// the same thing as "closest to today first". Within a day the earlier start
// time wins, and creation order breaks any remaining tie so the order is
// total -- otherwise two same-day, same-time events could swap places between
// renders and take their card colors with them.
export function eventsNearestFirst(dayEvents) {
  return Object.entries(dayEvents)
    .flatMap(([iso, events]) => events.map((ev) => ({ ...ev, _iso: iso })))
    .sort(
      (a, b) =>
        a._iso.localeCompare(b._iso) ||
        splitDuration(a.duration).start.localeCompare(splitDuration(b.duration).start) ||
        Number(a.id || 0) - Number(b.id || 0)
    );
}

// Short inline summary shown next to a person's name, e.g. "danes prost".
export function quickStatusText(hours, dayLabelText) {
  const anySet = hours.some((h) => h !== null);
  if (!anySet) return null;
  const allFree = hours.every((h) => h === "free");
  const allBusy = hours.every((h) => h === "busy");
  const prefix = dayLabelText.toLowerCase();
  if (allFree) return `${prefix} prost`;
  if (allBusy) return `${prefix} zaseden`;
  return `${prefix} delno zaseden`;
}

// Three-tier day status for a person's avatar circle: green only if every
// hour is free, red only if every hour is explicitly busy (e.g. "Zaseden
// cel dan"), orange for anything in between -- partial, mixed, or nothing
// set at all. Red is reserved for an explicit whole-day busy mark so it
// isn't confused with "hasn't really said yet."
export function freeBusyTier(hours) {
  if (hours.every((h) => h === "free")) return "free";
  if (hours.every((h) => h === "busy")) return "busy";
  return "partial";
}

export function tierColor(tier) {
  return tier === "free" ? GREEN : tier === "busy" ? RED : ORANGE;
}

// Accent hues for the "recent events" cards, as bare "r, g, b" triplets so
// the same hue can drive the background tint, border, and shadow at
// different alphas (see styles.recentEventCard) -- translucent so they read
// as pastel over the light theme and moodier over the dark one, without
// needing separate light/dark palettes.
// Spread around the hue wheel rather than picked by eye: the card paints
// these at 16% alpha, where neighbouring hues collapse into the same pale
// wash, so the gaps between them have to be wide to survive it. Twelve is
// therefore both the palette and the ceiling on how many cards can be on
// screen at once without a repeated color.
//
// Listed interleaved (warm, cool, warm, cool...) rather than in wheel order
// on purpose: assignEventColors resolves a collision by stepping to the next
// entry, and in wheel order that step lands on the neighbouring hue -- which
// at this alpha is the one shade it is hardest to tell the original from.
// Interleaved, the same step crosses the wheel instead.
const RECENT_CARD_HUES = [
  "239, 68, 68", // rdeca
  "6, 182, 212", // cijan
  "249, 115, 22", // oranzna
  "59, 130, 246", // modra
  "234, 179, 8", // rumena
  "99, 102, 241", // indigo
  "132, 204, 22", // limeta
  "168, 85, 247", // vijolicna
  "34, 197, 94", // zelena
  "217, 70, 239", // fuksija
  "20, 184, 166", // turkizna
  "236, 72, 153", // roza
];

// Deterministic (not re-randomized every render) so a given event keeps the
// same color across re-renders/refreshes.
export function hashString(s) {
  let hash = 0;
  for (let i = 0; i < s.length; i++) hash = (hash * 31 + s.charCodeAt(i)) >>> 0;
  // The rolling sum alone is affine in its input: two strings differing only
  // by a same-length prefix come out shifted by the same amount, so their
  // relative order survives. shuffleBySeed compares exactly such strings --
  // one seed, many names -- and without this avalanche step every day of the
  // week shuffled to the same pair of people.
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x7feb352d) >>> 0;
  hash ^= hash >>> 15;
  hash = Math.imul(hash, 0x846ca68b) >>> 0;
  return (hash ^ (hash >>> 16)) >>> 0;
}

export function hueIndexForEvent(ev) {
  return hashString(ev.title || ev.id || "") % RECENT_CARD_HUES.length;
}

// Shuffle that is random in effect but not in behaviour: each name is ranked
// by a hash of the seed and the name, then sorted by that rank. The same seed
// always yields the same order, which is what keeps a row from reshuffling on
// every render, while a new seed reorders everything. Equal hashes fall back
// to the name so the result never depends on input order.
export function shuffleBySeed(names, seed) {
  return names
    .map((n) => ({ n, rank: hashString(`${seed}|${n}`) }))
    .sort((a, b) => a.rank - b.rank || a.n.localeCompare(b.n))
    .map((x) => x.n);
}

// Identity colors for the initials in a day row -- who someone is, not whether
// they are free that day. Fixed hexes rather than theme variables on purpose:
// a person's color should be the same thing in both themes. Kept in the app's
// muted register so they sit with everything else, and dark enough to carry
// white initials.
const PERSON_COLORS = [
  "#D97AA0", // roza
  "#B5651D", // temna oranzna
  "#3A6EA5", // modra
  "#C9A227", // rumena
  "#2F6F5E", // zelena
  "#B23434", // rdeca
  "#6B4E9E", // vijolicna
  "#2E8B8B", // turkizna
  "#7A8C3A", // olivna
  "#4A5568", // skrilavo siva
  "#9B4D96", // magenta
  "#6B4423", // rjava
];

// These four chose theirs. Everyone after them is dealt one of what is left.
// Keyed lowercase because that is the only thing about a stored name that is
// reliably stable.
// Purely decorative, and entirely on purpose. Keyed the same way as the
// reserved colours below -- trimmed and lowercased -- so it survives someone
// retyping their name with different capitalisation.
const SPARKLE_NAMES = new Set(["tina brdnik"]);

export function hasSparkles(name) {
  return SPARKLE_NAMES.has((name || "").trim().toLowerCase());
}

// One decoration at a time, resolved in one place so the render sites do not
// each grow a ladder of conditions. The admin's straw hat used to be the
// second; it was taken off on request, so the admin's chip is a plain one.
export function chipDecoration(name) {
  if (hasSparkles(name)) return "sparkleChip";
  return undefined;
}

const RESERVED_PERSON_COLORS = {
  "tina brdnik": "#D97AA0", // roza
  "jernej veber": "#B5651D", // temna oranzna
  "žiga tomše": "#3A6EA5", // modra
  "andrej kalan": "#C9A227", // rumena
};

// Same shape as assignEventColors: the hash picks a preference, and a taken
// color pushes the pick to the next free one, so no two people in the window
// share a color while there are still colors left. Sorted and de-duplicated
// first so the result depends only on *who* is present, never on the order
// they happened to be read in.
export function assignPersonColors(names) {
  const unique = [...new Set(names)].sort((a, b) => a.localeCompare(b));
  const taken = new Set();
  const colors = {};

  unique.forEach((n) => {
    const reserved = RESERVED_PERSON_COLORS[n.trim().toLowerCase()];
    if (!reserved) return;
    colors[n] = reserved;
    taken.add(reserved);
  });

  unique.forEach((n) => {
    if (colors[n]) return;
    const preferred = hashString(n) % PERSON_COLORS.length;
    let chosen = PERSON_COLORS[preferred];
    for (let step = 0; step < PERSON_COLORS.length; step++) {
      const candidate = PERSON_COLORS[(preferred + step) % PERSON_COLORS.length];
      if (!taken.has(candidate)) {
        chosen = candidate;
        break;
      }
    }
    taken.add(chosen);
    colors[n] = chosen;
  });

  return colors;
}

// The hash on its own collides: two unrelated titles can land on the same hue,
// and across a whole list that is likelier than it sounds -- six events over
// twelve hues repeat a color about four times in ten. So hand each event its
// hashed hue when that hue is still free and the next free one when it isn't,
// which keeps colors stable for an unchanged list while guaranteeing no
// repeats up to the size of the palette. Past that repeats are unavoidable and
// it falls back to the plain hash.
export function assignEventColors(events) {
  const taken = new Set();
  return events.map((ev) => {
    const preferred = hueIndexForEvent(ev);
    let chosen = preferred;
    for (let step = 0; step < RECENT_CARD_HUES.length; step++) {
      const candidate = (preferred + step) % RECENT_CARD_HUES.length;
      if (!taken.has(candidate)) {
        chosen = candidate;
        break;
      }
    }
    taken.add(chosen);
    return RECENT_CARD_HUES[chosen];
  });
}

export function dominantStatus(hours) {
  let free = 0;
  let busy = 0;
  hours.forEach((h) => {
    if (h === "free") free++;
    if (h === "busy") busy++;
  });
  if (free === 0 && busy === 0) return null;
  return free >= busy ? "free" : "busy";
}

// Turn an hours array into readable contiguous ranges, e.g.
// [null,null,'busy','busy',...] -> [{ from: 2, to: 4, status: 'busy' }, ...]
export function groupSegments(hours) {
  const segments = [];
  let i = 0;
  while (i < 24) {
    const status = hours[i];
    if (status) {
      let j = i;
      while (j < 24 && hours[j] === status) j++;
      segments.push({ from: i, to: j, status });
      i = j;
    } else {
      i++;
    }
  }
  return segments;
}

export function fmtHour(h) {
  return `${String(h % 24).padStart(2, "0")}:00`;
}

// Slovenian counts in four forms, chosen by n mod 100: one, two, three-or-
// four, and everything else. 101 takes the singular and 111 does not, which
// is why the test is on the last two digits rather than the last one.
export function pluralSl(n, forms) {
  const rest = n % 100;
  if (rest === 1) return forms[0];
  if (rest === 2) return forms[1];
  if (rest === 3 || rest === 4) return forms[2];
  return forms[3];
}

// The archive reaches back past the turn of a year, so unlike the day list
// it has to say which one.
export function archiveDateLabel(iso) {
  return `${weekdayAbbrev(iso)}, ${dayNumber(iso)}. ${monthNumber(iso)}. ${iso.slice(0, 4)}`;
}

export function entryCountLabel(n) {
  if (n === 0) return "Še nihče ni vnesel";
  if (n === 1) return "1 vnos";
  if (n >= 2 && n <= 4) return `${n} vnosi`;
  return `${n} vnosov`;
}

// Not 1024: below it the phone's column stretches across a tablet, and its
// month grid turns into seven 120px squares. At 860 the two desktop columns
// still leave the day panel wider than a phone.
function useIsDesktop(breakpoint = 860) {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= breakpoint : false
  );
  useEffect(() => {
    function onResize() {
      setIsDesktop(window.innerWidth >= breakpoint);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [breakpoint]);
  return isDesktop;
}
// "Aktualni dogodki" cards across the strip. Two on a phone: at three, a
// card a third of the screen wide had room for a name of about ten letters
// and cut nearly every one. The desktop shows five on a full-width window,
// each a fixed fifth of the row -- at three across, each card was a slab --
// and four on a narrower one, where a fifth was too short for "Odbojka na
// mivki" in the desktop's bigger lettering.
const CARDS_IN_VIEW = 5;
const CARDS_IN_VIEW_NARROW_DESKTOP = 4;
const WIDE_DESKTOP_MIN = 1180;
const CARDS_IN_VIEW_PHONE = 2;

// Three across. Four fitted, but a picture is not a label -- it has to be
// big enough to recognise a face in, and at a quarter of a phone's width it
// was a swatch. It used to share its count with the events strip above so
// the columns lined up; that strip went to two on a phone, and a photo at
// half the width is more picture than the strip is for.
const PHOTOS_IN_VIEW = 3;

// How many people's initials a collapsed day row shows before collapsing the
// rest into a count. The row is a summary, not a roster -- the full list is
// one tap away inside the day.
const DAY_CHIPS_SHOWN = 2;

// How far back one press of "Prikaži starejše" reaches: one calendar month,
// not a rolling count of days. A bounded slab rather than the whole history,
// because the archive only grows and a query with no lower bound would
// eventually read every row the club has ever written -- and aligned to the
// month because that is what the archive is now a list of. A slab that
// stopped mid-month would hand a month card half its evenings, and could
// miss the row holding that month's own picture, which sits on the first.
function archiveSlabLower(upper) {
  return upper.endsWith("-01")
    ? prevMonthStart(monthOf(upper))
    : `${monthOf(upper)}-01`;
}

// How many months the archive shows as soon as it opens, this one included.
// One month on arrival read as an archive that was nearly empty; half a year
// is what people scroll back through anyway, and "Prikaži starejše" still
// reaches past it a month at a time.
const ARCHIVE_INITIAL_MONTHS = 6;

// Where that first read starts: the 1st of the month ARCHIVE_INITIAL_MONTHS - 1
// before today's, so "2026-10-18" -> "2026-05-01" (Oct, Sep, Aug, Jul, Jun,
// May). Whole months, for the same reason archiveSlabLower keeps to them.
export function archiveInitialLower(today) {
  let start = `${monthOf(today)}-01`;
  for (let i = 1; i < ARCHIVE_INITIAL_MONTHS; i++) start = prevMonthStart(monthOf(start));
  return start;
}

// Days the home list shows before it stops. A week: far enough to answer
// "are you free this weekend" and short enough that the page still ends
// somewhere. The window behind it is the full WINDOW_DAYS -- this only
// decides how much of it is on screen, so nothing about loading, the event
// strip or the archive changes, and the calendar under the list reaches the
// rest.
// Hand-kept, newest day first. Written from the commit log but not out of
// it: a commit says what changed in the code, and this has to say what
// changed for someone opening the calendar. There is no build step here to
// generate it, so it is updated by hand -- and pruned by hand too, or it
// grows past the point where anybody reads it.
const CHANGELOG = [
  {
    date: "2026-12-11",
    items: [
      "Prevoz: v naprednem urejanju dogodka je nova kljukica Prevoz",
      "Na kartici se pokaže gumb Rezerviraj sedež – vsak lahko doda avto z imenom in številom sedežev",
      "S klikom na prost sedež se prijaviš v avto, presedeš se lahko v drugega",
    ],
  },
  {
    date: "2026-10-18",
    items: [
      "Na telefonu je pod seznamom dni koledar za cel mesec",
      "V njem izbereš katerikoli dan naprej in mu dodaš dogodek",
      "Seznam kaže vedno sedem dni, izbran dan pa se pokaže pod črto",
      "Pregled tedna: dnevi od ponedeljka do četrtka so nižji, vikend ostane velik",
      "Petek, sobota in nedelja imajo diskretno značko Vikend",
      "Aktualni dogodki kažejo vse dogodke v naslednjih 30 dneh",
      "Na telefonu sta v traku Aktualni dogodki naenkrat vidna dva dogodka",
      "Današnja kartica v traku ne utripa več",
      "Dodajanje in urejanje dogodka: hitri ali napredni vnos, vsa polja urejena in enako visoka",
      "Obrazec za dogodek se ob kliku drugam ne zapre več, zapre ga Prekliči ali Shrani",
      "Opis se ureja v naprednem urejanju, pri hitrem vnosu je le diskreten Dodaj opis",
      "Ključne besede pri dogodku ni več",
      "Gumbi pri dogodku: zelen Shrani, rdeč Prekliči in ločen Izbriši dogodek",
      "Ikona (i) pri Kva rabmo pove, kaj ta seznam naredi",
      "Dogodku lahko dodaš kraj, prikaže se nad opisom",
      "Kartice Aktualni dogodki: ime, dan z datumom, ura in kraj, vsak v svoji vrstici",
      "Na računalniku je koledar za cel mesec, s puščicama listaš po mesecih",
      "Naslednji dogodek se pokaže zgoraj, tudi če je več kot dva tedna naprej",
      "Ime in priimek se vzameta iz tvojega računa, vpisovati ju ni več treba",
      "Arhiv se odpre kar na domači strani, pod gumbom na dnu",
      "Arhiv ob vsakem odprtju pokaže zadnjih 6 mesecev, starejše odpre gumb",
      "Sliko iz arhiva lahko admin nastavi za sliko meseca, kar v pregledovalniku",
    ],
  },
  {
    date: "2026-08-25",
    items: [
      "Pri komentarju piše ura in datum, desno od imena",
      "Domača stran kaže teden dni; ostale odpre gumb na dnu",
      "«Ko smo se mel dons»: slike današnjega dogodka drsijo na domači strani",
      "Slika iz tega traku se odpre na cel zaslon, listaš pa čez cel večer",
      "Kva rabmo: seznam stvari za dogodek, poleg komentarjev na kartici",
      "Na seznam lahko doda kdorkoli, in kdorkoli označi, da stvar prinese",
      "Označena stvar se prečrta, gre na dno in pove, kdo jo prinese",
      "Stvar s seznama lahko kdorkoli tudi izbriše",
      "Seznam se da razdeliti na kategorije; vsaka ima svoj seznam",
      "Kategorije so zavihki na vrhu seznama; ko jih je več, se drsajo v levo",
      "Pritisk na odprt zavihek ga preimenuje ali izbriše; stvari gredo nazaj v Splošno",
      "Seznam vklopiš pri dogodku pod «Več možnosti»",
    ],
  },
  {
    date: "2026-08-24",
    items: [
      "Dogodek se da prestaviti na drug dan; komentarji in slike gredo z njim",
      "V traku Aktualni dogodki piše Danes in Jutri, poleg datuma",
      "Kartica dogodka, ki je danes, rahlo utripa",
      "Dogodek pod «Ne pozabi, jutri gremo» se ureja samo v svojem dnevu",
    ],
  },
  {
    date: "2026-08-23",
    items: [
      "Pred brisanjem dogodka te program vpraša, ali res želiš",
      "Trak Aktualni dogodki drsi zvezno, namesto da bi poskakoval",
      "Arhiv je urejen po mesecih; vsak mesec ima lahko svojo sliko",
      "Pretekli dogodek ima naslovno sliko, izbrano med slikami tistega večera",
      "Gumb Več možnosti v obrazcu za dogodek: slika, povezava in ključna beseda so zdaj tam",
      "Checkliste se pokaže samo pri dogodkih, kjer jo vklopiš",
      "Obrazec za urejanje se zapre, če pritisneš kam drugam",
      "Do arhiva se pride tudi z gumba na dnu domače strani",
    ],
  },
  {
    date: "2026-08-22",
    items: [
      "Arhiv preteklih dogodkov, z ločenim prostorom za komentarje po dogodku",
      "Slike pri preteklih dogodkih, urejene v album za vsakega, ki jih je naložil",
      "Listanje slik s potegom levo in desno",
      "Meni zgoraj desno; urejanje profila se je preselilo vanj",
      "Dotik tujega krogca pokaže, čigav je",
      "Domača stran kaže deset dni, ostale odpre gumb",
    ],
  },
  {
    date: "2026-08-21",
    items: [
      "Komentarji pod vsakim dogodkom; svoje lahko izbrišeš",
      "Spremembe drugih se pokažejo v živo, brez osveževanja strani",
      "Koledar se da namestiti na domači zaslon telefona",
      "Vsak dobi svojo barvo krogca, dogodek pa svojo barvo kartice",
      "Trak Aktualni dogodki se da vleči s prstom",
    ],
  },
  {
    date: "2026-08-20",
    items: [
      "Skupni koledar, ki se deli s povezavo",
      "Dogodki z udeležbo, več na dan",
      "Svetla in temna tema",
      "Opombe ob vnosu in hitro polnjenje celega dne",
    ],
  },
];

const DAYS_SHOWN = 7;

// How far ahead the calendar loads on arrival, today included. A month and a
// half, so "Aktualni dogodki" shows everything planned that far out -- it was
// two weeks, which left a Saturday three weeks out off the strip entirely,
// then thirty days, which still dropped an outing planned for early next
// month. The week list still shows only DAYS_SHOWN of them; the rest is there
// for the strip, the calendar's marks and a day picked from it.
const WINDOW_DAYS = 45;

// Column heads of the month grid, Monday first to match monthGridCells.
const MONTH_GRID_WEEKDAYS = ["pon", "tor", "sre", "čet", "pet", "sob", "ned"];

// Below this the gesture reads as a tap or a stray wobble, not a swipe, and
// the strip springs back to where it was.
const SWIPE_THRESHOLD_PX = 40;

// How fast the strip drifts, in card widths per second. The strip used to
// jump a whole card every six seconds; this is a little slower than that
// average, because a jump spends most of its six seconds standing still and
// a drift never does -- matching the old rate exactly reads as restless.
//
// Counted against a three-across card, so on a 390px phone this is about
// 14px a second whatever the strip shows -- see the scaling where it is
// applied. Raise it to hurry the strip along, lower it to calm it down.
const DRIFT_CARDS_PER_SEC = 0.12;
const CARDS_IN_VIEW_DRIFT_BASE = 3;

// How long the strip holds still before it starts, counted from the moment
// there is something on it to read.
const DRIFT_START_DELAY_MS = 7000;

// "Aktualni dogodki" strip: shows 3 cards, advances one card-width every 6s,
// and can also be dragged by mouse or finger. Both directions wrap seamlessly,
// which is what the padding on `extended` is for: a copy of the last 3 events
// sits before the real list and a copy of the first 3 after it, so sliding off
// either end lands on cards that look exactly like the ones being wrapped to.
// Once such a copy is fully in view, `index` snaps to the matching real card
// with the transition briefly disabled -- visually a no-op. Real event 0
// therefore lives at slot CARDS_IN_VIEW, not slot 0, which is why `base` shows
// up everywhere below instead of a plain 0.
// How long a tapped chip keeps its name up. Long enough to read, short
// enough that you do not have to dismiss it.
// The standing packing list, which lives in its own little app and is the
// same whatever the outing is. Reached from the menu only. What one
// particular evening needs somebody to carry is a different question, and
// that is the per-event "Kva rabmo" list on the card itself.
const CHECKLIST_URL = "https://zig4to.github.io/Checkliste/";
// The hub this calendar shares its accounts with. Repo and URL kept their old
// name (TomsStudios) on purpose; only the display name is Bitneverse.
const HUB_URL = "https://zig4to.github.io/TomsStudios/";

// Kam -- the club's "where to" app, another standalone tool reached from the
// menu, sitting right under Checkliste.
const KAM_URL = "https://zig4to.github.io/Kam/";

// Viharnik -- mountain weather forecast, on Vercel rather than GitHub Pages
// like the others (it needs a server-side route), but linked from the menu
// the same way.
const VIHARNIK_URL = "https://viharnik.vercel.app/";

const NAME_POPUP_MS = 3000;

// A person's initials, which say who only if you already know the initials.
// Hovering (desktop) or tapping (phone) spells the name out.
//
// A span rather than a button on purpose: the day-row chips sit inside the
// button that opens the day, and a button inside a button is invalid markup
// that browsers quietly rearrange. stopPropagation is what keeps the tap
// from opening the day as well.
// One event's photos, full size, one at a time. Swipe or drag sideways to
// move between them; arrow keys do the same where there is a keyboard.
//
// Its own component so the drag lives beside the thing being dragged. App is
// long enough already, and this needs three pieces of state that nothing
// else in it would ever read.
function PhotoLightbox({
  photos,
  index,
  urlFor,
  onClose,
  onSelect,
  canDelete,
  onDelete,
  onDownload,
  onDownloadAll,
  downloading,
  canSetCover,
  isCover,
  onSetCover,
  canSetMonthCover,
  isMonthCover,
  onSetMonthCover,
}) {
  const [dragPx, setDragPx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startRef = useRef(null);

  const photo = photos[index];
  const hasPrev = index > 0;
  const hasNext = index < photos.length - 1;

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" && hasPrev) onSelect(index - 1);
      else if (e.key === "ArrowRight" && hasNext) onSelect(index + 1);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, hasPrev, hasNext, onClose, onSelect]);

  // Tracked on the window rather than the image, and without pointer
  // capture: a drag that leaves the photo has to keep counting, and capture
  // would retarget the click that ends it -- the same trap the event strip
  // fell into.
  useEffect(() => {
    if (!dragging) return;

    function move(e) {
      if (startRef.current === null) return;
      setDragPx(e.clientX - startRef.current);
    }

    function end(e) {
      const startX = startRef.current;
      startRef.current = null;
      setDragPx(0);
      setDragging(false);
      if (startX === null || e.type === "pointercancel") return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) < SWIPE_THRESHOLD_PX) return;
      // Dragging left pulls the next photo in from the right, the direction
      // the picture itself moves under the finger.
      if (dx < 0 && hasNext) onSelect(index + 1);
      else if (dx > 0 && hasPrev) onSelect(index - 1);
    }

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
    };
  }, [dragging, index, hasPrev, hasNext, onSelect]);

  // At the ends the photo still follows the finger, but only halfway. It
  // gives way rather than refusing, which is how a list says it has run out.
  const resisted =
    (dragPx < 0 && !hasNext) || (dragPx > 0 && !hasPrev) ? dragPx / 3 : dragPx;

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
        <div style={styles.lightboxStage}>
          <img
            src={urlFor(photo.path)}
            alt=""
            draggable={false}
            style={styles.lightboxImg(dragging, resisted)}
            onPointerDown={(e) => {
              if (photos.length < 2) return;
              startRef.current = e.clientX;
              setDragging(true);
            }}
          />
          {hasPrev && (
            <button
              style={styles.lightboxNav("left")}
              onClick={() => onSelect(index - 1)}
              aria-label="Prejšnja slika"
            >
              <ChevronRight size={20} style={{ transform: "rotate(180deg)" }} />
            </button>
          )}
          {hasNext && (
            <button
              style={styles.lightboxNav("right")}
              onClick={() => onSelect(index + 1)}
              aria-label="Naslednja slika"
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>
        <div style={styles.lightboxBar}>
          <span style={styles.lightboxAuthor}>
            {photo.author ? `Naložil: ${photo.author}` : ""}
          </span>
          {photos.length > 1 && (
            <span style={styles.lightboxCount}>
              {index + 1} / {photos.length}
            </span>
          )}
          {/* Saving is everyone's -- the pictures are the point of the
              archive -- while deleting stays only your own, the rule the
              comments already follow. */}
          <button
            style={styles.lightboxAction}
            onClick={onDownload}
            disabled={!!downloading}
            aria-label="Prenesi sliko"
          >
            <Download size={12} />
            {downloading && downloading.total === 1
              ? "Prenašam …"
              : "Prenesi"}
          </button>
          {photos.length > 1 && (
            <button
              style={styles.lightboxAction}
              onClick={onDownloadAll}
              disabled={!!downloading}
              aria-label="Prenesi cel album"
            >
              <FolderDown size={12} />
              {downloading && downloading.total > 1
                ? `${downloading.done}/${downloading.total}`
                : `Vse (${photos.length})`}
            </button>
          )}
          {/* Beside the download buttons rather than on the card behind:
              you pick a cover by looking at the pictures, and this is the
              only place they are big enough to choose between. Offered to
              whoever may edit the event, since that is what it changes --
              the cover is the whole club's view of the evening, not the
              photographer's. */}
          {canSetCover && (
            <button
              style={
                isCover
                  ? { ...styles.lightboxAction, opacity: 0.55, cursor: "default" }
                  : styles.lightboxAction
              }
              onClick={isCover ? undefined : onSetCover}
              disabled={isCover}
              aria-label="Nastavi za naslovno sliko dogodka"
            >
              {isCover ? <Check size={12} /> : <Star size={12} />}
              {isCover ? "Naslovna slika" : "Nastavi za naslovno sliko"}
            </button>
          )}
          {/* The month's picture, picked the same way. Until now it could only
              be uploaded from a file, which meant downloading a photo that was
              already in the archive just to put it back up again. */}
          {canSetMonthCover && (
            <button
              style={
                isMonthCover
                  ? { ...styles.lightboxAction, opacity: 0.55, cursor: "default" }
                  : styles.lightboxAction
              }
              onClick={isMonthCover ? undefined : onSetMonthCover}
              disabled={isMonthCover}
              aria-label="Nastavi za naslovno sliko meseca"
            >
              {isMonthCover ? <Check size={12} /> : <CalendarDays size={12} />}
              {isMonthCover ? "Slika meseca" : "Nastavi za sliko meseca"}
            </button>
          )}
          {canDelete && (
            <button style={styles.deleteButton} onClick={onDelete}>
              <Trash2 size={12} /> Odstrani
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function PersonChip({ name, color, style, self }) {
  const [at, setAt] = useState(null);
  const chipRef = useRef(null);
  const hideRef = useRef(null);

  const hide = useCallback(() => {
    clearTimeout(hideRef.current);
    setAt(null);
  }, []);

  useEffect(() => () => clearTimeout(hideRef.current), []);

  // A fixed bubble keeps its place on the screen, not in the page, so any
  // scroll leaves it pointing at nothing. Cheaper to dismiss it than to
  // chase the chip.
  useEffect(() => {
    if (!at) return;
    window.addEventListener("scroll", hide, { passive: true, capture: true });
    return () => window.removeEventListener("scroll", hide, { capture: true });
  }, [at, hide]);

  // Always on a timer, hover included. A chip can slide under a resting
  // cursor when the row it is in re-lays out -- withdrawing from an event
  // shifts everyone left -- and a hover that only ends on mouseleave then
  // has nothing to end it.
  function reveal() {
    const box = chipRef.current && chipRef.current.getBoundingClientRect();
    if (!box) return;
    clearTimeout(hideRef.current);
    setAt({ x: box.left + box.width / 2, y: box.top });
    hideRef.current = setTimeout(() => setAt(null), NAME_POPUP_MS);
  }

  // Your own chip stays inert. On an event it is the control that withdraws
  // you, and one tap cannot mean both "who is this" and "I am not coming" --
  // and you are the one person whose initials you already recognise.
  if (self) {
    return (
      <span
        className={chipDecoration(name)}
        style={{ ...styles.avatarChip(color), ...style }}
      >
        {initials(name)}
      </span>
    );
  }

  return (
    <>
      <span
        ref={chipRef}
        className={chipDecoration(name)}
        style={{ ...styles.avatarChip(color), ...style }}
        onClick={(e) => {
          // Or the tap would also reach the button that opens the day.
          e.stopPropagation();
          reveal();
        }}
        onMouseEnter={reveal}
        onMouseLeave={hide}
        aria-label={name}
      >
        {initials(name)}
      </span>
      {at && <span style={styles.personChipName(at.x, at.y)}>{name}</span>}
    </>
  );
}

// The motion under both strips: a run of slots that drifts left for ever,
// can be dragged by mouse or finger, and comes back around without a join
// anyone can see. It is the fiddly part -- the wrap arithmetic, the frame
// loop, the window listeners, the difference between a swipe and a tap --
// and it was pulled out of RecentEventsCarousel the moment a second strip
// wanted it. Two copies of this would have drifted apart within a month.
//
// `perView` is how many slots are on screen at once. Both directions wrap
// seamlessly, which is what the padding on the extended list is for: a copy
// of the last `perView` items sits before the real ones and a copy of the
// first `perView` after them, so sliding off either end lands on slots that
// look exactly like the ones being wrapped to. Once such a copy is fully in
// view, the offset snaps to the matching real slot -- visually a no-op. Real
// item 0 therefore lives at slot `perView`, not slot 0, which is why `base`
// shows up everywhere below instead of a plain 0.
function useDriftingStrip(count, perView, drift = true) {
  const canSlide = count > perView;
  const base = canSlide ? perView : 0;
  const extendedCount = canSlide ? count + 2 * perView : count;

  const [dragging, setDragging] = useState(false);
  const dragRef = useRef(null);
  // A swipe ends in a click on whichever slot the pointer happened to be
  // over, so callers have to be able to tell a tap from the tail of a drag.
  // The click lands within a frame or two of the drag ending, so a short
  // window after it separates the two -- and unlike a sticky flag, a stale
  // timestamp can't still be swallowing clicks minutes later.
  const dragEndedAtRef = useRef(0);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  // Where the strip stands, in slot widths from the start of the extended
  // list -- a float, and deliberately not React state. It changes every
  // frame, and re-rendering the whole strip sixty times a second to move it
  // is work nobody can see. The animation loop is its only writer; the drag
  // and the length check below just nudge it.
  const offsetRef = useRef(base);
  const dragPxRef = useRef(0);
  // When the drift may begin. Set once, from the moment the strip has enough
  // slots to move, rather than at mount: on a slow first load the contents
  // arrive a second or two in, and a countdown started before they did would
  // have the strip walking off almost as soon as it appeared.
  const driftFromRef = useRef(0);

  // Writes the position to the node. Everything that moves the strip ends
  // here, so there is one place that knows how an offset becomes a transform.
  const paint = useCallback(() => {
    const node = trackRef.current;
    if (!node) return;
    // The offset is in slots and the slot width is a percentage of the (much
    // wider) track, while the drag arrives as raw viewport pixels; calc() is
    // what lets the two mix.
    const slot = 100 / extendedCount;
    node.style.transform = `translateX(calc(-${
      offsetRef.current * slot
    }% + ${dragPxRef.current}px))`;
  }, [extendedCount]);

  // Re-centre whenever the list itself changes length, so an offset left over
  // from a longer list cannot park the strip on padding slots. Before paint
  // rather than after, or the first frame of a new list shows the copies at
  // the front instead of the slots they stand in for.
  useLayoutEffect(() => {
    offsetRef.current = base;
    dragPxRef.current = 0;
    paint();
  }, [count, base, paint]);

  useEffect(() => {
    if (canSlide && !driftFromRef.current) {
      driftFromRef.current = performance.now() + DRIFT_START_DELAY_MS;
    }
  }, [canSlide]);

  // The drift itself. One frame at a time rather than a CSS animation,
  // because the strip also has to be draggable and to wrap seamlessly, and
  // both of those mean knowing where it is at any instant.
  // Nothing is scheduled at all when the drift is off: a drag paints from its
  // own handlers, so a frame loop with the advance taken out of it would be
  // sixty repaints a second of a picture that never changes.
  //
  // A strip switched off mid-slide stays where it stands rather than
  // snapping to the nearest card. It can only happen if pictures arrive
  // while somebody is watching -- the drift does not begin for seven seconds
  // -- and a jump would be the more startling of the two.
  useEffect(() => {
    if (!canSlide || !drift) return;
    let raf = 0;
    let last = 0;
    function frame(now) {
      // A drag, or the opening pause, banks no time: `last` follows the clock
      // even while still, so letting go resumes rather than lurching forward
      // by however long the pause lasted.
      if (!dragging && driftFromRef.current && now >= driftFromRef.current && last) {
        // Scaled by how many cards are in view, so wider cards (two across
        // on a phone) drift at the same pace on screen rather than faster.
        offsetRef.current +=
          ((now - last) / 1000) * DRIFT_CARDS_PER_SEC * (CARDS_IN_VIEW_DRIFT_BASE / perView);
        // Past the last real slot the strip is standing on the copies of the
        // first ones, which look identical -- so stepping back a whole list
        // here is invisible, and is what makes the loop endless.
        if (offsetRef.current >= base + count) offsetRef.current -= count;
      }
      last = now;
      paint();
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [canSlide, drift, dragging, base, count, paint]);

  function onPointerDown(e) {
    if (!canSlide) return;
    dragRef.current = e.clientX;
    setDragging(true);
  }

  // Tracked on the window, and deliberately without setPointerCapture: capture
  // retargets the follow-up click to the captured element, so a slot's own
  // onClick would never fire and tapping one could not open anything. The
  // window listeners give back the one thing capture was there for -- a drag
  // that carries on after the pointer wanders off the strip.
  useEffect(() => {
    if (!dragging) return;

    function move(e) {
      if (dragRef.current === null) return;
      dragPxRef.current = e.clientX - dragRef.current;
      paint();
    }

    function end(e) {
      const startX = dragRef.current;
      dragRef.current = null;
      const dx = startX === null ? 0 : e.clientX - startX;
      dragPxRef.current = 0;

      // Where the finger left it is where the drift picks up: the strip has
      // no slot positions to snap to, so a gesture is worth exactly the
      // distance it travelled. Cancelled gestures spring back instead.
      if (startX !== null && e.type !== "pointercancel" && dx) {
        const width = trackRef.current
          ? trackRef.current.getBoundingClientRect().width / extendedCount
          : 0;
        if (width > 0) {
          offsetRef.current -= dx / width;
          // Dragged backwards past the front copies, or forwards past the
          // back ones: fold around so the endless loop survives a swipe.
          while (offsetRef.current < base) offsetRef.current += count;
          while (offsetRef.current >= base + count) offsetRef.current -= count;
        }
      }
      paint();
      setDragging(false);
      // Well below SWIPE_THRESHOLD_PX: a drag too small to move the strip
      // much should still not read as a tap on the slot it ended over.
      if (Math.abs(dx) > 4) dragEndedAtRef.current = performance.now();
    }

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
    };
  }, [dragging, paint, extendedCount, base, count]);

  // True while the click now arriving is really the tail of a swipe. Callers
  // ask this before acting on a tap.
  function wasDragged() {
    return performance.now() - dragEndedAtRef.current < 150;
  }

  // Lays the padding copies around the real list, so a caller only has to say
  // what one item looks like.
  function extend(items) {
    return canSlide
      ? [...items.slice(-perView), ...items, ...items.slice(0, perView)]
      : items;
  }

  return {
    canSlide,
    base,
    extendedCount,
    dragging,
    viewportRef,
    trackRef,
    onPointerDown,
    wasDragged,
    extend,
  };
}

// The reminder card above "Aktualni dogodki" used to be a single fixed card
// ("Naslednji dogodek" or "Ne pozabi, jutri gremo"). With something on today
// it becomes a strip: a "Se vidimo danes" page per event happening today,
// then that standing card, advancing one step every `intervalMs`.
//
// It only ever moves left, forever. A copy of the first page is tacked on the
// end; stepping past the last real page slides left onto that copy, then --
// with the transition switched off for one frame -- the strip snaps back to
// the real first page, so the next step carries on leftward with no rewind.
// Fewer than two pages: no strip, the page just sits there.
// A "Se vidimo danes" page per event today, then the standing "Naslednji
// dogodek" / "Ne pozabi, jutri gremo" card. It sits still by default and the
// reader swipes left/right between pages; dots below say how many there are
// and which one is showing. `autoRotate` (a Nastavitve choice) adds a step
// every `intervalMs`, wrapping back to the first, and pauses mid-drag.
function AlternatingReminder({ pages, renderPage, autoRotate, intervalMs = 7000 }) {
  const count = pages.length;
  const [index, setIndex] = useState(0);
  const [dragDX, setDragDX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStartX = useRef(null);
  // Set true by a drag that actually moved, so the click it ends with does not
  // also land on whatever button was under the finger (a "Potrdi udeležbo",
  // say). Cleared by the click-capture handler that swallows that one click.
  const draggedRef = useRef(false);

  // Keep the pointer in range if the page set shrank under us (an event was
  // deleted while the strip was on a later page).
  const safeIndex = count > 0 ? Math.min(index, count - 1) : 0;

  useEffect(() => {
    if (!autoRotate || count < 2 || dragging) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), intervalMs);
    return () => clearInterval(t);
  }, [autoRotate, count, intervalMs, dragging]);

  function onPointerDown(e) {
    if (count < 2) return;
    dragStartX.current = e.clientX;
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }
  function onPointerMove(e) {
    if (dragStartX.current == null) return;
    setDragDX(e.clientX - dragStartX.current);
  }
  function endDrag() {
    if (dragStartX.current == null) return;
    const dx = dragDX;
    dragStartX.current = null;
    setDragging(false);
    setDragDX(0);
    draggedRef.current = Math.abs(dx) > 10;
    const THRESHOLD = 45;
    if (dx <= -THRESHOLD) setIndex((i) => Math.min(i + 1, count - 1));
    else if (dx >= THRESHOLD) setIndex((i) => Math.max(i - 1, 0));
  }
  function onClickCapture(e) {
    if (draggedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      draggedRef.current = false;
    }
  }

  if (count < 2) return renderPage(pages[0]);

  return (
    <div>
      <div
        style={styles.altReminderViewport}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
      >
        <div style={styles.altReminderTrack(count, safeIndex, dragging, dragDX)}>
          {pages.map((p) => (
            <div key={p.key} style={styles.altReminderSlide(count)}>
              {renderPage(p)}
            </div>
          ))}
        </div>
      </div>
      <div style={styles.altReminderDots}>
        {pages.map((p, i) => (
          <button
            key={p.key}
            type="button"
            aria-label={`Stran ${i + 1} od ${count}`}
            aria-current={i === safeIndex}
            style={styles.altReminderDot(i === safeIndex)}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}

function RecentEventsCarousel({
  events,
  eventHues,
  onSelectDay,
  today,
  drift,
  perView = CARDS_IN_VIEW,
  large = false,
}) {
  const count = events.length;
  const {
    canSlide,
    dragging,
    viewportRef,
    trackRef,
    onPointerDown,
    wasDragged,
    extend,
  } = useDriftingStrip(count, perView, drift);

  // Events in this window that were moved to another day. The move note is
  // optional, so the sentence drops the "zaradi ..." clause when there isn't
  // one. Soonest first, since events already arrives sorted that way.
  const movedNotices = events.filter((ev) => ev.movedTo && !ev.moveHideBanner);
  // Shown as full cards for 10s after they first appear, then folded into a
  // round badge at the right of the "Aktualni dogodki" heading. Tapping the
  // badge brings them back, and the 10s countdown starts over.
  const [noticeCollapsed, setNoticeCollapsed] = useState(false);
  useEffect(() => {
    if (movedNotices.length === 0 || noticeCollapsed) return;
    const t = setTimeout(() => setNoticeCollapsed(true), 10000);
    return () => clearTimeout(t);
  }, [movedNotices.length, noticeCollapsed]);

  if (count === 0) return null;

  // Colors come from App rather than being assigned here, because the same
  // event is also drawn inside its day and the two have to match. Carried
  // into the padding copies too, so a copy always matches the card it stands
  // in for.
  const cards = events.map((ev, i) => ({
    ev,
    hue: eventHues[eventKey(ev._iso, ev.id)],
    // The loop's seam: past this card the list starts over at the soonest
    // event again, and without a mark that restart is indistinguishable from
    // simply more events.
    seamAfter: canSlide && i === count - 1,
  }));
  const extended = extend(cards);
  const slotPercent = 100 / extended.length;
  // Below the sliding threshold the strip is a static row, and dividing the
  // width into thirds leaves one event stranded at a third and two at
  // two-thirds. So: one event fills half the width, two fill it between them,
  // three keep the thirds the carousel uses -- so switching to sliding at four
  // is not a jump. `recentEventsTrack` turns this into the track width
  // (extended.length / trackPerView), and `slotPercent` already divides that
  // track evenly, so the slots land at half, half-and-half, or thirds.
  //
  // Not on the desktop (`large`): there every card keeps its fixed slot of
  // the row however few there are, and a short row just ends early. Spread to
  // fill the width, three events were three 380px slabs with a name in the
  // corner of each.
  const trackPerView =
    canSlide || large ? perView : Math.min(Math.max(count, 2), perView);
  // One or two wide cards take their height from the text; a run of them
  // stretches to the tallest so it reads even.
  const cardsFitContent = !canSlide && !large && count <= 2;
  // The desktop's bigger lettering, laid over the phone's styles.
  const withLarge = (base, extra) => (large ? { ...base, ...extra } : base);

  return (
    <>
      {movedNotices.length > 0 && (
        <div style={styles.movedNoticeStack(noticeCollapsed)}>
          {movedNotices.map((ev) => (
            <div key={eventKey(ev._iso, ev.id)} style={styles.movedEventNotice}>
              <AlertTriangle size={16} style={styles.movedEventNoticeIcon} />
              <p style={styles.movedEventNoticeText}>
                <strong>{ev.title}</strong> je bil prestavljen
                {ev.moveNote ? ` zaradi ${ev.moveNote}` : ""} na dan{" "}
                {archiveDateLabel(ev.movedTo)}.
              </p>
            </div>
          ))}
        </div>
      )}
      <div style={styles.recentEventsHeadingRow}>
        <span style={styles.recentEventsHeadingText}>Aktualni dogodki</span>
        {movedNotices.length > 0 && (
          <button
            type="button"
            style={styles.movedNoticeBadge(noticeCollapsed)}
            onClick={() => setNoticeCollapsed(false)}
            aria-label="Prikaži opozorilo o prestavitvi"
            title="Opozorilo o prestavitvi"
          >
            <AlertTriangle size={14} />
          </button>
        )}
      </div>
      <div
        ref={viewportRef}
        style={styles.recentEventsViewport(canSlide, dragging)}
        onPointerDown={onPointerDown}
      >
        <div
          ref={trackRef}
          style={styles.recentEventsTrack(extended.length, trackPerView)}
        >
          {extended.map(({ ev, hue, seamAfter }, i) => (
            <div
              key={`${ev.id}-${i}`}
              style={styles.recentEventSlot(
                slotPercent,
                // The slot after the seam widens to match the one before it.
                // Read off the neighbour rather than flagged on the card,
                // because a card's place in the loop is what decides this and
                // the same card appears in it more than once.
                i > 0 && extended[i - 1].seamAfter,
                seamAfter
              )}
            >
              {seamAfter && <div style={styles.recentEventsSeam} />}
              <button
                type="button"
                style={withLarge(
                  styles.recentEventCard(hue, dragging, cardsFitContent),
                  styles.recentEventCardLarge
                )}
                onClick={() => {
                  if (wasDragged()) return;
                  onSelectDay?.(ev._iso);
                }}
              >
                {/* Four rows, always in this order: name, day, time, place. The
                    weekday is written out ("Sobota, 24.10") -- the card has
                    the width for it, and "sob. 24.10" made you decode it.
                    The keyword gave way to the place: the card is a fixed
                    shape and has room for four short rows, not five. */}
                <div style={withLarge(styles.recentEventTitle, styles.recentEventTitleLarge)}>
                  {ev.title}
                </div>
                <div style={withLarge(styles.recentEventDate, styles.recentEventDateLarge)}>
                  {eventWhenLabel(ev._iso, "")}
                </div>
                {ev.duration && (
                  <div style={withLarge(styles.recentEventTime, styles.recentEventTimeLarge)}>
                    {splitDuration(ev.duration).start}
                  </div>
                )}
                {ev.place && (
                  <div style={withLarge(styles.recentEventPlace, styles.recentEventPlaceLarge)}>
                    {ev.place}
                  </div>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// Neither platform's mark is in lucide -- its "Apple" is the fruit -- and a
// generic phone glyph twice over would make the two buttons a coin toss. Both
// are single filled paths inheriting currentColor.
// Tonight's pictures, above the reminder for tomorrow. The same drift and
// the same drag as the events strip -- it is the same gesture over the same
// kind of run, and two strips on one screen behaving differently would be
// two things to learn instead of one.
//
// Only today's. The archive is where an evening is kept; this is the short
// window while it still counts as now, and a strip that reached back a week
// would be the archive with the browsing taken out.
function TodayPhotoStrip({ photos, onOpen }) {
  const count = photos.length;
  const {
    canSlide,
    dragging,
    viewportRef,
    trackRef,
    onPointerDown,
    wasDragged,
    extend,
  } = useDriftingStrip(count, PHOTOS_IN_VIEW);

  if (count === 0) return null;

  const extended = extend(photos);
  const slotPercent = 100 / extended.length;

  return (
    <>
      <div style={styles.recentEventsHeading}>Ko smo se mel dons</div>
      <div
        ref={viewportRef}
        style={styles.recentEventsViewport(canSlide, dragging)}
        onPointerDown={onPointerDown}
      >
        <div
          ref={trackRef}
          style={styles.recentEventsTrack(extended.length, PHOTOS_IN_VIEW)}
        >
          {extended.map((photo, i) => (
            // The index is in the key because a photo appears in the run more
            // than once: the copies at either end are the same picture as the
            // ones they stand in for.
            <div key={`${photo.id}-${i}`} style={styles.todayPhotoSlot(slotPercent)}>
              <button
                type="button"
                style={styles.todayPhotoCard(dragging)}
                onClick={() => {
                  if (wasDragged()) return;
                  onOpen(photo);
                }}
                aria-label={photo.author ? `Slika od ${photo.author}` : "Slika"}
              >
                <img
                  src={window.photos.publicUrl(photo.path)}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  style={styles.todayPhotoImg}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function AndroidMark({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.6 9.48l1.84-3.18a.4.4 0 0 0-.7-.4l-1.87 3.23a11.4 11.4 0 0 0-8.74 0L6.26 5.9a.4.4 0 1 0-.7.4L7.4 9.48A10.8 10.8 0 0 0 2 18h20a10.8 10.8 0 0 0-5.4-8.52M7 15.25a1 1 0 1 1 0-2 1 1 0 0 1 0 2m10 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2" />
    </svg>
  );
}

function AppleMark({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.05 12.54c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.75-.78-2.87-.76-1.48.02-2.84.86-3.6 2.18-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.25 2.74 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.08 2.65-2.14.84-1.23 1.18-2.42 1.2-2.48-.03-.01-2.3-.88-2.32-3.5M14.9 5.7c.6-.74 1.01-1.76.9-2.78-.87.04-1.93.58-2.56 1.31-.56.65-1.05 1.7-.92 2.7.97.08 1.96-.5 2.58-1.23" />
    </svg>
  );
}

// How to get the calendar onto a home screen. Written once and shown in two
// places -- full screen on a device that has never seen it, and behind a
// button in the footer for anyone who dismissed it and later wants it back.
//
// Split by platform because the two have nothing in common past the first
// tap: Android installs a real app from Chrome's own menu, iOS bookmarks a
// page from the share sheet, and only Safari offers it at all.
const INSTALL_STEPS = {
  android: [
    {
      Icon: Chrome,
      title: "Odpri v Chromu",
      detail:
        "Povezavo do koledarja prilepi v Chrome. V drugih brskalnikih namestitev pogosto ni na voljo.",
    },
    {
      Icon: MoreVertical,
      title: "Tapni tri pike",
      detail: "Zgoraj desno v Chromu.",
    },
    {
      Icon: Download,
      title: "Izberi Namesti in ustvari bližnjico",
      detail: "V meniju, ki se odpre.",
    },
    {
      Icon: Smartphone,
      title: "Izberi Namesti aplikacijo",
      detail: "Če te možnosti ni, izberi Namesti bližnjico.",
    },
  ],
  ios: [
    {
      Icon: Compass,
      title: "Odpri v Safariju",
      detail:
        "Povezavo do koledarja prilepi v Safari. Na iPhonu se da dodati na zaslon samo od tam.",
    },
    {
      Icon: Share,
      title: "Tapni gumb za deljenje",
      detail: "Kvadratek s puščico navzgor, na sredini spodnje vrstice.",
    },
    {
      Icon: SquarePlus,
      title: "Izberi Dodaj na začetni zaslon",
      detail: "Je nižje na seznamu – podrsaj navzdol, če je ne vidiš takoj.",
    },
    {
      Icon: Check,
      title: "Tapni Dodaj",
      detail: "Zgoraj desno. Ikona pristane na zaslonu kot vsaka druga.",
    },
  ],
};

const OS_LABELS = { android: "Android", ios: "iPhone" };

const INSTALL_LEAD =
  "Nameščena se odpre čez cel zaslon, brez naslovne vrstice brskalnika, in je precej prijetnejša za uporabo.";

// The steps for one platform, or the question that picks one. Both places
// that show this hold the answer in the same piece of state, so choosing on
// the first-run screen carries over to the footer button.
function InstallGuide({ os, onPick }) {
  if (!os) {
    return (
      <div>
        <div style={styles.installQuestion}>Kateri telefon imaš?</div>
        <div style={styles.installChoiceRow}>
          {[
            ["android", AndroidMark],
            ["ios", AppleMark],
          ].map(([key, Mark]) => (
            <button key={key} style={styles.installChoice} onClick={() => onPick(key)}>
              <Mark />
              {OS_LABELS[key]}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <button style={styles.installBack} onClick={() => onPick(null)}>
        <ArrowLeft size={12} /> {OS_LABELS[os]} – zamenjaj
      </button>
      <div style={styles.installSteps}>
        {INSTALL_STEPS[os].map(({ Icon, title, detail }, i) => (
          <div key={title} style={styles.installStep}>
            <span style={styles.installStepIcon}>
              <Icon size={18} />
            </span>
            <div style={styles.installStepBody}>
              <div style={styles.installStepTitle}>
                <span style={styles.installStepNum}>{i + 1}</span>
                {title}
              </div>
              <div style={styles.installStepDetail}>{detail}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState(null);
  const [firstDraft, setFirstDraft] = useState("");
  const [lastDraft, setLastDraft] = useState("");
  const [editingName, setEditingName] = useState(false);
  const [needsSurname, setNeedsSurname] = useState(false);
  const [duplicateName, setDuplicateName] = useState(null);
  const [checkingName, setCheckingName] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [pinDraft, setPinDraft] = useState("");
  const [authError, setAuthError] = useState(false);
  // The fixed window every visit opens on: WINDOW_DAYS from today. `days`
  // below is this plus whatever the month view or a picked day has asked
  // for on top, and is what everything else reads.
  const [baseDays, setBaseDays] = useState([]);
  // The day picked from the phone's calendar (or reached from the event
  // strip or a notification) when it is not one of the seven the list always
  // shows. It gets a card of its own under a divider, rather than the list
  // stretching to reach it: picking the 30th should show the 30th, not every
  // day up to it. One at a time -- a new pick replaces the last.
  const [pickedDay, setPickedDay] = useState(null);
  // The month the full calendar shows -- the desktop grid and the phone's,
  // under the day list. Shared, so a window resized across the breakpoint
  // keeps the month you were on.
  const [calMonth, setCalMonth] = useState(() => monthOf(todayIso()));
  // Which days of the shown month hold an event: "2026-12" -> [iso]. Read on
  // its own because on the phone most of that month is not in `days`, and
  // without it the full calendar could only mark events in the month the
  // list already shows -- exactly the ones you did not open it for.
  const [monthEventDays, setMonthEventDays] = useState({});
  // The day of the nearest event past the WINDOW_DAYS, looked up only when
  // those days hold nothing after today. Without it "Naslednji dogodek"
  // and the event strip went blank for anything planned three weeks out, as
  // if nothing were planned at all.
  const [aheadIso, setAheadIso] = useState(null);
  const [dayData, setDayData] = useState({}); // { iso: { name: { hours, note } } }
  const [openDay, setOpenDay] = useState(null);
  const [scrollToDay, setScrollToDay] = useState(null);
  // Whether the visible window has been read once. Not `refreshing`, which
  // also goes true on every later reload -- this is only about the first.
  const [firstLoadDone, setFirstLoadDone] = useState(false);
  // null until asked, then true once the hint has been dismissed on this
  // device -- or never shown at all, because the app is already installed.
  const [installHintSeen, setInstallHintSeen] = useState(null);
  const [showWhatsNew, setShowWhatsNew] = useState(false);
  const [showInstall, setShowInstall] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [refreshingApp, setRefreshingApp] = useState(false);
  // Which phone, once asked. Shared by the first-run screen and the footer
  // button, so answering it in one place settles it for the other.
  const [installOs, setInstallOs] = useState(null);
  // Re-rolled once per load, so the two people a collapsed day shows change
  // from visit to visit rather than the same name always leading. A ref and
  // not state: these rows re-render constantly -- the event strip alone
  // advances every 6s -- and reshuffling on each render would make the chips
  // jitter in place.
  const chipSeedRef = useRef(Math.random().toString(36).slice(2));
  const [myHours, setMyHours] = useState(blankHours());
  const [myNote, setMyNote] = useState("");
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [paintMode, setPaintMode] = useState("busy");
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [saved, setSaved] = useState(false);
  const [editingDay, setEditingDay] = useState(null); // iso of the day currently being edited, or null
  const [editingPerson, setEditingPerson] = useState(null); // whose entry editingDay refers to (admin can edit anyone's)
  const [viewPerson, setViewPerson] = useState(null); // { name, hours, iso, dateText }
  // Dark until the saved choice loads, and dark for anyone who has never
  // made one. Not read from prefers-color-scheme: the calendar is looked at
  // in the evening, and the phone-wide setting says nothing about that.
  const [theme, setTheme] = useState("dark");
  // Whether the "Aktualni dogodki" strip drifts left on its own. Off unless
  // the reader has turned it on in Nastavitve; device-local, like the theme.
  const [stripDrift, setStripDrift] = useState(false);
  // Whether the "Se vidimo danes" / "Naslednji dogodek" strip steps through
  // its pages on a timer. Off by default -- it is swipeable either way.
  const [reminderRotate, setReminderRotate] = useState(false);
  // The profile sheet, opened from the name at the top of the menu. The
  // password form inside it stays folded until asked for: changing it is rare
  // and two empty password fields are the first thing a glance would land on.
  const [showProfile, setShowProfile] = useState(false);
  const [pwOpen, setPwOpen] = useState(false);
  const [pwDraft, setPwDraft] = useState("");
  const [pwDraft2, setPwDraft2] = useState("");
  const [pwBusy, setPwBusy] = useState(false);
  const [pwMsg, setPwMsg] = useState(null); // { ok: boolean, text }
  const [notifOpen, setNotifOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [motionOpen, setMotionOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Whether the archive is unfolded under its button at the foot of the
  // page. It used to be a page of its own ("view"), with a back button and a
  // history entry; folded into the home page it is one tap to open and one
  // to close, on the phone and the desktop alike.
  const [showArchive, setShowArchive] = useState(false);
  // Oldest date the archive has reached, always the first of a month once
  // anything is loaded. The next slab is the month before it; null means
  // nothing loaded yet.
  const [archiveFrom, setArchiveFrom] = useState(null);
  // Past days holding at least one event, newest first. Their events and
  // threads live in dayEvents/dayComments alongside the visible window, so
  // every piece of event UI already written works on them unchanged.
  const [archiveIsos, setArchiveIsos] = useState([]);
  // Which archived event is expanded, as "iso:eventId"; one at a time.
  const [openArchiveEvent, setOpenArchiveEvent] = useState(null);
  // Which archived month is expanded, as "2026-08"; one at a time, the same
  // rule the cards inside it follow.
  const [openArchiveMonth, setOpenArchiveMonth] = useState(null);
  // Each month's picture, as { "2026-08": "path/in/the/bucket.jpg" }. Kept
  // apart from dayEvents because a month is not a day and can carry a picture
  // in a stretch where nothing happened at all.
  const [monthCovers, setMonthCovers] = useState({});
  // The month whose picture is uploading, "" when none is.
  const [monthCoverUploading, setMonthCoverUploading] = useState("");
  // The event whose deletion is waiting to be confirmed, as
  // { iso, event, fromArchive }; null when nothing is. Held here rather than
  // as a flag on the card so that only one question can ever be on screen at
  // a time, and shared by the calendar and the archive so that both ask it
  // the same way.
  const [deletingEvent, setDeletingEvent] = useState(null);
  // The oldest event that exists, so the archive knows where history ends
  // rather than offering to walk backwards forever. undefined until asked,
  // null when the club has never held one; a failed probe leaves it
  // undefined, which falls back to one slab per press.
  const [oldestEventIso, setOldestEventIso] = useState(undefined);
  const [archiveLoading, setArchiveLoading] = useState(false);
  const [archiveError, setArchiveError] = useState(null);
  const menuRef = useRef(null);
  const [dayEvents, setDayEvents] = useState({}); // { iso: [{ id, title, description, duration, createdBy, attendees }] }
  const [editingEvent, setEditingEvent] = useState(null); // { iso, id } of the open event form, id null means "new event"; or null
  const [eventTitleDraft, setEventTitleDraft] = useState("");
  const [eventDescDraft, setEventDescDraft] = useState("");
  const [showEventDescInput, setShowEventDescInput] = useState(false);
  const [eventPlaceDraft, setEventPlaceDraft] = useState("");
  const [eventLinkDraft, setEventLinkDraft] = useState("");
  const [eventImageDraft, setEventImageDraft] = useState("");
  const [eventImageUploading, setEventImageUploading] = useState(false);
  const [eventChecklistDraft, setEventChecklistDraft] = useState(false);
  const [eventTransportDraft, setEventTransportDraft] = useState(false);
  // The day this event should end up on. Starts as the day it is already on,
  // so leaving the field alone is the same as not moving it.
  const [eventDateDraft, setEventDateDraft] = useState("");
  const [showEventDateInput, setShowEventDateInput] = useState(false);
  // Free text left when the date is changed: why the event moved and to when.
  // Travels with the event to the new day; only the latest move's note kept.
  const [eventMoveNoteDraft, setEventMoveNoteDraft] = useState("");
  // "Ni potrebno obvestiti" -- the move sends no push to anyone.
  const [eventMoveSilentDraft, setEventMoveSilentDraft] = useState(false);
  // "Ne objavi obvestila" -- the move is not flagged on the home page, just
  // carried across in the calendar.
  const [eventMoveHideBannerDraft, setEventMoveHideBannerDraft] = useState(false);
  // Whether the form's extra fields are unfolded. Most events are a name and
  // a time, so the things below this stay out of the way until asked for --
  // on every open, including an event that already has some of them set.
  // "quick" | "advanced". Quick is name, time, place and an optional
  // description -- what nearly every event is. Advanced adds everything else
  // (a link, the list, a picture, a move, sharing), laid out flat
  // rather than folded into a drawer.
  const [eventFormMode, setEventFormMode] = useState("quick");
  // The (i) beside "Kva rabmo" in the advanced form: whether its line of
  // explanation is unfolded under the row.
  const [showChecklistInfo, setShowChecklistInfo] = useState(false);
  const [showTransportInfo, setShowTransportInfo] = useState(false);
  // Whether the "Dodatno" section of the advanced form is unfolded.
  const [showEventExtras, setShowEventExtras] = useState(false);
  const [eventStartDraft, setEventStartDraft] = useState("");
  const [eventEndDraft, setEventEndDraft] = useState("");
  // Id of the event whose share link was just copied -- flips the button label
  // to a confirmation for a couple of seconds, then clears itself.
  const [copiedEventId, setCopiedEventId] = useState(null);
  // "Deli sliko": { iso, id, status: "rendering"|"ready"|"error", blob?, url?,
  // file?, canShare? }, or null when the preview is closed.
  const [shareImage, setShareImage] = useState(null);
  // The off-screen card instance that gets rasterised for shareImage.
  const snapshotRef = useRef(null);
  // Attendee chips currently playing an animation: chip id -> "in" | "out".
  // Only ever holds the one or two chips mid-flight; entries are cleared as
  // each animation lands.
  // { "iso:eventId": [{ id, author, text }] } -- flat rather than nested per
  // day, because a thread is only ever read and written as a whole.
  const [dayComments, setDayComments] = useState({});
  // Photos per event, keyed like the comment threads: "iso:eventId" -> [photo]
  const [dayPhotos, setDayPhotos] = useState({});
  // "Kva rabmo" per event, keyed the same way: "iso:eventId" -> [need]
  const [dayNeeds, setDayNeeds] = useState({});
  // That list's tabs, same key again: "iso:eventId" -> [category]
  const [dayCats, setDayCats] = useState({});
  // "Prevoz", same key again: "iso:eventId" -> [car] and -> [seat]
  const [dayCars, setDayCars] = useState({});
  const [daySeats, setDaySeats] = useState({});
  // How many uploads are still in flight per event, so the strip can show
  // placeholders. A count and not a boolean: several files can be picked at
  // once and each finishes on its own.
  const [photoUploads, setPhotoUploads] = useState({});
  // The photo shown full-size, as { iso, eventId, id }, or null.
  const [lightbox, setLightbox] = useState(null);
  // { inputId } while the notice before the file picker is up, else null.
  const [photoNotice, setPhotoNotice] = useState(null);
  // { done, total } while a save is running, so the buttons can say how far
  // along a twenty-photo album is instead of looking frozen.
  const [photoDownload, setPhotoDownload] = useState(null);
  // Push: "unsupported" | "blocked" | "needs-install" | "off" | "on", plus a
  // busy flag while the browser is being asked. Derived on mount rather than
  // stored, since the permission can be changed outside the app.
  const [pushState, setPushState] = useState("off");
  const [pushBusy, setPushBusy] = useState(false);
  const [pushError, setPushError] = useState(null);
  // Only one thread is open at a time; a card is small and two expanded
  // threads in one day would push the rest of it off screen.
  const [openComments, setOpenComments] = useState(null);
  const [commentDrafts, setCommentDrafts] = useState({});
  // The one open "Kva rabmo" list, and what is half-typed into each. Kept
  // apart from openComments so the two can be open together: the list says
  // what to bring and the thread is where somebody says they cannot.
  const [openNeeds, setOpenNeeds] = useState(null);
  const [needDrafts, setNeedDrafts] = useState({});
  // The open "Rezerviraj sedež" panel, and the half-typed new car per event
  // as { name, seats }. Apart from openNeeds so both can be open at once.
  const [openCars, setOpenCars] = useState(null);
  const [carDrafts, setCarDrafts] = useState({});
  // The free seat a name is being typed into for somebody without the app,
  // as { group, carId, slot }, and what has been typed so far.
  const [manualSeat, setManualSeat] = useState(null);
  const [manualSeatDraft, setManualSeatDraft] = useState("");
  // The car whose name is being changed, as { group, carId }, and the name.
  const [renamingCar, setRenamingCar] = useState(null);
  const [carNameDraft, setCarNameDraft] = useState("");
  // Which tab is open per list, and what is half-typed into each. Not stored
  // anywhere: which tab you are looking at is yours, and pushing it to
  // everyone else's screen would drag them off whatever they were reading.
  const [activeCats, setActiveCats] = useState({});
  // The one tab being named, as { group, catId } -- catId null while it is a
  // tab that does not exist yet. Only ever one, since it takes over the strip.
  const [catEditor, setCatEditor] = useState(null);
  const [catNameDraft, setCatNameDraft] = useState("");
  const [chipAnim, setChipAnim] = useState({});
  // Names already gone from an event's attendees but still on screen playing
  // their exit: "iso:eventId" -> [person]. Same lifetime as the "out" flag
  // above, and cleared by the same timer.
  const [ghostChips, setGhostChips] = useState({});

  const gridRef = useRef(null);
  const dragActionRef = useRef("set");
  const hasAutoOpenedRef = useRef(false);
  const isDesktop = useIsDesktop();
  const isWideDesktop = useIsDesktop(WIDE_DESKTOP_MIN);

  useEffect(() => {
    const start = todayIso();
    setBaseDays(Array.from({ length: WINDOW_DAYS }, (_, i) => addDays(start, i)));
  }, []);

  // Memoised so its identity only changes when its inputs do: loadAllData and
  // the realtime window both key off it, and a fresh array each render would
  // refetch the whole calendar on every keystroke.
  //
  // On desktop the shown month is loaded whole, from today up to its last day,
  // so every square in its grid has data behind it. Never anything before
  // today -- the past belongs to the archive, and `today` is read as days[0].
  const days = useMemo(() => {
    if (!baseDays.length) return baseDays;
    const start = baseDays[0];
    const all = new Set(baseDays);
    if (isDesktop) {
      const last = lastDayOfMonth(calMonth);
      for (let iso = start; iso <= last; iso = addDays(iso, 1)) all.add(iso);
    }
    if (pickedDay && pickedDay >= start) all.add(pickedDay);
    // Loaded like any other day, so the card on top can be answered from
    // there -- attendance, comments and realtime all need the day in `days`.
    if (aheadIso && aheadIso >= start) all.add(aheadIso);
    return [...all].sort();
  }, [baseDays, pickedDay, calMonth, isDesktop, aheadIso]);

  // Booleans rather than dayEvents itself in the effect's deps, so it asks
  // the server only when the answer can have changed: an event appearing in
  // the WINDOW_DAYS (no lookahead needed), or the looked-ahead day losing its
  // event. An array there, empty, is a loaded day with nothing on it --
  // undefined is one not read yet, and must not count as gone or this would
  // re-ask in a loop before the day ever loads.
  const windowHasNext = baseDays.some(
    (iso) => iso > baseDays[0] && dayEvents[iso]?.length > 0
  );
  const aheadGone =
    !!aheadIso && Array.isArray(dayEvents[aheadIso]) && dayEvents[aheadIso].length === 0;
  useEffect(() => {
    if (!name || !firstLoadDone || !baseDays.length) return;
    if (windowHasNext) {
      setAheadIso(null);
      return;
    }
    if (aheadIso && !aheadGone) return;
    const lastBase = baseDays[baseDays.length - 1];
    let cancelled = false;
    (async () => {
      try {
        const res = await window.storage.firstKey(
          `avail:%${EVENT_MARKER}%`,
          true,
          `avail:${addDays(lastBase, 1)}`
        );
        const key = res && res.key;
        const iso = key && isoFromKey(key);
        // Checked rather than trusted: an index.html cached from before the
        // lower bound existed ignores it and answers with the oldest event
        // ever, and LIKE reads the markers' underscores as wildcards.
        const ok =
          iso &&
          iso > lastBase &&
          /^\d{4}-\d{2}-\d{2}$/.test(iso) &&
          (personFromKey(key) || "").startsWith(EVENT_MARKER);
        if (!cancelled) setAheadIso(ok ? iso : null);
      } catch (e) {
        console.info("Next event lookup unavailable:", e?.message || e);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [name, firstLoadDone, baseDays, windowHasNext, aheadGone]);

  // Re-read every time the month comes into view rather than cached for the
  // session: the realtime feed drops changes to days outside `days`, so an
  // event someone added to a far-off day since the last look would otherwise
  // never get its mark. One range query per month turned to, keys only
  // looked at -- cheap next to what loadAllData already pulls.
  useEffect(() => {
    if (!name) return;
    const month = calMonth;
    let cancelled = false;
    (async () => {
      try {
        const res = await window.storage.range(
          `avail:${month}-01`,
          `avail:${nextMonth(month)}-01`,
          true
        );
        const found = new Set();
        for (const row of (res && res.rows) || []) {
          const person = personFromKey(row.key);
          const iso = isoFromKey(row.key);
          if (person && person.startsWith(EVENT_MARKER) && iso && monthOf(iso) === month) {
            found.add(iso);
          }
        }
        if (!cancelled) setMonthEventDays((prev) => ({ ...prev, [month]: [...found] }));
      } catch (e) {
        // Only the marks are lost; the calendar itself still works.
        console.info("Month events unavailable:", e?.message || e);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [name, calMonth]);

  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.textContent = THEME_CSS;
    document.head.appendChild(styleEl);
    return () => styleEl.remove();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    // The browser chrome and the iOS status bar read this, and it used to be
    // two tags keyed to prefers-color-scheme -- which tracks the phone, not
    // the app. A light phone running the calendar dark got a cream bar over
    // a near-black page.
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#14181A" : "#2F6F5E");
  }, [theme]);

  // An open event form stays open until Prekliči or Dodaj / Shrani. It used to
  // be put away by a press anywhere outside it, which threw the draft away --
  // and on a phone that press is easy to make by accident: scrolling to the
  // time field, brushing the strip, reaching for the keyboard's edge. Losing
  // a half-written event to that cost more than one deliberate tap on
  // Prekliči ever does.

  // Closing on any pointer down outside the menu, rather than on the menu
  // losing focus: the panel's own buttons take focus as you move through it,
  // and a blur handler would shut it before the click it was blurring for
  // ever landed. Escape is here too because a dropdown that traps you until
  // you find its edge is worse than no dropdown.
  //
  // Up here with the other hooks, not down beside the markup it belongs to:
  // App returns early while loading and while signed out, and a hook declared
  // past those returns runs on some renders and not others.
  useEffect(() => {
    if (!menuOpen) return;
    function onPointerDown(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    }
    function onKeyDown(e) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!scrollToDay) return;
    scrollDayIntoView(scrollToDay, !isDesktop);
    setScrollToDay(null);
  }, [scrollToDay, isDesktop]);

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get("theme", false);
        if (res && (res.value === "light" || res.value === "dark")) {
          setTheme(res.value);
        }
      } catch (e) {
        console.info("No saved theme yet:", e?.message || e);
      }
    })();
  }, []);

  async function chooseTheme(next) {
    setTheme(next);
    try {
      await window.storage.set("theme", next, false);
    } catch (e) {
      console.error("theme save error:", e);
    }
  }

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get("strip-drift", false);
        if (res && (res.value === "on" || res.value === "off")) {
          setStripDrift(res.value === "on");
        }
      } catch (e) {
        console.info("No saved strip-drift yet:", e?.message || e);
      }
    })();
  }, []);

  async function chooseStripDrift(next) {
    setStripDrift(next);
    try {
      await window.storage.set("strip-drift", next ? "on" : "off", false);
    } catch (e) {
      console.error("strip-drift save error:", e);
    }
  }

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage.get("reminder-rotate", false);
        if (res && (res.value === "on" || res.value === "off")) {
          setReminderRotate(res.value === "on");
        }
      } catch (e) {
        console.info("No saved reminder-rotate yet:", e?.message || e);
      }
    })();
  }, []);

  async function chooseReminderRotate(next) {
    setReminderRotate(next);
    try {
      await window.storage.set("reminder-rotate", next ? "on" : "off", false);
    } catch (e) {
      console.error("reminder-rotate save error:", e);
    }
  }

  // Since sign-in became a Bitneverse account, the account's own name stands
  // in for the name screen: whoever is signed in is who is using the
  // calendar. A name already saved on this device still wins, though --
  // someone who entered "Ziga Skater" here long before the account said
  // "Žiga Škater" has their entries under the first spelling, and quietly
  // switching would strand them. The name screen is left only for an account
  // that has no name stored at all.
  useEffect(() => {
    (async () => {
      const fromAccount = accountName(window.authUser);
      try {
        const res = await window.storage.get("my-name", false);
        if (res && res.value) {
          if (hasSurname(res.value)) {
            setName(res.value);
          } else if (fromAccount) {
            // Saved before surnames were required. The account supplies the
            // surname the old screen used to ask for, and commitName carries
            // the entries across from the bare first name.
            setName(res.value);
            await commitName(fromAccount, res.value);
          } else {
            // No account name to fall back on: keep the identity so existing
            // entries can be migrated, but ask for the surname first.
            setName(res.value);
            setFirstDraft(splitName(res.value).first);
            setNeedsSurname(true);
          }
        } else if (fromAccount) {
          // No clash check, unlike the name screen: entries already under this
          // name are, as good as certain, this same person's from another
          // device, and picking them up is the point.
          await commitName(fromAccount);
        }
      } catch (e) {
        console.info("No saved name yet:", e?.message || e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Device-local, like the name and the theme: whether this phone has been
  // shown how to install the app.
  useEffect(() => {
    (async () => {
      // Running from the home screen already means the instructions describe
      // something this device has done, so they are never shown here.
      const installed =
        (window.matchMedia &&
          window.matchMedia("(display-mode: standalone)").matches) ||
        window.navigator.standalone === true;
      if (installed) {
        setInstallHintSeen(true);
        return;
      }
      try {
        const res = await window.storage.get("install-hint", false);
        setInstallHintSeen(res && res.value === "seen");
      } catch (e) {
        // Unreadable storage should cost at most one extra screen, not the
        // app, so fall through to showing it.
        setInstallHintSeen(false);
      }
    })();
  }, []);
  const loadAllData = useCallback(async () => {
    if (days.length === 0) return;
    setRefreshing(true);
    try {
      // One bounded query for the whole visible window. The upper bound is the
      // day after the last shown day, so it stops before that day's entries
      // ("avail:2026-09-03" sorts above "avail:2026-09-02:Ime").
      const fromKey = `avail:${days[0]}`;
      const toKey = `avail:${addDays(days[days.length - 1], 1)}`;
      const res = await window.storage.range(fromKey, toKey, true);
      const result = {};
      const events = {};
      const comments = {};
      const photos = {};
      const needs = {};
      const cats = {};
      const cars = {};
      const seats = {};
      const covers = {};
      for (const iso of days) {
        result[iso] = {};
        events[iso] = [];
      }
      for (const row of (res && res.rows) || []) {
        const iso = isoFromKey(row.key);
        const person = personFromKey(row.key);
        if (!person || !(iso in result)) continue;
        if (person.startsWith(COMMENT_MARKER) || person.startsWith(RECAP_MARKER)) {
          const parsed = parseCommentPerson(person);
          const comment = parsed && decodeComment(row.value, parsed.commentId);
          if (comment) {
            const group = commentGroup(iso, parsed.eventId, parsed.kind);
            (comments[group] = comments[group] || []).push(comment);
          }
          continue;
        }
        if (person.startsWith(PHOTO_MARKER)) {
          const parsed = parsePhotoPerson(person);
          const photo = parsed && decodePhoto(row.value, parsed.photoId);
          if (photo) {
            const group = photoGroup(iso, parsed.eventId);
            (photos[group] = photos[group] || []).push(photo);
          }
          continue;
        }
        if (person.startsWith(NEED_MARKER)) {
          const parsed = parseNeedPerson(person);
          const need = parsed && decodeNeed(row.value, parsed.needId);
          if (need) {
            const group = needGroup(iso, parsed.eventId);
            (needs[group] = needs[group] || []).push(need);
          }
          continue;
        }
        if (person.startsWith(CATEGORY_MARKER)) {
          const parsed = parseCategoryPerson(person);
          const cat = parsed && decodeCategory(row.value, parsed.catId);
          if (cat) {
            const group = needGroup(iso, parsed.eventId);
            (cats[group] = cats[group] || []).push(cat);
          }
          continue;
        }
        if (person.startsWith(CAR_MARKER)) {
          const parsed = parseCarPerson(person);
          const car = parsed && decodeCar(row.value, parsed.carId);
          if (car) {
            const group = needGroup(iso, parsed.eventId);
            (cars[group] = cars[group] || []).push(car);
          }
          continue;
        }
        if (person.startsWith(SEAT_MARKER)) {
          const parsed = parseSeatPerson(person);
          const seat = parsed && decodeSeat(row.value, parsed.person);
          if (seat) {
            const group = needGroup(iso, parsed.eventId);
            (seats[group] = seats[group] || []).push(seat);
          }
          continue;
        }
        if (person.startsWith(EVENT_MARKER)) {
          const id = person.slice(EVENT_MARKER.length);
          const ev = decodeEvent(row.value, id);
          if (ev) events[iso].push(ev);
          continue;
        }
        // Ahead of the fall-through, which reads anything left as somebody's
        // availability: without this a month's picture would enter the
        // calendar as a person called "__month__".
        if (person === MONTH_MARKER) {
          covers[monthOf(iso)] = decodeMonthCover(row.value);
          continue;
        }
        result[iso][person] = decodeEntry(row.value);
      }
      for (const iso of days) {
        events[iso].sort((a, b) => Number(a.id) - Number(b.id));
      }
      // Its own query: the window is a date range and this sorts outside it.
      // A failure here is not worth losing the calendar over, so it is caught
      // separately and the section simply comes up empty.
      try {
        const fb = await window.storage.range(
          `avail:${FEEDBACK_ISO}:`,
          `avail:${FEEDBACK_ISO};`,
          true
        );
        for (const row of (fb && fb.rows) || []) {
          const parsed = parseCommentPerson(personFromKey(row.key) || "");
          const comment = parsed && decodeComment(row.value, parsed.commentId);
          if (comment) {
            const group = commentGroup(FEEDBACK_ISO, parsed.eventId, parsed.kind);
            (comments[group] = comments[group] || []).push(comment);
          }
        }
      } catch (e) {
        console.info("Feedback thread unavailable:", e?.message || e);
      }

      for (const group of Object.keys(comments)) {
        comments[group] = sortComments(comments[group]);
      }
      for (const group of Object.keys(photos)) {
        photos[group] = sortPhotos(photos[group]);
      }
      for (const group of Object.keys(needs)) {
        needs[group] = sortNeeds(needs[group]);
      }
      for (const group of Object.keys(cats)) {
        cats[group] = sortCategories(cats[group]);
      }
      setDayData(result);
      // Merged, not replaced. The archive keeps its events and threads in
      // these same maps, and refreshing the visible window must not throw
      // away days the archive is holding. `events` carries a key for every
      // visible day, so those are still overwritten wholesale.
      setDayEvents((prev) => ({ ...prev, ...events }));
      setDayComments((prev) => {
        const kept = {};
        for (const [group, list] of Object.entries(prev)) {
          const iso = group.slice(0, group.indexOf(":"));
          if (!(iso in result)) kept[group] = list;
        }
        return { ...kept, ...comments };
      });
      // Same merge rule as the threads above: drop only the groups this
      // window just re-read, so the archive's photos survive a refresh.
      setDayPhotos((prev) => {
        const kept = {};
        for (const [group, list] of Object.entries(prev)) {
          const iso = group.slice(0, group.indexOf(":"));
          if (!(iso in result)) kept[group] = list;
        }
        return { ...kept, ...photos };
      });
      setDayNeeds((prev) => {
        const kept = {};
        for (const [group, list] of Object.entries(prev)) {
          const iso = group.slice(0, group.indexOf(":"));
          if (!(iso in result)) kept[group] = list;
        }
        return { ...kept, ...needs };
      });
      setDayCats((prev) => {
        const kept = {};
        for (const [group, list] of Object.entries(prev)) {
          const iso = group.slice(0, group.indexOf(":"));
          if (!(iso in result)) kept[group] = list;
        }
        return { ...kept, ...cats };
      });
      setDayCars((prev) => {
        const kept = {};
        for (const [group, list] of Object.entries(prev)) {
          const iso = group.slice(0, group.indexOf(":"));
          if (!(iso in result)) kept[group] = list;
        }
        return { ...kept, ...cars };
      });
      setDaySeats((prev) => {
        const kept = {};
        for (const [group, list] of Object.entries(prev)) {
          const iso = group.slice(0, group.indexOf(":"));
          if (!(iso in result)) kept[group] = list;
        }
        return { ...kept, ...seats };
      });
      setMonthCovers((prev) => ({ ...prev, ...covers }));
      setError(null);
    } catch (e) {
      setError("Podatkov ni bilo mogoče naložiti. Poskusi znova.");
    } finally {
      setRefreshing(false);
      // In the finally, so a failed read still lets the calendar through --
      // it will show its error banner rather than spinning forever.
      setFirstLoadDone(true);
    }
  }, [days]);

  useEffect(() => {
    if (name && days.length) loadAllData();
  }, [name, days, loadAllData]);

  // Reads one slab further back each time. Availability entries are skipped
  // on purpose -- who was free three weeks ago is not something anyone goes
  // looking for; what happened is.
  const loadArchiveSlab = useCallback(async () => {
    if (!days.length || archiveLoading) return;
    setArchiveLoading(true);
    setArchiveError(null);
    try {
      const events = {};
      const comments = {};
      const photos = {};
      const covers = {};
      // Exclusive, and set past today rather than at it: an outing is over
      // hours before the day is, and waiting until midnight to open the
      // archive meant nobody could put their photos up on the evening they
      // took them, which is the only evening anyone remembers to.
      let upper = archiveFrom || addDays(days[0], 1);
      // Only an event today or earlier is a floor. The oldest event overall
      // can be one still to come, and stepping back towards it would be
      // stepping towards something the archive will never show.
      const floor =
        oldestEventIso && oldestEventIso <= days[0] ? oldestEventIso : null;

      // Steps back a slab at a time until this press has something to show,
      // or until it has reached past the oldest event there is. A quiet
      // stretch of months would otherwise cost one press each, every one of
      // them adding nothing to the list.
      //
      // The first read of an opening takes the whole initial half year in one
      // query; every press after it steps back a month as before.
      let first = archiveFrom === null;
      for (;;) {
        const lower = first ? archiveInitialLower(days[0]) : archiveSlabLower(upper);
        first = false;
        const res = await window.storage.range(`avail:${lower}`, `avail:${upper}`, true);
        for (const row of (res && res.rows) || []) {
          const iso = isoFromKey(row.key);
          const person = personFromKey(row.key);
          if (!iso || !person) continue;
          if (person.startsWith(COMMENT_MARKER) || person.startsWith(RECAP_MARKER)) {
            const parsed = parseCommentPerson(person);
            const comment = parsed && decodeComment(row.value, parsed.commentId);
            if (comment) {
              const group = commentGroup(iso, parsed.eventId, parsed.kind);
              (comments[group] = comments[group] || []).push(comment);
            }
          } else if (person.startsWith(PHOTO_MARKER)) {
            const parsed = parsePhotoPerson(person);
            const photo = parsed && decodePhoto(row.value, parsed.photoId);
            if (photo) {
              const group = photoGroup(iso, parsed.eventId);
              (photos[group] = photos[group] || []).push(photo);
            }
          } else if (person.startsWith(EVENT_MARKER)) {
            const ev = decodeEvent(row.value, person.slice(EVENT_MARKER.length));
            if (ev) (events[iso] = events[iso] || []).push(ev);
          } else if (person === MONTH_MARKER) {
            covers[monthOf(iso)] = decodeMonthCover(row.value);
          }
        }
        upper = lower;
        if (Object.keys(events).length > 0) break;
        // Nothing found yet: keep going only while something older is known
        // to exist. An unknown floor means one slab is all this can assume.
        if (!floor || lower <= floor) break;
      }

      for (const iso of Object.keys(events)) {
        events[iso].sort((a, b) => Number(a.id) - Number(b.id));
      }
      for (const group of Object.keys(comments)) {
        comments[group] = sortComments(comments[group]);
      }
      for (const group of Object.keys(photos)) {
        photos[group] = sortPhotos(photos[group]);
      }
      setDayEvents((prev) => ({ ...prev, ...events }));
      setDayComments((prev) => ({ ...prev, ...comments }));
      setDayPhotos((prev) => ({ ...prev, ...photos }));
      setMonthCovers((prev) => ({ ...prev, ...covers }));
      setArchiveIsos((prev) =>
        [...new Set([...prev, ...Object.keys(events)])].sort().reverse()
      );
      setArchiveFrom(upper);
    } catch (e) {
      setArchiveError("Arhiva ni bilo mogoče naložiti. Poskusi znova.");
    } finally {
      setArchiveLoading(false);
    }
  }, [days, archiveFrom, archiveLoading, oldestEventIso]);

  // Asked once, before the first slab, so the very first press already
  // knows whether there is anything older to reach for.
  useEffect(() => {
    if (!showArchive || !name || oldestEventIso !== undefined) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await window.storage.firstKey(`avail:%${EVENT_MARKER}%`, true);
        if (!cancelled) setOldestEventIso(res && res.key ? isoFromKey(res.key) : null);
      } catch (e) {
        // Left undefined on purpose: the button then behaves as it did
        // before, one slab per press, rather than claiming history ended.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [showArchive, name, oldestEventIso]);

  // Every opening starts over from the last six months, rather than picking
  // up wherever the previous visit's presses had reached: the archive should
  // look the same each time it is opened, and re-reading it is also what
  // brings in photos and comments added since. Reset on closing, so the
  // effect below sees archiveFrom null again on the way back in.
  useEffect(() => {
    if (showArchive) return;
    setArchiveFrom(null);
    setArchiveIsos([]);
  }, [showArchive]);

  // First read on each opening; after that it is the button's job.
  useEffect(() => {
    if (showArchive && name && days.length && archiveFrom === null) {
      loadArchiveSlab();
    }
  }, [showArchive, name, days, archiveFrom, loadArchiveSlab]);

  // Read inside the change handler rather than closed over, so neither the
  // window moving nor an event changing means tearing the subscription down
  // and building it again. dayEvents is needed there to see what an incoming
  // event changed, which is the only way to tell a new attendee from one who
  // was already on the list.
  const archiveIsosRef = useRef(archiveIsos);
  useEffect(() => {
    archiveIsosRef.current = archiveIsos;
  }, [archiveIsos]);

  const daysRef = useRef(days);
  useEffect(() => {
    daysRef.current = days;
  }, [days]);
  const dayEventsRef = useRef(dayEvents);
  useEffect(() => {
    dayEventsRef.current = dayEvents;
  }, [dayEvents]);

  // Live updates: someone else's save lands here without a reload. The feed
  // carries the changed row itself, so this applies the same one-row edit to
  // state that persistEntry/saveEvent already make locally -- no refetch per
  // change. Your own writes echo back and re-apply the value that is already
  // on screen, which is why both paths have to end in the same shape.
  //
  // An open editor is safe from this: startEditing copies into myHours once,
  // so the draft is its own state and a dayData update cannot move it.
  useEffect(() => {
    // The shim is guarded, not assumed: a browser holding an older cached
    // index.html would otherwise throw here and take the whole app down.
    if (!name || !window.storage.subscribe) return;
    let seenSubscribed = false;
    const unsubscribe = window.storage.subscribe(
      {
        onChange: ({ type, key, value }) => {
          const iso = isoFromKey(key);
          const person = personFromKey(key);

          // Ahead of the window check below, because a month is not a day:
          // its picture belongs in the map whether or not anyone here has
          // loaded the week it happens to sit in.
          if (iso && person === MONTH_MARKER) {
            const month = monthOf(iso);
            setMonthCovers((prev) => ({
              ...prev,
              [month]: type === "DELETE" ? "" : decodeMonthCover(value),
            }));
            return;
          }

          // Past days count too, once the archive has loaded them: a comment
          // written under last week's outing has to reach whoever else is
          // reading it, exactly as one written under today does.
          if (
            !iso ||
            !person ||
            (iso !== FEEDBACK_ISO &&
              !daysRef.current.includes(iso) &&
              !archiveIsosRef.current.includes(iso))
          ) {
            return;
          }

          if (person.startsWith(COMMENT_MARKER) || person.startsWith(RECAP_MARKER)) {
            const parsed = parseCommentPerson(person);
            if (!parsed) return;
            const group = commentGroup(iso, parsed.eventId, parsed.kind);
            setDayComments((prev) => {
              const list = prev[group] || [];
              if (type === "DELETE") {
                return { ...prev, [group]: list.filter((c) => c.id !== parsed.commentId) };
              }
              const comment = decodeComment(value, parsed.commentId);
              if (!comment) return prev;
              // Your own post arrives back as a message too. Matching on id
              // rather than appending is what makes that echo a no-op instead
              // of a second copy of what you just wrote.
              const next = list.some((c) => c.id === comment.id)
                ? list.map((c) => (c.id === comment.id ? comment : c))
                : [...list, comment];
              return { ...prev, [group]: sortComments(next) };
            });
            return;
          }

          if (person.startsWith(CATEGORY_MARKER)) {
            const parsed = parseCategoryPerson(person);
            if (!parsed) return;
            const group = needGroup(iso, parsed.eventId);
            setDayCats((prev) => {
              const list = prev[group] || [];
              if (type === "DELETE") {
                return { ...prev, [group]: list.filter((c) => c.id !== parsed.catId) };
              }
              const cat = decodeCategory(value, parsed.catId);
              if (!cat) return prev;
              const next = list.some((c) => c.id === cat.id)
                ? list.map((c) => (c.id === cat.id ? cat : c))
                : [...list, cat];
              return { ...prev, [group]: sortCategories(next) };
            });
            return;
          }

          if (person.startsWith(NEED_MARKER)) {
            const parsed = parseNeedPerson(person);
            if (!parsed) return;
            const group = needGroup(iso, parsed.eventId);
            setDayNeeds((prev) => {
              const list = prev[group] || [];
              if (type === "DELETE") {
                return { ...prev, [group]: list.filter((n) => n.id !== parsed.needId) };
              }
              const need = decodeNeed(value, parsed.needId);
              if (!need) return prev;
              // Ticking an item is an update of the row that is already
              // there, so unlike a comment this arrives as a change to a
              // line on screen far more often than as a new one. Matching
              // on id covers both, and covers the echo of your own tick.
              const next = list.some((n) => n.id === need.id)
                ? list.map((n) => (n.id === need.id ? need : n))
                : [...list, need];
              return { ...prev, [group]: sortNeeds(next) };
            });
            return;
          }

          if (person.startsWith(CAR_MARKER)) {
            const parsed = parseCarPerson(person);
            if (!parsed) return;
            const group = needGroup(iso, parsed.eventId);
            setDayCars((prev) => {
              const list = prev[group] || [];
              if (type === "DELETE") {
                return { ...prev, [group]: list.filter((c) => c.id !== parsed.carId) };
              }
              const car = decodeCar(value, parsed.carId);
              if (!car) return prev;
              const next = list.some((c) => c.id === car.id)
                ? list.map((c) => (c.id === car.id ? car : c))
                : [...list, car];
              return { ...prev, [group]: sortCars(next) };
            });
            return;
          }

          if (person.startsWith(SEAT_MARKER)) {
            const parsed = parseSeatPerson(person);
            if (!parsed) return;
            const group = needGroup(iso, parsed.eventId);
            setDaySeats((prev) => {
              // Keyed by person, so whatever arrives replaces that person's
              // seat outright -- which is also how a move between cars lands.
              const rest = (prev[group] || []).filter((s) => s.person !== parsed.person);
              if (type === "DELETE") return { ...prev, [group]: rest };
              const seat = decodeSeat(value, parsed.person);
              if (!seat) return prev;
              return { ...prev, [group]: [...rest, seat] };
            });
            return;
          }

          if (person.startsWith(PHOTO_MARKER)) {
            const parsed = parsePhotoPerson(person);
            if (!parsed) return;
            const group = photoGroup(iso, parsed.eventId);
            setDayPhotos((prev) => {
              const list = prev[group] || [];
              if (type === "DELETE") {
                return { ...prev, [group]: list.filter((p) => p.id !== parsed.photoId) };
              }
              const photo = decodePhoto(value, parsed.photoId);
              if (!photo) return prev;
              // Matched on id for the same reason the thread above is: your
              // own upload comes back as a message, and it has to land on the
              // photo already showing rather than beside it.
              const next = list.some((p) => p.id === photo.id)
                ? list.map((p) => (p.id === photo.id ? photo : p))
                : [...list, photo];
              return { ...prev, [group]: sortPhotos(next) };
            });
            return;
          }

          if (person.startsWith(EVENT_MARKER)) {
            const id = person.slice(EVENT_MARKER.length);

            // Who joined or left, worked out before the state update rather
            // than inside it: a state updater has to stay a pure function of
            // its input, and starting animations from one would fire them
            // twice under React's double-invoked renders.
            if (type !== "DELETE") {
              const before = (dayEventsRef.current[iso] || []).find((e) => e.id === id);
              const incoming = decodeEvent(value, id);
              // With no prior copy every attendee is "new", which on first
              // sight of an event would pop the whole list at once. Silence
              // is the better default: this is a change feed, and an event
              // nobody here had is not a change anyone watched happen.
              if (before && incoming) {
                for (const n of incoming.attendees) {
                  if (!before.attendees.includes(n)) beginChipEnter(iso, id, n);
                }
                for (const n of before.attendees) {
                  if (!incoming.attendees.includes(n)) beginChipExit(iso, id, n);
                }
              }
            }

            setDayEvents((prev) => {
              const list = prev[iso] || [];
              if (type === "DELETE") {
                return { ...prev, [iso]: list.filter((e) => e.id !== id) };
              }
              const ev = decodeEvent(value, id);
              if (!ev) return prev;
              // An update to an event already held and an insert of one never
              // seen arrive as the same kind of message once a reconnect is in
              // play, so go by whether the id is present rather than by type.
              const next = list.some((e) => e.id === id)
                ? list.map((e) => (e.id === id ? ev : e))
                : [...list, ev];
              next.sort((a, b) => Number(a.id) - Number(b.id));
              return { ...prev, [iso]: next };
            });
            return;
          }

          setDayData((prev) => {
            const dayEntries = { ...(prev[iso] || {}) };
            if (type === "DELETE") delete dayEntries[person];
            else dayEntries[person] = decodeEntry(value);
            return { ...prev, [iso]: dayEntries };
          });
        },
        onStatus: (status) => {
          if (status !== "SUBSCRIBED") return;
          // Changes made while the socket was down are simply not replayed,
          // so re-read the window on every reconnect. Skipped the first time,
          // which the initial load above has already covered.
          if (!seenSubscribed) {
            seenSubscribed = true;
            return;
          }
          loadAllData();
        },
      },
      true
    );
    return unsubscribe;
  }, [name, loadAllData]);

  useEffect(() => {
    // Wait until the calendar itself is on screen, not just until the day list
    // exists. This effect fires once (hasAutoOpenedRef) and consumes the
    // one-shot scroll target, so running it while an "appLoader" / install
    // screen / sign-in screen is still up would spend the open and the scroll
    // on a calendar that is not in the DOM yet -- the day would end up expanded
    // but never scrolled to, which reads as the link having done nothing. The
    // deps below are exactly the conditions the render gate checks before it
    // paints the calendar.
    const calendarReady =
      days.length &&
      name &&
      !needsSurname &&
      installHintSeen === true &&
      firstLoadDone;
    if (calendarReady && !hasAutoOpenedRef.current) {
      hasAutoOpenedRef.current = true;
      // Arriving from outside the list at a particular day: a push notification
      // carries "#<iso>", and a shared event link carries "#e=<iso>:<id>". Both
      // land the tap on that day rather than at the top of the calendar. Guarded
      // to today onwards -- a notification or link left for two weeks points
      // at a day now in the archive, so it falls through to the plain list
      // rather than scrolling nowhere. A day further out than the window is
      // fine: openEventDay adds it, the same as picking it from the calendar.
      const fromHash = (window.location.hash || "").replace(/^#/, "");
      const shared = parseEventShareHash(window.location.hash);
      // The round trip through addDays rejects a well-formed but impossible
      // date ("2026-02-31"), which would otherwise join the list as a day
      // that does not exist.
      const upcoming = (iso) => iso >= days[0] && addDays(iso, 0) === iso;
      const targetIso =
        shared && upcoming(shared.iso)
          ? shared.iso
          : /^\d{4}-\d{2}-\d{2}$/.test(fromHash) && upcoming(fromHash)
            ? fromHash
            : null;
      if (targetIso) {
        // Through openEventDay rather than setOpenDay: past the tenth day a
        // card is not rendered until the list is expanded, so setting it open
        // directly would scroll to nothing and look like the tap did nothing.
        // The event strip already needed solving this, and a notification is
        // the same arrival from outside the list.
        openEventDay(targetIso);
        // Cleared so a reload later does not jump back to a day the person
        // has long since dealt with.
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      // Nothing is opened otherwise. Today used to be expanded on arrival,
      // which pushed the rest of the week below the fold for a day whose
      // answer the person usually already knows.
    }
  }, [days, name, needsSurname, installHintSeen, firstLoadDone]);

  async function fetchExistingNames() {
    const res = await window.storage.list("avail:", true);
    const names = new Set();
    for (const k of (res && res.keys) || []) {
      const person = personFromKey(k);
      if (person) names.add(person);
    }
    return names;
  }

  // The name *is* the identity, so a rename has to carry existing entries
  // across or they'd be stranded under the old name, visible to everyone but
  // editable by no one. Keys are re-read from storage rather than taken from
  // dayData, so this stays correct even if the initial load hasn't landed yet.
  async function migrateEntries(from, to) {
    try {
      const res = await window.storage.list("avail:", true);
      const keys = ((res && res.keys) || []).filter(
        (k) => personFromKey(k) === from
      );
      for (const key of keys) {
        const got = await window.storage.get(key, true);
        if (!got || !got.value) continue;
        await window.storage.set(`avail:${isoFromKey(key)}:${to}`, got.value, true);
        await window.storage.delete(key, true);
      }
      if (keys.length) await loadAllData();
    } catch (e) {
      setError("Vnosov ni bilo mogoče prenesti na novo ime. Poskusi znova.");
    }
  }

  // `previous` is passed explicitly only from the mount effect, whose `name`
  // is still the first render's null.
  async function commitName(full, previous = name) {
    setName(full);
    setDuplicateName(null);
    setNeedsSurname(false);
    setEditingName(false);
    setError(null);
    try {
      await window.storage.set("my-name", full, false);
    } catch (e) {
      console.error("saveName storage error:", e);
      setError("Ime se ni shranilo za naslednjič (a lahko nadaljuješ zdaj).");
    }
    // A name typed here (an account with none yet, or a rename) goes back to
    // the account too, so the next device -- and the hub -- already know it
    // and the name screen never comes up again. Not awaited, and a failure
    // only costs that convenience: this device has the name either way.
    if (window.authSetName && full !== accountName(window.authUser)) {
      const { first, last } = splitName(full);
      window
        .authSetName(first, last)
        .then((user) => {
          if (user) window.authUser = user;
        })
        .catch((e) => console.info("Account name not updated:", e?.message || e));
    }
    if (previous && previous !== full) await migrateEntries(previous, full);
  }

  // From the menu: unfold the archive at the foot of the page and take the
  // reader to it, since the menu is opened from the top. The scroll waits a
  // frame so the section has been laid out with the archive inside it.
  function openArchiveFromMenu() {
    setMenuOpen(false);
    setShowArchive(true);
    requestAnimationFrame(() =>
      document.getElementById("arhiv")?.scrollIntoView({ behavior: "smooth", block: "start" })
    );
  }

  // What ctrl+F5 does on a desktop, for a phone that has no such key.
  //
  // The stale copy is never the service worker's doing -- sw.js has no
  // fetch handler and caches nothing on purpose -- it is the plain HTTP
  // cache. GitHub Pages serves these files with max-age=600, so for ten
  // minutes after a deploy a phone can keep answering from its own copy.
  //
  // `cache: "reload"` refetches past that cache and writes the answer back
  // into it, so the load right after this picks up the new files without
  // any cache-busting query strings to maintain. The three named below are
  // every file the app is made of.
  //
  // Nothing here touches localStorage. The name, the theme and the install
  // hint live there and are none of this button's business.
  async function refreshApp() {
    setRefreshingApp(true);
    try {
      if (window.caches) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if (navigator.serviceWorker) {
        const regs = await navigator.serviceWorker.getRegistrations();
        // Updated, not unregistered: unregistering would throw away the
        // push subscription along with it.
        await Promise.all(regs.map((r) => r.update().catch(() => {})));
      }
      await Promise.all(
        ["./index.html", "./skupni-koledar.jsx", "./styles.js"].map((url) =>
          fetch(url, { cache: "reload" }).catch(() => {})
        )
      );
    } catch (e) {
      // A step that fails leaves the reload no worse than an ordinary one,
      // which is still what someone pressing this wants.
    }
    window.location.reload();
  }

  async function dismissInstallHint() {
    setInstallHintSeen(true);
    try {
      await window.storage.set("install-hint", "seen", false);
    } catch (e) {
      // Worth one more showing next time rather than an error banner over a
      // calendar that is otherwise fine.
    }
  }
  function toggleEditingName() {
    if (editingName) {
      // Second click on the same icon closes the form, same as "Prekliči".
      setDuplicateName(null);
      setEditingName(false);
      return;
    }
    const parts = splitName(name);
    setFirstDraft(parts.first);
    setLastDraft(parts.last);
    setDuplicateName(null);
    setEditingName(true);
  }

  // "my-name" lives in local (per-device) storage, not the shared table, so
  // logging out only forgets identity on this browser -- the person's
  // existing entries and events stay in the shared calendar under their name
  // for when they (or someone else) log back in as them.
  async function logout() {
    setName(null);
    setEditingName(false);
    setDuplicateName(null);
    setNeedsSurname(false);
    setFirstDraft("");
    setLastDraft("");
    try {
      await window.storage.delete("my-name", false);
    } catch (e) {
      console.error("logout storage error:", e);
    }
    // Odjavi še račun (isti kot v Bitneverse); stran se nato osveži na
    // prijavni zaslon. Brez index.html (testi) te funkcije ni.
    if (window.authSignOut) await window.authSignOut();
  }

  async function submitName(first, last) {
    const full = normalizeName(first, last);
    if (!hasSurname(full)) return;
    setCheckingName(true);
    try {
      const existing = await fetchExistingNames();
      const clash = [...existing].find(
        (n) => n.toLowerCase() === full.toLowerCase() && n !== name
      );
      if (clash) {
        setDuplicateName(clash);
        return;
      }
    } catch (e) {
      // If the lookup fails, let them in rather than blocking on a check that
      // is only a safety net -- surnames already make clashes unlikely.
      console.info("Name check failed, continuing:", e?.message || e);
    } finally {
      setCheckingName(false);
    }
    await commitName(full);
  }

  function verifyPassword() {
    if (pinDraft === AUTH_CODE) {
      setAuthenticated(true);
      setAuthError(false);
    } else {
      setAuthError(true);
      setPinDraft("");
    }
  }

  async function persistEntry(iso, entry, personName = name) {
    if (!personName) return;
    const key = `avail:${iso}:${personName}`;
    const note = (entry.note || "").trim();
    const isBlank = entry.hours.every((h) => h === null) && note === "";
    setDayData((prev) => {
      const dayEntries = { ...(prev[iso] || {}) };
      if (isBlank) {
        delete dayEntries[personName];
      } else {
        dayEntries[personName] = { hours: entry.hours, note };
      }
      return { ...prev, [iso]: dayEntries };
    });
    try {
      if (isBlank) {
        await window.storage.delete(key, true);
      } else {
        await window.storage.set(key, encodeEntry({ hours: entry.hours, note }), true);
      }
    } catch (e) {
      setError("Spremembe ni bilo mogoče shraniti. Poskusi znova.");
      loadAllData();
    }
  }

  function openDayCard(iso) {
    const opening = openDay !== iso;
    setOpenDay(opening ? iso : null);
    setEditingDay(null);
    setEditingPerson(null);
    setSaved(false);
  }

  // Opening a day from the event strip. The scroll can't happen here: the
  // day has not expanded yet, so scrollIntoView would aim at where the
  // collapsed card used to be. Handing the iso to state lets the effect below
  // run it once React has laid the expanded day out.
  function openEventDay(iso) {
    // Past the seventh day there is no card to scroll to, so the day becomes
    // the picked one and gets its card under the list -- the effect that
    // scrolls runs after that render. A day among the seven opens in place.
    // The desktop grid shows one month, so it turns to the day's month.
    if (!baseDays.slice(0, DAYS_SHOWN).includes(iso)) setPickedDay(iso);
    setCalMonth(monthOf(iso));
    selectDay(iso);
    setScrollToDay(iso);
  }

  function selectDay(iso) {
    setOpenDay(iso);
    setEditingDay(null);
    setEditingPerson(null);
    setSaved(false);
  }

  // Admin can edit anyone's entry, so the person being edited (editingPerson)
  // is tracked separately from the logged-in name -- defaults to your own.
  function startEditing(iso, personName = name) {
    const existing = dayData[iso]?.[personName];
    setMyHours(existing ? [...existing.hours] : blankHours());
    setMyNote(existing?.note || "");
    setShowNoteInput(!!existing?.note);
    setEditingDay(iso);
    setEditingPerson(personName);
    setSaved(false);
  }

  function paintCell(idx, action) {
    setMyHours((prev) => {
      const copy = [...prev];
      copy[idx] = action === "clear" ? null : paintMode;
      return copy;
    });
  }

  function handlePointerDown(e, idx) {
    e.preventDefault();
    const current = myHours[idx];
    const action = current === paintMode ? "clear" : "set";
    dragActionRef.current = action;
    setDragging(true);
    paintCell(idx, action);
    try {
      gridRef.current?.setPointerCapture(e.pointerId);
    } catch (err) {
      // pointer capture not supported — drag-select just won't work, taps still will
    }
  }

  function handlePointerMove(e) {
    if (!dragging) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const hourAttr = el?.closest("[data-hour]")?.getAttribute("data-hour");
    if (hourAttr == null) return;
    paintCell(parseInt(hourAttr, 10), dragActionRef.current);
  }

  function handlePointerUp() {
    if (!dragging) return;
    setDragging(false);
  }

  async function saveMySchedule(iso) {
    await persistEntry(iso, { hours: myHours, note: myNote }, editingPerson || name);
    setEditingDay(null);
    setEditingPerson(null);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function clearDraft() {
    setMyHours(blankHours());
  }

  function fillWholeDay(status) {
    setMyHours(Array(24).fill(status));
  }

  async function deleteMySchedule(iso) {
    await persistEntry(iso, { hours: blankHours(), note: "" }, editingPerson || name);
    setMyHours(blankHours());
    setMyNote("");
    setShowNoteInput(false);
    setEditingDay(null);
    setEditingPerson(null);
    setSaved(false);
  }

  // id === null means "new event" -- the form starts blank instead of
  // loading an existing one. Checked with != null rather than truthiness:
  // events created before per-day ids existed have id === "" (a legacy
  // empty-suffix storage key), which is a valid id, not "no id".
  function startEditingEvent(iso, id = null) {
    const existing = id != null ? dayEvents[iso]?.find((e) => e.id === id) : null;
    setEventTitleDraft(existing?.title || "");
    setEventDescDraft(existing?.description || "");
    // Folded on every opening. Quick editing shows no description at all
    // (it lives under Napredno urejanje), and a new event starts with none.
    setShowEventDescInput(false);
    setEventPlaceDraft(existing?.place || "");
    setEventLinkDraft(existing?.link || "");
    setEventImageDraft(existing?.image || "");
    setEventChecklistDraft(!!existing?.checklist);
    setEventTransportDraft(!!existing?.transport);
    setEventDateDraft(iso);
    // Opened only when there is a past move to show; the date itself always
    // starts on the day the event currently sits on.
    setShowEventDateInput(!!existing?.moveNote);
    setEventMoveNoteDraft(existing?.moveNote || "");
    setEventMoveSilentDraft(!!existing?.moveSkipNotify);
    setEventMoveHideBannerDraft(!!existing?.moveHideBanner);
    // Always quick, whatever the event already carries. The form should open
    // the same way every time -- one that sometimes opens long and sometimes
    // short means reading it before you can use it.
    setEventFormMode("quick");
    setShowEventExtras(false);
    setCopiedEventId(null);
    const { start, end } = splitDuration(existing?.duration || "");
    setEventStartDraft(start);
    setEventEndDraft(end);
    setEditingEvent({ iso, id });
  }

  function cancelEditingEvent() {
    setEditingEvent(null);
    setEventTitleDraft("");
    setEventDescDraft("");
    setShowEventDescInput(false);
    setEventPlaceDraft("");
    setEventLinkDraft("");
    setEventImageDraft("");
    setEventChecklistDraft(false);
    setEventDateDraft("");
    setShowEventDateInput(false);
    setEventMoveNoteDraft("");
    setEventMoveSilentDraft(false);
    setEventMoveHideBannerDraft(false);
    setEventFormMode("quick");
    setShowEventExtras(false);
    setCopiedEventId(null);
    closeShareImage();
    setEventStartDraft("");
    setEventEndDraft("");
  }

  // "Deli dogodek": build a link straight to this event, hand it to the
  // native share sheet where there is one (so it can go to any app in one
  // step), and always drop it on the clipboard too so the link is in hand
  // whichever channel is picked -- or if the sheet is dismissed. The URL is
  // rebuilt from the current location every time rather than stored, so it
  // always points at wherever the app is served from. Only offered for a
  // saved event -- the hash needs an id, which exists only after a first save.
  async function copyEventLink(iso, id) {
    const url =
      window.location.origin +
      window.location.pathname +
      eventShareHash(iso, id);
    const title =
      (dayEvents[iso] || []).find((e) => e.id === id)?.title || "Dogodek";
    // Both started off the same tap, neither awaited before the other, so both
    // still run inside the tap's activation. navigator.share needs a secure
    // context (HTTPS or localhost); over a plain-http LAN address it is absent
    // and this is just a copy, as before.
    const copyPromise = copyText(url);
    if (navigator.share) {
      try {
        await navigator.share({ url, title });
      } catch (e) {
        // AbortError -- the sheet was dismissed. The link is on the clipboard
        // anyway, nothing more to do.
      }
    }
    const ok = await copyPromise;
    if (ok) {
      setCopiedEventId(id);
      setTimeout(
        () => setCopiedEventId((c) => (c === id ? null : c)),
        2000
      );
    } else if (!navigator.share) {
      setError("Povezave ni bilo mogoče kopirati. Povezava: " + url);
    }
  }

  // "Deli sliko": open the preview (which mounts the off-screen card), then
  // rasterise it. Kept apart from copyEventLink because a card snapshot is a
  // different job -- a picture for people who never open the app -- and it
  // needs a preview step, since what it produces is not obvious up front.
  function openShareImage(iso, id) {
    // Snapshot at the width the card actually has on this screen, measured off
    // the open edit form (same styles.eventCard box). Its own padding + border
    // are subtracted so the rasterised card lands at the same outer width the
    // person sees, not 28px wider. Falls back to a phone-ish column.
    let width = Math.min((window.innerWidth || 400) - 32, 400);
    const formEl = document.querySelector("[data-event-form]");
    if (formEl) {
      const cs = getComputedStyle(formEl);
      const chrome =
        parseFloat(cs.paddingLeft) +
        parseFloat(cs.paddingRight) +
        parseFloat(cs.borderLeftWidth) +
        parseFloat(cs.borderRightWidth);
      const inner = formEl.getBoundingClientRect().width - chrome;
      if (inner > 0) width = Math.round(inner);
    }
    setShareImage({ iso, id, status: "rendering", width });
  }
  function closeShareImage() {
    setShareImage((s) => {
      if (s && s.url) URL.revokeObjectURL(s.url);
      return null;
    });
  }
  // A hint shown inside the preview sheet itself -- the app-wide error banner
  // renders behind the modal, so a message put there just looks like the tap
  // did nothing.
  function setShareHint(text) {
    setShareImage((s) => (s ? { ...s, hint: text } : s));
  }
  async function shareImageNative() {
    const s = shareImage;
    if (!s || s.status !== "ready" || !s.file) return;
    // Web Share with files needs a secure context (HTTPS or localhost) and a
    // supporting browser -- not there on a plain-http LAN address or on most
    // desktops. Say so rather than silently doing nothing.
    if (
      !navigator.share ||
      (navigator.canShare && !navigator.canShare({ files: [s.file] }))
    ) {
      setShareHint(
        "Deljenje slike na tej napravi ni na voljo — uporabi Shrani."
      );
      return;
    }
    try {
      await navigator.share({ files: [s.file], title: s.title || "Dogodek" });
      closeShareImage();
    } catch (e) {
      // Backing out of the share sheet rejects with AbortError -- expected,
      // nothing to say. Anything else is a real miss.
      if (e && e.name !== "AbortError") {
        setShareHint("Deljenje ni uspelo. Poskusi Shrani.");
      }
    }
  }
  function saveShareImage() {
    const s = shareImage;
    if (!s || s.status !== "ready" || !s.blob) return;
    saveBlob(s.blob, s.file ? s.file.name : "dogodek.png");
  }

  // Rasterise the off-screen card once the preview has mounted it. modern-
  // screenshot is fetched only here (same on-demand pattern as fflate for zip
  // downloads) -- it renders via an SVG <foreignObject>, which is what keeps
  // the diagonal image wedge's clip-path/mask and the Rubik webfont intact.
  useEffect(() => {
    if (!shareImage || shareImage.status !== "rendering") return;
    let off = false;
    (async () => {
      try {
        const node = snapshotRef.current && snapshotRef.current.firstElementChild;
        if (!node) throw new Error("snapshot node not mounted");
        // The webfont has to be in before the raster, or the text falls back
        // to Arial in the PNG only.
        await document.fonts.ready;
        await new Promise((r) => requestAnimationFrame(() => r()));
        const { domToBlob } = await import(
          "https://esm.sh/modern-screenshot@4.7.0"
        );
        const blob = await domToBlob(node, {
          type: "image/png",
          scale: 2,
          backgroundColor:
            getComputedStyle(document.body).backgroundColor || "#FAF9F6",
        });
        if (off) return;
        const title =
          (dayEvents[shareImage.iso] || []).find((e) => e.id === shareImage.id)
            ?.title || "";
        const file = new File(
          [blob],
          eventImageFileName(shareImage.iso, title),
          { type: "image/png" }
        );
        const url = URL.createObjectURL(blob);
        setShareImage((s) => {
          // Closed or restarted while we were rasterising -- drop the blob url
          // rather than leak it.
          if (!s || s.status !== "rendering") {
            URL.revokeObjectURL(url);
            return s;
          }
          return { ...s, status: "ready", blob, url, file, title };
        });
      } catch (e) {
        console.error("Deli sliko: render failed", e);
        if (!off) {
          setShareImage((s) =>
            s && s.status === "rendering" ? { ...s, status: "error" } : s
          );
        }
      }
    })();
    return () => {
      off = true;
    };
  }, [shareImage?.status, shareImage?.iso, shareImage?.id]);

  // Every row an event owns is addressed by the day it sits on, so moving
  // the event means carrying its comments and its photos across with it.
  // Left behind, they would sit on a day with no event to show them --
  // invisible, and unreachable for good.
  //
  // Everything is written to the new day before anything is removed from the
  // old one. A move interrupted half way then leaves the event on both days,
  // which anyone can see and put right, rather than on neither.
  //
  // The photo files themselves do not move. Their paths were fixed when they
  // were uploaded and are just addresses in the bucket; what the archive
  // reads is the row, and the row is what travels.
  async function moveEventRows(fromIso, toIso, event) {
    const threads = ["plan", "recap"].map((kind) => ({
      kind,
      list: dayComments[commentGroup(fromIso, event.id, kind)] || [],
    }));
    const photos = dayPhotos[photoGroup(fromIso, event.id)] || [];
    const needs = dayNeeds[needGroup(fromIso, event.id)] || [];
    const cats = dayCats[needGroup(fromIso, event.id)] || [];
    const cars = dayCars[needGroup(fromIso, event.id)] || [];
    const seats = daySeats[needGroup(fromIso, event.id)] || [];

    await window.storage.set(eventKey(toIso, event.id), encodeEvent(event), true);
    for (const c of cars) {
      await window.storage.set(carKey(toIso, event.id, c.id), encodeCar(c), true);
    }
    for (const s of seats) {
      await window.storage.set(seatKey(toIso, event.id, s.person), encodeSeat(s), true);
    }
    for (const { kind, list } of threads) {
      for (const c of list) {
        await window.storage.set(
          commentKey(toIso, event.id, c.id, kind),
          encodeComment(c),
          true
        );
      }
    }
    for (const p of photos) {
      await window.storage.set(photoKey(toIso, event.id, p.id), encodePhoto(p), true);
    }
    for (const n of needs) {
      await window.storage.set(needKey(toIso, event.id, n.id), encodeNeed(n), true);
    }
    for (const c of cats) {
      await window.storage.set(
        categoryKey(toIso, event.id, c.id),
        encodeCategory(c),
        true
      );
    }

    await window.storage.delete(eventKey(fromIso, event.id), true);
    for (const { kind, list } of threads) {
      for (const c of list) {
        await window.storage.delete(commentKey(fromIso, event.id, c.id, kind), true);
      }
    }
    for (const p of photos) {
      await window.storage.delete(photoKey(fromIso, event.id, p.id), true);
    }
    for (const n of needs) {
      await window.storage.delete(needKey(fromIso, event.id, n.id), true);
    }
    for (const c of cats) {
      await window.storage.delete(categoryKey(fromIso, event.id, c.id), true);
    }
    for (const c of cars) {
      await window.storage.delete(carKey(fromIso, event.id, c.id), true);
    }
    for (const s of seats) {
      await window.storage.delete(seatKey(fromIso, event.id, s.person), true);
    }

    // The local copies follow, so the move shows without a reload.
    setDayComments((prev) => {
      const next = { ...prev };
      for (const { kind, list } of threads) {
        delete next[commentGroup(fromIso, event.id, kind)];
        if (list.length) next[commentGroup(toIso, event.id, kind)] = list;
      }
      return next;
    });
    setDayPhotos((prev) => {
      const next = { ...prev };
      delete next[photoGroup(fromIso, event.id)];
      if (photos.length) next[photoGroup(toIso, event.id)] = photos;
      return next;
    });
    setDayNeeds((prev) => {
      const next = { ...prev };
      delete next[needGroup(fromIso, event.id)];
      if (needs.length) next[needGroup(toIso, event.id)] = needs;
      return next;
    });
    setDayCats((prev) => {
      const next = { ...prev };
      delete next[needGroup(fromIso, event.id)];
      if (cats.length) next[needGroup(toIso, event.id)] = cats;
      return next;
    });
    setDayCars((prev) => {
      const next = { ...prev };
      delete next[needGroup(fromIso, event.id)];
      if (cars.length) next[needGroup(toIso, event.id)] = cars;
      return next;
    });
    setDaySeats((prev) => {
      const next = { ...prev };
      delete next[needGroup(fromIso, event.id)];
      if (seats.length) next[needGroup(toIso, event.id)] = seats;
      return next;
    });
  }

  async function saveEvent(iso, id) {
    const title = eventTitleDraft.trim();
    if (!title || !name) return;
    const existing = id != null ? dayEvents[iso]?.find((e) => e.id === id) : null;
    const eventId = id != null ? id : String(Date.now());
    const duration =
      eventStartDraft && eventEndDraft
        ? `${eventStartDraft}–${eventEndDraft}`
        : eventStartDraft || eventEndDraft || "";
    // A day picked under "Več možnosti" moves the event instead of editing it
    // where it stands. Only for one that already exists: a new event is
    // simply created on whichever day you started from.
    const movingTo =
      existing && eventDateDraft && eventDateDraft !== iso ? eventDateDraft : null;
    const event = {
      id: eventId,
      title,
      description: eventDescDraft.trim(),
      place: eventPlaceDraft.trim(),
      // No longer entered or shown anywhere, but carried across on an edit so
      // an older event's keyword is not wiped by someone fixing its time.
      keyword: existing?.keyword || "",
      // Normalised on the way in, so every reader downstream gets either a
      // usable http(s) address or nothing at all.
      link: safeEventLink(eventLinkDraft),
      image: eventImageDraft,
      checklist: eventChecklistDraft,
      transport: eventTransportDraft,
      duration,
      createdBy: existing?.createdBy || name,
      // Kept from the original on an edit: whoever fixes the time is not the
      // one who invited everybody.
      createdById: existing ? existing.createdById || "" : window.authUser?.id || "",
      attendees: existing?.attendees || [],
      // On a move: record why and between which days, stamped now, plus the
      // two "don't tell anyone" choices. Otherwise carry any earlier move's
      // fields across untouched -- only the latest move is kept, and editing
      // the event elsewhere is not a new move.
      moveNote: movingTo ? eventMoveNoteDraft.trim() : existing?.moveNote || "",
      movedFrom: movingTo ? iso : existing?.movedFrom || "",
      movedTo: movingTo ? movingTo : existing?.movedTo || "",
      movedAt: movingTo ? new Date().toISOString() : existing?.movedAt || "",
      moveSkipNotify: movingTo
        ? eventMoveSilentDraft
        : existing?.moveSkipNotify === true,
      moveHideBanner: movingTo
        ? eventMoveHideBannerDraft
        : existing?.moveHideBanner === true,
    };

    setDayEvents((prev) => {
      const list = prev[iso] || [];
      if (movingTo) {
        return {
          ...prev,
          [iso]: list.filter((e) => e.id !== eventId),
          [movingTo]: [...(prev[movingTo] || []), event],
        };
      }
      const next = existing
        ? list.map((e) => (e.id === eventId ? event : e))
        : [...list, event];
      return { ...prev, [iso]: next };
    });
    setEditingEvent(null);
    try {
      if (movingTo) await moveEventRows(iso, movingTo, event);
      else await window.storage.set(eventKey(iso, eventId), encodeEvent(event), true);
    } catch (e) {
      setError(
        movingTo
          ? "Dogodka ni bilo mogoče prestaviti. Poskusi znova."
          : "Dogodka ni bilo mogoče shraniti. Poskusi znova."
      );
      loadAllData();
    }
  }

  // Every row an event owns, addressed by the day it sits on. It is the same
  // list moveEventRows carries across, and that is not a coincidence: a row
  // that has to travel with an event is a row that has to die with it.
  function eventOwnedKeys(iso, eventId) {
    const keys = [];
    for (const kind of ["plan", "recap"]) {
      for (const c of dayComments[commentGroup(iso, eventId, kind)] || []) {
        keys.push(commentKey(iso, eventId, c.id, kind));
      }
    }
    for (const p of dayPhotos[photoGroup(iso, eventId)] || []) {
      keys.push(photoKey(iso, eventId, p.id));
    }
    for (const n of dayNeeds[needGroup(iso, eventId)] || []) {
      keys.push(needKey(iso, eventId, n.id));
    }
    for (const c of dayCats[needGroup(iso, eventId)] || []) {
      keys.push(categoryKey(iso, eventId, c.id));
    }
    for (const c of dayCars[needGroup(iso, eventId)] || []) {
      keys.push(carKey(iso, eventId, c.id));
    }
    for (const s of daySeats[needGroup(iso, eventId)] || []) {
      keys.push(seatKey(iso, eventId, s.person));
    }
    return keys;
  }

  async function deleteEvent(iso, id) {
    // Read before the updates below empty the maps it reads from.
    const owned = eventOwnedKeys(iso, id);
    setDayEvents((prev) => ({
      ...prev,
      [iso]: (prev[iso] || []).filter((e) => e.id !== id),
    }));
    setDayComments((prev) =>
      omitKey(omitKey(prev, commentGroup(iso, id, "plan")), commentGroup(iso, id, "recap"))
    );
    setDayPhotos((prev) => omitKey(prev, photoGroup(iso, id)));
    setDayNeeds((prev) => omitKey(prev, needGroup(iso, id)));
    setDayCats((prev) => omitKey(prev, needGroup(iso, id)));
    setDayCars((prev) => omitKey(prev, needGroup(iso, id)));
    setDaySeats((prev) => omitKey(prev, needGroup(iso, id)));
    setEditingEvent(null);
    try {
      await window.storage.delete(eventKey(iso, id), true);
    } catch (e) {
      setError("Dogodka ni bilo mogoče izbrisati. Poskusi znova.");
      loadAllData();
      return;
    }
    // The event row goes first, alone, because that is the part the press
    // actually meant: once it is gone the card is gone for everyone.
    //
    // What follows is housekeeping. Left behind, these rows render nowhere --
    // nothing looks them up without an event to hang them on -- but they sit
    // inside the day range the window query asks for, so every device would
    // go on fetching them on every load, for ever, for nothing.
    //
    // A failure here is a line in the console and nothing on screen. It
    // leaves exactly what every delete before this one left, and there is
    // nothing the person who pressed the button could do about it.
    for (const key of owned) {
      try {
        await window.storage.delete(key, true);
      } catch (e) {
        console.info("Ostanka dogodka ni bilo mogoče pospraviti:", key, e?.message || e);
      }
    }
  }

  // Both halves of the animation are driven from here rather than from the
  // click handler, because a chip can now also arrive or leave because
  // someone else acted -- and a join you made and a join you were told about
  // should look the same. The realtime handler calls these on the difference
  // between the event it held and the one that arrived.

  function beginChipEnter(iso, eventId, person) {
    const chipId = attendeeChipId(iso, eventId, person);
    setChipAnim((prev) => ({ ...prev, [chipId]: "in" }));
    // Cleared only once the pop has finished. Removing the flag mid-flight
    // would strip the animation and snap the chip to full size; removing it
    // after costs nothing, since the last frame and the resting style match.
    setTimeout(() => setChipAnim((prev) => omitKey(prev, chipId)), CHIP_ENTER_MS);
  }

  // Dropping a name from attendees unmounts its chip on the same tick,
  // leaving nothing on screen to shrink. So the name is also parked here for
  // the length of the exit and rendered alongside the real ones -- state can
  // then be applied immediately, which matters for a remote change: holding
  // an incoming payload back to wait out an animation risks applying it after
  // a newer one.
  function beginChipExit(iso, eventId, person) {
    const chipId = attendeeChipId(iso, eventId, person);
    const groupKey = eventChipGroup(iso, eventId);
    setChipAnim((prev) => ({ ...prev, [chipId]: "out" }));
    setGhostChips((prev) => ({
      ...prev,
      [groupKey]: [...(prev[groupKey] || []).filter((n) => n !== person), person],
    }));
    setTimeout(() => {
      setGhostChips((prev) => {
        const rest = (prev[groupKey] || []).filter((n) => n !== person);
        return rest.length
          ? { ...prev, [groupKey]: rest }
          : omitKey(prev, groupKey);
      });
      setChipAnim((prev) => omitKey(prev, chipId));
    }, CHIP_EXIT_MS);
  }

  async function postComment(iso, eventId, kind = "plan") {
    const group = commentGroup(iso, eventId, kind);
    const text = (commentDrafts[group] || "").trim();
    if (!text || !name) return;
    const comment = { id: String(Date.now()), author: name, text };
    setDayComments((prev) => ({
      ...prev,
      [group]: sortComments([...(prev[group] || []), comment]),
    }));
    setCommentDrafts((prev) => ({ ...prev, [group]: "" }));
    try {
      await window.storage.set(
        commentKey(iso, eventId, comment.id, kind),
        encodeComment(comment),
        true
      );
    } catch (e) {
      setError("Komentarja ni bilo mogoče objaviti. Poskusi znova.");
      loadAllData();
    }
  }

  // Anyone can put something on the list -- that is the point of it. The row
  // carries no author, so nothing here records who typed it. It does carry
  // the tab that was open when it was written, which is the only place a
  // person can have meant to put it.
  async function addNeed(iso, eventId, cat = "") {
    const group = needGroup(iso, eventId);
    const text = (needDrafts[group] || "").trim();
    if (!text || !name) return;
    const need = { id: String(Date.now()), text, by: "", cat };
    setDayNeeds((prev) => ({
      ...prev,
      [group]: sortNeeds([...(prev[group] || []), need]),
    }));
    setNeedDrafts((prev) => ({ ...prev, [group]: "" }));
    try {
      await window.storage.set(needKey(iso, eventId, need.id), encodeNeed(need), true);
    } catch (e) {
      setError("Stvari ni bilo mogoče dodati. Poskusi znova.");
      loadAllData();
    }
  }

  // Ticking claims the item under your own name; unticking hands it back to
  // the list. Anybody can untick, not only whoever ticked it: someone who
  // says at the door that they forgot it needs the line to go back to red,
  // and it is a shopping list, not a ledger.
  async function toggleNeed(iso, eventId, needId) {
    const group = needGroup(iso, eventId);
    const current = (dayNeeds[group] || []).find((n) => n.id === needId);
    if (!current || !name) return;
    const next = { ...current, by: current.by ? "" : name };
    setDayNeeds((prev) => ({
      ...prev,
      [group]: sortNeeds((prev[group] || []).map((n) => (n.id === needId ? next : n))),
    }));
    try {
      await window.storage.set(needKey(iso, eventId, needId), encodeNeed(next), true);
    } catch (e) {
      setError("Stvari ni bilo mogoče označiti. Poskusi znova.");
      loadAllData();
    }
  }

  // A tab, named at the moment it is made: an unnamed one would be a tab
  // nobody could tell from the next. It opens as soon as it exists, because
  // making one is how somebody says where the next few items are going.
  async function addCategory(iso, eventId) {
    const group = needGroup(iso, eventId);
    const catName = catNameDraft.trim();
    if (!catName || !name) return;
    const cat = { id: String(Date.now()), name: catName };
    setDayCats((prev) => ({
      ...prev,
      [group]: sortCategories([...(prev[group] || []), cat]),
    }));
    setActiveCats((prev) => ({ ...prev, [group]: cat.id }));
    setCatEditor(null);
    setCatNameDraft("");
    try {
      await window.storage.set(
        categoryKey(iso, eventId, cat.id),
        encodeCategory(cat),
        true
      );
    } catch (e) {
      setError("Kategorije ni bilo mogoče dodati. Poskusi znova.");
      loadAllData();
    }
  }

  async function renameCategory(iso, eventId, catId) {
    const group = needGroup(iso, eventId);
    const catName = catNameDraft.trim();
    const existing = (dayCats[group] || []).find((c) => c.id === catId);
    if (!catName || !existing || !name) return;
    const cat = { ...existing, name: catName };
    setDayCats((prev) => ({
      ...prev,
      [group]: (prev[group] || []).map((c) => (c.id === catId ? cat : c)),
    }));
    setCatEditor(null);
    setCatNameDraft("");
    try {
      await window.storage.set(categoryKey(iso, eventId, catId), encodeCategory(cat), true);
    } catch (e) {
      setError("Kategorije ni bilo mogoče preimenovati. Poskusi znova.");
      loadAllData();
    }
  }

  // Removing a tab must not take the things filed under it with it. Nobody
  // pressing this is saying "and throw away the six items inside" -- so they
  // come back out to the unfiled tab, where they are visible and can be
  // filed again or binned one at a time.
  async function deleteCategory(iso, eventId, catId) {
    const group = needGroup(iso, eventId);
    const orphans = (dayNeeds[group] || [])
      .filter((n) => n.cat === catId)
      .map((n) => ({ ...n, cat: "" }));
    setDayCats((prev) => ({
      ...prev,
      [group]: (prev[group] || []).filter((c) => c.id !== catId),
    }));
    setDayNeeds((prev) => ({
      ...prev,
      [group]: sortNeeds(
        (prev[group] || []).map((n) => (n.cat === catId ? { ...n, cat: "" } : n))
      ),
    }));
    setActiveCats((prev) => omitKey(prev, group));
    setCatEditor(null);
    setCatNameDraft("");
    try {
      // The items first. Interrupted the other way round, the tab would be
      // gone while its contents still pointed at it -- present in no tab at
      // all, which is the one outcome nobody could put right from the screen.
      for (const n of orphans) {
        await window.storage.set(needKey(iso, eventId, n.id), encodeNeed(n), true);
      }
      await window.storage.delete(categoryKey(iso, eventId, catId), true);
    } catch (e) {
      setError("Kategorije ni bilo mogoče izbrisati. Poskusi znova.");
      loadAllData();
    }
  }

  // Open to everyone, unlike a comment. A comment is something a person
  // said and only they may take it back; a line on this list is a note the
  // group left itself, and the one who spots that it is wrong is rarely the
  // one who typed it. Nothing is lost that cannot be typed again in a
  // second, which is also why there is no "are you sure" in the way.
  async function deleteNeed(iso, eventId, needId) {
    const group = needGroup(iso, eventId);
    setDayNeeds((prev) => ({
      ...prev,
      [group]: (prev[group] || []).filter((n) => n.id !== needId),
    }));
    try {
      await window.storage.delete(needKey(iso, eventId, needId), true);
    } catch (e) {
      setError("Stvari ni bilo mogoče izbrisati. Poskusi znova.");
      loadAllData();
    }
  }

  // "Prevoz". Anyone may add a car, take a seat, clear anybody's seat or
  // delete a car -- like the list above, the cars belong to the outing, and
  // whoever is sorting out the lifts on the day has to be able to fix it.
  async function addCar(iso, eventId) {
    const group = needGroup(iso, eventId);
    const draft = carDrafts[group] || {};
    const carName = (draft.name || "").trim();
    if (!carName || !name) return;
    const seats = Math.min(MAX_CAR_SEATS, Math.max(1, Math.round(Number(draft.seats) || 4)));
    const car = { id: String(Date.now()), name: carName, seats };
    setDayCars((prev) => ({ ...prev, [group]: sortCars([...(prev[group] || []), car]) }));
    setCarDrafts((prev) => ({ ...prev, [group]: { name: "", seats: draft.seats } }));
    try {
      await window.storage.set(carKey(iso, eventId, car.id), encodeCar(car), true);
    } catch (e) {
      setError("Avta ni bilo mogoče dodati. Poskusi znova.");
      loadAllData();
    }
  }

  // Sitting down in another car is the same write as the first one: the
  // row is keyed by you, so it moves you rather than adding a second seat.
  async function takeSeat(iso, eventId, carId) {
    if (!name) return;
    const group = needGroup(iso, eventId);
    const seat = { person: name, car: carId, at: Date.now() };
    setDaySeats((prev) => ({
      ...prev,
      [group]: [...(prev[group] || []).filter((s) => s.person !== name), seat],
    }));
    try {
      await window.storage.set(seatKey(iso, eventId, name), encodeSeat(seat), true);
    } catch (e) {
      setError("Sedeža ni bilo mogoče rezervirati. Poskusi znova.");
      loadAllData();
    }
  }

  // Only the name changes; the seat count is written back as it was. The
  // seats point at the car's id, so everyone sitting in it stays put.
  async function renameCar(iso, eventId, car) {
    const newName = carNameDraft.trim();
    if (!newName) return;
    setRenamingCar(null);
    if (newName === car.name) return;
    const group = needGroup(iso, eventId);
    const next = { id: car.id, name: newName, seats: car.seats };
    setDayCars((prev) => ({
      ...prev,
      [group]: (prev[group] || []).map((c) => (c.id === car.id ? next : c)),
    }));
    try {
      await window.storage.set(carKey(iso, eventId, car.id), encodeCar(next), true);
    } catch (e) {
      setError("Imena avta ni bilo mogoče spremeniti. Poskusi znova.");
      loadAllData();
    }
  }

  // Somebody without the app, seated by whoever typed their name. The same
  // row as anyone else's seat, keyed by that name, plus a flag so the panel
  // can say it was written in by hand. Refused if the name already sits in
  // one of the cars: keyed by name, it would silently move that person.
  async function addGuestSeat(iso, eventId, carId) {
    const guest = manualSeatDraft.trim();
    if (!guest || !name) return;
    const group = needGroup(iso, eventId);
    if ((daySeats[group] || []).some((s) => s.person === guest)) {
      setError(`${guest} že sedi v enem od avtov.`);
      return;
    }
    const seat = { person: guest, car: carId, at: Date.now(), guest: true };
    setDaySeats((prev) => ({ ...prev, [group]: [...(prev[group] || []), seat] }));
    setManualSeat(null);
    setManualSeatDraft("");
    try {
      await window.storage.set(seatKey(iso, eventId, guest), encodeSeat(seat), true);
    } catch (e) {
      setError("Osebe ni bilo mogoče dodati. Poskusi znova.");
      loadAllData();
    }
  }

  async function leaveSeat(iso, eventId, person) {
    const group = needGroup(iso, eventId);
    setDaySeats((prev) => ({
      ...prev,
      [group]: (prev[group] || []).filter((s) => s.person !== person),
    }));
    try {
      await window.storage.delete(seatKey(iso, eventId, person), true);
    } catch (e) {
      setError("Sedeža ni bilo mogoče sprostiti. Poskusi znova.");
      loadAllData();
    }
  }

  // The car's own row goes last, so a failure part-way leaves a car with
  // fewer people in it rather than people sitting in a car nobody can see.
  async function deleteCar(iso, eventId, carId) {
    const group = needGroup(iso, eventId);
    const riders = (daySeats[group] || []).filter((s) => s.car === carId);
    setDayCars((prev) => ({
      ...prev,
      [group]: (prev[group] || []).filter((c) => c.id !== carId),
    }));
    setDaySeats((prev) => ({
      ...prev,
      [group]: (prev[group] || []).filter((s) => s.car !== carId),
    }));
    try {
      for (const s of riders) {
        await window.storage.delete(seatKey(iso, eventId, s.person), true);
      }
      await window.storage.delete(carKey(iso, eventId, carId), true);
    } catch (e) {
      setError("Avta ni bilo mogoče izbrisati. Poskusi znova.");
      loadAllData();
    }
  }

  // What you wrote, and -- for the admin -- what anyone wrote. Same rule the
  // events already follow. It stays the one place a stray tap destroys
  // something nobody can get back, which is why the button only appears on
  // rows its presser is actually allowed to remove rather than reporting the
  // refusal afterwards.
  async function deleteComment(iso, eventId, commentId, kind = "plan") {
    const group = commentGroup(iso, eventId, kind);
    setDayComments((prev) => ({
      ...prev,
      [group]: (prev[group] || []).filter((c) => c.id !== commentId),
    }));
    try {
      await window.storage.delete(commentKey(iso, eventId, commentId, kind), true);
    } catch (e) {
      setError("Komentarja ni bilo mogoče izbrisati. Poskusi znova.");
      loadAllData();
    }
  }

  // Files are handled one at a time rather than in parallel: a phone picking
  // ten photos would otherwise decode ten full-size bitmaps at once, which is
  // where a browser tab runs out of memory and dies. Each one appears as it
  // lands, so the wait is visible rather than silent.
  // The event's own picture, uploaded rather than linked. It goes to the same
  // bucket as the archive's photos but under a folder of its own, because it
  // is not one of them: it belongs to the event, not to the day's album, and
  // it carries no kv_store row -- the event itself holds the path.
  //
  // Uploaded before the event is saved, which is why the path cannot use the
  // event id: a new event has none yet. A timestamp is enough to be unique.
  async function uploadEventImage(iso, fileList) {
    const file = Array.from(fileList || []).find((f) => f.type.startsWith("image/"));
    if (!file || !window.photos) return;
    setEventImageUploading(true);
    try {
      const { blob } = await downscaleImage(file);
      const path = `${iso}/naslovne/${Date.now()}.jpg`;
      await window.photos.upload(path, blob);
      setEventImageDraft(path);
    } catch (e) {
      console.error("event image upload failed:", e);
      setError("Slike ni bilo mogoče naložiti. Poskusi znova.");
    } finally {
      setEventImageUploading(false);
    }
  }

  // A month's picture, uploaded the way an event's is -- same bucket, a
  // folder of its own -- but written straight to its row rather than into a
  // draft, because a month has no form to save. Offered to the admin alone:
  // a month belongs to the club rather than to whoever happened to be out
  // that week, which is the same reasoning the archive's delete follows.
  async function uploadMonthCover(month, fileList) {
    const file = Array.from(fileList || []).find((f) => f.type.startsWith("image/"));
    if (!file || !window.photos) return;
    setMonthCoverUploading(month);
    try {
      const { blob } = await downscaleImage(file);
      const path = `meseci/${month}/${Date.now()}.jpg`;
      await window.photos.upload(path, blob);
      setMonthCovers((prev) => ({ ...prev, [month]: path }));
      await window.storage.set(monthCoverKey(month), encodeMonthCover(path), true);
    } catch (e) {
      console.error("month cover upload failed:", e);
      setArchiveError("Slike meseca ni bilo mogoče naložiti. Poskusi znova.");
    } finally {
      setMonthCoverUploading("");
    }
  }

  // A photo already in the archive becomes the month's picture by pointing
  // the month's row at the photo's own Storage path -- nothing is copied or
  // re-uploaded. Safe to share the file: removing a photo deletes only its
  // kv_store row, never the object in Storage, so the month keeps its picture.
  async function setMonthCoverFromPhoto(month, path) {
    const previous = monthCovers[month] || "";
    setMonthCovers((prev) => ({ ...prev, [month]: path }));
    try {
      await window.storage.set(monthCoverKey(month), encodeMonthCover(path), true);
    } catch (e) {
      console.error("month cover save failed:", e);
      setMonthCovers((prev) => ({ ...prev, [month]: previous }));
      setError("Slike meseca ni bilo mogoče shraniti. Poskusi znova.");
    }
  }

  async function uploadPhotos(iso, eventId, fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
    if (!files.length || !name || !window.photos) return;
    const group = photoGroup(iso, eventId);
    setPhotoUploads((prev) => ({ ...prev, [group]: (prev[group] || 0) + files.length }));

    for (let i = 0; i < files.length; i++) {
      try {
        const { blob, w, h } = await downscaleImage(files[i]);
        // Ids stay purely numeric so they sort as numbers; the offset keeps
        // several files picked in one go from colliding on the same
        // millisecond.
        const photoId = String(Date.now() + i);
        const path = `${iso}/${eventId || "brez-id"}/${photoId}.jpg`;
        await window.photos.upload(path, blob);
        const photo = { id: photoId, author: name, path, w, h };
        setDayPhotos((prev) => ({
          ...prev,
          [group]: sortPhotos([...(prev[group] || []), photo]),
        }));
        await window.storage.set(photoKey(iso, eventId, photoId), encodePhoto(photo), true);
      } catch (e) {
        console.error("photo upload failed:", e);
        setError("Slike ni bilo mogoče naložiti. Poskusi znova.");
      } finally {
        setPhotoUploads((prev) => ({
          ...prev,
          [group]: Math.max(0, (prev[group] || 1) - 1),
        }));
      }
    }
  }

  // Removes the row that puts the photo in the archive; the file itself stays
  // in the bucket. That is deliberate -- the bucket grants anon no delete,
  // because a public bucket anyone may delete from is one bad visitor away
  // from losing every photo, and unlike an availability entry there is no
  // second copy to retype it from. Clearing the orphaned files is a job for
  // the dashboard, not for whoever taps this.
  // A download attribute is ignored on a cross-origin href -- the browser
  // opens the picture instead of saving it -- and every photo here is served
  // from Supabase storage. Fetching the bytes and handing over a blob URL of
  // our own is what makes the button mean save. Storage answers with
  // Access-Control-Allow-Origin: *, so the fetch is allowed to read them.
  function saveBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    // Revoked late rather than straight after the click: Safari reads the
    // blob once the handler has returned, and pulling it out from under the
    // download cancels it.
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  async function downloadPhoto(photo, iso, n) {
    if (photoDownload || !window.photos) return;
    setPhotoDownload({ done: 0, total: 1 });
    try {
      const res = await fetch(window.photos.publicUrl(photo.path));
      if (!res.ok) throw new Error(String(res.status));
      saveBlob(await res.blob(), photoFileName(iso, photo.author, n));
    } catch (e) {
      setError("Slike ni bilo mogoče prenesti. Poskusi znova.");
    } finally {
      setPhotoDownload(null);
    }
  }

  async function downloadAlbum(photos, iso, author) {
    if (photoDownload || !window.photos || !photos.length) return;
    setPhotoDownload({ done: 0, total: photos.length });
    try {
      // Fetched only when someone actually asks for a zip. Nobody browsing
      // the archive should pay for a library they never use.
      const { zipSync } = await import("https://esm.sh/fflate@0.8.2");
      const files = {};
      // One at a time, not Promise.all: it keeps the peak to a single
      // response on top of what is already collected, and it is what lets
      // the button count upwards honestly.
      for (let i = 0; i < photos.length; i++) {
        const res = await fetch(window.photos.publicUrl(photos[i].path));
        if (!res.ok) throw new Error(String(res.status));
        files[photoFileName(iso, author, i + 1)] = new Uint8Array(
          await res.arrayBuffer()
        );
        setPhotoDownload({ done: i + 1, total: photos.length });
      }
      // Stored, not deflated: a JPEG is already compressed, and squeezing it
      // again spends seconds of a phone's CPU to save nothing.
      const zipped = zipSync(files, { level: 0 });
      saveBlob(
        new Blob([zipped], { type: "application/zip" }),
        `${iso}-${slugName(author)}.zip`
      );
    } catch (e) {
      setError("Slik ni bilo mogoče prenesti. Poskusi znova.");
    } finally {
      setPhotoDownload(null);
    }
  }

  async function deletePhoto(iso, eventId, photoId) {
    const group = photoGroup(iso, eventId);
    setDayPhotos((prev) => ({
      ...prev,
      [group]: (prev[group] || []).filter((p) => p.id !== photoId),
    }));
    setLightbox(null);
    try {
      await window.storage.delete(photoKey(iso, eventId, photoId), true);
    } catch (e) {
      setError("Slike ni bilo mogoče odstraniti. Poskusi znova.");
      loadAllData();
    }
  }

  // Which of the five states this browser is in, asked fresh rather than
  // remembered: someone can revoke the permission in browser settings without
  // the app ever hearing about it.
  const refreshPushState = useCallback(async () => {
    if (!pushSupported()) {
      // On iOS the pieces only appear once the app is installed, so an iPhone
      // in a Safari tab is not unsupported -- it is not installed yet, which
      // is a thing the person can actually fix.
      setPushState(isIos() && !isStandalone() ? "needs-install" : "unsupported");
      return;
    }
    if (Notification.permission === "denied") {
      setPushState("blocked");
      return;
    }
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      let sub = reg && (await reg.pushManager.getSubscription());
      if (sub && !pushKeyMatches(sub, VAPID_PUBLIC_KEY)) {
        sub = await renewStalePush(reg, sub);
      }
      setPushState(sub ? "on" : "off");
      if (sub) backfillPushUserId();
    } catch (e) {
      setPushState("off");
    }
  }, []);

  // A subscription made with the old VAPID key: swap it for one on the current
  // key and rewrite this device's row in place. Permission is already granted,
  // so the browser asks nothing -- the person just keeps getting notified.
  // Returns the new subscription, or null if it could not be renewed (the UI
  // then shows "off" and the button works as usual).
  async function renewStalePush(reg, oldSub) {
    try {
      await oldSub.unsubscribe();
      if (Notification.permission !== "granted") return null;
      const idRes = await window.storage.get("device-id", false);
      const id = idRes && idRes.value;
      const rowRes = id ? await window.storage.get(pushKey(id), true) : null;
      const row = rowRes && rowRes.value ? JSON.parse(rowRes.value) : null;
      const nameRes = await window.storage.get("my-name", false);
      const who = (row && row.name) || (nameRes && nameRes.value) || "";
      if (!id || !who) return null;
      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
      });
      await window.storage.set(
        pushKey(id),
        JSON.stringify({
          name: who,
          userId: window.authUser?.id || "",
          subscription: sub.toJSON(),
          createdAt: Date.now(),
        }),
        true
      );
      return sub;
    } catch (e) {
      console.warn("renewing an old-key push subscription failed:", e);
      return null;
    }
  }

  // Rows saved before the hub could send notifications carry only a name, and
  // the sender's "already told through the hub" check is only reliable by
  // account id. Re-save this device's row once with the id added, rather than
  // asking everyone to switch notifications off and on again. Silent on any
  // failure: the name match still covers this row in the meantime.
  async function backfillPushUserId() {
    const userId = window.authUser?.id;
    if (!userId) return;
    try {
      const idRes = await window.storage.get("device-id", false);
      if (!idRes || !idRes.value) return;
      const res = await window.storage.get(pushKey(idRes.value), true);
      if (!res || !res.value) return;
      const row = JSON.parse(res.value);
      if (row.userId === userId) return;
      await window.storage.set(
        pushKey(idRes.value),
        JSON.stringify({ ...row, userId }),
        true
      );
    } catch (e) {
      console.warn("push row backfill skipped:", e);
    }
  }

  useEffect(() => {
    refreshPushState();
  }, [refreshPushState]);

  // Escape closes the profile drawer, as it does any side panel. Up here with
  // the other hooks: the render further down returns early while loading.
  useEffect(() => {
    if (!showProfile) return undefined;
    const onKey = (e) => e.key === "Escape" && closeProfile();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // closeProfile only calls setters, which never change identity.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showProfile]);

  // One id per browser, in this device's own storage next to my-name -- the
  // subscription belongs to the device, not to whoever is signed in on it.
  async function deviceId() {
    const res = await window.storage.get("device-id", false);
    if (res && res.value) return res.value;
    const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
    await window.storage.set("device-id", id, false);
    return id;
  }

  async function enablePush() {
    if (!pushSupported() || !name) return;
    setPushBusy(true);
    setPushError(null);
    try {
      // Registration first: asking permission is pointless without a worker
      // to deliver to, and register() resolves before the worker is active,
      // so `ready` is what guarantees pushManager is usable.
      await navigator.serviceWorker.register("./sw.js");
      const reg = await navigator.serviceWorker.ready;

      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setPushState(permission === "denied" ? "blocked" : "off");
        return;
      }

      // A leftover subscription on the old key makes subscribe() throw
      // rather than replace it, so clear it first.
      const prior = await reg.pushManager.getSubscription();
      if (prior && !pushKeyMatches(prior, VAPID_PUBLIC_KEY)) await prior.unsubscribe();

      // userVisibleOnly is not optional -- browsers refuse a subscription
      // without it, and it is the promise that every push shows something.
      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
      });

      const id = await deviceId();
      try {
        // toJSON gives endpoint plus the p256dh/auth pair a sender needs; it
        // is stored whole so phase two needs no knowledge of this shape.
        await window.storage.set(
          pushKey(id),
          JSON.stringify({
            name,
            // Lets the sender skip this device for someone who also turned
            // notifications on in the Bitneverse hub, so they are not told twice.
            userId: window.authUser?.id || "",
            subscription: sub.toJSON(),
            createdAt: Date.now(),
          }),
          true
        );
      } catch (e) {
        // The browser subscription succeeded but nothing recorded it, which
        // leaves the worst of both states: getSubscription() would report
        // this device as subscribed while no sender could ever reach it. Undo
        // the half that did work, so "off" stays the truth.
        await sub.unsubscribe().catch(() => {});
        throw e;
      }
      setPushState("on");
    } catch (e) {
      console.error("push subscribe failed:", e);
      setPushError(e?.message || String(e));
      await refreshPushState();
    } finally {
      setPushBusy(false);
    }
  }

  async function disablePush() {
    setPushBusy(true);
    setPushError(null);
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      const sub = reg && (await reg.pushManager.getSubscription());
      if (sub) await sub.unsubscribe();
      const id = await deviceId();
      await window.storage.delete(pushKey(id), true);
      setPushState("off");
    } catch (e) {
      console.error("push unsubscribe failed:", e);
      setPushError(e?.message || String(e));
      await refreshPushState();
    } finally {
      setPushBusy(false);
    }
  }

  async function toggleAttendance(iso, id) {
    const existing = dayEvents[iso]?.find((e) => e.id === id);
    if (!existing || !name) return;
    const attending = existing.attendees.includes(name);

    if (attending) beginChipExit(iso, id, name);
    else beginChipEnter(iso, id, name);

    const nextEvent = {
      ...existing,
      attendees: attending
        ? existing.attendees.filter((n) => n !== name)
        : [...existing.attendees, name],
    };
    setDayEvents((prev) => ({
      ...prev,
      [iso]: (prev[iso] || []).map((e) => (e.id === id ? nextEvent : e)),
    }));
    try {
      await window.storage.set(eventKey(iso, id), encodeEvent(nextEvent), true);
    } catch (e) {
      setError("Ni bilo mogoče shraniti udeležbe. Poskusi znova.");
      loadAllData();
    }
  }

  // Points an event at one of its own photos for a cover. Shaped like
  // toggleAttendance rather than saveEvent: it changes one field on an event
  // nobody is editing, so it reads the event, writes it back and lets the
  // realtime feed carry it, instead of going through the draft form.
  async function setEventCover(iso, id, path) {
    const existing = dayEvents[iso]?.find((e) => e.id === id);
    if (!existing) return;
    const nextEvent = { ...existing, image: path };
    setDayEvents((prev) => ({
      ...prev,
      [iso]: (prev[iso] || []).map((e) => (e.id === id ? nextEvent : e)),
    }));
    try {
      await window.storage.set(eventKey(iso, id), encodeEvent(nextEvent), true);
    } catch (e) {
      setError("Naslovne slike ni bilo mogoče shraniti. Poskusi znova.");
      loadAllData();
    }
  }

  const appLoader = (
    <div style={styles.centerScreen}>
      <div style={styles.appLoader}>
        <div style={styles.appLoaderTrack}>
          <span className="appLoaderBar" />
        </div>
        <div style={styles.appLoaderName}>Garaža Klub Koledar</div>
      </div>
    </div>
  );

  const installScreen = (
    <div style={styles.centerScreen}>
      <div style={styles.installCard}>
        <div>
          <div style={styles.installEyebrow}>Garaža Klub Koledar</div>
          <h1 style={styles.installTitle}>Namesti na domači zaslon</h1>
        </div>
        <p style={styles.installLead}>{INSTALL_LEAD}</p>
        <InstallGuide os={installOs} onPick={setInstallOs} />
        <button style={styles.primaryButton} onClick={dismissInstallHint}>
          <Check size={16} /> Razumem
        </button>
      </div>
    </div>
  );
  if (loading) return appLoader;

  // Signed in: the install hint comes before the calendar, and before
  // waiting on the window query too -- there is nothing on it that needs
  // the data, so it may as well be read while that lands.
  if (name && !needsSurname) {
    if (installHintSeen === null) return appLoader;
    if (installHintSeen === false) return installScreen;
    // Without this the calendar paints itself empty -- a week of
    // "Še nihče ni vnesel" -- and then fills in, which reads as an app that
    // lost the data and found it again.
    if (!firstLoadDone) return appLoader;
  }

  if (!name || needsSurname) {
    const draftReady = firstDraft.trim() && lastDraft.trim();
    return (
      <div style={styles.centerScreen}>
        <div style={styles.introCard}>
          <div style={styles.introEyebrow}>Garaža Klub Koledar</div>
          <h1 style={styles.introTitle}>
            {needsSurname ? "Še priimek" : "Kdaj imaš čas?"}
          </h1>
          <p style={styles.introText}>
            {needsSurname
              ? "Dodaj še svoj priimek, da te ne zamenjamo z nekom z istim imenom."
              : "Vpiši ime in priimek, da lahko prijatelji vidijo, kdaj si prost za druženje."}
          </p>
          {error && <div style={styles.errorBannerIntro}>{error}</div>}

          {duplicateName ? (
            <>
              <div style={styles.errorBannerIntro}>
                «{duplicateName}» je že v koledarju.
              </div>
              <button
                style={styles.primaryButton}
                onClick={() => commitName(duplicateName)}
              >
                To sem jaz
                <ChevronRight size={18} />
              </button>
              <button
                style={styles.introSecondaryButton}
                onClick={() => setDuplicateName(null)}
              >
                Nekdo drug sem
              </button>
            </>
          ) : (
            <>
              <input
                autoFocus={!needsSurname}
                style={styles.input}
                placeholder="Ime"
                value={firstDraft}
                onChange={(e) => setFirstDraft(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && submitName(firstDraft, lastDraft)
                }
              />
              <input
                autoFocus={needsSurname}
                style={styles.input}
                placeholder="Priimek"
                value={lastDraft}
                onChange={(e) => setLastDraft(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && submitName(firstDraft, lastDraft)
                }
              />
              <button
                style={{
                  ...styles.primaryButton,
                  opacity: draftReady && !checkingName ? 1 : 0.5,
                }}
                disabled={!draftReady || checkingName}
                onClick={() => submitName(firstDraft, lastDraft)}
              >
                {checkingName ? "Preverjam …" : "Vstopi"}
                {!checkingName && <ChevronRight size={18} />}
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  // TEMP: auth gate disabled for testing -- uncomment this whole block to
  // restore the PIN prompt.
  /*
  if (!authenticated) {
    return (
      <div style={styles.centerScreen}>
        <div style={styles.introCard}>
          <div style={styles.introEyebrow}>Garaža Klub Koledar</div>
          <h1 style={styles.introTitle}>Avtentikacija</h1>
          <p style={styles.introText}>Če si pravi bitnčan vnesi geslo.</p>
          {authError && (
            <div style={styles.errorBannerIntro}>
              Napačno geslo. Poskusi znova.
            </div>
          )}
          <input
            autoFocus
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            style={styles.input}
            placeholder="Geslo"
            value={pinDraft}
            onChange={(e) =>
              setPinDraft(e.target.value.replace(/\D/g, "").slice(0, 6))
            }
            onKeyDown={(e) => e.key === "Enter" && verifyPassword()}
          />
          <button
            style={{
              ...styles.primaryButton,
              opacity: pinDraft.length === 6 ? 1 : 0.5,
            }}
            disabled={pinDraft.length !== 6}
            onClick={verifyPassword}
          >
            Potrdi
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    );
  }
  */

  const today = days[0];
  const isAdmin = name?.trim().toLowerCase() === ADMIN_NAME;

  // Soonest event leftmost, running further into the future to the right.
  // Narrowed to the visible window first. dayEvents now also holds whatever
  // the archive has loaded, and handing the whole map to eventsNearestFirst
  // put last month's outings in "Aktualni dogodki" the moment anyone opened
  // the archive.
  //
  // The base WINDOW_DAYS only, not everything `days` has grown to: paging
  // the desktop month view forward would otherwise fill the strip with events
  // from whichever month you happened to look at last.
  const upcomingEvents = {};
  for (const iso of baseDays) {
    if (dayEvents[iso]) upcomingEvents[iso] = dayEvents[iso];
  }
  // The strip: every event in the next WINDOW_DAYS, soonest leftmost.
  const stripEvents = eventsNearestFirst(upcomingEvents);
  // The same plus the looked-ahead day, for "Naslednji dogodek" -- set only
  // when the WINDOW_DAYS hold nothing further on. Kept off the strip, which
  // promises the next WINDOW_DAYS and nothing past them.
  const recentEvents =
    aheadIso && dayEvents[aheadIso]
      ? eventsNearestFirst({ ...upcomingEvents, [aheadIso]: dayEvents[aheadIso] })
      : stripEvents;

  // Everything the archive has loaded, gathered into the months it belongs
  // to, newest month first. archiveIsos is already sorted newest-first, so
  // walking it in order puts both the months and the days inside them in the
  // order the archive wants without a second sort; within a day the events
  // keep their creation order, which is the order they had on the day itself.
  const archiveMonths = [];
  for (const iso of archiveIsos) {
    const month = monthOf(iso);
    let group = archiveMonths[archiveMonths.length - 1];
    if (!group || group.month !== month) {
      group = { month, entries: [] };
      archiveMonths.push(group);
    }
    for (const event of dayEvents[iso] || []) {
      group.entries.push({ iso, event });
    }
  }
  // The same list flat, for the colour assignment and the empty state, which
  // both want events rather than months.
  const archiveEntries = archiveMonths.flatMap((group) => group.entries);

  // One color per event, assigned across the whole list and then looked up by
  // storage key, so an event's card in the strip and its card inside the day
  // are the same color rather than two independent guesses. Archived events
  // join the same assignment, or an event would change colour on its way into
  // the archive -- and the upcoming ones are listed first so their colours do
  // not shift as older ones load in behind them.
  const colorableEvents = [
    ...recentEvents,
    ...archiveEntries.map(({ iso, event }) => ({ ...event, _iso: iso })),
  ];
  const eventHues = {};
  assignEventColors(colorableEvents).forEach((hue, i) => {
    eventHues[eventKey(colorableEvents[i]._iso, colorableEvents[i].id)] = hue;
  });

  // Assigned across everyone in the whole visible window, not per day, so a
  // set of initials keeps the same color from row to row.
  const personColors = assignPersonColors([
    // Yourself, whether or not you appear anywhere in the window: your chip
    // is in the menu on every screen, and it would otherwise fall back to
    // green on a week you happened not to fill in -- a different colour from
    // the one the day rows give you the moment you do.
    ...(name ? [name] : []),
    ...Object.values(dayData).flatMap((dayEntries) => Object.keys(dayEntries)),
    // Anyone still playing their exit counts as present for as long as their
    // chip is on screen. They are already out of the data below, so without
    // this the chip loses its color and flashes to the fallback green for the
    // last frames of the animation that is removing it.
    ...Object.values(ghostChips).flat(),
    // Event attendees too: someone can say "Da" to an event without ever
    // filing their availability, and they still need a color to be drawn in.
    ...Object.values(dayEvents).flatMap((evs) => evs.flatMap((ev) => ev.attendees)),
    // And whoever wrote a comment: their initials are drawn beside it, and
    // someone can have commented without ever attending or filing a day.
    ...Object.values(dayComments).flatMap((list) => list.map((c) => c.author)),
  ]);

  // Tonight's pictures, gathered across every event today rather than from
  // one of them: a day with two outings is still one evening to anybody
  // scrolling past, and two strips under one heading would say otherwise.
  //
  // Guarded on window.photos the same way the archive's strip is -- a browser
  // still holding an older cached index.html has no photo shim, and this
  // should quietly not appear rather than take the page down.
  const todayPhotos =
    today && window.photos
      ? sortPhotos(
          (dayEvents[today] || []).flatMap((ev) =>
            (dayPhotos[photoGroup(today, ev.id)] || []).map((p) => ({
              ...p,
              eventId: ev.id,
            }))
          )
        )
      : [];

  // Off by default; the reader turns it on in Nastavitve. Even then one strip
  // moves at a time: with tonight's pictures on screen the events above them
  // hold still, because two runs drifting past each other at the top of the
  // page is a page that will not settle, and the pictures are the newer thing
  // -- what somebody opening the app tonight came back for. On a day nobody
  // photographed there is nothing to compete with.
  //
  // Only the drift stops. A drag is something a person asked for, and it
  // still works: with more than three events the rest are still reachable.
  const stripPerView = !isDesktop
    ? CARDS_IN_VIEW_PHONE
    : isWideDesktop
      ? CARDS_IN_VIEW
      : CARDS_IN_VIEW_NARROW_DESKTOP;
  const recentEventsRow = (
    // Keyed on the count across: the strip's position is measured in card
    // widths, and a window resized across the breakpoint would otherwise
    // carry an offset counted in the other layout's cards.
    <RecentEventsCarousel
      key={stripPerView}
      perView={stripPerView}
      large={isDesktop}
      events={stripEvents}
      eventHues={eventHues}
      onSelectDay={openEventDay}
      today={today}
      drift={stripDrift && todayPhotos.length === 0}
    />
  );

  // One button in the header now; the ref still wraps it because the dropdown
  // hangs off this box and it is what "outside" is measured against.
  const headerActions = (
    <div ref={menuRef} style={styles.headerActions}>
      <button
        style={styles.menuButton}
        onClick={() => setMenuOpen((open) => !open)}
        aria-label="Meni"
        aria-expanded={menuOpen}
      >
        <Menu size={18} />
      </button>
      {menuOpen && (
        <div style={styles.menuPanel}>
          {/* Who you are and the way to change it, in one row: the initials
              were the only thing in the header saying which account this is,
              so moving the control into the menu had to bring them along. */}
          <button
            style={styles.menuProfile}
            onClick={() => {
              setMenuOpen(false);
              setShowProfile(true);
            }}
            aria-label="Profil"
          >
            <span
              className={chipDecoration(name)}
              style={styles.avatarChip(personColors[name] || GREEN)}
            >
              {initials(name)}
            </span>
            <span style={styles.menuProfileName}>{name}</span>
            <ChevronRight size={14} style={styles.menuProfilePencil} />
          </button>
          <div style={styles.menuDivider} />
          <button style={styles.menuItem(false)} onClick={openArchiveFromMenu}>
            <Archive size={14} /> Arhiv
          </button>
          {/* A link out, not a view: still an anchor, and it still opens in
              its own tab, so nothing about where it goes has changed -- it
              just no longer announces it with an arrow. */}
          <a
            style={styles.menuLink}
            href={CHECKLIST_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            <ListChecks size={14} /> Checkliste
          </a>
          <a
            style={styles.menuLink}
            href={VIHARNIK_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            <CloudLightning size={14} /> Vreme hribi
          </a>
          <a
            style={styles.menuLink}
            href={KAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            <Mountain size={14} /> Kam
          </a>
          <button
            style={styles.menuItem(false)}
            onClick={() => {
              setMenuOpen(false);
              setShowProfile(true);
            }}
          >
            <Settings size={14} /> Nastavitve
          </button>
        </div>
      )}
    </div>
  );

  // The one bar every signed-in page wears. It was written out twice --
  // identically -- in the two layout branches, and a third page would have
  // made it three copies of the same greeting.
  const appHeader = (
    <header style={styles.header}>
      <div>
        <div style={styles.eyebrow}>Garaža Klub Koledar</div>
        <h1 style={styles.headerTitle}>
          Živjo <span style={styles.headerAccent}>{capitalize(name.split(" ")[0])}</span>,
          kdaj maš cajt?
        </h1>
      </div>
      {headerActions}
    </header>
  );

  // Below the day list on both layouts. Collapsed by default: it is the
  // least urgent thing on the page and would otherwise push the footer down
  // every time anything shipped. A function rather than a const: the archive
  // unfolds inside it, and archivePage is built further down -- evaluated up
  // here, this would read archivePage before it exists.
  const renderWhatsNewSection = () => (
    <div style={styles.whatsNewSection}>
      {/* At the end of the page, where you have run out of what is coming
          and the next thought is what has been. Full width, unlike the
          buttons under it: it is the one of them that opens onto a whole
          list, the last six months of evenings, unfolded right here. */}
      <button
        id="arhiv"
        style={styles.archiveToggle}
        onClick={() => setShowArchive((open) => !open)}
        aria-expanded={showArchive}
      >
        <Archive size={14} />
        Arhiv dogodkov
        <ChevronRight
          size={16}
          style={{
            marginLeft: "auto",
            transform: showArchive ? "rotate(90deg)" : "none",
            transition: "transform 150ms ease",
          }}
        />
      </button>
      {showArchive && archivePage}
      <button
        style={styles.whatsNewToggle}
        onClick={() => setShowWhatsNew((open) => !open)}
        aria-expanded={showWhatsNew}
      >
        <Sparkles size={13} />
        Kaj je novega
        <ChevronRight
          size={14}
          style={{
            marginLeft: "auto",
            transform: showWhatsNew ? "rotate(90deg)" : "none",
            transition: "transform 150ms ease",
          }}
        />
      </button>
      {showWhatsNew && (
        <div style={styles.whatsNewList}>
          {CHANGELOG.map((entry) => (
            <div key={entry.date} style={styles.whatsNewDay}>
              <div style={styles.whatsNewDate}>{archiveDateLabel(entry.date)}</div>
              {entry.items.map((item) => (
                <div key={item} style={styles.whatsNewItem}>
                  <span style={styles.whatsNewBullet} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* The same instructions the first-run screen gives. Once dismissed
          that screen never comes back, and this is where someone who meant
          to install it later can find them again. */}
      <button
        style={styles.whatsNewToggle}
        onClick={() => setShowInstall((open) => !open)}
        aria-expanded={showInstall}
      >
        <Smartphone size={13} />
        Namesti aplikacijo
        <ChevronRight
          size={14}
          style={{
            marginLeft: "auto",
            transform: showInstall ? "rotate(90deg)" : "none",
            transition: "transform 150ms ease",
          }}
        />
      </button>
      {showInstall && (
        <div style={styles.whatsNewDay}>
          <p style={styles.installLead}>{INSTALL_LEAD}</p>
          <InstallGuide os={installOs} onPick={setInstallOs} />
        </div>
      )}

      {/* One thread for the app itself, shared by everyone and tied to no
          day. Open, rather than a form that swallows what you write: seeing
          what someone else already said is half of why you would write. */}
      <button
        style={styles.whatsNewToggle}
        onClick={() => setShowFeedback((open) => !open)}
        aria-expanded={showFeedback}
      >
        <Megaphone size={13} />
        Hvale in graje
        <ChevronRight
          size={14}
          style={{
            marginLeft: "auto",
            transform: showFeedback ? "rotate(90deg)" : "none",
            transition: "transform 150ms ease",
          }}
        />
      </button>
      {showFeedback && (
        <div style={styles.whatsNewDay}>
          <p style={styles.installLead}>
            Kaj deluje, kaj te moti, kaj manjka. Piši.
          </p>
          {renderCommentPanel(
            FEEDBACK_ISO,
            "",
            "plan",
            "Še nihče ni nič napisal."
          )}
        </div>
      )}

      {/* Not a toggle like the three above it, so no chevron: it acts and
          the page comes back new. */}
      <button
        style={styles.whatsNewToggle}
        onClick={refreshApp}
        disabled={refreshingApp}
      >
        <RefreshCw size={13} />
        {refreshingApp ? "Osvežujem …" : "Osveži aplikacijo"}
      </button>
    </div>
  );
  const nameEditRow = editingName && (
    <div style={styles.editNameRow}>
      <div style={styles.editNameInputs}>
        <input
          autoFocus
          style={styles.inputName}
          placeholder="Ime"
          value={firstDraft}
          onChange={(e) => setFirstDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submitName(firstDraft, lastDraft)}
        />
        <input
          style={styles.inputName}
          placeholder="Priimek"
          value={lastDraft}
          onChange={(e) => setLastDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submitName(firstDraft, lastDraft)}
        />
      </div>
      <div style={styles.editNameActions}>
        <div style={styles.editNameActionsLeft}>
          <button
            style={styles.smallButton}
            disabled={!firstDraft.trim() || !lastDraft.trim() || checkingName}
            onClick={() => submitName(firstDraft, lastDraft)}
          >
            Shrani
          </button>
          <button
            style={styles.smallButtonGhost}
            onClick={() => {
              setDuplicateName(null);
              setEditingName(false);
            }}
          >
            Prekliči
          </button>
        </div>
        <button style={styles.smallButtonDanger} onClick={logout}>
          Odjava
        </button>
      </div>
    </div>
  );

  // Renaming into a name someone else already uses would silently take over
  // their entries, so the same confirm step as the intro screen applies here.
  const nameClashRow = duplicateName && !needsSurname && (
    <div style={styles.clashRow}>
      <span style={styles.clashText}>«{duplicateName}» je že v koledarju.</span>
      <button
        style={styles.smallButton}
        onClick={() => commitName(duplicateName)}
      >
        To sem jaz
      </button>
      <button
        style={styles.smallButtonGhost}
        onClick={() => setDuplicateName(null)}
      >
        Nekdo drug sem
      </button>
    </div>
  );

  // The whole set the open photo belongs to, so the lightbox can move within
  // it. Deleting the current one drops it out of the list, findIndex returns
  // -1 and the lightbox closes on its own.
  const lightboxPhotos =
    lightbox && window.photos
      ? (dayPhotos[photoGroup(lightbox.iso, lightbox.eventId)] || []).filter(
          // Scoped to the album that was opened, so swiping stays inside
          // one person's photos rather than wandering into everyone's.
          (p) => lightbox.author === undefined || (p.author || "") === lightbox.author
        )
      : [];
  const lightboxIndex = lightbox
    ? lightboxPhotos.findIndex((p) => p.id === lightbox.id)
    : -1;

  // The event the open album belongs to, so the lightbox can say whether
  // this picture is already the cover and whether this person may change it.
  const lightboxEvent = lightbox
    ? (dayEvents[lightbox.iso] || []).find((e) => e.id === lightbox.eventId)
    : null;

  const photoLightbox = lightboxIndex >= 0 && (
    <PhotoLightbox
      photos={lightboxPhotos}
      index={lightboxIndex}
      urlFor={(path) => window.photos.publicUrl(path)}
      onClose={() => setLightbox(null)}
      onSelect={(next) =>
        setLightbox({ ...lightbox, id: lightboxPhotos[next].id })
      }
      canDelete={lightboxPhotos[lightboxIndex].author === name}
      onDelete={() => deletePhoto(lightbox.iso, lightbox.eventId, lightbox.id)}
      canSetCover={
        !!lightboxEvent && (lightboxEvent.createdBy === name || isAdmin)
      }
      isCover={
        !!lightboxEvent &&
        lightboxEvent.image === lightboxPhotos[lightboxIndex].path
      }
      onSetCover={() =>
        setEventCover(
          lightbox.iso,
          lightbox.eventId,
          lightboxPhotos[lightboxIndex].path
        )
      }
      // Admin only, like uploading a month's picture: the month belongs to
      // the club rather than to whoever was out that week.
      canSetMonthCover={isAdmin}
      isMonthCover={
        monthCovers[monthOf(lightbox.iso)] === lightboxPhotos[lightboxIndex].path
      }
      onSetMonthCover={() =>
        setMonthCoverFromPhoto(monthOf(lightbox.iso), lightboxPhotos[lightboxIndex].path)
      }
      downloading={photoDownload}
      onDownload={() =>
        downloadPhoto(
          lightboxPhotos[lightboxIndex],
          lightbox.iso,
          lightboxIndex + 1
        )
      }
      onDownloadAll={() =>
        downloadAlbum(
          lightboxPhotos,
          lightbox.iso,
          lightboxPhotos[lightboxIndex].author
        )
      }
    />
  );

  const viewPersonModal = viewPerson && (
    <div style={styles.modalOverlay} onClick={() => setViewPerson(null)}>
      <div style={styles.modalCard} onClick={(e) => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <div>
            <div style={styles.modalEyebrow}>{viewPerson.dateText}</div>
            <div style={styles.modalTitle}>{viewPerson.name}</div>
            {viewPerson.note && (
              <div style={styles.modalNote}>{viewPerson.note}</div>
            )}
          </div>
          <button style={styles.modalClose} onClick={() => setViewPerson(null)}>
            Zapri
          </button>
        </div>

        <div style={styles.modalTable}>
          {groupSegments(viewPerson.hours).length === 0 ? (
            <div style={styles.emptyNote}>Ni vnesenih ur.</div>
          ) : (
            groupSegments(viewPerson.hours).map((seg, i) => (
              <div key={i} style={styles.modalRow}>
                <span style={styles.modalTime}>
                  {fmtHour(seg.from)}–{fmtHour(seg.to)}
                </span>
                <span
                  style={{
                    ...styles.modalBadge,
                    color: seg.status === "free" ? GREEN : RED,
                    background: seg.status === "free" ? GREEN_BG : RED_BG,
                  }}
                >
                  {seg.status === "free" ? "Prost" : "Zaseden"}
                </span>
              </div>
            ))
          )}
        </div>

        <div style={styles.modalStrip}>
          {HOURS.map((hr) => {
            const state = viewPerson.hours[hr];
            const bg =
              state === "free" ? GREEN : state === "busy" ? RED : NEUTRAL_BG;
            return (
              <span key={hr} style={{ ...styles.modalStripCell, background: bg }} />
            );
          })}
        </div>
        <div style={styles.modalStripLabels}>
          <span>0h</span>
          <span>12h</span>
          <span>23h</span>
        </div>
      </div>
    </div>
  );

  // One band instead of three loose pieces stacked down the page. The tint
  // and the rule across the top are what say the page has ended -- without
  // them a centred line of small grey text just looks like more content.
  const appFooter = (
    <footer style={styles.appFooter}>
      <div style={styles.appFooterLine}>
        <Users size={13} color="var(--text-faint)" />
        <span>Koledar si delijo vsi, ki odprejo to povezavo.</span>
      </div>
      <div style={styles.appFooterNote}>
        Aplikacija je še v razvoju — hvala za razumevanje.
      </div>
      <button style={styles.settingsButton} onClick={() => setShowProfile(true)}>
        <Settings size={14} /> Nastavitve
      </button>
    </footer>
  );

  // Stands between the add button and the file picker. The picker itself is
  // still the hidden input the strip renders; this only decides whether the
  // click reaches it, which is why the input's id travels in the state.
  //
  // Centred rather than the bottom sheet the other two dialogs use: those
  // are things you go into and read, this is one sentence you either accept
  // or dismiss, and it should land where the eye already is.
  const photoNoticeModal = photoNotice && (
    <div style={styles.centerOverlay} onClick={() => setPhotoNotice(null)}>
      <div style={styles.noticeCard} onClick={(e) => e.stopPropagation()}>
        <p style={styles.noticeText}>
          Dodaj samo lepe slike in ne pretiravaj z količino.
        </p>
        <div style={styles.photoNoticeActions}>
          <button
            style={styles.smallButtonGhost}
            onClick={() => setPhotoNotice(null)}
          >
            Prekliči
          </button>
          <button
            style={styles.smallButton}
            onClick={() => {
              // Read before the state clears, and clicked straight away: the
              // browser only opens a file picker from inside a real click,
              // so this cannot wait for a re-render.
              const input = document.getElementById(photoNotice.inputId);
              setPhotoNotice(null);
              if (input) input.click();
            }}
          >
            Izberi slike
          </button>
        </div>
      </div>
    </div>
  );

  // Theme and motion, shown inside folding rows of the profile drawer. They
  // used to be a sheet of their own ("Nastavitve"); now everything about you
  // and this device is in the one panel, each part closed until asked for.
  const themePanel = (
    <div style={styles.modeRow}>
      <button
        style={styles.themeOptionButton(theme === "light")}
        onClick={() => chooseTheme("light")}
      >
        <Sun size={16} /> Svetla
      </button>
      <button
        style={styles.themeOptionButton(theme === "dark")}
        onClick={() => chooseTheme("dark")}
      >
        <Moon size={16} /> Temna
      </button>
    </div>
  );
  const motionPanel = (
    <>
      <p style={styles.profileHint}>
        Ali se trakova sama premikata. Med karticami se da drsati s prstom
        tako ali tako.
      </p>
      <div style={styles.settingsSubLabel}>Aktualni dogodki</div>
      <div style={{ ...styles.modeRow, width: "100%" }}>
        <button
          style={styles.themeOptionButton(stripDrift)}
          onClick={() => chooseStripDrift(true)}
        >
          <ArrowLeft size={16} /> Drsi
        </button>
        <button
          style={styles.themeOptionButton(!stripDrift)}
          onClick={() => chooseStripDrift(false)}
        >
          <Pause size={16} /> Pri miru
        </button>
      </div>
      <div style={styles.settingsSubLabel}>Se vidimo danes / Naslednji dogodek</div>
      <div style={{ ...styles.modeRow, width: "100%" }}>
        <button
          style={styles.themeOptionButton(reminderRotate)}
          onClick={() => chooseReminderRotate(true)}
        >
          <ArrowLeft size={16} /> Menja
        </button>
        <button
          style={styles.themeOptionButton(!reminderRotate)}
          onClick={() => chooseReminderRotate(false)}
        >
          <Pause size={16} /> Pri miru
        </button>
      </div>
    </>
  );

  async function changePassword() {
    const problem = passwordProblem(pwDraft, pwDraft2);
    if (problem) {
      setPwMsg({ ok: false, text: problem });
      return;
    }
    if (!window.authSetPassword) return;
    setPwBusy(true);
    setPwMsg(null);
    try {
      await window.authSetPassword(pwDraft);
      setPwDraft("");
      setPwDraft2("");
      setPwOpen(false);
      setPwMsg({ ok: true, text: "Geslo je spremenjeno. Velja tudi v Bitneverse." });
    } catch (e) {
      // Supabase answers in English and sometimes says only "same password";
      // that one is common enough to deserve Slovenian.
      const raw = e?.message || String(e);
      setPwMsg({
        ok: false,
        text: /different from the old/i.test(raw)
          ? "Novo geslo mora biti drugačno od starega."
          : `Geslo ni spremenjeno: ${raw}`,
      });
    } finally {
      setPwBusy(false);
    }
  }

  function closeProfile() {
    setShowProfile(false);
    setEditingName(false);
    setDuplicateName(null);
    setPwOpen(false);
    setPwDraft("");
    setPwDraft2("");
    setPwMsg(null);
    setNotifOpen(false);
    setThemeOpen(false);
    setSettingsOpen(false);
    setMotionOpen(false);
  }

  // Everything about the account in one sheet, opened from the name in the
  // menu -- the way a phone app keeps "you" behind your own picture. It reads
  // window.authUser at render time, which submitName keeps current, so a
  // renamed account shows its new name here without reopening.
  const PUSH_STATUS = {
    on: "Vklopljena na tej napravi",
    off: "Izklopljena",
    blocked: "Blokirana v brskalniku",
    "needs-install": "Najprej dodaj na domači zaslon",
    unsupported: "Ta brskalnik jih ne podpira",
  };
  const authUser = window.authUser || null;
  const accountFullName = accountName(authUser);
  const profileModal = showProfile && name && (
    <div style={styles.profileOverlay} onClick={closeProfile}>
      <div
        style={styles.profileDrawer}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Profil"
      >
        <div style={styles.modalHeader}>
          <div style={styles.modalEyebrow}>Profil</div>
          <button style={styles.modalClose} onClick={closeProfile}>
            Zapri
          </button>
        </div>

        <div style={styles.profileHero}>
          <span
            className={chipDecoration(name)}
            style={styles.profileAvatar(personColors[name] || GREEN)}
          >
            {initials(name)}
          </span>
          <div style={styles.profileHeroText}>
            <div style={styles.profileName}>{name}</div>
            {authUser?.email && (
              <div style={styles.profileEmail}>
                <Mail size={13} /> {authUser.email}
              </div>
            )}
            {isAdmin && (
              <span style={styles.profileBadge}>
                <ShieldCheck size={12} /> Admin
              </span>
            )}
          </div>
        </div>

        {/* The calendar name is the device's my-name when there is one, and
            that wins over the account (see accountName). Saying so when they
            differ explains why the hub greets you by another name. */}
        {accountFullName && accountFullName !== name && (
          <p style={styles.profileNote}>
            V računu si zapisan kot «{accountFullName}», v koledarju pa kot
            «{name}».
          </p>
        )}

        <div style={styles.profileList}>
          <button
            style={styles.profileRow}
            onClick={toggleEditingName}
            aria-expanded={editingName}
          >
            <Pencil size={16} style={styles.profileRowIcon} />
            <span style={styles.profileRowLabel}>Uredi ime</span>
            <ChevronRight size={16} style={styles.profileRowChevron(editingName)} />
          </button>
          {/* Its own compact form rather than nameEditRow: that one is laid
              out for the page (side margins, a green frame) and carries its
              own Odjava, which here sits at the bottom already. Same drafts
              and the same submitName, so the clash check is shared. */}
          {editingName && (
            <div style={styles.profileInline}>
              <input
                autoFocus
                style={styles.profileInput}
                placeholder="Ime"
                value={firstDraft}
                onChange={(e) => setFirstDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitName(firstDraft, lastDraft)}
              />
              <input
                style={styles.profileInput}
                placeholder="Priimek"
                value={lastDraft}
                onChange={(e) => setLastDraft(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitName(firstDraft, lastDraft)}
              />
              <button
                style={styles.smallButton}
                disabled={!firstDraft.trim() || !lastDraft.trim() || checkingName}
                onClick={() => submitName(firstDraft, lastDraft)}
              >
                Shrani ime
              </button>
              {duplicateName && !needsSurname && (
                <div style={styles.profileClash}>
                  <span style={styles.clashText}>
                    «{duplicateName}» je že v koledarju.
                  </span>
                  <button
                    style={styles.smallButton}
                    onClick={() => commitName(duplicateName)}
                  >
                    To sem jaz
                  </button>
                  <button
                    style={styles.smallButtonGhost}
                    onClick={() => setDuplicateName(null)}
                  >
                    Nekdo drug sem
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            style={styles.profileRow}
            onClick={() => {
              setPwOpen((open) => !open);
              setPwMsg(null);
            }}
            aria-expanded={pwOpen}
          >
            <KeyRound size={16} style={styles.profileRowIcon} />
            <span style={styles.profileRowLabel}>Spremeni geslo</span>
            <ChevronRight size={16} style={styles.profileRowChevron(pwOpen)} />
          </button>
          {pwOpen && (
            <div style={styles.profileInline}>
              <input
                type="password"
                autoComplete="new-password"
                autoFocus
                style={styles.profileInput}
                placeholder="Novo geslo"
                value={pwDraft}
                onChange={(e) => setPwDraft(e.target.value)}
              />
              <input
                type="password"
                autoComplete="new-password"
                style={styles.profileInput}
                placeholder="Ponovi geslo"
                value={pwDraft2}
                onChange={(e) => setPwDraft2(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && changePassword()}
              />
              <button
                style={styles.smallButton}
                disabled={pwBusy || !pwDraft}
                onClick={changePassword}
              >
                {pwBusy ? "Shranjujem …" : "Shrani geslo"}
              </button>
            </div>
          )}
          {pwMsg && (
            <p style={pwMsg.ok ? styles.profileOk : styles.clashText}>{pwMsg.text}</p>
          )}

          {/* Folds open like the password row, with the device's current
              state on the right so it can be read without opening it. */}
          <button
            style={styles.profileRow}
            onClick={() => setNotifOpen((open) => !open)}
            aria-expanded={notifOpen}
          >
            <Bell size={16} style={styles.profileRowIcon} />
            <span style={styles.profileRowLabel}>Obvestila</span>
            <span style={styles.profileRowValue}>{PUSH_STATUS[pushState]}</span>
            <ChevronRight size={16} style={styles.profileRowChevron(notifOpen)} />
          </button>
          {notifOpen && (
            <div style={styles.profileInline}>
              {pushState === "on" ? (
                <>
                  <p style={styles.profileHint}>
                    Ta naprava je prijavljena na obvestila o novih dogodkih.
                  </p>
                  <button
                    style={styles.smallButtonGhost}
                    disabled={pushBusy}
                    onClick={disablePush}
                  >
                    {pushBusy ? "Odjavljam …" : "Odjavi to napravo"}
                  </button>
                </>
              ) : pushState === "needs-install" ? (
                <p style={styles.profileHint}>
                  Na iPhonu obvestila delujejo samo, če aplikacijo dodaš na domači
                  zaslon: Deli → Dodaj na domači zaslon. Potem to odpri od tam.
                </p>
              ) : pushState === "blocked" ? (
                <p style={styles.profileHint}>
                  Obvestila so zavrnjena v nastavitvah brskalnika. Vklopiti jih je
                  treba tam — aplikacija ne more vprašati znova.
                </p>
              ) : pushState === "unsupported" ? (
                <p style={styles.profileHint}>
                  Ta brskalnik ne podpira obvestil.
                </p>
              ) : (
                <>
                  <p style={styles.profileHint}>
                    Ko kdo ustvari nov dogodek, dobiš obvestilo na to napravo.
                    Brskalnik bo vprašal za dovoljenje.
                  </p>
                  <button
                    style={styles.smallButton}
                    disabled={pushBusy || !name}
                    onClick={enablePush}
                  >
                    {pushBusy ? "Prijavljam …" : "Vklopi obvestila"}
                  </button>
                </>
              )}
              {pushError && <p style={styles.clashText}>{pushError}</p>}
            </div>
          )}

          <button
            style={styles.profileRow}
            onClick={() => setThemeOpen((open) => !open)}
            aria-expanded={themeOpen}
          >
            {theme === "dark" ? (
              <Moon size={16} style={styles.profileRowIcon} />
            ) : (
              <Sun size={16} style={styles.profileRowIcon} />
            )}
            <span style={styles.profileRowLabel}>Tema</span>
            <span style={styles.profileRowValue}>
              {theme === "dark" ? "Temna" : "Svetla"}
            </span>
            <ChevronRight size={16} style={styles.profileRowChevron(themeOpen)} />
          </button>
          {themeOpen && <div style={styles.profileInline}>{themePanel}</div>}

          {/* "Prilagodi": a row that opens onto further rows rather than controls: the
              place for settings that are neither about you nor this device,
              starting with how the two strips move. */}
          <button
            style={styles.profileRow}
            onClick={() => setSettingsOpen((open) => !open)}
            aria-expanded={settingsOpen}
          >
            <Settings size={16} style={styles.profileRowIcon} />
            <span style={styles.profileRowLabel}>Prilagodi</span>
            <ChevronRight size={16} style={styles.profileRowChevron(settingsOpen)} />
          </button>
          {settingsOpen && (
            <div style={styles.profileSubList}>
              <button
                style={styles.profileSubRow}
                onClick={() => setMotionOpen((open) => !open)}
                aria-expanded={motionOpen}
              >
                <ArrowLeft size={15} style={styles.profileRowIcon} />
                <span style={styles.profileRowLabel}>Premiki</span>
                <ChevronRight size={15} style={styles.profileRowChevron(motionOpen)} />
              </button>
              {motionOpen && <div style={styles.profileSubInline}>{motionPanel}</div>}
            </div>
          )}

          {/* Same tab: the hub is where you came from, and on a phone a new
              tab from an installed app lands in the browser instead. */}
          <a style={styles.profileRow} href={HUB_URL}>
            <LayoutGrid size={16} style={styles.profileRowIcon} />
            <span style={styles.profileRowLabel}>Bitneverse</span>
            <span style={styles.profileRowValue}>Vse aplikacije</span>
            <ChevronRight size={16} style={styles.profileRowChevron(false)} />
          </a>
        </div>

        {(authUser?.created_at || authUser?.last_sign_in_at) && (
          <div style={styles.profileMeta}>
            {formatAccountDate(authUser.created_at) && (
              <span>Račun od {formatAccountDate(authUser.created_at)}</span>
            )}
            {formatAccountDate(authUser.last_sign_in_at) && (
              <span>Zadnja prijava {formatAccountDate(authUser.last_sign_in_at)}</span>
            )}
          </div>
        )}

        <button style={styles.profileLogout} onClick={logout}>
          <LogOut size={16} /> Odjava
        </button>
      </div>
    </div>
  );

  // The thread under an event, wherever that event is drawn. The archive
  // shows the same events the calendar does, so the comments had to stop
  // being markup buried inside the day view and become something both pages
  // can call.
  function renderPhotoStrip(iso, eventId) {
    // Guarded rather than assumed, the same way the realtime shim is: a
    // browser still holding an older cached index.html has no window.photos,
    // and the archive should quietly lack a photo row instead of failing to
    // render at all.
    if (!window.photos) return null;
    const key = photoGroup(iso, eventId);
    const photos = dayPhotos[key] || [];
    const albums = photoAlbums(photos);
    const pending = photoUploads[key] || 0;
    const inputId = `photo-input-${key}`;
    return (
      <div style={styles.photoBlock}>
        <div style={styles.photoRow}>
          {albums.map(({ author, photos: shots }) => {
            // The first, not the newest: the cover is what opens, and an album
            // that opened on its last photo could only be swiped backwards.
            const cover = shots[0];
            const more = shots.length - 1;
            const who = author || "Neznano";
            return (
              <button
                key={author || "__none__"}
                style={styles.photoAlbum}
                onClick={() => setLightbox({ iso, eventId, author, id: cover.id })}
                aria-label={`Slike od ${who} (${shots.length})`}
                title={`Slike od ${who}`}
              >
                <span style={styles.photoAlbumFrame}>
                  {/* loading="lazy" matters more here than anywhere else in
                      the app: the archive grows without bound, and every
                      cover is a download against a metered egress budget. */}
                  <img
                    src={window.photos.publicUrl(cover.path)}
                    alt=""
                    loading="lazy"
                    style={styles.photoAlbumImg}
                  />
                  <span style={styles.photoAlbumScrim} />
                  {more > 0 && <span style={styles.photoAlbumCount}>+{more}</span>}
                </span>
                <span style={styles.photoAlbumCaption}>
                  <span
                    className={chipDecoration(author)}
                    style={styles.avatarChip(personColors[author] || GREEN)}
                  >
                    {initials(who)}
                  </span>
                  <span style={styles.photoAlbumName}>
                    Slike od {who.split(" ")[0]}
                  </span>
                </span>
              </button>
            );
          })}
          {Array.from({ length: pending }, (_, i) => (
            <div key={`pending-${i}`} style={styles.photoPending}>
              <div style={styles.loadingDot} />
            </div>
          ))}
          {/* A button rather than a label for the input: the notice has to
              come first, and a label would open the picker on its own. The
              input stays alongside, hidden, for the notice to reach. */}
          <button
            type="button"
            style={styles.photoAdd}
            onClick={() => setPhotoNotice({ inputId })}
            title="Dodaj slike"
          >
            <Plus size={18} />
            <span style={styles.photoAddText}>Dodaj</span>
          </button>
          <input
            id={inputId}
            type="file"
            accept="image/*"
            multiple
            style={{ display: "none" }}
            onChange={(e) => {
              uploadPhotos(iso, eventId, e.target.files);
              // Cleared so picking the same file twice in a row still
              // fires a change event the second time.
              e.target.value = "";
            }}
          />
        </div>
      </div>
    );
  }

  // The list and the box you write in, without the toggle above them. Split
  // out because the feedback section is already behind a button of its own
  // and a second one inside it would be a door behind a door.
  function renderCommentPanel(iso, eventId, kind = "plan", emptyText) {
    const key = commentGroup(iso, eventId, kind);
    const comments = dayComments[key] || [];
    const draft = commentDrafts[key] || "";
    return (
      <div style={styles.commentsPanel}>
        {comments.length === 0 ? (
          <div style={styles.commentsEmpty}>
            {emptyText || "Še ni komentarjev."}
          </div>
        ) : (
          <div style={styles.commentsList}>
            {comments.map((c) => (
              <div key={c.id} style={styles.commentRow}>
                <PersonChip
                  name={c.author}
                  color={personColors[c.author] || GREEN}
                  self={c.author === name}
                />
                <div style={styles.commentBody}>
                  <div style={styles.commentAuthorRow}>
                    <span style={styles.commentAuthor}>{c.author}</span>
                    <span style={styles.commentStamp}>{commentStamp(c.id)}</span>
                  </div>
                  <div style={styles.commentText}>{c.text}</div>
                </div>
                {/* Yours, or anyone's if you are the admin -- the same
                    reach they already have over anyone's event and anyone's
                    availability entry. The label says whose it is: deleting
                    somebody else's words is a different act from taking back
                    your own, and the button should not pretend otherwise. */}
                {(c.author === name || isAdmin) && (
                  <button
                    style={styles.commentDelete}
                    onClick={() => deleteComment(iso, eventId, c.id, kind)}
                    aria-label={
                      c.author === name
                        ? "Izbriši komentar"
                        : `Izbriši komentar (${c.author})`
                    }
                    title={
                      c.author === name
                        ? "Izbriši komentar"
                        : `Izbriši komentar, ki ga je napisal ${c.author}`
                    }
                  >
                    <Trash2 size={12} />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
        <div style={styles.commentForm}>
          <input
            style={styles.commentInput}
            placeholder="Napiši komentar"
            value={draft}
            onChange={(e) =>
              setCommentDrafts((prev) => ({ ...prev, [key]: e.target.value }))
            }
            onKeyDown={(e) => e.key === "Enter" && postComment(iso, eventId, kind)}
          />
          <button
            style={{
              ...styles.commentSubmit,
              opacity: draft.trim() ? 1 : 0.5,
            }}
            disabled={!draft.trim()}
            onClick={() => postComment(iso, eventId, kind)}
          >
            Objavi
          </button>
        </div>
      </div>
    );
  }

  // `trailing` rides in the toggle's own row rather than beside the block,
  // which would centre it against the panel once the thread is open.
  // `below` hangs under both, and is how the "Kva rabmo" list gets the card's
  // whole width while its button stays up in the row beside Komentiraj.
  function renderCommentThread(
    iso,
    eventId,
    kind = "plan",
    trailing = null,
    below = null
  ) {
    const key = commentGroup(iso, eventId, kind);
    const comments = dayComments[key] || [];
    const open = openComments === key;
    return (
      <div style={styles.commentsBlock}>
        <div style={styles.commentsHeaderRow}>
          <button
            style={styles.commentsToggle}
            onClick={() => setOpenComments(open ? null : key)}
            aria-expanded={open}
            // The word is gone from the face of the button, so it has to be
            // said here instead: a speech reader would otherwise reach a
            // control announced as nothing but a number in brackets.
            aria-label={`Komentarji (${comments.length})`}
            title="Komentarji"
          >
            <MessageSquare size={12} />
            {`(${comments.length})`}
            <ChevronRight
              size={14}
              style={{
                transform: open ? "rotate(90deg)" : "none",
                transition: "transform 150ms ease",
              }}
            />
          </button>
          {trailing}
        </div>
        {open && renderCommentPanel(iso, eventId, kind)}
        {below}
      </div>
    );
  }

  // What this particular evening needs somebody to carry. Anyone may add and
  // anyone may tick, which is why nothing here is gated on who you are: the
  // list belongs to the outing, not to the person who started it.
  function renderNeedsPanel(iso, eventId) {
    const group = needGroup(iso, eventId);
    const needs = dayNeeds[group] || [];
    const cats = dayCats[group] || [];
    const draft = needDrafts[group] || "";
    const tabs = needTabs(needs, cats);
    const active = activeTabId(activeCats[group], tabs);
    // What this tab holds. The unfiled tab takes everything with no tab of
    // its own, including rows written before any of this existed.
    const shown = needs.filter((n) => (n.cat || "") === active);
    const editing = catEditor && catEditor.group === group ? catEditor : null;

    function openEditor(catId) {
      setCatEditor({ group, catId });
      setCatNameDraft(catId ? cats.find((c) => c.id === catId)?.name || "" : "");
    }

    function closeEditor() {
      setCatEditor(null);
      setCatNameDraft("");
    }

    function commitEditor() {
      if (!catNameDraft.trim()) return;
      if (editing.catId) renameCategory(iso, eventId, editing.catId);
      else addCategory(iso, eventId);
    }

    return (
      <div style={styles.commentsPanel}>
        {/* The tabs, and the button that starts one. Naming takes the whole
            strip rather than turning one tab into a field: the strip
            scrolls, and a field that had to be scrolled back to would be a
            field somebody typed into blind. */}
        {editing ? (
          <div style={styles.commentForm}>
            <input
              autoFocus
              style={styles.commentInput}
              placeholder="Ime kategorije"
              value={catNameDraft}
              onChange={(e) => setCatNameDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") commitEditor();
                if (e.key === "Escape") closeEditor();
              }}
            />
            {/* Only on a tab that exists. There is nothing to delete while
                the name is still being typed for the first time, and
                "Prekliči" is what that state needs instead. */}
            {editing.catId && (
              <button
                style={styles.commentDelete}
                onClick={() => deleteCategory(iso, eventId, editing.catId)}
                aria-label="Izbriši kategorijo"
                title="Izbriši kategorijo; stvari gredo nazaj v Splošno"
              >
                <Trash2 size={13} />
              </button>
            )}
            <button
              style={{ ...styles.needAddButton, opacity: catNameDraft.trim() ? 1 : 0.5 }}
              disabled={!catNameDraft.trim()}
              onClick={commitEditor}
              aria-label="Shrani kategorijo"
              title="Shrani kategorijo"
            >
              <Check size={16} />
            </button>
            <button
              style={styles.commentDelete}
              onClick={closeEditor}
              aria-label="Prekliči"
              title="Prekliči"
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <div style={styles.needTabsRow}>
            {/* "Splošno" stands there from the start, open, even while it is
                the only one. It is the tab the list below is already in, and
                showing it is what makes the button beside it read as adding
                another -- rather than as the first tab appearing out of
                nowhere and the list seeming to move into it. */}
            <div style={styles.needTabsStrip}>
              {tabs.map((tab) => {
                const on = tab.id === active;
                return (
                  <button
                    key={tab.id || "__loose__"}
                    style={styles.needTab(on)}
                    // A second press on the tab you are already on opens its
                    // name, which is also the only door to deleting it. The
                    // unfiled tab has no row behind it and so no name to
                    // change.
                    onClick={() =>
                      on && tab.id
                        ? openEditor(tab.id)
                        : setActiveCats((prev) => ({ ...prev, [group]: tab.id }))
                    }
                    aria-pressed={on}
                  >
                    {tab.name}
                    {on && tab.id && <Pencil size={11} style={{ opacity: 0.75 }} />}
                  </button>
                );
              })}
            </div>
            <button
              style={styles.needTabAdd(tabs.length <= 1)}
              onClick={() => openEditor(null)}
              aria-label="Dodaj kategorijo"
              title="Dodaj kategorijo"
            >
              <Plus size={14} />
              {tabs.length <= 1 && "Dodaj kategorijo"}
            </button>
          </div>
        )}
        {/* The box for the next thing sits above the list rather than below
            it, the other way round from the comment thread. A thread is read
            downwards and answered at the end; this is a list being filled,
            and the ticked half at the bottom would push the box out of
            reach as it grew. */}
        <div style={styles.commentForm}>
          <input
            style={styles.commentInput}
            placeholder="Kaj rabmo?"
            value={draft}
            onChange={(e) =>
              setNeedDrafts((prev) => ({ ...prev, [group]: e.target.value }))
            }
            onKeyDown={(e) => e.key === "Enter" && addNeed(iso, eventId, active)}
          />
          <button
            style={{
              ...styles.needAddButton,
              opacity: draft.trim() ? 1 : 0.5,
            }}
            disabled={!draft.trim()}
            onClick={() => addNeed(iso, eventId, active)}
            aria-label="Dodaj na seznam"
            title="Dodaj na seznam"
          >
            <Plus size={16} />
          </button>
        </div>
        {shown.length === 0 ? (
          <div style={styles.commentsEmpty}>Seznam je še prazen.</div>
        ) : (
          <div style={styles.needsList}>
            {shown.map((need) => (
              <div key={need.id} style={styles.needRow}>
                {/* A real label around a real checkbox, so the text and the
                    slack beside it tick the line too -- the same trick the
                    event form's rows use. It stops short of the bin, which
                    is its own button and must not also mean "tick". */}
                <label style={styles.needLabel}>
                  <input
                    type="checkbox"
                    className="appCheck"
                    checked={!!need.by}
                    onChange={() => toggleNeed(iso, eventId, need.id)}
                  />
                  <span style={styles.needText(!!need.by)}>{need.text}</span>
                </label>
                {need.by && (
                  <span style={styles.needBy}>
                    <span style={styles.needByLabel}>Prinese:</span>
                    <PersonChip
                      name={need.by}
                      color={personColors[need.by] || GREEN}
                      self={need.by === name}
                    />
                  </span>
                )}
                <button
                  style={styles.commentDelete}
                  onClick={() => deleteNeed(iso, eventId, need.id)}
                  aria-label={`Izbriši ${need.text}`}
                  title="Izbriši s seznama"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // "Rezerviraj sedež": the cars going and who sits in which. A seat is a row
  // of its own on screen -- a free one is the button that takes it -- so the
  // panel reads as the car itself rather than as a count to work out.
  function renderCarsPanel(iso, eventId) {
    const group = needGroup(iso, eventId);
    const cars = carsWithSeats(dayCars[group] || [], daySeats[group] || []);
    const draft = carDrafts[group] || {};
    const draftName = draft.name || "";
    const draftSeats = draft.seats ?? 4;
    const mine = cars.find((c) => c.riders.includes(name));
    const setDraft = (patch) =>
      setCarDrafts((prev) => ({ ...prev, [group]: { ...(prev[group] || {}), ...patch } }));

    return (
      <div style={styles.commentsPanel}>
        {/* Above the cars for the same reason the list's box is above the
            list: it stays in reach however many cars pile up under it. */}
        <div style={styles.commentForm}>
          <input
            style={styles.commentInput}
            placeholder="Ime avta"
            value={draftName}
            onChange={(e) => setDraft({ name: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && addCar(iso, eventId)}
          />
          <input
            style={styles.carSeatsInput}
            type="number"
            inputMode="numeric"
            min={1}
            max={MAX_CAR_SEATS}
            value={draftSeats}
            onChange={(e) => setDraft({ seats: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && addCar(iso, eventId)}
            aria-label="Število sedežev"
            title="Število sedežev"
          />
          <button
            style={{ ...styles.needAddButton, opacity: draftName.trim() ? 1 : 0.5 }}
            disabled={!draftName.trim()}
            onClick={() => addCar(iso, eventId)}
            aria-label="Dodaj avto"
            title="Dodaj avto"
          >
            <Plus size={16} />
          </button>
        </div>
        {cars.length === 0 ? (
          <div style={styles.commentsEmpty}>Še noben avto. Dodaj svojega zgoraj.</div>
        ) : (
          <div style={styles.carsList}>
            {cars.map((car) => {
              const taken = car.riders.length;
              const full = taken >= car.seats;
              // Over-full only after two people raced for the last seat;
              // everyone still gets a row, so nobody vanishes from the car.
              const slots = Math.max(car.seats, taken);
              const inThisCar = mine && mine.id === car.id;
              return (
                <div key={car.id} style={styles.carBlock}>
                  {renamingCar &&
                  renamingCar.group === group &&
                  renamingCar.carId === car.id ? (
                    <div style={styles.carHeader}>
                      <Car size={14} />
                      <input
                        autoFocus
                        style={styles.commentInput}
                        placeholder="Ime avta"
                        value={carNameDraft}
                        onChange={(e) => setCarNameDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") renameCar(iso, eventId, car);
                          if (e.key === "Escape") setRenamingCar(null);
                        }}
                      />
                      <button
                        style={{
                          ...styles.needAddButton,
                          width: 30,
                          height: 30,
                          opacity: carNameDraft.trim() ? 1 : 0.5,
                        }}
                        disabled={!carNameDraft.trim()}
                        onClick={() => renameCar(iso, eventId, car)}
                        aria-label="Shrani ime avta"
                        title="Shrani ime avta"
                      >
                        <Check size={15} />
                      </button>
                      <button
                        style={styles.commentDelete}
                        onClick={() => setRenamingCar(null)}
                        aria-label="Prekliči"
                        title="Prekliči"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                  <div style={styles.carHeader}>
                    <Car size={14} />
                    <span style={styles.carName}>{car.name}</span>
                    <span style={styles.carCount(full)}>
                      {taken}/{car.seats}
                    </span>
                    <button
                      style={styles.commentDelete}
                      onClick={() => {
                        setRenamingCar({ group, carId: car.id });
                        setCarNameDraft(car.name);
                      }}
                      aria-label={`Preimenuj avto ${car.name}`}
                      title="Uredi ime avta"
                    >
                      <Pencil size={12} />
                    </button>
                    <button
                      style={styles.commentDelete}
                      onClick={() => deleteCar(iso, eventId, car.id)}
                      aria-label={`Izbriši avto ${car.name}`}
                      title="Izbriši avto"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                  )}
                  {Array.from({ length: slots }, (_, i) => {
                    const rider = car.riders[i];
                    if (rider) {
                      const guest = car.guests.includes(rider);
                      const self = rider === name && !guest;
                      return (
                        <div key={`r-${rider}`} style={styles.seatRow}>
                          <PersonChip
                            name={rider}
                            color={guest ? "var(--text-faint)" : personColors[rider] || GREEN}
                            self={self}
                          />
                          {/* The chip alone is initials; in a car you need
                              to know exactly who you are riding with. */}
                          <span style={styles.seatName}>
                            {rider}
                            {guest && <span style={styles.seatGuestTag}> · ročno</span>}
                          </span>
                          <button
                            style={self ? styles.seatLeave : styles.commentDelete}
                            onClick={() => leaveSeat(iso, eventId, rider)}
                            aria-label={self ? "Izstopi" : `Odstrani ${rider} iz avta`}
                            title={self ? "Izstopi" : "Odstrani iz avta"}
                          >
                            {self ? "Izstopi" : <X size={13} />}
                          </button>
                        </div>
                      );
                    }
                    // Typing a name in for somebody without the app. Only one
                    // seat at a time can be in this state, the one pressed.
                    const typing =
                      manualSeat &&
                      manualSeat.group === group &&
                      manualSeat.carId === car.id &&
                      manualSeat.slot === i;
                    if (typing) {
                      const commit = () => addGuestSeat(iso, eventId, car.id);
                      return (
                        <div key={`f-${i}`} style={styles.seatRow}>
                          <input
                            autoFocus
                            style={styles.commentInput}
                            placeholder="Ime osebe"
                            value={manualSeatDraft}
                            onChange={(e) => setManualSeatDraft(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") commit();
                              if (e.key === "Escape") setManualSeat(null);
                            }}
                          />
                          <button
                            style={{
                              ...styles.needAddButton,
                              width: 30,
                              height: 30,
                              opacity: manualSeatDraft.trim() ? 1 : 0.5,
                            }}
                            disabled={!manualSeatDraft.trim()}
                            onClick={commit}
                            aria-label="Dodaj osebo"
                            title="Dodaj osebo"
                          >
                            <Check size={15} />
                          </button>
                          <button
                            style={styles.commentDelete}
                            onClick={() => setManualSeat(null)}
                            aria-label="Prekliči"
                            title="Prekliči"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      );
                    }
                    return (
                      <div key={`f-${i}`} style={styles.seatRow}>
                        {/* A free seat in your own car is just room, not a
                            button: pressing it would only move you one row
                            down. */}
                        {inThisCar ? (
                          <span style={styles.seatFreeText}>Prosto</span>
                        ) : (
                          <button
                            style={styles.seatFree}
                            onClick={() => takeSeat(iso, eventId, car.id)}
                          >
                            <Plus size={13} />
                            {mine ? "Prosto – presedi se sem" : "Prosto – prisedi"}
                          </button>
                        )}
                        <button
                          style={styles.seatManual}
                          onClick={() => {
                            setManualSeat({ group, carId: car.id, slot: i });
                            setManualSeatDraft("");
                          }}
                          title="Vpiši ime nekoga, ki nima aplikacije"
                        >
                          Dodaj ročno
                        </button>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Shared between the mobile and desktop day-detail views: the day's group
  // events (a day can have several, oldest first) plus whichever one is
  // being created or edited. Only an event's creator can edit or delete it;
  // anyone can add another event or toggle their own attendance.
  // `reminder` marks the copy drawn under "Ne pozabi, jutri gremo". Tomorrow
  // is on screen twice at once -- there and inside its own day card -- and
  // only one of those is a place to work from.
  // `onlyId` narrows the day to a single event. "Naslednji dogodek" needs it:
  // it stands for one event, and the day that event falls on may hold others
  // that are not the one being pointed at.
  // `snapshot` renders a card meant to be rasterised for "Deli sliko": it
  // implies the reminder look (no pencil, no "+ Dodaj dogodek") and on top of
  // that drops every interactive bit that means nothing in a still image --
  // the "Potrdi udeležbo" prompt and the whole comment/needs thread.
  function renderEventSection(
    iso,
    { reminder = false, onlyId = null, snapshot = false } = {}
  ) {
    const dayList = dayEvents[iso] || [];
    const events = onlyId != null ? dayList.filter((e) => e.id === onlyId) : dayList;
    // Never the reminder copy. It carries no edit button of its own, but the
    // form is opened by the day below rather than by the card that shows it,
    // so without this, editing tomorrow's event turned the reminder into a
    // second form -- two of them on one screen, editing the same event, with
    // one set of drafts between them.
    const isEditingHere = !reminder && editingEvent && editingEvent.iso === iso;

    function eventForm(id) {
      const eventImageInputId = `event-image-${reminder ? "jutri-" : ""}${iso}-${id || "new"}`;
      const existing = id != null ? events.find((e) => e.id === id) : null;
      return (
        <div
          data-event-form=""
          style={styles.eventCard(eventHues[eventKey(iso, id)])}
          key={id || "new"}
        >
          <div style={styles.eventEyebrow}>Dogodek</div>
          {/* Two ways in, chosen here rather than in a menu before the form:
              a menu would be one more tap on every event, and quick -- the
              one nearly every event wants -- is already selected. Switching
              keeps whatever has been typed; both modes edit the same drafts. */}
          <div style={styles.eventModeTabs} role="tablist">
            {[
              ["quick", existing ? "Hitro urejanje" : "Hitri vnos"],
              ["advanced", existing ? "Napredno urejanje" : "Napredni vnos"],
            ].map(([mode, label]) => (
              <button
                key={mode}
                role="tab"
                aria-selected={eventFormMode === mode}
                style={styles.eventModeTab(eventFormMode === mode)}
                onClick={() => setEventFormMode(mode)}
              >
                {label}
              </button>
            ))}
          </div>

          {/* One column, one gap and one field height throughout, so the form
              reads as a list of rows rather than a pile of controls. Each
              field is labelled above it: a time input has no placeholder to
              explain it, and the rest are labelled to match. */}
          <div style={styles.eventFields}>
            <label style={styles.eventFieldLabel}>
              Ime
              <input
                // Only a new event opens with the cursor in here: you came to
                // type a name. Editing an existing one opens the card to read
                // and adjust, so autofocus there just throws the phone keyboard
                // up over it. `id == null` is "new"; a legacy "" id is an edit.
                autoFocus={!reminder && id == null}
                style={styles.eventField}
                placeholder="Ime dogodka"
                value={eventTitleDraft}
                onChange={(e) => setEventTitleDraft(e.target.value)}
              />
            </label>
            <div style={styles.eventFieldLabel}>
              Ura
              <div style={styles.eventTimeRow}>
                <input
                  type="time"
                  style={styles.eventTimeField}
                  aria-label="Začetek dogodka"
                  value={eventStartDraft}
                  onChange={(e) => setEventStartDraft(e.target.value)}
                />
                <span style={styles.eventTimeSep}>–</span>
                <input
                  type="time"
                  style={styles.eventTimeField}
                  aria-label="Konec dogodka"
                  value={eventEndDraft}
                  onChange={(e) => setEventEndDraft(e.target.value)}
                />
              </div>
            </div>
            <label style={styles.eventFieldLabel}>
              Kraj
              <input
                style={styles.eventField}
                placeholder="Kraj"
                aria-label="Kraj dogodka"
                value={eventPlaceDraft}
                onChange={(e) => setEventPlaceDraft(e.target.value)}
              />
            </label>
            {/* Always open in advanced, which is for filling everything in.
                In quick mode only a new event offers it, behind a quiet
                link, because most events have none. Quick editing has no
                description at all: it is for fixing the name, time or place,
                and the description is one tap away under Napredno urejanje. */}
            {eventFormMode === "quick" && existing ? null : eventFormMode === "advanced" ||
              showEventDescInput ? (
              <div style={styles.eventFieldLabel}>
                Opis
                <textarea
                  style={styles.eventTextarea}
                  rows={3}
                  placeholder="Opis dogodka"
                  aria-label="Opis dogodka"
                  value={eventDescDraft}
                  onChange={(e) => setEventDescDraft(e.target.value)}
                />
                {eventFormMode === "quick" && (
                  <button
                    style={styles.noteRemoveButton}
                    onClick={() => {
                      setEventDescDraft("");
                      setShowEventDescInput(false);
                    }}
                  >
                    Odstrani opis
                  </button>
                )}
              </div>
            ) : (
              <button
                style={styles.eventAddRow}
                onClick={() => setShowEventDescInput(true)}
              >
                <MessageSquare size={14} /> Dodaj opis
              </button>
            )}
          </div>

          {eventFormMode === "advanced" && (
            <div style={styles.eventFields}>
              {/* Folded by default: with Povezava, Kva rabmo, Prevoz, a
                  picture, a move and sharing all in here, an open section
                  pushed Shrani off a phone screen for somebody who only
                  came to fix the time or the description. */}
              <button
                type="button"
                style={styles.eventSectionToggle}
                onClick={() => setShowEventExtras((open) => !open)}
                aria-expanded={showEventExtras}
              >
                Dodatno
                <ChevronRight
                  size={16}
                  style={{
                    transform: showEventExtras ? "rotate(90deg)" : "none",
                    transition: "transform 150ms ease",
                  }}
                />
              </button>
              {showEventExtras && (
              <>
              <label style={styles.eventFieldLabel}>
                Povezava
                <input
                  style={styles.eventField}
                  type="url"
                  inputMode="url"
                  placeholder="Povezava (https://…)"
                  value={eventLinkDraft}
                  onChange={(e) => setEventLinkDraft(e.target.value)}
                />
              </label>
              {/* Named for what appears on the card rather than for the
                  field behind it: the person ticking this is deciding
                  whether this evening needs a list of things to bring. */}
              <div style={styles.eventCheckGroup}>
                <label style={styles.eventCheckRowTall}>
                  <input
                    type="checkbox"
                    className="appCheck"
                    checked={eventChecklistDraft}
                    onChange={(e) => setEventChecklistDraft(e.target.checked)}
                  />
                  Kva rabmo
                  {/* Inside the label so it sits on the row's right edge, which
                      is why the click is stopped: left to bubble, a press
                      on the (i) would also tick the box. */}
                  <button
                    type="button"
                    style={styles.eventInfoButton(showChecklistInfo)}
                    aria-label="Kaj je Kva rabmo?"
                    aria-expanded={showChecklistInfo}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setShowChecklistInfo((open) => !open);
                    }}
                  >
                    <Info size={17} />
                  </button>
                </label>
                {showChecklistInfo && (
                  <p style={styles.eventInfoText}>
                    Pod dogodkom se pokaže seznam »Kva rabmo«. Vsak lahko nanj
                    doda stvar, ki jo je treba prinesti, in označi, da jo
                    prinese sam – tako se vidi, kaj je že pokrito in kaj še
                    manjka.
                  </p>
                )}
              </div>
              <div style={styles.eventCheckGroup}>
                <label style={styles.eventCheckRowTall}>
                  <input
                    type="checkbox"
                    className="appCheck"
                    checked={eventTransportDraft}
                    onChange={(e) => setEventTransportDraft(e.target.checked)}
                  />
                  Prevoz
                  <button
                    type="button"
                    style={styles.eventInfoButton(showTransportInfo)}
                    aria-label="Kaj je Prevoz?"
                    aria-expanded={showTransportInfo}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setShowTransportInfo((open) => !open);
                    }}
                  >
                    <Info size={17} />
                  </button>
                </label>
                {showTransportInfo && (
                  <p style={styles.eventInfoText}>
                    Pod dogodkom se pokaže gumb »Rezerviraj sedež«. Vsak lahko
                    doda avto z imenom in številom sedežev, ostali pa se s
                    klikom prijavijo na prost sedež.
                  </p>
                )}
              </div>
              <div style={styles.eventOption(Boolean(eventImageDraft))}>
                {/* A button rather than a label, so the picker only opens
                    from the press and nothing else can trip it. */}
                <button
                  style={styles.eventOptionToggleTall(Boolean(eventImageDraft))}
                  disabled={eventImageUploading}
                  onClick={() =>
                    document.getElementById(eventImageInputId)?.click()
                  }
                >
                  <Plus size={13} />{" "}
                  {eventImageUploading
                    ? "Nalagam …"
                    : eventImageDraft
                      ? "Zamenjaj sliko"
                      : "Dodaj sliko"}
                </button>
                {eventImageDraft && (
                  <div style={styles.eventOptionBody}>
                    <div style={styles.eventImageRow}>
                      <img
                        src={eventImageUrl(eventImageDraft)}
                        alt=""
                        style={styles.eventImagePreview}
                      />
                      <button
                        style={styles.noteRemoveButton}
                        onClick={() => setEventImageDraft("")}
                      >
                        Odstrani sliko
                      </button>
                    </div>
                  </div>
                )}
                <input
                  id={eventImageInputId}
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={(e) => {
                    uploadEventImage(iso, e.target.files);
                    // Cleared so picking the same file twice in a row
                    // still fires a change event the second time.
                    e.target.value = "";
                  }}
                />
              </div>
              {existing && (
                <div style={styles.eventOption(showEventDateInput)}>
                  <button
                    style={styles.eventOptionToggleTall(showEventDateInput)}
                    onClick={() => setShowEventDateInput((open) => !open)}
                    aria-expanded={showEventDateInput}
                  >
                    <CalendarDays size={13} /> Prestavi datum dogodka
                    <ChevronRight
                      size={13}
                      style={styles.eventOptionCaret(showEventDateInput)}
                    />
                  </button>
                  {showEventDateInput && (
                    <div style={styles.eventOptionBody}>
                      <input
                        type="date"
                        style={styles.eventField}
                        aria-label="Nov datum dogodka"
                        value={eventDateDraft}
                        onChange={(e) => setEventDateDraft(e.target.value)}
                      />
                      <p style={styles.hint}>
                        Obvestilo: zakaj je bil dogodek prestavljen in na kateri
                        dan. Neobvezno.
                      </p>
                      <textarea
                        style={styles.eventTextarea}
                        rows={2}
                        placeholder="Npr. Zaradi dežja prestavljeno na soboto 12. 8."
                        aria-label="Obvestilo o prestavitvi"
                        value={eventMoveNoteDraft}
                        onChange={(e) => setEventMoveNoteDraft(e.target.value)}
                      />
                      <label style={styles.eventCheckRowTall}>
                        <input
                          type="checkbox"
                          className="appCheck"
                          checked={eventMoveSilentDraft}
                          onChange={(e) =>
                            setEventMoveSilentDraft(e.target.checked)
                          }
                        />
                        Ni potrebno obvestiti
                      </label>
                      <label style={styles.eventCheckRowTall}>
                        <input
                          type="checkbox"
                          className="appCheck"
                          checked={eventMoveHideBannerDraft}
                          onChange={(e) =>
                            setEventMoveHideBannerDraft(e.target.checked)
                          }
                        />
                        Ne objavi obvestila
                      </label>
                      {/* Same save as the form's main Shrani, but placed here
                          so the move can be confirmed without scrolling past
                          the rest of the fields. Live only once the date has
                          actually been changed to another day. */}
                      <button
                        style={{
                          ...styles.confirmMoveButton,
                          opacity:
                            eventTitleDraft.trim() &&
                            eventDateDraft &&
                            eventDateDraft !== iso
                              ? 1
                              : 0.5,
                        }}
                        disabled={
                          !eventTitleDraft.trim() ||
                          !eventDateDraft ||
                          eventDateDraft === iso
                        }
                        onClick={() => saveEvent(iso, id)}
                      >
                        Potrdi prestavitev
                      </button>
                      <button
                        style={styles.noteRemoveButton}
                        onClick={() => {
                          setEventDateDraft(iso);
                          setEventMoveNoteDraft("");
                          setShowEventDateInput(false);
                        }}
                      >
                        Ne prestavljaj
                      </button>
                    </div>
                  )}
                </div>
              )}
              {existing && (
                <div style={styles.shareRow}>
                  <button
                    style={styles.eventShareButtonTall}
                    onClick={() => copyEventLink(iso, id)}
                  >
                    {copiedEventId === id ? (
                      <>
                        <Check size={13} /> Kopirano
                      </>
                    ) : (
                      <>
                        <Share size={13} /> Deli dogodek
                      </>
                    )}
                  </button>
                  <button
                    style={styles.eventShareButtonTall}
                    onClick={() => openShareImage(iso, id)}
                  >
                    <ImageDown size={13} /> Deli sliko
                  </button>
                </div>
              )}
              </>
              )}
            </div>
          )}

          {/* Their own pair rather than the app's shared save/cancel: the
              shared save is a grey slab that only turns green once saved,
              and at the foot of this form it read as switched off. Here the
              way forward is the green one and wider, cancel a quiet outline
              beside it, both at the field height. Green goes forward, red
              backs out -- the colours say which is which before the words do. */}
          <div style={styles.eventFormActions}>
            <button style={styles.eventFormCancel} onClick={cancelEditingEvent}>
              <X size={15} /> Prekliči
            </button>
            <button
              style={styles.eventFormSave(Boolean(eventTitleDraft.trim()))}
              disabled={!eventTitleDraft.trim()}
              onClick={() => saveEvent(iso, id)}
            >
              {/* The same form does both jobs, and "Dodaj" on an event that
                  already exists reads as though pressing it would leave a
                  second copy behind. */}
              {existing ? <Check size={16} /> : <Plus size={16} />}
              {existing ? "Shrani" : "Dodaj"}
            </button>
          </div>
          {/* Apart from the pair above, under a rule and across the whole
              width, so it cannot be hit on the way to Prekliči. It still only
              asks -- the confirmation sheet is what deletes. */}
          {existing && (existing.createdBy === name || isAdmin) && (
            <div style={styles.eventFormDeleteRow}>
              <button
                style={styles.eventFormDelete}
                onClick={() => setDeletingEvent({ iso, event: existing })}
              >
                <Trash2 size={15} /> Izbriši dogodek
              </button>
            </div>
          )}
        </div>
      );
    }

    const creatingNew = isEditingHere && editingEvent.id === null;

    return (
      <>
        {events.map((event) => {
          if (isEditingHere && editingEvent.id === event.id) {
            return eventForm(event.id);
          }
          const attending = !!name && event.attendees.includes(name);
          // The admin can edit anyone's event, the same reach they already
          // have over anyone's availability entry.
          const canEdit = event.createdBy === name || isAdmin;
          // Anyone mid-exit is drawn after the real attendees, so the chips
          // that are staying never shift sideways to fill the gap while the
          // leaver is still shrinking into it. The filter covers someone who
          // rejoined before their own exit finished -- they are a real
          // attendee again, and rendering both copies would collide on key.
          const ghosts = ghostChips[eventChipGroup(iso, event.id)] || [];
          const shownAttendees = ghosts.length
            ? [...event.attendees, ...ghosts.filter((n) => !event.attendees.includes(n))]
            : event.attendees;
          return (
            <div style={styles.eventCard(eventHues[eventKey(iso, event.id)])} key={event.id}>
              {/* Behind the card's own text rather than beside it: a
                  negative z-index inside the card's isolated stacking
                  context paints after the background and before the
                  content, so the text stays on top wherever they meet. */}
              {event.image && (
                <img
                  src={eventImageUrl(event.image)}
                  alt=""
                  loading="lazy"
                  style={styles.eventCardImage}
                />
              )}
              <div style={styles.eventHeaderRow}>
                <div>
                  <div style={styles.eventEyebrow}>
                    Dogodek{" "}
                    <span style={styles.eventEyebrowMeta}>
                      - od {event.createdBy}
                    </span>
                  </div>
                  <div style={styles.eventTitle}>{event.title}</div>
                  {/* Always shown, time or not -- the date is the point, and a
                      bare "nedelja, 21.8" still answers "when". */}
                  <div style={styles.eventDuration}>
                    {eventWhenLabel(iso, event.duration)}
                  </div>
                </div>
                {/* The reminder copy is a heads-up, not a place to work from:
                    editing belongs to the day itself, which is a tap away and
                    is where the form would open anyway. Adding a further event
                    is a day-level action too, so it lives in the "+ Dodaj
                    dogodek" button under the whole stack rather than on one
                    card's corner -- the same place it sits on an empty day. */}
                {!reminder && canEdit && (
                  <div style={styles.eventHeaderActions}>
                    <button
                      style={styles.editEntryButton}
                      onClick={() => startEditingEvent(iso, event.id)}
                      aria-label="Uredi dogodek"
                    >
                      <Pencil size={13} />
                    </button>
                  </div>
                )}
              </div>
              {event.place && (
                <p style={styles.eventPlace}>
                  <MapPin size={13} style={styles.eventPlaceIcon} />
                  {event.place}
                </p>
              )}
              {event.description && (
                <p style={styles.eventDescription}>{event.description}</p>
              )}
              {event.link && (
                <a
                  style={styles.eventLink}
                  href={event.link}
                  target="_blank"
                  // noreferrer as well as noopener: the opened page has no
                  // business knowing which calendar sent it, and anyone can
                  // add an event here.
                  rel="noopener noreferrer"
                >
                  <Link size={12} /> Povezava
                </a>
              )}
              {/* Confirming removes this row rather than switching it to a
                  "you're going" state: once you're on the list your own chip
                  below says so, and it is also how you take it back. Two
                  controls for one fact would just leave them to disagree. */}
              {!snapshot && !attending && !ghosts.includes(name) && (
                <div style={styles.attendRow}>
                  <span style={styles.attendPrompt}>Potrdi udeležbo</span>
                  <button
                    style={styles.attendButton}
                    onClick={() => toggleAttendance(iso, event.id)}
                  >
                    Da
                  </button>
                </div>
              )}
              {shownAttendees.length > 0 && (
                <div style={styles.eventAttendees}>
                  <span style={styles.attendeesLabel}>Pridejo:</span>
                  {shownAttendees.map((n) => {
                    const anim = chipAnimation(chipAnim[attendeeChipId(iso, event.id, n)]);
                    return n === name ? (
                      <button
                        key={n}
                        className={["chipButton", chipDecoration(n)].filter(Boolean).join(" ")}
                        style={{
                          ...styles.avatarChipButton(personColors[n] || GREEN),
                          ...anim,
                        }}
                        onClick={() => toggleAttendance(iso, event.id)}
                        aria-label="Odjavi udeležbo"
                        title="Odjavi udeležbo"
                      >
                        {initials(n)}
                      </button>
                    ) : (
                      <PersonChip
                        key={n}
                        name={n}
                        color={personColors[n] || GREEN}
                        style={anim}
                      />
                    );
                  })}
                </div>
              )}
              {/* No thread in a "Deli sliko" snapshot -- the shared card is a
                  still of the plan, not the conversation around it. */}
              {!snapshot && renderCommentThread(
                iso,
                event.id,
                "plan",
                /* Beside the comment button rather than on a line of its
                   own, and labelled rather than an icon on its own: it
                   opens a list nobody has seen yet, and a bare square is a
                   guess. Only on the events that asked for it -- a list of
                   things to bring means something before a weekend away and
                   nothing before a drink in town. */
                event.checklist || event.transport ? (
                  <>
                    {event.checklist && (
                  (() => {
                    const group = needGroup(iso, event.id);
                    const needs = dayNeeds[group] || [];
                    const left = needs.filter((n) => !n.by).length;
                    const open = openNeeds === group;
                    return (
                      <button
                        style={styles.commentsToggle}
                        onClick={() => setOpenNeeds(open ? null : group)}
                        aria-expanded={open}
                      >
                        <ListChecks size={12} />
                        {/* What is left to sort out, not how long the list
                            is: a list of six with six people carrying them
                            needs nobody's attention. */}
                        {left > 0 ? `Kva rabmo (${left})` : "Kva rabmo"}
                        <ChevronRight
                          size={14}
                          style={{
                            transform: open ? "rotate(90deg)" : "none",
                            transition: "transform 150ms ease",
                          }}
                        />
                      </button>
                    );
                  })()
                    )}
                    {event.transport &&
                      (() => {
                        const group = needGroup(iso, event.id);
                        const cars = dayCars[group] || [];
                        const seated = carsWithSeats(cars, daySeats[group] || []);
                        const free = seated.reduce(
                          (sum, c) => sum + Math.max(0, c.seats - c.riders.length),
                          0
                        );
                        const open = openCars === group;
                        return (
                          <button
                            style={styles.commentsToggle}
                            onClick={() => setOpenCars(open ? null : group)}
                            aria-expanded={open}
                          >
                            <Car size={12} />
                            {/* Free seats, the way Kva rabmo counts what is
                                still missing: the number that says whether
                                there is room for you. */}
                            {cars.length ? `Rezerviraj sedež (${free})` : "Rezerviraj sedež"}
                            <ChevronRight
                              size={14}
                              style={{
                                transform: open ? "rotate(90deg)" : "none",
                                transition: "transform 150ms ease",
                              }}
                            />
                          </button>
                        );
                      })()}
                  </>
                ) : null,
                <>
                  {event.checklist && openNeeds === needGroup(iso, event.id)
                    ? renderNeedsPanel(iso, event.id)
                    : null}
                  {event.transport && openCars === needGroup(iso, event.id)
                    ? renderCarsPanel(iso, event.id)
                    : null}
                </>
              )}
            </div>
          );
        })}
        {creatingNew && eventForm(null)}
        {/* Under the whole stack whether the day has events or not, so the
            "add another" affordance is always in the same spot -- it used to
            hide on a card corner once one event existed. Not on the reminder
            copy, and not while a form is already open here. */}
        {!reminder && !isEditingHere && (
          <button
            style={styles.addEventButton}
            onClick={() => startEditingEvent(iso, null)}
          >
            + Dodaj dogodek
          </button>
        )}
      </>
    );
  }

  // The oldest event the archive can actually reach, which now includes
  // today. An event still to come is the oldest one there is on a calendar
  // that has only just started, and reporting it as the bottom of the
  // archive would be reporting a date the archive can never show.
  const archiveFloor =
    oldestEventIso && days.length && oldestEventIso <= days[0]
      ? oldestEventIso
      : null;

  // Nothing older left to fetch: either no event has happened yet, or the
  // slabs have already reached past the oldest one that has. Stays false
  // while the floor is still unknown, so a failed probe leaves the button.
  const archiveExhausted =
    oldestEventIso !== undefined &&
    (archiveFloor === null || (!!archiveFrom && archiveFrom <= archiveFloor));

  // One archived evening. Lifted out of the list because the list is a
  // list of months now and these hang inside one, and a card nested two
  // callbacks deep is a card nobody can find again.
  function renderArchiveEventCard(iso, event) {
    const cardKey = `${iso}:${event.id}`;
    const open = openArchiveEvent === cardKey;
    const comments = dayComments[commentGroup(iso, event.id, "recap")] || [];
    const going = event.attendees.length;
    return (
      <div key={cardKey} style={styles.archiveCard(eventHues[eventKey(iso, event.id)])}>
        {/* Shut only. Open, the card *is* the evening -- the photos,
            who came, what was said -- and a washed-out copy of one of
            those photos behind all of it competes with the thing it
            was standing in for. The same wedge the calendar's cards
            use, so an event does not change shape on its way here. */}
        {!open && event.image && (
          <img
            src={eventImageUrl(event.image)}
            alt=""
            loading="lazy"
            style={styles.eventCardImage}
          />
        )}
        <button
          style={styles.archiveCardHead}
          onClick={() => setOpenArchiveEvent(open ? null : cardKey)}
          aria-expanded={open}
        >
          <div style={styles.archiveCardMain}>
            <div style={styles.archiveCardDate}>{archiveDateLabel(iso)}</div>
            <div style={styles.archiveCardTitle}>{event.title}</div>
          </div>
          <ChevronRight
            size={18}
            color="var(--text-faint)"
            style={{
              flexShrink: 0,
              transform: open ? "rotate(90deg)" : "none",
              transition: "transform 150ms ease",
            }}
          />
        </button>

        {open && (
          <div style={styles.archiveCardBody}>
            <div style={styles.archiveSummary}>
              {event.duration && <span>{event.duration}</span>}
              <span>
                {going}{" "}
                {pluralSl(going, [
                  "udeleženec",
                  "udeleženca",
                  "udeleženci",
                  "udeležencev",
                ])}
              </span>
              <span>
                {comments.length}{" "}
                {pluralSl(comments.length, [
                  "komentar",
                  "komentarja",
                  "komentarji",
                  "komentarjev",
                ])}
              </span>
            </div>

            {event.place && (
              <p style={styles.eventPlace}>
                <MapPin size={13} style={styles.eventPlaceIcon} />
                {event.place}
              </p>
            )}
            {event.description && (
              <p style={styles.eventDescription}>{event.description}</p>
            )}
            {event.link && (
              <a
                style={styles.eventLink}
                href={event.link}
                target="_blank"
                // noreferrer as well as noopener: the opened page has no business
                // knowing which calendar sent it, and anyone can add an event here.
                rel="noopener noreferrer"
              >
                <Link size={12} /> Povezava
              </a>
            )}

            {event.attendees.length > 0 && (
              <div style={styles.eventAttendees}>
                <span style={styles.attendeesLabel}>Prišli:</span>
                {event.attendees.map((n) => (
                  <PersonChip
                    key={n}
                    name={n}
                    color={personColors[n] || GREEN}
                    self={n === name}
                  />
                ))}
              </div>
            )}

            {renderPhotoStrip(iso, event.id)}
            {renderCommentThread(iso, event.id, "recap")}

            {/* Admin only: an archived event is everyone's memory of
                the evening, not just its author's, so the rule the
                calendar uses -- your own events are yours to delete --
                is the wrong one here. */}
            {isAdmin && (
              <div style={styles.archiveCardActions}>
                <button
                  style={styles.archiveDelete}
                  onClick={() =>
                    setDeletingEvent({ iso, event, fromArchive: true })
                  }
                  aria-label="Izbriši dogodek iz arhiva"
                  title="Izbriši dogodek iz arhiva"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  const archivePage = (
    <>
      {archiveError && (
        <div style={{ ...styles.errorBanner, margin: 0 }}>{archiveError}</div>
      )}

      <div style={styles.archiveList}>
        {archiveEntries.length === 0 && !archiveLoading && (
          <div style={styles.archiveEmpty}>
            {archiveFrom ? "V tem obdobju ni bilo dogodkov." : "Nalagam …"}
          </div>
        )}
        {archiveMonths.map(({ month, entries }) => {
          const open = openArchiveMonth === month;
          const cover = monthCovers[month];
          const coverInputId = `month-cover-${month}`;
          const uploading = monthCoverUploading === month;
          return (
            <div key={month} style={styles.archiveCard(null)}>
              {/* Shut only, the rule its own cards follow: open, the month is
                  the evenings inside it, and a washed-out picture behind them
                  reads as a stain on the cards rather than as the month's. */}
              {!open && cover && (
                <img
                  src={eventImageUrl(cover)}
                  alt=""
                  loading="lazy"
                  style={styles.eventCardImage}
                />
              )}
              <button
                style={styles.archiveCardHead}
                onClick={() => setOpenArchiveMonth(open ? null : month)}
                aria-expanded={open}
              >
                <div style={styles.archiveCardMain}>
                  <div style={styles.archiveCardDate}>
                    {entries.length}{" "}
                    {pluralSl(entries.length, [
                      "dogodek",
                      "dogodka",
                      "dogodki",
                      "dogodkov",
                    ])}
                  </div>
                  <div style={styles.archiveCardTitle}>{monthLabel(month)}</div>
                </div>
                <ChevronRight
                  size={18}
                  color="var(--text-faint)"
                  style={{
                    flexShrink: 0,
                    transform: open ? "rotate(90deg)" : "none",
                    transition: "transform 150ms ease",
                  }}
                />
              </button>

              {open && (
                <div style={styles.archiveMonthBody}>
                  {entries.map(({ iso, event }) =>
                    renderArchiveEventCard(iso, event)
                  )}
                  {/* Under the evenings rather than over them: the month is
                      here to be read, and the one control that changes it
                      belongs after what it belongs to. Admin only, like the
                      bins on the cards above. */}
                  {isAdmin && (
                    <div style={styles.archiveMonthCoverRow}>
                      {cover && (
                        <img
                          src={eventImageUrl(cover)}
                          alt=""
                          style={styles.eventImagePreview}
                        />
                      )}
                      <button
                        style={styles.addNoteButton}
                        disabled={uploading}
                        onClick={() =>
                          document.getElementById(coverInputId)?.click()
                        }
                      >
                        <Plus size={12} />{" "}
                        {uploading
                          ? "Nalagam …"
                          : cover
                            ? "Zamenjaj sliko meseca"
                            : "Dodaj sliko meseca"}
                      </button>
                      <input
                        id={coverInputId}
                        type="file"
                        accept="image/*"
                        style={{ display: "none" }}
                        onChange={(e) => {
                          uploadMonthCover(month, e.target.files);
                          e.target.value = "";
                        }}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={styles.archiveMoreRow}>
        {archiveExhausted ? (
          <div style={styles.archiveRange}>
            {archiveFloor
              ? `To je vse — najstarejši dogodek je ${archiveDateLabel(archiveFloor)}.`
              : "Zaenkrat še ni preteklih dogodkov."}
          </div>
        ) : (
          <>
            <button
              style={{ ...styles.archiveMore, opacity: archiveLoading ? 0.5 : 1 }}
              disabled={archiveLoading}
              onClick={() => loadArchiveSlab()}
            >
              {archiveLoading ? "Nalagam …" : "Prikaži starejše"}
            </button>
            {archiveFrom && (
              <div style={styles.archiveRange}>
                naloženo do {archiveDateLabel(archiveFrom)}
              </div>
            )}
          </>
        )}
      </div>
    </>
  );

  // Asked before any event is removed, wherever the delete was pressed.
  // This is the one action in the app with nothing behind it: no undo, no
  // bin to fish it back out of, the answers people gave go with it, and its
  // comments and photos lose the card that was showing them. The question
  // reads the date and the title back rather than asking in the abstract, so
  // a mis-aimed tap shows up in the question itself.
  const deletingAttendees = deletingEvent
    ? deletingEvent.event.attendees.length
    : 0;
  const deleteEventModal = deletingEvent && (
    <div style={styles.modalOverlay} onClick={() => setDeletingEvent(null)}>
      <div style={styles.modalCard} onClick={(e) => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <div>
            <div style={styles.modalEyebrow}>
              {archiveDateLabel(deletingEvent.iso)}
            </div>
            <div style={styles.modalTitle}>{deletingEvent.event.title}</div>
          </div>
        </div>
        <p style={styles.confirmText}>
          {deletingEvent.fromArchive
            ? "Res želiš izbrisati ta dogodek iz arhiva? Tega ni mogoče razveljaviti."
            : "Res želiš izbrisati ta dogodek? Tega ni mogoče razveljaviti."}
          {/* Only for events still to come. The archive card already lists
              who turned up, and the number worth a second thought before
              deleting one of those is not how many said yes weeks ago. */}
          {!deletingEvent.fromArchive &&
            deletingAttendees > 0 &&
            ` Prijavljenih: ${deletingAttendees}.`}
        </p>
        <div style={styles.confirmActions}>
          <button
            style={styles.cancelButton}
            onClick={() => setDeletingEvent(null)}
          >
            Prekliči
          </button>
          <button
            style={styles.confirmDelete}
            onClick={() => {
              deleteEvent(deletingEvent.iso, deletingEvent.event.id);
              setDeletingEvent(null);
            }}
          >
            <Trash2 size={13} /> Izbriši
          </button>
        </div>
      </div>
    </div>
  );

  // The off-screen card that gets rasterised, plus its preview sheet. Both
  // rendered outside the event form's subtree (like deleteEventModal) so a
  // click on the sheet does not read as "left the form". The hidden card is
  // pushed far off to the left rather than hidden with opacity/visibility --
  // modern-screenshot reads the root node's computed style, and a hidden root
  // would rasterise to nothing.
  const shareImageSnapshot = shareImage && (
    <div
      ref={snapshotRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        left: "-10000px",
        top: 0,
        width: shareImage.width || 360,
      }}
    >
      {renderEventSection(shareImage.iso, {
        reminder: true,
        snapshot: true,
        onlyId: shareImage.id,
      })}
    </div>
  );

  const shareImageModal = shareImage && (
    <div style={styles.centerOverlay} onClick={closeShareImage}>
      <div style={styles.noticeCard} onClick={(e) => e.stopPropagation()}>
        <div style={styles.modalEyebrow}>Deli sliko dogodka</div>
        {shareImage.status === "rendering" && (
          <p style={styles.confirmText}>Pripravljam sliko …</p>
        )}
        {shareImage.status === "error" && (
          <p style={styles.confirmText}>
            Slike ni bilo mogoče ustvariti. Poskusi znova.
          </p>
        )}
        {shareImage.status === "ready" && (
          <img
            src={shareImage.url}
            alt="Predogled slike dogodka"
            style={styles.sharePreviewImg}
          />
        )}
        {shareImage.hint && (
          <p style={styles.shareHint}>{shareImage.hint}</p>
        )}
        <div style={styles.confirmActions}>
          <button style={styles.cancelButton} onClick={closeShareImage}>
            Zapri
          </button>
          {shareImage.status === "ready" && (
            <button style={styles.lightboxAction} onClick={shareImageNative}>
              <Share size={12} /> Deli
            </button>
          )}
          {shareImage.status === "ready" && (
            <button style={styles.lightboxAction} onClick={saveShareImage}>
              <Download size={12} /> Shrani
            </button>
          )}
        </div>
      </div>
    </div>
  );

  // No heading over an empty strip, the same rule tomorrow's reminder
  // follows: on a day nobody photographed, a row saying "Ko smo se mel dons"
  // would be saying it about nothing.
  const todayPhotoStrip = todayPhotos.length > 0 && (
    <TodayPhotoStrip
      photos={todayPhotos}
      // No author, deliberately: the lightbox reads that as "the whole
      // event", so swiping inside it runs through everyone's pictures in the
      // order the strip showed them rather than stopping at the end of the
      // album the tapped one happened to belong to.
      onOpen={(photo) =>
        setLightbox({ iso: today, eventId: photo.eventId, id: photo.id })
      }
    />
  );

  // The reminder card above "Aktualni dogodki": the same card a day itself
  // draws, not a summary of it, so it can be answered from here. It shows
  // tomorrow's line-up ("Ne pozabi, jutri gremo") when there is one, else the
  // next event there is ("Naslednji dogodek"). When something is on today it
  // also gets a "Se vidimo danes" page, and the two (or more) cycle -- see
  // reminderPages / AlternatingReminder below.
  const tomorrowIso = addDays(today, 1);
  // nextEvent is strictly after today and only when tomorrow is empty: with
  // something on tomorrow that card already carries it, and today has its own
  // "Se vidimo danes" page plus its day card below. Dates are ISO, so a
  // string compare is a date compare; the ordering is the strip's.
  const tomorrowHasEvents = (dayEvents[tomorrowIso] || []).length > 0;
  const nextEvent = !tomorrowHasEvents
    ? recentEvents.find((ev) => ev._iso > today) || null
    : null;

  // The card that stood here before today's greeting was folded in: tomorrow's
  // line-up if there is one, otherwise the next event there is. reminder: true
  // for the same reason tomorrow's copy carries it -- a card to read, not a
  // place to work from; editing belongs to the day itself, a tap away.
  const standingReminderPage = tomorrowHasEvents
    ? { key: "jutri", heading: "Ne pozabi, jutri gremo", iso: tomorrowIso, onlyId: null }
    : nextEvent
      ? {
          key: "naslednji",
          heading: "Naslednji dogodek",
          iso: nextEvent._iso,
          onlyId: nextEvent.id,
        }
      : null;

  // One "Se vidimo danes" page per event happening today, then the standing
  // card. Two or more pages -> AlternatingReminder rotates through them every
  // 7s; exactly one -> it just renders that page; none -> nothing here.
  const reminderPages = [
    ...(dayEvents[today] || []).map((ev) => ({
      key: `danes-${ev.id}`,
      heading: "Se vidimo danes",
      iso: today,
      onlyId: ev.id,
    })),
    ...(standingReminderPage ? [standingReminderPage] : []),
  ];

  const renderReminderPage = (p) => (
    <>
      <div style={styles.recentEventsHeading}>{p.heading}</div>
      <div style={styles.tomorrowCards}>
        {renderEventSection(p.iso, { reminder: true, onlyId: p.onlyId })}
      </div>
    </>
  );

  // Keyed on which pages it holds: the desktop drops the selected day's
  // pages, so the set changes under a mounted strip, and an index into the
  // old set could point past the end of the new one.
  const renderReminderStrip = (pages) =>
    pages.length === 0 ? null : pages.length === 1 ? (
      renderReminderPage(pages[0])
    ) : (
      <AlternatingReminder
        key={pages.map((p) => `${p.iso}:${p.onlyId || ""}`).join("|")}
        pages={pages}
        renderPage={renderReminderPage}
        autoRotate={reminderRotate}
      />
    );
  const reminderStrip = renderReminderStrip(reminderPages);

  // One month as a grid, shared by the desktop layout (beside the day panel)
  // and the phone (under the day list, so `compact`). Days before today are
  // drawn but cannot be picked: what happened on them lives in the archive,
  // and the window never loads them. For the same reason the month cannot be
  // turned back past this one.
  //
  // Availability dots only appear on days that are loaded -- on the phone the
  // WINDOW_DAYS plus anything picked. Event marks come from monthEventDays as
  // well, so those show across the whole month either way.
  // On desktop the day panel follows the month: today when turning back to
  // this month, the 1st otherwise. Left on a day of the month just paged
  // away from, the panel would describe a day the grid no longer shows --
  // and once the window shrinks back, one that is not even loaded.
  function goToMonth(month) {
    setCalMonth(month);
    if (isDesktop) selectDay(month === monthOf(today) ? today : `${month}-01`);
  }

  function renderMonthCalendar(selectedIso, onPick, compact) {
    const atFirstMonth = calMonth <= monthOf(today);
    return (
      <div style={styles.monthCal(compact)}>
        <div style={styles.monthCalHeader}>
          <button
            style={styles.monthNavButton(atFirstMonth)}
            disabled={atFirstMonth}
            onClick={() => goToMonth(prevMonth(calMonth))}
            aria-label="Prejšnji mesec"
          >
            <ChevronLeft size={18} />
          </button>
          <div style={styles.monthCalTitle}>{monthLabel(calMonth)}</div>
          <button
            style={styles.monthNavButton(false)}
            onClick={() => goToMonth(nextMonth(calMonth))}
            aria-label="Naslednji mesec"
          >
            <ChevronRight size={18} />
          </button>
        </div>
        <div style={styles.monthGrid}>
          {MONTH_GRID_WEEKDAYS.map((w) => (
            <div key={w} style={styles.monthCalWeekday}>
              {w}
            </div>
          ))}
          {monthGridCells(calMonth).map((d, i) => {
            if (!d) return <div key={`pad-${i}`} />;
            const isPast = d < today;
            const people = Object.entries(dayData[d] || {}).filter(([n]) => n !== name);
            const hasFree = people.some(([, e]) => dominantStatus(e.hours) === "free");
            const hasBusy = people.some(([, e]) => dominantStatus(e.hours) === "busy");
            // A loaded day answers from dayEvents, which realtime keeps live --
            // an event deleted a moment ago must lose its mark now, not on the
            // next month turn. Only days outside `days` fall back to the read.
            const hasEvent =
              !isPast &&
              (days.includes(d)
                ? dayEvents[d]?.length > 0
                : (monthEventDays[calMonth] || []).includes(d));
            return (
              <button
                key={d}
                style={styles.monthDay(d === selectedIso, d === today, isPast, hasEvent)}
                disabled={isPast}
                onClick={() => onPick(d)}
                aria-label={hasEvent ? `${dayNumber(d)}. – dogodek` : undefined}
              >
                <div style={styles.daySquareNum}>{dayNumber(d)}</div>
                <div style={styles.daySquareDots}>
                  {hasEvent && <span style={styles.miniDot(PINK)} />}
                  {!isPast && hasFree && <span style={styles.miniDot(GREEN)} />}
                  {!isPast && hasBusy && <span style={styles.miniDot(RED)} />}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (isDesktop) {
    const iso = openDay || today || null;
    const selectedIso = days.includes(iso) ? iso : today;
    const entries = (iso && dayData[iso]) || {};
    const allEntries = Object.entries(entries).sort(([a], [b]) =>
      a === name ? -1 : b === name ? 1 : a.localeCompare(b)
    );
    const isEditing = editingDay === iso;
    const desktopReminderStrip = renderReminderStrip(
      reminderPages.filter((p) => p.iso !== selectedIso)
    );

    return (
      <div style={styles.pageDesktop}>
        <div style={styles.desktopContainer}>
          {appHeader}

          {/* Above the event strip, not below it: the form belongs to the
              greeting the pencil sits in, and opening it under a strip that is
              itself sliding every 6s put it somewhere the eye had just left. */}
          {!showProfile && nameEditRow}
          {!showProfile && nameClashRow}

          {recentEventsRow}

          {todayPhotoStrip}

          {error && <div style={styles.errorBanner}>{error}</div>}

          {refreshing && (
            <div style={styles.legend}>
              <span style={styles.syncLabel}>sinhroniziram …</span>
            </div>
          )}

          {/* Two columns: what to pick from on the left -- the phone's week
              and its month, in the same order -- and what was picked on the
              right. The week used to be missing here altogether, so the
              desktop's only way into next Friday was to find it in the grid. */}
          <div style={styles.desktopLayout}>
            <div style={styles.desktopSide}>
              <div style={styles.desktopHeading}>Pregled tedna</div>
              <div style={styles.desktopWeek}>
                {baseDays
                  .slice(0, DAYS_SHOWN)
                  .map((d) => renderDayCard(d, { selected: selectedIso }))}
              </div>

              <div style={{ ...styles.desktopHeading, marginTop: 26 }}>
                Koledar dogodkov
              </div>
              {renderMonthCalendar(iso, selectDay, true)}
            </div>

            <div style={styles.desktopMain}>
            {/* Over the day rather than across the whole page: at full width
                it was a 1100px banner for one card. Without the pages for the
                day the panel is showing -- the panel starts on today, and
                "Se vidimo danes" over it was the same event twice, one above
                the other. */}
            {desktopReminderStrip && (
              <div style={styles.desktopReminder}>{desktopReminderStrip}</div>
            )}

            <div id={dayAnchorId(selectedIso)} style={styles.detailPanel}>
              {selectedIso && (
                <div style={styles.detailHeaderRow}>
                  <div>
                    <div style={styles.detailDateNum}>{dayNumber(selectedIso)}</div>
                    <div style={styles.detailDateLabel}>
                      {dayLabel(selectedIso, today)}
                    </div>
                  </div>
                  {!isEditing && (
                    <button
                      style={styles.editEntryButtonLg}
                      onClick={() => startEditing(iso)}
                    >
                      <Pencil size={13} />
                      {entries[name] ? "Uredi vnos" : "Dodaj vnos"}
                    </button>
                  )}
                </div>
              )}

              {isEditing ? (
                <>
                  <div style={styles.gridHeaderRow}>
                    <div style={styles.sectionLabel}>
                      {editingPerson && editingPerson !== name
                        ? `Urnik – ${editingPerson}`
                        : "Tvoj urnik"}
                    </div>
                    <div style={styles.headerButtonGroup}>
                      <button style={styles.clearButton} onClick={clearDraft}>
                        <Eraser size={12} /> Počisti
                      </button>
                      {entries[editingPerson || name] && (
                        <button
                          style={styles.deleteButton}
                          onClick={() => deleteMySchedule(iso)}
                        >
                          <Trash2 size={12} /> Izbriši vnos
                        </button>
                      )}
                    </div>
                  </div>

                  <div style={styles.modeRow}>
                    <button
                      style={styles.pillButton(false, GREEN, GREEN_BG)}
                      onClick={() => fillWholeDay("free")}
                    >
                      Prost cel dan
                    </button>
                    <button
                      style={styles.pillButton(false, RED, RED_BG)}
                      onClick={() => fillWholeDay("busy")}
                    >
                      Zaseden cel dan
                    </button>
                  </div>
                  <div style={styles.modeRow}>
                    <button
                      style={styles.pillButton(paintMode === "free", GREEN, GREEN_BG)}
                      onClick={() => setPaintMode("free")}
                    >
                      Označi kot prost
                    </button>
                    <button
                      style={styles.pillButton(paintMode === "busy", RED, RED_BG)}
                      onClick={() => setPaintMode("busy")}
                    >
                      Označi kot zaseden
                    </button>
                  </div>
                  <p style={styles.hint}>
                    Klikni ali povleci čez ure. Enak klik na že označeno uro jo
                    počisti.
                  </p>

                  {showNoteInput ? (
                    <div style={styles.noteBlock}>
                      <textarea
                        autoFocus
                        style={styles.noteTextarea}
                        rows={2}
                        maxLength={140}
                        placeholder='npr. "sem za druženje", "na jošta", "bi šel kdo na pivo ob 18ih"'
                        value={myNote}
                        onChange={(e) => setMyNote(e.target.value)}
                      />
                      <button
                        style={styles.noteRemoveButton}
                        onClick={() => {
                          setMyNote("");
                          setShowNoteInput(false);
                        }}
                      >
                        Odstrani opombo
                      </button>
                    </div>
                  ) : (
                    <button
                      style={styles.addNoteButton}
                      onClick={() => setShowNoteInput(true)}
                    >
                      <MessageSquare size={12} /> Dodaj opombo
                    </button>
                  )}

                  <div
                    ref={gridRef}
                    style={styles.hourGridDesktop}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                  >
                    {HOURS.map((h) => {
                      const state = myHours[h];
                      const bg =
                        state === "free" ? GREEN : state === "busy" ? RED : NEUTRAL_BG;
                      const text = state ? "#fff" : NEUTRAL_TEXT;
                      return (
                        <div
                          key={h}
                          data-hour={h}
                          onPointerDown={(e) => handlePointerDown(e, h)}
                          style={{
                            ...styles.hourCellDesktop,
                            background: bg,
                            color: text,
                          }}
                        >
                          {h}
                        </div>
                      );
                    })}
                  </div>

                  <div style={styles.editActionsRow}>
                    <button
                      style={styles.cancelButton}
                      onClick={() => {
                        setEditingDay(null);
                        setEditingPerson(null);
                      }}
                    >
                      Prekliči
                    </button>
                    <button
                      style={styles.saveButton(false)}
                      onClick={() => saveMySchedule(iso)}
                    >
                      Shrani
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {saved && <div style={styles.savedFlash}>Shranjeno ✓</div>}

                  {renderEventSection(iso)}

                  {allEntries.length === 0 ? (
                    <div style={styles.emptyState}>
                      <p style={styles.emptyStateText}>
                        Še nihče ni vnesel, kdaj ima čas.
                      </p>
                    </div>
                  ) : (
                    <div style={styles.peopleSection}>
                      <div style={styles.sectionLabel}>Vneseni vnosi</div>
                      {allEntries.map(([n, e]) => {
                        const quickStatus = selectedIso
                          ? quickStatusText(e.hours, dayLabel(selectedIso, today))
                          : null;
                        return (
                        <div key={n} style={styles.entryRowWrap}>
                          <button
                            style={styles.entryRow}
                            onClick={() =>
                              setViewPerson({
                                name: n,
                                hours: e.hours,
                                note: e.note,
                                dateText: selectedIso
                                  ? `${dayNumber(selectedIso)}. ${dayLabel(selectedIso, today)}`
                                  : "",
                              })
                            }
                          >
                            <span
                              style={{
                                ...styles.entryDot,
                                background: tierColor(freeBusyTier(e.hours)),
                              }}
                            />
                            <span style={styles.entryTextCol}>
                              <span style={styles.entryName}>
                                {n}
                                {n === name && (
                                  <span style={styles.entryYou}> (ti)</span>
                                )}
                                {quickStatus && (
                                  <span style={styles.entryQuickStatus}>
                                    {" "}
                                    - {quickStatus}
                                  </span>
                                )}
                              </span>
                              {e.note && (
                                <span style={styles.entryNoteText}>{e.note}</span>
                              )}
                            </span>
                            <ChevronRight size={15} color="var(--text-fainter)" />
                          </button>
                          {(n === name || isAdmin) && (
                            <button
                              style={styles.editEntryButton}
                              onClick={() => startEditing(iso, n)}
                              aria-label={`Uredi vnos – ${n}`}
                            >
                              <Pencil size={13} />
                            </button>
                          )}
                        </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}
            </div>
            </div>
          </div>

          {renderWhatsNewSection()}
        </div>

        {appFooter}

        {viewPersonModal}
        {photoLightbox}
        {profileModal}
        {photoNoticeModal}
        {deleteEventModal}
        {shareImageSnapshot}
        {shareImageModal}
      </div>
    );
  }

  // The phone's day list: always the same seven days, no "Pokaži še" --
  // everything further out is reached from the calendar under it.
  const listDays = baseDays.slice(0, DAYS_SHOWN);

  function renderDayCard(d, row) {
    const iso = d;
    const entries = dayData[iso] || {};
    const allEntries = Object.entries(entries).sort(([a], [b]) =>
      a === name ? -1 : b === name ? 1 : a.localeCompare(b)
    );
    // Whose two initials the row shows: everyone who has said they are
    // coming to one of the day's events. Who entered hours is a
    // different question and a quieter one -- it says when somebody
    // could come, where this says who is. It still has the entry rows
    // inside the open day, and the count below when there is no event
    // to answer for the row.
    //
    // A set, because a day can hold two events and somebody may be down
    // for both; their chip belongs on the row once.
    //
    // Shuffled with no place kept for you, or the same handful of names
    // lead every row, every day. The date is folded into the seed so
    // different days pick different people rather than all agreeing on
    // one pair.
    const dayAttendees = [
      ...new Set((dayEvents[iso] || []).flatMap((ev) => ev.attendees)),
    ];
    const dayChips = shuffleBySeed(
      dayAttendees,
      chipSeedRef.current + iso
    ).map((n) => [n, personColors[n] || NEUTRAL_BG]);
    const hiddenChips = dayChips.length - DAY_CHIPS_SHOWN;
    // On the desktop the card is only its header row: the day opens in the
    // panel beside the list, not under the row, so the row just marks which
    // day that is. Without an anchor id too -- the panel holds that one, and
    // two elements with it sent the scroll to whichever came first.
    const isOpen = row ? row.selected === iso : openDay === iso;
    const isToday = iso === today;
    // Only the header shrinks; an opened day's contents keep their size.
    const quiet = isQuietWeekday(iso);

    return (
      <div
        key={iso}
        id={row ? undefined : dayAnchorId(iso)}
        style={styles.dayCard(isToday, isOpen)}
      >
        <button
          style={quiet ? { ...styles.dayHeader, ...styles.dayHeaderQuiet } : styles.dayHeader}
          onClick={() => {
            if (!row) return openDayCard(iso);
            setCalMonth(monthOf(iso));
            selectDay(iso);
          }}
        >
          <div style={styles.dayDateBlock}>
            <div style={quiet ? { ...styles.dayNum, ...styles.dayNumQuiet } : styles.dayNum}>
              {dayNumber(d)}
            </div>
            <div style={quiet ? { ...styles.dayName, ...styles.dayNameQuiet } : styles.dayName}>
              {dayLabel(d, today)}
            </div>
            {/* A day picked from the full calendar can be months out,
                where "12 sob" alone no longer says which Saturday -- so any
                day outside this month carries its month. */}
            {monthOf(d) !== monthOf(today) && (
              <div style={styles.dayName}>{monthShort(d)}</div>
            )}
          </div>
          <div style={styles.dayPeople}>
            {/* The count stands in only on a day with no event at all.
                With an event but nobody signed up yet the row says
                nothing here -- "Še nihče ni vnesel" is about hours, and
                beside a Dogodek badge it would read as though it were
                about the event. */}
            {dayChips.length === 0 && !(dayEvents[iso]?.length > 0) ? (
              <span style={styles.noOne}>
                {entryCountLabel(allEntries.length)}
              </span>
            ) : (
              <>
                {dayChips.slice(0, DAY_CHIPS_SHOWN).map(([n, color]) => (
                  <PersonChip key={n} name={n} color={color} self={n === name} />
                ))}
                {hiddenChips > 0 && (
                  <span
                    style={styles.avatarChipMore}
                    title={`Še ${hiddenChips} prijavljenih`}
                  >
                    +{hiddenChips}
                  </span>
                )}
              </>
            )}
          </div>
          {/* Outside dayPeople on purpose: in there it trailed whatever
              avatars happened to be present and so landed in a different
              spot on every row. As a sibling it is pushed to the right
              by dayPeople's flex: 1 and lines up down the whole list. */}
          {dayEvents[iso]?.length > 0 && (
            <span style={styles.eventBadge}>Dogodek</span>
          )}
          {/* Friday to Sunday, the same three days that keep the tall row. An
              outline in the muted text colour rather than a fill: it sorts the
              week at a glance without competing with the pink Dogodek beside
              it, which is the badge that actually asks for attention. Last,
              next to the chevron, so it holds one column down the list
              whether or not a Dogodek sits to its left. */}
          {!quiet && <span style={styles.weekendBadge}>Vikend</span>}
          <ChevronRight
            size={18}
            color="var(--text-faint)"
            style={{
              transform: isOpen && !row ? "rotate(90deg)" : "none",
              transition: "transform 150ms ease",
              flexShrink: 0,
            }}
          />
        </button>

        {isOpen && !row && (
          <div style={styles.dayDetail}>
            {editingDay === iso ? (
              <>
                <div style={styles.gridHeaderRow}>
                  <div style={styles.sectionLabel}>
                    {editingPerson && editingPerson !== name
                      ? `Urnik – ${editingPerson}`
                      : "Tvoj urnik"}
                  </div>
                  <div style={styles.headerButtonGroup}>
                    <button style={styles.clearButton} onClick={clearDraft}>
                      <Eraser size={12} /> Počisti
                    </button>
                    {entries[editingPerson || name] && (
                      <button
                        style={styles.deleteButton}
                        onClick={() => deleteMySchedule(iso)}
                      >
                        <Trash2 size={12} /> Izbriši vnos
                      </button>
                    )}
                  </div>
                </div>

                <div style={styles.modeRow}>
                  <button
                    style={styles.pillButton(false, GREEN, GREEN_BG)}
                    onClick={() => fillWholeDay("free")}
                  >
                    Prost cel dan
                  </button>
                  <button
                    style={styles.pillButton(false, RED, RED_BG)}
                    onClick={() => fillWholeDay("busy")}
                  >
                    Zaseden cel dan
                  </button>
                </div>
                <div style={styles.modeRow}>
                  <button
                    style={styles.pillButton(paintMode === "free", GREEN, GREEN_BG)}
                    onClick={() => setPaintMode("free")}
                  >
                    Označi kot prost
                  </button>
                  <button
                    style={styles.pillButton(paintMode === "busy", RED, RED_BG)}
                    onClick={() => setPaintMode("busy")}
                  >
                    Označi kot zaseden
                  </button>
                </div>
                <p style={styles.hint}>
                  Klikni ali povleci čez ure. Enak klik na že označeno uro
                  jo počisti.
                </p>

                {showNoteInput ? (
                  <div style={styles.noteBlock}>
                    <textarea
                      autoFocus
                      style={styles.noteTextarea}
                      rows={2}
                      maxLength={140}
                      placeholder='npr. "sem za druženje", "na jošta", "bi šel kdo na pivo ob 18ih"'
                      value={myNote}
                      onChange={(e) => setMyNote(e.target.value)}
                    />
                    <button
                      style={styles.noteRemoveButton}
                      onClick={() => {
                        setMyNote("");
                        setShowNoteInput(false);
                      }}
                    >
                      Odstrani opombo
                    </button>
                  </div>
                ) : (
                  <button
                    style={styles.addNoteButton}
                    onClick={() => setShowNoteInput(true)}
                  >
                    <MessageSquare size={12} /> Dodaj opombo
                  </button>
                )}

                <div
                  ref={gridRef}
                  style={styles.hourGrid}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                >
                  {HOURS.map((h) => {
                    const state = myHours[h];
                    const bg =
                      state === "free" ? GREEN : state === "busy" ? RED : NEUTRAL_BG;
                    const text = state ? "#fff" : NEUTRAL_TEXT;
                    return (
                      <div
                        key={h}
                        data-hour={h}
                        onPointerDown={(e) => handlePointerDown(e, h)}
                        style={{
                          ...styles.hourCell,
                          background: bg,
                          color: text,
                        }}
                      >
                        {h}
                      </div>
                    );
                  })}
                </div>

                <div style={styles.editActionsRow}>
                  <button
                    style={styles.cancelButton}
                    onClick={() => {
                  setEditingDay(null);
                  setEditingPerson(null);
                }}
                  >
                    Prekliči
                  </button>
                  <button
                    style={styles.saveButton(false)}
                    onClick={() => saveMySchedule(iso)}
                  >
                    Shrani
                  </button>
                </div>
              </>
            ) : (
              <>
                {saved && (
                  <div style={styles.savedFlash}>Shranjeno ✓</div>
                )}

                {renderEventSection(iso)}

                {allEntries.length === 0 ? (
                  <div style={styles.emptyState}>
                    <p style={styles.emptyStateText}>
                      Še nihče ni vnesel, kdaj ima čas.
                    </p>
                    <button
                      style={styles.addButton}
                      onClick={() => startEditing(iso)}
                    >
                      Dodaj vnos
                    </button>
                  </div>
                ) : (
                  <div style={styles.peopleSection}>
                    <div style={styles.sectionLabel}>Vneseni vnosi</div>
                    {allEntries.map(([n, e]) => {
                      const quickStatus = quickStatusText(
                        e.hours,
                        dayLabel(d, today)
                      );
                      return (
                      <div key={n} style={styles.entryRowWrap}>
                        <button
                          style={styles.entryRow}
                          onClick={() =>
                            setViewPerson({
                              name: n,
                              hours: e.hours,
                              note: e.note,
                              dateText: `${dayNumber(d)}. ${dayLabel(d, today)}`,
                            })
                          }
                        >
                          <span
                            style={{
                              ...styles.entryDot,
                              background: tierColor(freeBusyTier(e.hours)),
                            }}
                          />
                          <span style={styles.entryTextCol}>
                            <span style={styles.entryName}>
                              {n}
                              {n === name && (
                                <span style={styles.entryYou}> (ti)</span>
                              )}
                              {quickStatus && (
                                <span style={styles.entryQuickStatus}>
                                  {" "}
                                  - {quickStatus}
                                </span>
                              )}
                            </span>
                            {e.note && (
                              <span style={styles.entryNoteText}>{e.note}</span>
                            )}
                          </span>
                          <ChevronRight size={15} color="var(--text-fainter)" />
                        </button>
                        {(n === name || isAdmin) && (
                          <button
                            style={styles.editEntryButton}
                            onClick={() => startEditing(iso, n)}
                            aria-label={`Uredi vnos – ${n}`}
                          >
                            <Pencil size={13} />
                          </button>
                        )}
                      </div>
                      );
                    })}
                    {!entries[name] && (
                      <button
                        style={styles.addButtonSecondary}
                        onClick={() => startEditing(iso)}
                      >
                        + Dodaj svoj vnos
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={styles.page}>
      {appHeader}

      {/* Above the event strip, not below it: the form belongs to the
          greeting the pencil sits in, and opening it under a strip that is
          itself sliding every 6s put it somewhere the eye had just left. */}
      {!showProfile && nameEditRow}
      {!showProfile && nameClashRow}

      {recentEventsRow}

      {todayPhotoStrip}

      {reminderStrip}

      {error && <div style={styles.errorBanner}>{error}</div>}

      {refreshing && (
        <div style={styles.legend}>
          <span style={styles.syncLabel}>sinhroniziram …</span>
        </div>
      )}

      {/* The seven days are a look at the week, not the calendar -- that
          name belongs to the month grid under them, which is the calendar. */}
      <div style={styles.recentEventsHeading}>Pregled tedna</div>

      <div style={styles.list}>
        {listDays.map((d) => renderDayCard(d))}
        {/* A day from beyond the seven sits apart, under a line, so it is
            plain that it was picked rather than that the list skipped ahead. */}
        {pickedDay && !listDays.includes(pickedDay) && (
          <>
            <div style={styles.pickedDivider}>
              <span style={styles.pickedDividerLine} />
              Izbran dan
              <span style={styles.pickedDividerLine} />
            </div>
            {renderDayCard(pickedDay)}
          </>
        )}
        {/* Always open, right under the last day. It began behind a button
            that only appeared once the list was expanded, then behind one
            that was always there -- and either way it was a tap between you
            and a day next month. Picking a day leaves it open: the day gets
            its card under the divider above and scrolls into view, and the
            calendar is still here for the next one. Under a heading of its
            own, so it reads as the next section rather than as the week's
            last card. */}
      </div>

      <div style={styles.calendarHeading}>Koledar dogodkov</div>

      <div style={styles.list}>
        {renderMonthCalendar(openDay, openEventDay, true)}
      </div>

      {renderWhatsNewSection()}

      {appFooter}

      {viewPersonModal}
      {photoLightbox}
      {profileModal}
      {photoNoticeModal}
      {deleteEventModal}
      {shareImageSnapshot}
      {shareImageModal}
    </div>
  );
}
