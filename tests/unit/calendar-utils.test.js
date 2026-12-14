const { test } = require("node:test");
const assert = require("node:assert/strict");
const { loadCalendarModule } = require("../support/load-calendar-module.js");

const m = loadCalendarModule();

test("splitDuration: en dash (current format)", () => {
  assert.deepEqual(m.splitDuration("20:00–22:00"), { start: "20:00", end: "22:00" });
});

test("splitDuration: plain hyphen with spaces (legacy format)", () => {
  // Regression: real event "Odbojka" was stored as "20:00 - 22:00" before the
  // en-dash format was standardized. Editing it must still prefill the time
  // inputs instead of leaving them blank.
  assert.deepEqual(m.splitDuration("20:00 - 22:00"), { start: "20:00", end: "22:00" });
});

test("splitDuration: single time, no end", () => {
  assert.deepEqual(m.splitDuration("18:00"), { start: "18:00", end: "" });
});

test("splitDuration: empty/undefined", () => {
  assert.deepEqual(m.splitDuration(""), { start: "", end: "" });
  assert.deepEqual(m.splitDuration(undefined), { start: "", end: "" });
});

test("weekdayFull: full lower-case Slovenian weekday", () => {
  assert.equal(m.weekdayFull("2026-08-22"), "sobota");
  assert.equal(m.weekdayFull("2026-08-23"), "nedelja");
});

test("eventWhenLabel: single time, range, legacy hyphen, and no time", () => {
  // 2026-08-23 is a Sunday (2026-08-22 is Saturday, per shortDateLabel above).
  // The weekday leads the line, so it is capitalised -- including "Četrtek".
  assert.equal(m.eventWhenLabel("2026-08-23", "21:00"), "Nedelja, 23.8 ob 21:00");
  assert.equal(m.eventWhenLabel("2026-08-27", "21:00"), "Četrtek, 27.8 ob 21:00");
  assert.equal(
    m.eventWhenLabel("2026-08-23", "20:00–21:00"),
    "Nedelja, 23.8 od 20:00 – 21:00"
  );
  // A legacy duration stored with a plain hyphen still formats as a range.
  assert.equal(
    m.eventWhenLabel("2026-08-23", "20:00 - 21:00"),
    "Nedelja, 23.8 od 20:00 – 21:00"
  );
  // No time set: the date still stands on its own.
  assert.equal(m.eventWhenLabel("2026-08-23", ""), "Nedelja, 23.8");
  assert.equal(m.eventWhenLabel("2026-08-23", undefined), "Nedelja, 23.8");
});

test("decodeEvent: legacy empty id is preserved, not coerced to null/undefined", () => {
  // Regression: three real events in the shared calendar were created before
  // per-day event ids existed, so their storage key has no id suffix and
  // decodeEvent is called with id === "". Any code downstream that checks
  // "id ? ... : null" instead of "id != null ? ... : null" silently treats
  // this as "no id" and loses the event.
  const raw = JSON.stringify({
    title: "Odbojka",
    description: "Poden",
    duration: "20:00 - 22:00",
    createdBy: "Žiga Tomše",
    attendees: ["Žiga Tomše"],
  });
  const ev = m.decodeEvent(raw, "");
  assert.equal(ev.id, "");
  assert.equal(ev.title, "Odbojka");
  assert.equal(ev.createdBy, "Žiga Tomše");
  assert.deepEqual(ev.attendees, ["Žiga Tomše"]);
});

test("decodeEvent: invalid JSON returns null", () => {
  assert.equal(m.decodeEvent("not json", "123"), null);
});

test("decodeEvent: keyword defaults to empty string when absent (older events)", () => {
  const raw = JSON.stringify({ title: "Brez ključne besede", createdBy: "X", attendees: [] });
  const ev = m.decodeEvent(raw, "1");
  assert.equal(ev.keyword, "");
});

test("decodeEvent: keyword round-trips", () => {
  const raw = JSON.stringify({ title: "Odbojka", keyword: "šport", createdBy: "X", attendees: [] });
  const ev = m.decodeEvent(raw, "1");
  assert.equal(ev.keyword, "šport");
});

test("eventKey: legacy id (empty string) round-trips through the key format", () => {
  const key = m.eventKey("2026-08-27", "");
  assert.equal(key, "avail:2026-08-27:__event__");
  assert.equal(m.isoFromKey(key), "2026-08-27");
  assert.equal(m.personFromKey(key), "__event__");
});

test("eventKey: normal id", () => {
  const key = m.eventKey("2026-08-27", "1699999999999");
  assert.equal(key, "avail:2026-08-27:__event__1699999999999");
});

test("eventImageFileName: dated + slugged title, šumniki folded, blank falls back", () => {
  assert.equal(
    m.eventImageFileName("2026-09-15", "Odbojka ob Savi"),
    "2026-09-15-odbojka-ob-savi.png"
  );
  assert.equal(
    m.eventImageFileName("2026-09-15", "Čevapi & Žar"),
    "2026-09-15-cevapi-zar.png"
  );
  assert.equal(m.eventImageFileName("2026-09-15", ""), "2026-09-15-neznano.png");
});

test("eventShareHash / parseEventShareHash round-trip", () => {
  const hash = m.eventShareHash("2026-09-15", "1737000000000");
  assert.equal(hash, "#e=2026-09-15:1737000000000");
  assert.deepEqual(m.parseEventShareHash(hash), {
    iso: "2026-09-15",
    id: "1737000000000",
  });
  // A location.hash read back without the leading "#" must still parse.
  assert.deepEqual(m.parseEventShareHash("e=2026-09-15:1737000000000"), {
    iso: "2026-09-15",
    id: "1737000000000",
  });
});

test("parseEventShareHash: rejects anything that is not an event link", () => {
  // A plain "#<iso>" push-notification hash is handled by the other branch of
  // the auto-open effect, not this one -- it must not match here.
  assert.equal(m.parseEventShareHash("#2026-09-15"), null);
  assert.equal(m.parseEventShareHash("#e=2026-09-15"), null);
  assert.equal(m.parseEventShareHash("#e=2026-9-15:12"), null);
  assert.equal(m.parseEventShareHash("#e=2026-09-15:notanid"), null);
  assert.equal(m.parseEventShareHash(""), null);
  assert.equal(m.parseEventShareHash(null), null);
});

test("encodeHours / decodeHours round-trip", () => {
  const hours = Array(24).fill(null);
  hours[9] = "free";
  hours[10] = "free";
  hours[18] = "busy";
  const encoded = m.encodeHours(hours);
  assert.equal(encoded.length, 24);
  assert.deepEqual(m.decodeHours(encoded), hours);
});

test("decodeHours: legacy whole-day formats", () => {
  assert.deepEqual(m.decodeHours("free"), Array(24).fill("free"));
  assert.deepEqual(m.decodeHours("busy"), Array(24).fill("busy"));
});

test("decodeHours: legacy window JSON format", () => {
  const raw = JSON.stringify({ type: "window", from: 9, to: 12, mode: "busy" });
  const hours = m.decodeHours(raw);
  assert.equal(hours[8], null);
  assert.equal(hours[9], "busy");
  assert.equal(hours[11], "busy");
  assert.equal(hours[12], null);
});

test("decodeHours: empty/garbage falls back to blank", () => {
  assert.deepEqual(m.decodeHours(""), m.blankHours());
  assert.deepEqual(m.decodeHours("garbage"), m.blankHours());
});

test("encodeEntry / decodeEntry round-trip with a note", () => {
  const entry = { hours: m.blankHours(), note: "na jošta | z vejico in črko č" };
  entry.hours[10] = "free";
  const encoded = m.encodeEntry(entry);
  const decoded = m.decodeEntry(encoded);
  assert.deepEqual(decoded.hours, entry.hours);
  assert.equal(decoded.note, entry.note);
});

test("encodeEntry: blank note is omitted (no trailing separator)", () => {
  const encoded = m.encodeEntry({ hours: m.blankHours(), note: "  " });
  assert.equal(encoded.includes("|"), false);
});

test("normalizeName: trims, collapses whitespace, capitalizes each part", () => {
  assert.equal(m.normalizeName("  tina  ", "brdnik"), "Tina Brdnik");
  assert.equal(m.normalizeName("žiga", "tomše"), "Žiga Tomše");
});

test("hasSurname", () => {
  assert.equal(m.hasSurname("Žiga Tomše"), true);
  assert.equal(m.hasSurname("Žiga"), false);
  assert.equal(m.hasSurname(""), false);
});

test("splitName", () => {
  assert.deepEqual(m.splitName("Žiga Tomše"), { first: "Žiga", last: "Tomše" });
  assert.deepEqual(m.splitName("Žiga"), { first: "Žiga", last: "" });
});

test("personFromKey: names containing a colon survive the round trip", () => {
  assert.equal(m.personFromKey("avail:2026-08-27:Ime: s dvopičjem"), "Ime: s dvopičjem");
  assert.equal(m.personFromKey("avail:2026-08-27"), null);
});

test("addDays / dayLabel across a DST-adjacent date", () => {
  // Ljubljana switches to CEST on the last Sunday of March; date math is done
  // at UTC midnight so this must not skip or repeat a day.
  assert.equal(m.addDays("2026-03-28", 1), "2026-03-29");
  assert.equal(m.addDays("2026-03-29", 1), "2026-03-30");
});

test("shortDateLabel: weekday abbrev + day.month, no leading zeros", () => {
  assert.equal(m.shortDateLabel("2026-08-22"), "sob. 22.8");
  assert.equal(m.shortDateLabel("2026-02-01"), "ned. 1.2");
});

test("dayLabel: Danes/Jutri override weekday names", () => {
  const today = "2026-08-27";
  assert.equal(m.dayLabel(today, today), "Danes");
  assert.equal(m.dayLabel(m.addDays(today, 1), today), "Jutri");
});

test("freeBusyTier / dominantStatus / groupSegments", () => {
  const allFree = Array(24).fill("free");
  const allBusy = Array(24).fill("busy");
  const mixed = m.blankHours();
  mixed[8] = "busy";
  mixed[9] = "busy";
  mixed[14] = "free";

  assert.equal(m.freeBusyTier(allFree), "free");
  assert.equal(m.freeBusyTier(allBusy), "busy");
  assert.equal(m.freeBusyTier(mixed), "partial");

  assert.equal(m.dominantStatus(mixed), "busy"); // 2 busy vs 1 free
  assert.equal(m.dominantStatus(m.blankHours()), null);

  assert.deepEqual(m.groupSegments(mixed), [
    { from: 8, to: 10, status: "busy" },
    { from: 14, to: 15, status: "free" },
  ]);
});

test("initials / capitalize / fmtHour / entryCountLabel", () => {
  assert.equal(m.initials("Žiga Tomše"), "ŽT");
  assert.equal(m.capitalize("žiga"), "Žiga");
  assert.equal(m.fmtHour(9), "09:00");
  assert.equal(m.entryCountLabel(0), "Še nihče ni vnesel");
  assert.equal(m.entryCountLabel(1), "1 vnos");
  assert.equal(m.entryCountLabel(3), "3 vnosi");
  assert.equal(m.entryCountLabel(7), "7 vnosov");
});

test("assignEventColors: no two cards on screen share a color", () => {
  // Twelve is the palette size, i.e. the worst case that still has to come
  // out clean. Plain hashing does not: several of these titles collide.
  const titles = [
    "SUP na Savi", "Odbojka", "Hribi", "Plezanje", "Pica", "Kino",
    "Kolesarjenje", "Tek ob Savi", "Rojstni dan", "Koncert", "Savna", "Piknik",
  ];
  const events = titles.map((title, i) => ({ id: String(i), title }));

  const colors = m.assignEventColors(events);
  assert.equal(colors.length, titles.length);
  assert.equal(new Set(colors).size, titles.length, "a color was reused");
});

test("assignEventColors: stable for an unchanged list, and survives overflow", () => {
  const events = [
    { id: "1", title: "SUP na Savi" },
    { id: "2", title: "Odbojka" },
    { id: "3", title: "Hribi" },
  ];
  assert.deepEqual(m.assignEventColors(events), m.assignEventColors(events));

  // The first event is the one that can never be bumped -- nothing is taken
  // when it is dealt -- so it is where the hashed hue is guaranteed to survive
  // contact with a list, and that hue is what keeps a card's color steady
  // across refreshes. Later ones may be pushed along by a collision; that is
  // the assignment doing its job, not a failure.
  assert.equal(m.assignEventColors(events)[0], m.assignEventColors([events[0]])[0]);
  assert.equal(new Set(m.assignEventColors(events)).size, events.length);

  // Past the palette repeats are unavoidable; it must still colour every card.
  const many = Array.from({ length: 30 }, (_, i) => ({ id: String(i), title: `Dogodek ${i}` }));
  const overflow = m.assignEventColors(many);
  assert.equal(overflow.length, 30);
  assert.ok(overflow.every((c) => typeof c === "string" && c.length > 0));
});

test("eventsNearestFirst: soonest date first, then start time, then id", () => {
  const dayEvents = {
    // Deliberately not in key order: Object.entries follows insertion order
    // for string keys, so the sort has to do the work, not the map.
    "2026-08-30": [{ id: "5", title: "SUP na Savi", duration: "13:00–16:00" }],
    "2026-08-23": [
      { id: "9", title: "Hribi pozno", duration: "18:00–20:00" },
      { id: "2", title: "Hribi zgodaj", duration: "07:00–15:00" },
    ],
    "2026-08-27": [{ id: "7", title: "Odbojka", duration: "20:00–22:00" }],
  };

  assert.deepEqual(
    m.eventsNearestFirst(dayEvents).map((ev) => ev.title),
    ["Hribi zgodaj", "Hribi pozno", "Odbojka", "SUP na Savi"]
  );
});

test("eventsNearestFirst: total order, so card colors can't shuffle on rerender", () => {
  // Same day, same start time: only the id can separate these two, and it has
  // to, or their positions (and therefore their colors) flip between renders.
  const dayEvents = {
    "2026-08-23": [
      { id: "20", title: "Drugi", duration: "10:00–11:00" },
      { id: "10", title: "Prvi", duration: "10:00–11:00" },
    ],
  };
  assert.deepEqual(
    m.eventsNearestFirst(dayEvents).map((ev) => ev.title),
    ["Prvi", "Drugi"]
  );

  // A legacy event stored with a blank id sorts as 0 rather than NaN, which
  // would make the comparator return NaN and leave the order undefined.
  const withLegacy = {
    "2026-08-23": [
      { id: "10", title: "Novi", duration: "10:00–11:00" },
      { id: "", title: "Legacy", duration: "10:00–11:00" },
    ],
  };
  assert.deepEqual(
    m.eventsNearestFirst(withLegacy).map((ev) => ev.title),
    ["Legacy", "Novi"]
  );
});

test("shuffleBySeed: same seed is stable, different seeds reorder", () => {
  const names = ["Tina Brdnik", "Jernej Veber", "Žiga Tomše", "Andrej Kalan"];

  // Stability is the whole reason this is a hash and not Math.random(): the
  // day rows re-render constantly, and a fresh order each time would make the
  // chips jitter in place.
  assert.deepEqual(m.shuffleBySeed(names, "abc"), m.shuffleBySeed(names, "abc"));

  // Same members, just reordered -- and the input is left alone.
  const copy = [...names];
  const shuffled = m.shuffleBySeed(copy, "abc");
  assert.deepEqual([...shuffled].sort(), [...names].sort());
  assert.deepEqual(copy, names);

  // Input order must not leak into the result, or "who is first in storage"
  // would still decide who leads.
  assert.deepEqual(
    m.shuffleBySeed([...names].reverse(), "abc"),
    m.shuffleBySeed(names, "abc")
  );
});

test("shuffleBySeed: every name gets to lead across seeds", () => {
  // The point of the whole change: no single person should be pinned to the
  // front. Over a spread of seeds each of the four should lead sometimes.
  const names = ["Tina Brdnik", "Jernej Veber", "Žiga Tomše", "Andrej Kalan"];
  const leaders = new Set();
  for (let i = 0; i < 200; i++) leaders.add(m.shuffleBySeed(names, `seed${i}`)[0]);
  assert.deepEqual([...leaders].sort(), [...names].sort());
});

test("assignPersonColors: the four reserved names keep their own color", () => {
  const colors = m.assignPersonColors([
    "Andrej Kalan", "Žiga Tomše", "Jernej Veber", "Tina Brdnik", "Nova Oseba",
  ]);
  assert.equal(colors["Tina Brdnik"], "#D97AA0"); // roza
  assert.equal(colors["Jernej Veber"], "#B5651D"); // temna oranžna
  assert.equal(colors["Žiga Tomše"], "#3A6EA5"); // modra
  assert.equal(colors["Andrej Kalan"], "#C9A227"); // rumena

  // A newcomer must not be handed a reserved color while others are free.
  const reserved = ["#D97AA0", "#B5651D", "#3A6EA5", "#C9A227"];
  assert.ok(!reserved.includes(colors["Nova Oseba"]));
});

test("assignPersonColors: distinct per person, and independent of input order", () => {
  const names = [
    "Tina Brdnik", "Jernej Veber", "Žiga Tomše", "Andrej Kalan",
    "Ana Kovac", "Bojan Zupan", "Cilka Novak", "Dejan Horvat",
  ];
  const colors = m.assignPersonColors(names);
  assert.equal(new Set(Object.values(colors)).size, names.length, "a color was reused");

  // Reading order and duplicates must not change who gets what -- the same
  // person appears once per day they entered, in whatever order storage
  // returns them.
  assert.deepEqual(m.assignPersonColors([...names].reverse()), colors);
  assert.deepEqual(m.assignPersonColors([...names, ...names]), colors);
});

test("assignPersonColors: past twelve people it still colors everyone", () => {
  const many = Array.from({ length: 20 }, (_, i) => `Oseba ${i}`);
  const colors = m.assignPersonColors(many);
  assert.equal(Object.keys(colors).length, 20);
  assert.ok(Object.values(colors).every((c) => /^#[0-9A-F]{6}$/i.test(c)));
});

test("comment keys round-trip, including events with no id", () => {
  const key = m.commentKey("2026-08-23", "1787319640431", "1787319999000");
  assert.equal(key, "avail:2026-08-23:__comment__1787319640431:1787319999000");
  assert.equal(m.isoFromKey(key), "2026-08-23");
  assert.deepEqual(m.parseCommentPerson(m.personFromKey(key)), {
    eventId: "1787319640431",
    commentId: "1787319999000",
  });

  // Events created before per-day ids existed have an empty id. Splitting the
  // person part on the *first* colon would read that as no event id at all
  // and drop the comment; splitting on the last one keeps it.
  const legacy = m.commentKey("2026-08-23", "", "1787319999000");
  assert.deepEqual(m.parseCommentPerson(m.personFromKey(legacy)), {
    eventId: "",
    commentId: "1787319999000",
  });

  // An entry key for a person, not a comment.
  assert.equal(m.parseCommentPerson("Žiga Tomše"), null);
  // Marker present but nothing after the colon.
  assert.equal(m.parseCommentPerson("__comment__123:"), null);
});

test("encodeComment / decodeComment survive a round trip and bad input", () => {
  const raw = m.encodeComment({ author: "Tina Brdnik", text: "Se vidimo ob 7 :)" });
  assert.deepEqual(m.decodeComment(raw, "42"), {
    id: "42",
    author: "Tina Brdnik",
    text: "Se vidimo ob 7 :)",
  });

  assert.equal(m.decodeComment("not json", "1"), null);
  // A row that parses but carries no text is not a comment.
  assert.equal(m.decodeComment('{"author":"X"}', "1"), null);
});

test("sortComments: oldest first, and the input is left alone", () => {
  const list = [
    { id: "300", author: "C", text: "tretji" },
    { id: "100", author: "A", text: "prvi" },
    { id: "200", author: "B", text: "drugi" },
  ];
  assert.deepEqual(m.sortComments(list).map((c) => c.text), ["prvi", "drugi", "tretji"]);
  assert.equal(list[0].text, "tretji");
});

test("nextMonth / prevMonth: step across the year boundary", () => {
  assert.equal(m.nextMonth("2026-10"), "2026-11");
  assert.equal(m.nextMonth("2026-12"), "2027-01");
  assert.equal(m.prevMonth("2027-01"), "2026-12");
  assert.equal(m.prevMonth("2026-10"), "2026-09");
});

test("lastDayOfMonth: month lengths, leap February included", () => {
  assert.equal(m.lastDayOfMonth("2026-10"), "2026-10-31");
  assert.equal(m.lastDayOfMonth("2026-11"), "2026-11-30");
  assert.equal(m.lastDayOfMonth("2026-02"), "2026-02-28");
  assert.equal(m.lastDayOfMonth("2028-02"), "2028-02-29");
});

test("monthGridCells: Monday-first padding, then every date", () => {
  // 2026-10-01 is a Thursday: three blanks (pon, tor, sre) before it.
  const oct = m.monthGridCells("2026-10");
  assert.deepEqual(oct.slice(0, 4), [null, null, null, "2026-10-01"]);
  assert.equal(oct.length, 3 + 31);
  assert.equal(oct[oct.length - 1], "2026-10-31");
  // 2026-06-01 is a Monday: no padding at all.
  assert.equal(m.monthGridCells("2026-06")[0], "2026-06-01");
  // 2026-11-01 is a Sunday: six blanks, the 1st in the last column.
  assert.equal(m.monthGridCells("2026-11").indexOf("2026-11-01"), 6);
});

test("monthShort: lower-case three-letter month", () => {
  assert.equal(m.monthShort("2026-12-05"), "dec");
  assert.equal(m.monthShort("2026-08-01"), "avg");
});

test("accountName: the account's name in the hub's shapes, surname required", () => {
  assert.equal(
    m.accountName({ user_metadata: { first_name: "žiga", last_name: " škater " } }),
    "Žiga Škater"
  );
  assert.equal(m.accountName({ user_metadata: { full_name: "Tina Brdnik" } }), "Tina Brdnik");
  // A first name alone is not enough -- the name screen asks for the rest.
  assert.equal(m.accountName({ user_metadata: { first_name: "Žiga" } }), "");
  // Older accounts have no name at all; the tests' fake session has no user.
  assert.equal(m.accountName({ user_metadata: {} }), "");
  assert.equal(m.accountName(undefined), "");
});

test("archiveInitialLower: six whole months, this one included", () => {
  assert.equal(m.archiveInitialLower("2026-10-18"), "2026-05-01");
  // Across the turn of the year.
  assert.equal(m.archiveInitialLower("2027-02-03"), "2026-09-01");
  assert.equal(m.archiveInitialLower("2026-06-01"), "2026-01-01");
});

test("isQuietWeekday: Monday to Thursday only, Friday is weekend", () => {
  // 2026-10-19 is a Monday.
  assert.equal(m.isQuietWeekday("2026-10-19"), true);
  assert.equal(m.isQuietWeekday("2026-10-22"), true); // četrtek
  assert.equal(m.isQuietWeekday("2026-10-23"), false); // petek
  assert.equal(m.isQuietWeekday("2026-10-24"), false); // sobota
  assert.equal(m.isQuietWeekday("2026-10-25"), false); // nedelja
});

test("decodeEvent: place, and none on events saved before it existed", () => {
  assert.equal(
    m.decodeEvent(JSON.stringify({ title: "Pivo", place: "Pri Jerneju" }), "1").place,
    "Pri Jerneju"
  );
  assert.equal(m.decodeEvent(JSON.stringify({ title: "Pivo" }), "1").place, "");
});

test("carKey/parseCarPerson: round trip", () => {
  const key = m.carKey("2026-12-20", "1700000000000", "1700000000123");
  assert.equal(key, "avail:2026-12-20:__car__1700000000000:1700000000123");
  assert.deepEqual(m.parseCarPerson(m.personFromKey(key)), {
    eventId: "1700000000000",
    carId: "1700000000123",
  });
});

test("seatKey/parseSeatPerson: a name with a colon and č survives", () => {
  // The person sits in the key, and parseMarkedPerson splits on the last
  // colon -- unencoded, "Žiga: šofer" would come back as a different event id.
  const key = m.seatKey("2026-12-20", "1700000000000", "Žiga: šofer Čeh");
  assert.equal(m.isoFromKey(key), "2026-12-20");
  assert.deepEqual(m.parseSeatPerson(m.personFromKey(key)), {
    eventId: "1700000000000",
    person: "Žiga: šofer Čeh",
  });
});

test("decodeCar: empty name rejected, seats clamped to 1..9", () => {
  assert.equal(m.decodeCar(JSON.stringify({ name: "  ", seats: 4 }), "1"), null);
  assert.equal(m.decodeCar("not json", "1"), null);
  assert.equal(m.decodeCar(JSON.stringify({ name: "Golf", seats: 40 }), "1").seats, 9);
  assert.equal(m.decodeCar(JSON.stringify({ name: "Golf", seats: 0 }), "1").seats, 1);
  assert.equal(m.decodeCar(JSON.stringify({ name: "Golf", seats: "x" }), "1").seats, 1);
  assert.deepEqual(m.decodeCar(m.encodeCar({ name: "Golf", seats: 5 }), "7"), {
    id: "7",
    name: "Golf",
    seats: 5,
  });
});

test("decodeSeat: needs a car id", () => {
  assert.equal(m.decodeSeat(JSON.stringify({ at: 5 }), "Ana"), null);
  assert.deepEqual(m.decodeSeat(m.encodeSeat({ car: "3", at: 5 }), "Ana"), {
    person: "Ana",
    car: "3",
    at: 5,
    guest: false,
  });
});

test("seats typed in by hand: guest flag round-trips and is listed per car", () => {
  const raw = m.encodeSeat({ car: "3", at: 5, guest: true });
  assert.equal(m.decodeSeat(raw, "Babi").guest, true);
  // An ordinary seat writes no flag at all.
  assert.equal(JSON.parse(m.encodeSeat({ car: "3", at: 5 })).guest, undefined);
  const [car] = m.carsWithSeats(
    [{ id: "3", name: "Golf", seats: 4 }],
    [
      { person: "Ana", car: "3", at: 1, guest: false },
      { person: "Babi", car: "3", at: 2, guest: true },
    ]
  );
  assert.deepEqual(car.riders, ["Ana", "Babi"]);
  assert.deepEqual(car.guests, ["Babi"]);
});

test("carsWithSeats: riders by arrival, orphans dropped, overflow kept", () => {
  const cars = [
    { id: "20", name: "Drugi", seats: 1 },
    { id: "10", name: "Prvi", seats: 3 },
  ];
  const seats = [
    { person: "Bor", car: "10", at: 300 },
    { person: "Ana", car: "10", at: 100 },
    { person: "Cene", car: "99", at: 50 }, // car deleted mid-tap
    { person: "Dan", car: "20", at: 10 },
    { person: "Eva", car: "20", at: 11 }, // raced Dan for the last seat
  ];
  const out = m.carsWithSeats(cars, seats);
  assert.deepEqual(out.map((c) => c.id), ["10", "20"]);
  assert.deepEqual(out[0].riders, ["Ana", "Bor"]);
  assert.deepEqual(out[1].riders, ["Dan", "Eva"]);
});

test("decodeEvent: transport off on events saved before it existed", () => {
  assert.equal(m.decodeEvent(JSON.stringify({ title: "x" }), "1").transport, false);
  assert.equal(m.decodeEvent(JSON.stringify({ title: "x", transport: true }), "1").transport, true);
});

test("decodeEvent: createdById, and empty on events saved before it existed", () => {
  // The push sender matches the creator by account id where it can; an older
  // event without one must decode to "" (not undefined) so it falls back to
  // the name match instead of comparing against a missing value.
  assert.equal(
    m.decodeEvent(JSON.stringify({ title: "Pivo", createdBy: "Žiga", createdById: "u-1" }), "1")
      .createdById,
    "u-1"
  );
  assert.equal(m.decodeEvent(JSON.stringify({ title: "Pivo", createdBy: "Žiga" }), "1").createdById, "");
});

test("formatAccountDate: Slovenian short date, empty for missing or bad input", () => {
  assert.equal(m.formatAccountDate("2026-08-22T16:23:47Z"), "22. 8. 2026");
  assert.equal(m.formatAccountDate(""), "");
  assert.equal(m.formatAccountDate(null), "");
  assert.equal(m.formatAccountDate("not a date"), "");
});

test("passwordProblem: length first, then match", () => {
  assert.equal(m.passwordProblem("", ""), "Geslo mora imeti vsaj 6 znakov.");
  assert.equal(m.passwordProblem("abc12", "abc12"), "Geslo mora imeti vsaj 6 znakov.");
  assert.equal(m.passwordProblem("abc123", "abc124"), "Gesli se ne ujemata.");
  assert.equal(m.passwordProblem("abc123", "abc123"), "");
});
