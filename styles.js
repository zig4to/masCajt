// Accent colors and every neutral/text/border/background color in the
// `styles` object below are CSS custom properties, not literal hex values,
// so the whole app re-themes just by swapping which :root[data-theme=...]
// block is active (see THEME_CSS / applyTheme in skupni-koledar.jsx) -- no
// per-render style recomputation needed.
export const GREEN = "var(--green)";
export const GREEN_BG = "var(--green-bg)";
export const ORANGE = "var(--orange)";
export const ORANGE_BG = "var(--orange-bg)";
export const RED = "var(--red)";
export const RED_BG = "var(--red-bg)";
export const PINK = "var(--pink)";
export const NEUTRAL_BG = "var(--divider)";
export const NEUTRAL_TEXT = "var(--neutral-text)";

// Shared by the plain chip and its clickable variant so the two cannot drift
// apart -- they have to stay pixel-identical, since the only thing marking one
// as interactive is the cursor.
function avatarChipStyle(color) {
  return {
    width: 26,
    height: 26,
    borderRadius: "50%",
    background: color,
    color: "#fff",
    fontSize: 10.5,
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    // An element shrinking away under the cursor reads to the browser like
    // the start of a drag-select, which paints a highlight across the
    // initials. There is nothing here worth selecting anyway.
    userSelect: "none",
    WebkitUserSelect: "none",
  };
}

// Saying yes to an event, or taking it back, moves exactly one chip on a card
// that is otherwise unchanged -- easy to miss, and on a shared calendar the
// whole point is knowing it registered. So the chip pops in and shrinks away
// instead of blinking in and out.
//
// The @keyframes themselves are in THEME_CSS: inline styles cannot declare
// them. Only the choice of which one runs lives here, so the timings stay
// with the rest of the visual language rather than in the click handler --
// which also needs the exit duration, to wait out the animation before the
// chip is dropped from state.
export const CHIP_ENTER_MS = 260;
export const CHIP_EXIT_MS = 170;

export function chipAnimation(state) {
  if (state === "in") {
    // Overshoot on the way in: the chip settles slightly past full size
    // before landing, which reads as an arrival rather than a repaint.
    return { animation: `chipIn ${CHIP_ENTER_MS}ms cubic-bezier(0.34, 1.56, 0.64, 1)` };
  }
  if (state === "out") {
    // "forwards" holds the last frame, so the chip cannot flash back to full
    // size in the gap between the animation ending and React unmounting it.
    return { animation: `chipOut ${CHIP_EXIT_MS}ms ease-in forwards` };
  }
  return null;
}

const inputSmallStyle = {
  flex: 1,
  minWidth: 0,
  boxSizing: "border-box",
  padding: "9px 12px",
  fontSize: 14,
  borderRadius: 10,
  border: "1.5px solid var(--border-input)",
  outline: "none",
  background: "var(--input-bg)",
  color: "var(--text)",
};

// The two small labels inside an event card -- "Potrdi udeležbo" beside the
// confirm button and "Pridejo:" in front of the chips -- sit a few lines apart
// and have to read as the same kind of text, so they share one definition
// rather than two copies free to drift.
const eventCardLabel = {
  fontSize: 12.5,
  fontWeight: 600,
  color: "var(--text-secondary)",
};

// One height for every row of the event form -- fields, toggles, the
// checkbox, the share buttons -- so the form lines up as a column of equal
// rows. 46px: a comfortable thumb target that still fits a phone's card.
const EVENT_FIELD_HEIGHT = 46;

export const styles = {
  page: {
    minHeight: "100vh",
    // A column so the footer can be pushed to the bottom of a short page,
    // and no bottom padding: that padding was page background sitting under
    // the footer, which is exactly the gap a footer is supposed to close.
    display: "flex",
    flexDirection: "column",
    background: "var(--bg)",
    fontFamily:
      "'Rubik', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
    color: "var(--text)",
  },
  centerScreen: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "var(--bg)",
    fontFamily:
      "'Rubik', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
    padding: 20,
  },
  appLoader: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 18,
  },
  // The rail the bar runs along. Positioned and clipped, because the bar
  // is absolute inside it and starts and ends outside its ends.
  appLoaderTrack: {
    position: "relative",
    overflow: "hidden",
    width: 190,
    height: 5,
    borderRadius: 999,
    background: GREEN_BG,
  },
  appLoaderName: {
    fontSize: 11,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.14em",
    color: "var(--text-muted)",
  },
  installCard: {
    width: "100%",
    maxWidth: 420,
    display: "flex",
    flexDirection: "column",
    gap: 18,
    padding: 24,
    borderRadius: 18,
    background: "var(--card-bg)",
    border: "1px solid var(--border)",
    boxShadow: "0 24px 48px -28px rgba(20, 30, 25, 0.45)",
  },
  installEyebrow: {
    fontSize: 11,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.14em",
    color: "var(--text-muted)",
    marginBottom: 6,
  },
  installTitle: {
    margin: 0,
    fontSize: 21,
    fontWeight: 800,
    color: "var(--text-heading)",
  },
  installLead: {
    margin: 0,
    fontSize: 14,
    lineHeight: 1.5,
    color: "var(--text-secondary)",
  },
  installQuestion: {
    fontSize: 13.5,
    fontWeight: 700,
    color: "var(--text-heading)",
    marginBottom: 10,
  },
  installChoiceRow: {
    display: "flex",
    gap: 10,
  },
  // Deliberately big targets: this is the one question on the screen, and it
  // is answered with a thumb.
  installChoice: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
    padding: "16px 12px",
    fontSize: 13,
    fontWeight: 700,
    color: GREEN,
    background: GREEN_BG,
    border: "none",
    borderRadius: 14,
    cursor: "pointer",
  },
  installBack: {
    alignSelf: "flex-start",
    display: "flex",
    alignItems: "center",
    gap: 5,
    marginBottom: 12,
    padding: 0,
    fontSize: 11.5,
    fontWeight: 700,
    color: "var(--text-muted)",
    background: "none",
    border: "none",
    cursor: "pointer",
  },
  installSteps: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  installStep: {
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
  },
  // The icon carries the step, so it gets the weight: a filled green tile
  // rather than a loose glyph beside the text.
  installStepIcon: {
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 38,
    height: 38,
    borderRadius: 11,
    color: GREEN,
    background: GREEN_BG,
  },
  installStepBody: {
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    gap: 2,
    paddingTop: 2,
  },
  installStepTitle: {
    display: "flex",
    alignItems: "center",
    gap: 7,
    fontSize: 14,
    fontWeight: 700,
    color: "var(--text-heading)",
  },
  installStepNum: {
    flexShrink: 0,
    width: 18,
    height: 18,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 10.5,
    fontWeight: 800,
    color: "#fff",
    background: GREEN,
  },
  installStepDetail: {
    fontSize: 12.5,
    lineHeight: 1.45,
    color: "var(--text-muted)",
  },
  loadingDot: {
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: GREEN,
  },
  introCard: {
    width: "100%",
    maxWidth: 360,
    background: "var(--card-bg)",
    borderRadius: 20,
    padding: "32px 28px",
    boxShadow: "0 1px 3px rgba(35,48,41,0.08), 0 8px 24px rgba(35,48,41,0.06)",
    border: "1px solid var(--border)",
  },
  introEyebrow: {
    fontSize: 11,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: "var(--text-muted)",
    fontWeight: 700,
    marginBottom: 8,
  },
  introTitle: {
    fontSize: 26,
    fontWeight: 800,
    margin: "0 0 8px 0",
    color: "var(--text-heading)",
  },
  introText: {
    fontSize: 14.5,
    lineHeight: 1.5,
    color: "var(--text-secondary)",
    margin: "0 0 22px 0",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px 14px",
    fontSize: 16,
    borderRadius: 12,
    border: "1.5px solid var(--border-input)",
    outline: "none",
    marginBottom: 14,
    background: "var(--input-bg)",
    color: "var(--text)",
  },
  primaryButton: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    padding: "13px 14px",
    fontSize: 15.5,
    fontWeight: 700,
    color: "#fff",
    background: GREEN,
    border: "none",
    borderRadius: 12,
    cursor: "pointer",
  },
  introSecondaryButton: {
    width: "100%",
    marginTop: 10,
    padding: "13px 14px",
    fontSize: 14.5,
    fontWeight: 600,
    color: "var(--text-secondary)",
    background: "transparent",
    border: "1.5px solid var(--border-input)",
    borderRadius: 12,
    cursor: "pointer",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: "20px 20px 24px 20px",
  },
  eyebrow: {
    fontSize: 11,
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: "var(--text-muted)",
    fontWeight: 700,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: 500,
    margin: 0,
    color: "var(--text-heading)",
  },
  headerAccent: {
    color: GREEN,
    fontWeight: 700,
  },
  // Positioned, because the dropdown hangs off it rather than off the page.
  headerActions: {
    position: "relative",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  // Same circle as the avatar so the pair reads as one control cluster, but
  // in the neutral card colours -- the green one is you, this one is not.
  menuButton: {
    flexShrink: 0,
    width: 42,
    height: 42,
    borderRadius: "50%",
    background: "var(--card-bg)",
    color: "var(--text-secondary)",
    border: "1px solid var(--border)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  menuPanel: {
    position: "absolute",
    top: "calc(100% + 8px)",
    right: 0,
    // Under the modal overlay's 50: opening settings from here has to cover
    // the menu, not appear behind it.
    zIndex: 40,
    minWidth: 180,
    display: "flex",
    flexDirection: "column",
    gap: 2,
    padding: 6,
    borderRadius: 12,
    background: "var(--card-bg)",
    border: "1px solid var(--border)",
    boxShadow: "0 14px 30px -14px rgba(20, 30, 25, 0.4)",
  },
  menuProfile: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: "100%",
    padding: "8px 10px",
    textAlign: "left",
    background: "transparent",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  },
  menuProfileName: {
    minWidth: 0,
    flex: 1,
    fontSize: 13.5,
    fontWeight: 700,
    color: "var(--text-heading)",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  menuProfilePencil: {
    flexShrink: 0,
    color: "var(--text-faint)",
  },
  menuDivider: {
    height: 1,
    margin: "4px 6px",
    background: "var(--divider)",
  },
  menuItem: (disabled) => ({
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: "100%",
    padding: "9px 10px",
    fontSize: 13.5,
    fontWeight: 600,
    textAlign: "left",
    color: disabled ? "var(--text-faint)" : "var(--text)",
    background: "transparent",
    border: "none",
    borderRadius: 8,
    cursor: disabled ? "default" : "pointer",
  }),
  // menuItem, but for an <a>: same row, minus the underline a link brings
  // with it.
  menuLink: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: "100%",
    padding: "9px 10px",
    fontSize: 13.5,
    fontWeight: 600,
    textAlign: "left",
    color: "var(--text)",
    background: "transparent",
    border: "none",
    borderRadius: 8,
    textDecoration: "none",
    cursor: "pointer",
  },
  menuItemNote: {
    marginLeft: "auto",
    fontSize: 10,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    color: "var(--text-faint)",
  },
  avatarButton: {
    position: "relative",
    width: 42,
    height: 42,
    borderRadius: "50%",
    background: GREEN_BG,
    color: GREEN,
    border: "1px solid var(--avatar-border)",
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  pencilBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    background: "var(--bg)",
    borderRadius: "50%",
    padding: 2,
    color: "var(--text-secondary)",
  },
  // An outlined box rather than a bare stack, so the form reads as one thing
  // that opened rather than as loose controls that appeared. The spacing is
  // margin, not padding: the outline has to stop short of the page edges and
  // keep clear of the greeting above and the event strip below.
  editNameRow: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    margin: "2px 20px 18px 20px",
    padding: "10px 12px",
    border: `1.5px solid ${GREEN}`,
    borderRadius: 14,
    background: "var(--card-bg)",
  },
  clashRow: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
    padding: "0 20px 8px 20px",
  },
  editNameInputs: {
    display: "flex",
    gap: 8,
  },
  editNameActions: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  editNameActionsLeft: {
    display: "flex",
    gap: 8,
  },
  inputSmall: inputSmallStyle,
  // The name fields specifically: a first name and a surname are short, and
  // stretching them the full width of the form made the box look emptier the
  // wider the screen got.
  inputName: {
    ...inputSmallStyle,
    flex: "1 1 0",
    maxWidth: 150,
    padding: "7px 10px",
    fontSize: 13.5,
  },
  // Trimmed to match the name form they all live in -- these three are used
  // nowhere else, so they can be sized for it.
  smallButton: {
    padding: "7px 12px",
    fontSize: 13,
    fontWeight: 700,
    color: "#fff",
    background: GREEN,
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
  },
  clashText: {
    flex: 1,
    alignSelf: "center",
    fontSize: 13,
    color: RED,
  },
  smallButtonGhost: {
    padding: "7px 12px",
    fontSize: 13,
    fontWeight: 600,
    color: "var(--text-secondary)",
    background: "transparent",
    border: "1.5px solid var(--border-input)",
    borderRadius: 10,
    cursor: "pointer",
  },
  smallButtonDanger: {
    padding: "7px 12px",
    fontSize: 13,
    fontWeight: 700,
    color: "#fff",
    background: RED,
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
  },
  errorBanner: {
    margin: "0 20px 10px 20px",
    padding: "9px 12px",
    fontSize: 13,
    background: RED_BG,
    color: RED,
    borderRadius: 10,
  },
  errorBannerIntro: {
    padding: "9px 12px",
    fontSize: 12.5,
    background: RED_BG,
    color: RED,
    borderRadius: 10,
    marginBottom: 14,
  },
  legend: {
    display: "flex",
    alignItems: "center",
    gap: 16,
    padding: "4px 20px 14px 20px",
  },
  // The day list's own gutter, so the card lines up with the day cards under
  // it rather than sitting a few pixels proud of them. The card carries its
  // own 14px bottom margin, which becomes the gap down to the list.
  tomorrowCards: {
    padding: "0 16px",
  },
  // Swipeable strip between the "Se vidimo danes" pages (one per event today)
  // and the standing "Naslednji dogodek" / "Ne pozabi, jutri gremo" card.
  // Drag to move between them; dots below track the position. A Nastavitve
  // choice can also step it on a timer -- see AlternatingReminder.
  altReminderViewport: {
    overflow: "hidden",
    // Horizontal drags belong to the strip; vertical ones stay with the page.
    touchAction: "pan-y",
    cursor: "grab",
  },
  altReminderTrack: (count, index, dragging, dragDX = 0) => ({
    display: "flex",
    width: `${count * 100}%`,
    transform: `translateX(calc(${(-index * 100) / count}% + ${dragDX}px))`,
    transition: dragging ? "none" : "transform 350ms ease",
  }),
  altReminderSlide: (count) => ({
    width: `${100 / count}%`,
    flexShrink: 0,
  }),
  altReminderDots: {
    display: "flex",
    justifyContent: "center",
    gap: 6,
    marginTop: 2,
    marginBottom: 6,
  },
  altReminderDot: (active) => ({
    width: active ? 7 : 6,
    height: active ? 7 : 6,
    borderRadius: "50%",
    border: "none",
    padding: 0,
    cursor: "pointer",
    background: active ? GREEN : "var(--divider)",
    transition: "background 150ms ease, width 150ms ease, height 150ms ease",
  }),
  recentEventsHeading: {
    fontSize: 12,
    fontWeight: 800,
    color: GREEN,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    padding: "0 20px",
    marginBottom: 14,
  },
  // The same heading again further down the page, under the week: the top
  // margin is what the heading would otherwise get from the strip above it.
  calendarHeading: {
    fontSize: 12,
    fontWeight: 800,
    color: GREEN,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    padding: "0 20px",
    margin: "26px 0 14px",
  },
  // The "Aktualni dogodki" heading as a row, so the folded moved-event badge
  // can sit at its right edge.
  recentEventsHeadingRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "0 20px",
    marginBottom: 14,
    minHeight: 26,
  },
  recentEventsHeadingText: {
    fontSize: 12,
    fontWeight: 800,
    color: GREEN,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
  },
  // The moved-event notice(s): full cards at first, then folded away. Origin
  // top-right so the shrink reads as collapsing toward the badge that takes
  // its place in the heading row.
  movedNoticeStack: (collapsed) => ({
    overflow: "hidden",
    maxHeight: collapsed ? 0 : 600,
    opacity: collapsed ? 0 : 1,
    transform: collapsed ? "scale(0.85)" : "scale(1)",
    transformOrigin: "top right",
    transition:
      "max-height 400ms ease, opacity 260ms ease, transform 400ms ease",
  }),
  movedNoticeBadge: (shown) => ({
    marginLeft: "auto",
    width: 26,
    height: 26,
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    background: ORANGE_BG,
    color: ORANGE,
    border: "none",
    cursor: "pointer",
    padding: 0,
    transform: shown ? "scale(1)" : "scale(0)",
    opacity: shown ? 1 : 0,
    pointerEvents: shown ? "auto" : "none",
    transition:
      "transform 320ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 200ms ease",
  }),
  // Yellow flag above "Aktualni dogodki" for each upcoming event that was
  // moved to another day, so the move is seen without opening the event.
  movedEventNotice: {
    display: "flex",
    alignItems: "flex-start",
    gap: 9,
    margin: "0 20px 10px 20px",
    padding: "10px 12px",
    background: ORANGE_BG,
    color: ORANGE,
    borderRadius: 10,
    fontSize: 13,
    lineHeight: 1.45,
  },
  movedEventNoticeIcon: {
    flexShrink: 0,
    marginTop: 1,
  },
  movedEventNoticeText: {
    margin: 0,
  },
  recentEventsViewport: (canSlide, dragging) => ({
    overflow: "hidden",
    // The top few pixels are also what keeps the cards' shadows from being
    // clipped by this element's own overflow: hidden.
    padding: "4px 15px 26px 15px",
    // Claim horizontal gestures for the strip but leave vertical ones to the
    // page, so swiping a card never traps the page scroll on a phone.
    touchAction: canSlide ? "pan-y" : "auto",
    cursor: canSlide ? (dragging ? "grabbing" : "grab") : "default",
    // A mouse drag across text would otherwise select it mid-swipe.
    userSelect: dragging ? "none" : "auto",
  }),
  // No transform and no transition here on purpose. The strip drifts
  // continuously, so its position is written straight to the node every frame
  // by the carousel's own loop: a transition would fight that, and a
  // transform rendered by React would be a frame behind it and would snap the
  // strip back to wherever the last render thought it was.
  // perView is how many slots the viewport shows, so the track is exactly
  // that many times wider than the window onto it. It used to be a hard 3,
  // which was fine while the events strip was the only one; the photo strip
  // fits more of its smaller slots across the same width.
  recentEventsTrack: (extendedCount, perView) => ({
    display: "flex",
    width: `${(extendedCount / perView) * 100}%`,
    willChange: "transform",
  }),
  // The photo strip's slot. No seam widening: the events strip marks where
  // its loop comes round because one evening running into another is worth
  // noticing, and a photo following a photo is not.
  todayPhotoSlot: (percent) => ({
    flex: `0 0 ${percent}%`,
    minWidth: 0,
    boxSizing: "border-box",
    padding: "0 5px",
  }),
  // Square whatever shape the photo is, so the run keeps one baseline and
  // does not stagger as portraits and landscapes alternate. The picture is
  // cropped to it rather than letterboxed -- a thumbnail this size is a
  // reminder of an evening, not somewhere to study composition.
  todayPhotoCard: (dragging) => ({
    display: "block",
    padding: 0,
    width: "100%",
    aspectRatio: "1",
    overflow: "hidden",
    borderRadius: 14,
    border: "1px solid var(--border)",
    background: "var(--card-bg)",
    cursor: dragging ? "grabbing" : "pointer",
    boxShadow: "0 8px 18px -9px rgba(20, 30, 25, 0.35)",
  }),
  todayPhotoImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
    // Or a drag that starts on a picture becomes the browser's own image
    // drag, and the strip never sees the gesture at all.
    pointerEvents: "none",
    userSelect: "none",
  },
  // 5px each side makes the usual 10px gutter between two cards. The loop's
  // seam gets more, so the join reads as a break rather than as one more gap
  // in the run -- and the extra goes on both sides of it, which is what keeps
  // the rule down the middle of it.
  //
  // The slots stay the same width whatever their padding, because the width
  // is a flex basis and the box is border-box: the two cards either side of
  // the seam give up the space, rather than the strip growing. That also
  // keeps every slot worth exactly one unit of the drift's offset.
  //
  // Which is why the extra is 3px a side and not more: past about this much
  // the two cards beside the seam visibly sit narrower than the rest of the
  // run. (They were once square and lost height with it too.)
  recentEventSlot: (percent, seamBefore, seamAfter) => ({
    flex: `0 0 ${percent}%`,
    minWidth: 0,
    boxSizing: "border-box",
    paddingLeft: seamBefore ? 8 : 5,
    paddingRight: seamAfter ? 8 : 5,
    position: "relative", // anchors recentEventsSeam to this card's gutter
  }),
  // Marks where the loop comes back around: a 1px rule in the 10px gutter
  // between the last card and the first, sitting on the boundary and inset
  // from the card's full height so it reads as drawn rather than as a table
  // border.
  recentEventsSeam: {
    position: "absolute",
    top: "16%",
    bottom: "16%",
    right: 0,
    width: 1,
    borderRadius: 1,
    background: GREEN,
  },
  // Rendered as a <button> (it opens the event's day), so it carries the
  // usual button resets: without them the card would pick up the UA's font
  // and centre its text.
  recentEventCard: (hue, dragging, contentHeight) => ({
    font: "inherit",
    color: "inherit",
    textAlign: "left",
    // While a drag is in flight the whole strip is being grabbed, so the
    // cursor should say that rather than advertise a click that won't happen.
    cursor: dragging ? "grabbing" : "pointer",
    // Height from the text on both layouts. The desktop's used to be square,
    // and a square a quarter of a 1100px column wide is a billboard with four
    // short rows at its top and nothing under them. height: 100% keeps the
    // run even all the same -- the track is a flex row, so every slot
    // stretches to the tallest card, and each card then fills its slot.
    // One or two cards on their own are just sized to their text.
    height: contentHeight ? undefined : "100%",
    width: "100%",
    minWidth: 0,
    boxSizing: "border-box",
    borderRadius: 14,
    padding: "8px 10px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    // Stretch, said outright: the rows came out flex-start here, sized to
    // their own text, so a long name ran past the card's edge instead of
    // stopping at its padding -- and never reached the ellipsis.
    alignItems: "stretch",
    gap: 3,
    background: `rgba(${hue}, 0.16)`,
    border: `1px solid rgba(${hue}, 0.32)`,
    boxShadow: `0 8px 18px -9px rgba(${hue}, 0.28), 0 1px 4px rgba(20, 30, 25, 0.05)`,
    overflow: "hidden",
    // No pulse on tonight's card any more: it breathed to catch the eye,
    // and read instead as a card that kept reloading while the rest sat.
  }),
  // The card is a fixed square, so its vertical budget is fixed too: four
  // rows (name, day, time, place) and no more. So the name is always one
  // line, cut with an ellipsis -- a two-line name used to push the rows
  // under it out of the square. nowrap + text-overflow rather than a
  // -webkit-box clamp, which at one line just clips a single word that is
  // longer than the card instead of ellipsizing it.
  recentEventTitle: {
    fontSize: 15,
    fontWeight: 800,
    color: "var(--text-heading)",
    lineHeight: 1.2,
    marginBottom: 1,
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  // Written-out weekday ("Sobota, 24.10"). Allowed a second line, unlike the
  // name: "Ponedeljek, 19.10" is wider than a phone's card, and cut to
  // "Ponedeljek, …" it lost the one part that cannot be guessed. The square
  // has the room for it under the place row.
  recentEventDate: {
    fontSize: 13,
    fontWeight: 600,
    color: "var(--text-muted)",
    lineHeight: 1.25,
    overflow: "hidden",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
  },
  recentEventTime: {
    fontSize: 16,
    fontWeight: 800,
    color: "var(--text-heading)",
  },
  // The desktop's card: the same four rows, lettered for a screen read from
  // arm's length rather than from the palm.
  recentEventCardLarge: {
    padding: "12px 14px",
    gap: 4,
    borderRadius: 16,
  },
  recentEventTitleLarge: {
    fontSize: 17.5,
  },
  recentEventDateLarge: {
    fontSize: 14.5,
  },
  recentEventTimeLarge: {
    fontSize: 20,
  },
  recentEventPlaceLarge: {
    fontSize: 14,
  },
  recentEventPlace: {
    fontSize: 12.5,
    fontWeight: 600,
    color: "var(--text-secondary)",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  syncLabel: {
    fontSize: 11.5,
    color: "var(--text-faint)",
    fontStyle: "italic",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    padding: "0 16px",
  },
  dayCard: (isToday, isOpen) => ({
    background: "var(--card-bg)",
    borderRadius: 16,
    border:
      isOpen || isToday ? `1.5px solid ${GREEN}` : "1px solid var(--border)",
    // No outer ring on today: the green border already says which day it is,
    // and the halo read as a stray glow around one card in an otherwise flat
    // list.
    boxShadow: "none",
    overflow: "hidden",
  }),
  dayHeader: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: 14,
    padding: "12px 14px",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    textAlign: "left",
  },
  dayDateBlock: {
    width: 48,
    flexShrink: 0,
    textAlign: "center",
  },
  dayNum: {
    fontSize: 20,
    fontWeight: 800,
    color: "var(--text-heading)",
    lineHeight: 1.1,
  },
  dayName: {
    fontSize: 12.5,
    color: "var(--text-muted)",
    textTransform: "capitalize",
    fontWeight: 600,
  },
  // Monday-Thursday rows (isQuietWeekday): the same row, tighter. Kept tall
  // enough for the 26px chips and Dogodek badge, which do not shrink, so a
  // weekday that does have something on still shows it whole.
  dayHeaderQuiet: {
    padding: "6px 14px",
  },
  dayNumQuiet: {
    fontSize: 16,
    lineHeight: 1.05,
  },
  dayNameQuiet: {
    fontSize: 11,
  },
  dayPeople: {
    flex: 1,
    display: "flex",
    flexWrap: "wrap",
    gap: 5,
    alignItems: "center",
  },
  noOne: {
    fontSize: 12.5,
    color: "var(--text-fainter)",
    fontStyle: "italic",
  },
  emptyNote: {
    fontSize: 13,
    color: "var(--text-fainter)",
    fontStyle: "italic",
  },
  avatarChip: avatarChipStyle,
  // Centred over the chip and positioned against the viewport rather than
  // the page. Absolute placement put it inside cards that clip their own
  // overflow to keep their rounded corners, and above a chip in a collapsed
  // day row there is less headroom than the bubble is tall -- it came out
  // with its top sliced off. Fixed escapes that: its containing block is
  // the viewport, which no ancestor's overflow can crop.
  //
  // pointer-events: none so it can never swallow a tap meant for whatever
  // it happens to be covering.
  personChipName: (x, y) => ({
    position: "fixed",
    left: x,
    top: y - 6,
    transform: "translate(-50%, -100%)",
    zIndex: 30,
    padding: "4px 8px",
    borderRadius: 8,
    fontSize: 11.5,
    fontWeight: 700,
    whiteSpace: "nowrap",
    color: "var(--card-bg)",
    background: "var(--tooltip-bg)",
    pointerEvents: "none",
  }),
  // The overflow count in a day row. Same circle as a person's chip so the
  // group still reads as one run, but neutral: it stands for a number, and any
  // of the status colors would claim those people are free, partly free or
  // busy when the whole point is that they aren't shown.
  avatarChipMore: {
    ...avatarChipStyle(NEUTRAL_BG),
    color: NEUTRAL_TEXT,
  },
  // Your own chip on an event is how you withdraw again, so it is a real
  // button rather than a span. Same pixels as the others: the initials being
  // yours is what marks it, not a different look.
  avatarChipButton: (color) => ({
    ...avatarChipStyle(color),
    fontFamily: "inherit",
    border: "none",
    padding: 0,
    cursor: "pointer",
    // Native button painting, and the highlight some browsers flash on tap,
    // are both square -- wrong shape for a circle, and now visible for as
    // long as the withdrawal animation runs. The focus ring is not dropped
    // here but reshaped: see .chipButton in THEME_CSS, which restores a
    // round one for keyboard users.
    appearance: "none",
    WebkitAppearance: "none",
    WebkitTapHighlightColor: "transparent",
  }),
  // Lettered like eventBadge, but outlined and muted and a size down: a
  // label for the row, not a call to look at it.
  weekendBadge: {
    height: 20,
    flexShrink: 0,
    boxSizing: "border-box",
    padding: "0 7px",
    borderRadius: 10,
    border: "1px solid var(--border)",
    color: "var(--text-muted)",
    fontSize: 9,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    display: "flex",
    alignItems: "center",
  },
  eventBadge: {
    height: 26,
    flexShrink: 0,
    boxSizing: "border-box",
    padding: "0 9px",
    borderRadius: 13,
    background: PINK,
    color: "#fff",
    fontSize: 9.5,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.02em",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    whiteSpace: "nowrap",
  },
  dayDetail: {
    borderTop: "1px solid var(--divider)",
    padding: "14px",
  },
  gridHeaderRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  sectionLabel: {
    fontSize: 11.5,
    fontWeight: 700,
    color: "var(--text-muted)",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
  },
  clearButton: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    fontSize: 11.5,
    fontWeight: 600,
    color: "var(--text-muted)",
    background: "transparent",
    border: "1px solid var(--border-input)",
    borderRadius: 7,
    padding: "4px 8px",
    cursor: "pointer",
  },
  headerButtonGroup: {
    display: "flex",
    gap: 6,
  },
  deleteButton: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    fontSize: 11.5,
    fontWeight: 600,
    color: RED,
    background: RED_BG,
    border: `1px solid ${RED}`,
    borderRadius: 7,
    padding: "4px 8px",
    cursor: "pointer",
  },
  // "Deli dogodek" / "Deli sliko" at the foot of the advanced form. Two
  // outlined green buttons on one row, each taking half of it (flex: 1), as
  // tall as every other row in the form.
  eventShareButtonTall: {
    flex: 1,
    height: EVENT_FIELD_HEIGHT,
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    fontSize: 13,
    fontWeight: 600,
    whiteSpace: "nowrap",
    color: GREEN,
    background: GREEN_BG,
    border: `1px solid ${GREEN}`,
    borderRadius: 12,
    padding: "0 10px",
    cursor: "pointer",
  },
  shareRow: {
    display: "flex",
    gap: 8,
  },
  // The generated card image inside the "Deli sliko" preview sheet.
  sharePreviewImg: {
    width: "100%",
    borderRadius: 12,
    display: "block",
    margin: "4px 0",
  },
  // Inline note under the preview image (e.g. "sharing not available here").
  shareHint: {
    margin: "8px 0 4px",
    fontSize: 12.5,
    lineHeight: 1.4,
    color: "var(--text-secondary)",
  },
  modeRow: {
    display: "flex",
    gap: 8,
    marginBottom: 8,
  },
  // A second block inside the settings sheet, ruled off from the theme
  // controls above it so the two read as separate settings rather than one
  // long list of buttons.
  settingsSection: {
    marginTop: 18,
    paddingTop: 16,
    borderTop: "1px solid var(--divider)",
    display: "flex",
    flexDirection: "column",
    gap: 4,
    alignItems: "flex-start",
  },
  // The profile sheet: a large avatar beside the name and e-mail, then a list
  // of rows in the style of a phone's account screen -- icon, label, current
  // value on the right, chevron -- and sign-out set apart at the bottom.
  // Full height against the right edge, the way account panels open in most
  // apps now. Width is capped so on a computer it stays a panel beside the
  // calendar; on a phone it simply fills the screen.
  profileOverlay: {
    position: "fixed",
    inset: 0,
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "stretch",
    background: "rgba(27,46,36,0.45)",
    zIndex: 50,
    animation: "profileFadeIn 0.18s ease-out",
  },
  profileDrawer: {
    width: "100%",
    maxWidth: 400,
    height: "100%",
    overflowY: "auto",
    overscrollBehavior: "contain",
    background: "var(--card-bg)",
    borderLeft: `3px solid ${GREEN}`,
    borderRadius: "18px 0 0 18px",
    boxShadow: "-18px 0 40px -20px rgba(20, 30, 25, 0.45)",
    padding: "calc(18px + env(safe-area-inset-top)) 20px calc(26px + env(safe-area-inset-bottom)) 20px",
    boxSizing: "border-box",
    animation: "profileSlideIn 0.24s cubic-bezier(0.22, 1, 0.36, 1)",
  },
  profileHero: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    marginBottom: 14,
  },
  profileAvatar: (color) => ({
    ...avatarChipStyle(color),
    width: 58,
    height: 58,
    fontSize: 20,
    flexShrink: 0,
  }),
  profileHeroText: {
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 3,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 800,
    color: "var(--text-heading)",
    lineHeight: 1.2,
    overflowWrap: "anywhere",
  },
  profileEmail: {
    display: "flex",
    alignItems: "center",
    gap: 5,
    fontSize: 13.5,
    color: "var(--text-secondary)",
    overflowWrap: "anywhere",
  },
  profileBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    marginTop: 3,
    padding: "2px 8px",
    fontSize: 11,
    fontWeight: 700,
    color: GREEN,
    background: "var(--green-bg)",
    borderRadius: 999,
  },
  profileNote: {
    margin: "0 0 12px 0",
    fontSize: 12.5,
    color: "var(--text-muted)",
    lineHeight: 1.45,
  },
  profileList: {
    display: "flex",
    flexDirection: "column",
    borderTop: "1px solid var(--divider)",
  },
  profileRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    width: "100%",
    padding: "13px 2px",
    fontSize: 14.5,
    fontWeight: 600,
    color: "var(--text-heading)",
    textAlign: "left",
    textDecoration: "none",
    background: "transparent",
    border: "none",
    borderBottom: "1px solid var(--divider)",
    cursor: "pointer",
    boxSizing: "border-box",
  },
  profileRowIcon: {
    flexShrink: 0,
    color: "var(--text-muted)",
  },
  profileRowLabel: {
    flex: 1,
    minWidth: 0,
  },
  profileRowValue: {
    fontSize: 12.5,
    fontWeight: 500,
    color: "var(--text-muted)",
    textAlign: "right",
  },
  profileRowChevron: (open) => ({
    flexShrink: 0,
    color: "var(--text-faint)",
    transform: open ? "rotate(90deg)" : "none",
    transition: "transform 0.15s",
  }),
  profileInline: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 8,
    padding: "10px 0 14px 0",
    borderBottom: "1px solid var(--divider)",
  },
  profileInput: {
    ...inputSmallStyle,
    width: "100%",
    padding: "9px 11px",
    fontSize: 14,
    boxSizing: "border-box",
  },
  // Rows inside "Nastavitve": indented under it and a step smaller, so they
  // read as its contents rather than more rows of the main list.
  profileSubList: {
    display: "flex",
    flexDirection: "column",
    paddingLeft: 28,
    borderBottom: "1px solid var(--divider)",
  },
  profileSubRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: "100%",
    padding: "11px 2px",
    fontSize: 14,
    fontWeight: 600,
    color: "var(--text-heading)",
    textAlign: "left",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    boxSizing: "border-box",
  },
  profileSubInline: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 6,
    padding: "2px 0 14px 0",
  },
  profileHint: {
    margin: 0,
    fontSize: 13,
    lineHeight: 1.45,
    color: "var(--text-secondary)",
  },
  profileClash: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
  },
  profileOk: {
    margin: "8px 0 4px 0",
    fontSize: 13,
    color: GREEN,
  },
  profileMeta: {
    display: "flex",
    flexWrap: "wrap",
    gap: "4px 14px",
    marginTop: 14,
    fontSize: 12,
    color: "var(--text-faint)",
  },
  profileLogout: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    width: "100%",
    marginTop: 18,
    padding: "12px 14px",
    fontSize: 14.5,
    fontWeight: 700,
    color: RED,
    background: "var(--red-bg)",
    border: "none",
    borderRadius: 12,
    cursor: "pointer",
  },
  // Names one control inside a settings section that holds more than one.
  settingsSubLabel: {
    fontSize: 12,
    fontWeight: 700,
    color: "var(--text-strong)",
    marginTop: 8,
    marginBottom: 2,
  },
  pillButton: (active, color, bg) => ({
    flex: 1,
    padding: "9px 6px",
    fontSize: 13,
    fontWeight: 700,
    color: active ? "#fff" : color,
    background: active ? color : bg,
    border: `1.5px solid ${color}`,
    borderRadius: 9,
    cursor: "pointer",
  }),
  hint: {
    fontSize: 11.5,
    color: "var(--text-faint)",
    margin: "0 0 10px 0",
    lineHeight: 1.4,
  },
  addNoteButton: {
    display: "flex",
    alignItems: "center",
    gap: 5,
    fontSize: 12.5,
    fontWeight: 600,
    color: GREEN,
    background: GREEN_BG,
    border: "none",
    borderRadius: 8,
    padding: "7px 10px",
    marginBottom: 14,
    cursor: "pointer",
  },
  noteBlock: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    marginBottom: 14,
  },
  noteTextarea: {
    width: "100%",
    boxSizing: "border-box",
    resize: "vertical",
    padding: "9px 11px",
    fontSize: 13.5,
    fontFamily: "inherit",
    borderRadius: 10,
    border: "1.5px solid var(--border-input)",
    outline: "none",
    background: "var(--input-bg)",
    color: "var(--text)",
  },
  noteRemoveButton: {
    alignSelf: "flex-start",
    fontSize: 11.5,
    fontWeight: 600,
    color: RED,
    background: "transparent",
    border: "none",
    padding: "2px 0",
    cursor: "pointer",
  },
  hourGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(6, 1fr)",
    gap: 6,
    marginBottom: 16,
    touchAction: "none",
    userSelect: "none",
  },
  hourCell: {
    aspectRatio: "1",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    fontSize: 12.5,
    fontWeight: 700,
    cursor: "pointer",
  },
  saveButton: (saved) => ({
    flex: 1,
    padding: "11px",
    fontSize: 13.5,
    fontWeight: 700,
    color: "#fff",
    background: saved ? GREEN : "var(--surface-strong)",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    transition: "background 150ms ease",
  }),
  // Confirms the reschedule from inside the date block, so the move can be
  // committed without reaching the form's main Shrani at the bottom.
  confirmMoveButton: {
    alignSelf: "stretch",
    padding: "9px 12px",
    fontSize: 13,
    fontWeight: 700,
    color: "#fff",
    background: GREEN,
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
  },
  editActionsRow: {
    display: "flex",
    gap: 8,
    marginBottom: 4,
  },
  cancelButton: {
    flex: 1,
    padding: "11px",
    fontSize: 13.5,
    fontWeight: 700,
    color: "var(--text-secondary)",
    background: "transparent",
    border: "1.5px solid var(--border-input)",
    borderRadius: 10,
    cursor: "pointer",
  },
  savedFlash: {
    fontSize: 12.5,
    fontWeight: 700,
    color: GREEN,
    background: GREEN_BG,
    borderRadius: 8,
    padding: "7px 10px",
    marginBottom: 10,
    textAlign: "center",
  },
  emptyState: {
    textAlign: "center",
    padding: "14px 8px 6px 8px",
  },
  emptyStateText: {
    fontSize: 13.5,
    color: "var(--text-muted)",
    margin: "0 0 12px 0",
  },
  addButton: {
    padding: "11px 20px",
    fontSize: 13.5,
    fontWeight: 700,
    color: "#fff",
    background: "var(--surface-strong)",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
  },
  addButtonSecondary: {
    width: "100%",
    padding: "10px",
    marginTop: 6,
    fontSize: 13,
    fontWeight: 700,
    color: GREEN,
    background: GREEN_BG,
    border: "none",
    borderRadius: 9,
    cursor: "pointer",
  },
  peopleSection: {
    borderTop: "1px solid var(--divider)",
    paddingTop: 12,
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  addEventButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    padding: "7px 11px",
    marginTop: -12,
    marginBottom: 6,
    fontSize: 12.5,
    fontWeight: 700,
    color: GREEN,
    background: GREEN_BG,
    border: `1.5px dashed ${GREEN}`,
    borderRadius: 9,
    cursor: "pointer",
  },
  eventTimeRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  eventTimeSep: {
    fontSize: 13,
    fontWeight: 700,
    color: "var(--text-secondary)",
  },
  // Takes the same hue the event's card carries in the strip, so one event is
  // one color wherever it appears. Falls back to green when there is no hue --
  // an event still being created has no identity to have been assigned one.
  eventCard: (hue) => ({
    // Positioned and isolated for the image wedge: isolation gives the
    // card its own stacking context, which is what keeps a z-index of -1
    // above the card's background instead of behind it. overflow clips the
    // wedge to the rounded corners.
    position: "relative",
    isolation: "isolate",
    overflow: "hidden",
    background: hue ? `rgba(${hue}, 0.16)` : GREEN_BG,
    border: hue ? `1px solid rgba(${hue}, 0.42)` : `1px solid ${GREEN}`,
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  }),
  eventHeaderRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  // Side by side rather than stacked: edit on the left, add-another on the
  // right, so the pair reads as one control group instead of two unrelated
  // buttons down the card's edge.
  eventHeaderActions: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexShrink: 0,
  },
  // Reads as heading text, not as an accent: green made sense when every
  // event card was green, but the card now takes the event's own hue and the
  // green sat oddly on all the others. The token follows the theme, so this is
  // near-black on light and near-white on dark -- the same ink as the title
  // right below it.
  eventEyebrow: {
    fontSize: 10.5,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    color: "var(--text-heading)",
  },
  eventEyebrowMeta: {
    fontSize: 11.5,
    textTransform: "none",
    letterSpacing: "normal",
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: 800,
    color: "var(--text-heading)",
    marginTop: 2,
  },
  eventDuration: {
    fontSize: 14,
    color: "var(--text-secondary)",
    marginTop: 2,
  },
  // Only rendered when an event actually carries a link, so it can look
  // like a thing to press rather than like a field that happens to be
  // empty.

  eventLink: {
    alignSelf: "flex-start",
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "6px 12px",
    fontSize: 12.5,
    fontWeight: 700,
    color: GREEN,
    background: "var(--card-bg)",
    border: `1px solid ${GREEN}`,
    borderRadius: 9,
    textDecoration: "none",
    cursor: "pointer",
  },
  // The same button with the label taken out: square, so it reads as an icon
  // rather than a text button someone forgot to fill in.
  eventLinkIcon: {
    // Height comes from the row, not from padding: stretch makes it exactly
    // as tall as the comment button beside it, whatever that button measures
    // once its font has loaded. Padding sets the width only.
    alignSelf: "stretch",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0 9px",
    color: GREEN,
    background: "var(--card-bg)",
    border: `1px solid ${GREEN}`,
    borderRadius: 9,
    textDecoration: "none",
    cursor: "pointer",
  },
  // A slanted panel down the right-hand side. It covers the whole card and
  // is cut back to the wedge, so the corners stay square against the card
  // rather than needing their own box: 72% across at the top, 48% at the
  // bottom, which leans the way the card's own content thins out.
  //
  // object-fit: cover with the position pinned right means a photo of any
  // shape fills the wedge and is cropped rather than squashed, and never
  // reaches past it.
  // Quick / advanced, as a segmented control at the head of the form: one
  // tray, the chosen half filled green. The same height as the fields under
  // it, so the form is one rhythm from top to bottom.
  eventModeTabs: {
    display: "flex",
    gap: 4,
    padding: 4,
    margin: "10px 0 14px",
    borderRadius: 12,
    background: "var(--input-bg)",
    border: "1.5px solid var(--border-input)",
  },
  eventModeTab: (active) => ({
    flex: 1,
    height: EVENT_FIELD_HEIGHT - 11,
    border: "none",
    borderRadius: 9,
    fontSize: 13,
    fontWeight: 700,
    color: active ? "#fff" : "var(--text-secondary)",
    background: active ? GREEN : "transparent",
    cursor: "pointer",
  }),
  // The form's column: one gap between every row, instead of each field
  // carrying its own bottom margin.
  eventFields: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    marginBottom: 14,
  },
  // A small caption over its field, the field inside the label so a tap on
  // the caption focuses it.
  eventFieldLabel: {
    display: "flex",
    flexDirection: "column",
    gap: 5,
    fontSize: 11,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    color: "var(--text-muted)",
  },
  // Every single-line field in the form: the app's input, at one fixed
  // height and without the margin it carries elsewhere. Text resets because
  // it sits inside an uppercase label.
  eventField: {
    width: "100%",
    height: EVENT_FIELD_HEIGHT,
    boxSizing: "border-box",
    padding: "0 14px",
    fontSize: 16,
    fontWeight: 400,
    textTransform: "none",
    letterSpacing: "normal",
    fontFamily: "inherit",
    borderRadius: 12,
    border: "1.5px solid var(--border-input)",
    outline: "none",
    background: "var(--input-bg)",
    color: "var(--text)",
  },
  // The two times share the row. minWidth 0, or a time input's intrinsic
  // width keeps it from shrinking and the pair overflows a narrow card.
  eventTimeField: {
    flex: 1,
    minWidth: 0,
    width: "auto",
    height: EVENT_FIELD_HEIGHT,
    boxSizing: "border-box",
    padding: "0 12px",
    fontSize: 16,
    fontWeight: 400,
    fontFamily: "inherit",
    borderRadius: 12,
    border: "1.5px solid var(--border-input)",
    outline: "none",
    background: "var(--input-bg)",
    color: "var(--text)",
  },
  // Taller than a field by design -- a description is a few lines -- but
  // the same border, corner and type.
  eventTextarea: {
    width: "100%",
    minHeight: EVENT_FIELD_HEIGHT * 2,
    boxSizing: "border-box",
    resize: "vertical",
    padding: "12px 14px",
    fontSize: 16,
    fontWeight: 400,
    textTransform: "none",
    letterSpacing: "normal",
    fontFamily: "inherit",
    lineHeight: 1.4,
    borderRadius: 12,
    border: "1.5px solid var(--border-input)",
    outline: "none",
    background: "var(--input-bg)",
    color: "var(--text)",
  },
  // "Dodaj opis" / "Uredi opis" in quick mode: words and an icon, no box.
  // It was a dashed row the height of a field, and stood out as much as the
  // fields themselves for something most events skip.
  eventAddRow: {
    alignSelf: "flex-start",
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "2px 0",
    fontSize: 13,
    fontWeight: 600,
    color: GREEN,
    background: "transparent",
    border: "none",
    cursor: "pointer",
  },
  // Prekliči / Dodaj (Shrani) at the foot of the event form. The save takes
  // more of the row than cancel: it is the one the form is for.
  eventFormActions: {
    display: "flex",
    gap: 10,
    marginTop: 4,
    marginBottom: 6,
  },
  // Red outline on a red tint: backing out, said in colour, without the
  // weight of the solid green beside it.
  eventFormCancel: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: EVENT_FIELD_HEIGHT,
    boxSizing: "border-box",
    fontSize: 14,
    fontWeight: 700,
    color: RED,
    background: RED_BG,
    border: `1.5px solid ${RED}`,
    borderRadius: 12,
    cursor: "pointer",
  },
  // Still green while it cannot be pressed (no name yet), only faded: a grey
  // button there would read as a different button rather than as this one
  // waiting for a name.
  eventFormSave: (enabled) => ({
    flex: 1.5,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    height: EVENT_FIELD_HEIGHT,
    boxSizing: "border-box",
    fontSize: 14.5,
    fontWeight: 800,
    color: "#fff",
    background: GREEN,
    border: "none",
    borderRadius: 12,
    boxShadow: enabled ? `0 6px 14px -8px ${GREEN}` : "none",
    opacity: enabled ? 1 : 0.45,
    cursor: enabled ? "pointer" : "default",
    transition: "opacity 150ms ease",
  }),
  // Delete, set apart under its own rule at the foot of the form.
  eventFormDeleteRow: {
    marginTop: 8,
    paddingTop: 12,
    borderTop: "1px solid var(--divider)",
  },
  // A full-width row like every other in the form, red in a plain outline --
  // lighter than Prekliči's tint, because it is the one to reach for least.
  eventFormDelete: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    height: EVENT_FIELD_HEIGHT,
    boxSizing: "border-box",
    fontSize: 13.5,
    fontWeight: 700,
    color: RED,
    background: "transparent",
    border: `1px dashed ${RED}`,
    borderRadius: 12,
    cursor: "pointer",
  },
  // Rules off the advanced half from the fields every event has.
  // A size up from the field captions under it (11px), so it reads as the
  // heading of the section they belong to rather than as one more caption.
  eventSectionLabel: {
    paddingTop: 14,
    borderTop: "1px solid var(--divider)",
    fontSize: 14,
    fontWeight: 800,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: GREEN,
  },
  // The same caption as eventSectionLabel, made into the button that folds
  // the section: the full-width rule and the green capitals stay, so it
  // still reads as a heading, with a chevron saying it opens.
  eventSectionToggle: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    padding: "14px 0 0",
    borderTop: "1px solid var(--divider)",
    borderLeft: "none",
    borderRight: "none",
    borderBottom: "none",
    background: "transparent",
    fontSize: 14,
    fontWeight: 800,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: GREEN,
    cursor: "pointer",
    textAlign: "left",
  },
  // One collapsible control in the advanced form (picture, move). Closed it
  // wears the share buttons' look -- green tint, green rule, green label --
  // so every button in the form is one kind of thing and the fields are
  // another. Open, its header goes solid green, so exactly one option reads
  // as the open one.
  eventOption: (open) => ({
    display: "flex",
    flexDirection: "column",
    borderRadius: 12,
    overflow: "hidden",
    border: open ? `1.5px solid ${GREEN}` : `1px solid ${GREEN}`,
    background: GREEN_BG,
  }),
  eventOptionToggleTall: (open) => ({
    display: "flex",
    alignItems: "center",
    gap: 7,
    width: "100%",
    // The border is the option's, so this is the field height less it.
    height: EVENT_FIELD_HEIGHT - 2,
    padding: "0 14px",
    fontSize: 13.5,
    fontWeight: open ? 700 : 600,
    color: open ? "#fff" : GREEN,
    background: open ? GREEN : "transparent",
    border: "none",
    cursor: "pointer",
    textAlign: "left",
  }),
  eventOptionCaret: (open) => ({
    marginLeft: "auto",
    flexShrink: 0,
    transition: "transform 150ms ease",
    transform: open ? "rotate(90deg)" : "none",
  }),
  eventOptionBody: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    padding: "10px 11px",
  },
  // A real <label> wrapping a real checkbox: the whole row is then the hit
  // target, which is what a thumb needs, and the browser gives the pairing
  // to a screen reader without any aria of ours. The box itself is drawn by
  // .appCheck in THEME_CSS -- :checked and ::after are not inline styles.
  eventCheckRowTall: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    height: EVENT_FIELD_HEIGHT,
    boxSizing: "border-box",
    fontSize: 13.5,
    fontWeight: 600,
    // Dressed as the buttons beside it rather than as a bordered caption.
    color: GREEN,
    background: GREEN_BG,
    cursor: "pointer",
    padding: "0 14px",
    border: `1px solid ${GREEN}`,
    borderRadius: 12,
  },
  // The check row and the explanation its (i) unfolds, kept together so the
  // form's gap does not open up between them.
  eventCheckGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  // Pushed to the row's right edge. Outlined when its text is open, so the
  // row says which of the two states it is in.
  eventInfoButton: (open) => ({
    marginLeft: "auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 30,
    height: 30,
    padding: 0,
    borderRadius: "50%",
    color: GREEN,
    background: open ? "var(--input-bg)" : "transparent",
    border: open ? `1px solid ${GREEN}` : "1px solid transparent",
    cursor: "pointer",
  }),
  eventInfoText: {
    margin: 0,
    padding: "10px 12px",
    fontSize: 12.5,
    lineHeight: 1.45,
    color: "var(--text-secondary)",
    background: "var(--input-bg)",
    borderRadius: 10,
  },
  eventImageRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  eventImagePreview: {
    flexShrink: 0,
    width: 56,
    height: 56,
    objectFit: "cover",
    borderRadius: 10,
    display: "block",
  },
  eventCardImage: {
    position: "absolute",
    // Only as wide as the wedge, not the whole card. Spanning the card and
    // clipping it back put the picture's centre out under the text, so what
    // showed through the wedge was always its right-hand end. Sized to the
    // wedge, object-position: center means the middle of the picture is what
    // the wedge shows.
    // width is set rather than left with right: 0. An <img> is a replaced
    // element, so left and right do not stretch it -- with width auto it takes
    // its intrinsic aspect against the height and spills past the card, which
    // is exactly what it was doing: 112% of the card wide, and object-position
    // centring the picture in a box that mostly hung off the edge.
    top: 0,
    bottom: 0,
    left: "30%",
    width: "70%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center",
    // Card-relative 52%/38%, restated against this box. The wedge has to keep
    // reaching the card's right edge, so moving the cut left means widening the
    // box rather than sliding it -- which is why left/width moved with it.
    clipPath: "polygon(31% 0, 100% 0, 100% 100%, 11% 100%)",
    // Held back from full strength so the card keeps its own colour and the
    // picture reads as part of it rather than pasted on top.
    opacity: 0.45,
    // The clip alone left a hard diagonal. This fades the picture in across
    // that edge instead: 106deg is perpendicular to the cut, so the bands of
    // the gradient run parallel to it and the ramp is even along its whole
    // length. The stops are measured along that axis across the whole card,
    // not across the wedge, which is why they start well before it. Prefixed
    // as well, for Safari.
    maskImage: "linear-gradient(106deg, transparent 4%, #000 52%)",
    WebkitMaskImage: "linear-gradient(106deg, transparent 4%, #000 52%)",
    zIndex: -1,
    pointerEvents: "none",
  },
  eventDescription: {
    fontSize: 13,
    color: "var(--text-strong)",
    lineHeight: 1.4,
    margin: 0,
  },
  // The description's size and colour, a touch bolder, with a pin in front:
  // one line that answers "kje", sitting just above the longer text.
  eventPlace: {
    display: "flex",
    alignItems: "flex-start",
    gap: 5,
    fontSize: 13,
    fontWeight: 600,
    color: "var(--text-strong)",
    lineHeight: 1.4,
    margin: 0,
  },
  // Nudged down to sit on the first line of a place that wraps.
  eventPlaceIcon: {
    flexShrink: 0,
    marginTop: 2,
  },
  // Prompt and button on one line. Only rendered while you are *not* on the
  // list, so there is no "already confirmed" state to style -- confirming
  // replaces the whole row with your chip in the attendee list.
  attendRow: {
    alignSelf: "flex-start",
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  attendPrompt: eventCardLabel,
  attendeesLabel: eventCardLabel,
  attendButton: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "6px 14px",
    fontSize: 12.5,
    fontWeight: 700,
    color: GREEN,
    background: "var(--card-bg)",
    border: `1.5px solid ${GREEN}`,
    borderRadius: 8,
    cursor: "pointer",
  },
  commentsBlock: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },

  photoBlock: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  // A single scrolling row rather than a wrapping grid: an outing can carry a
  // dozen photos, and a grid would push the comments below it off the card
  // entirely. Sideways, the card keeps its height whatever the count.
  photoRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: 10,
    overflowX: "auto",
    paddingBottom: 4,
    WebkitOverflowScrolling: "touch",
  },
  // A square cover with its caption under it. One tile per person rather
  // than one per photo: four people emptying their camera rolls used to
  // mean thirty thumbnails in a row nobody would scroll to the end of.
  photoAlbum: {
    flexShrink: 0,
    width: 118,
    display: "flex",
    flexDirection: "column",
    gap: 6,
    padding: 0,
    border: "none",
    background: "transparent",
    textAlign: "left",
    font: "inherit",
    color: "inherit",
    cursor: "pointer",
  },
  photoAlbumFrame: {
    position: "relative",
    display: "block",
    width: "100%",
    aspectRatio: "1",
    borderRadius: 14,
    overflow: "hidden",
    background: "var(--divider)",
    boxShadow: "0 8px 18px -12px rgba(20, 30, 25, 0.55)",
  },
  // Cover, so a portrait and a landscape shot sit as the same square and
  // the row stays a straight line.
  photoAlbumImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  // A wash across the top corner so the count stays readable over a photo
  // that happens to be bright there.
  photoAlbumScrim: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(200deg, rgba(20,30,25,0.45) 0%, rgba(20,30,25,0) 45%)",
    pointerEvents: "none",
  },
  photoAlbumCount: {
    position: "absolute",
    top: 8,
    right: 8,
    padding: "2px 8px",
    borderRadius: 999,
    fontSize: 11.5,
    fontWeight: 800,
    color: "#fff",
    background: "rgba(20, 30, 25, 0.55)",
    pointerEvents: "none",
  },
  photoAlbumCaption: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    minWidth: 0,
  },
  photoAlbumName: {
    minWidth: 0,
    fontSize: 11.5,
    fontWeight: 700,
    color: "var(--text-secondary)",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },

  photoPending: {
    flexShrink: 0,
    width: 118,
    height: 118,
    borderRadius: 14,
    background: "var(--divider)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  // Sized to the album covers so the tops of the row line up; the caption
  // under each album is what makes those taller, and this has none.
  photoAdd: {
    flexShrink: 0,
    width: 118,
    height: 118,
    padding: 0,
    font: "inherit",
    background: "transparent",
    borderRadius: 14,
    border: "1.5px dashed var(--border-input)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    color: "var(--text-muted)",
    cursor: "pointer",
  },
  // The other two dialogs deliberately rise from the bottom edge; this one
  // sits in the middle, so it needs its own overlay rather than a flag on
  // the shared one.
  centerOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(27,46,36,0.45)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    zIndex: 50,
  },
  noticeCard: {
    width: "100%",
    maxWidth: 340,
    display: "flex",
    flexDirection: "column",
    gap: 16,
    padding: 20,
    borderRadius: 16,
    background: "var(--card-bg)",
    border: `1.5px solid ${GREEN}`,
    boxShadow: "0 24px 48px -24px rgba(20, 30, 25, 0.6)",
  },
  noticeText: {
    margin: 0,
    fontSize: 14.5,
    lineHeight: 1.5,
    color: "var(--text-heading)",
  },
  photoNoticeActions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 8,
  },
  photoAddText: {
    fontSize: 11.5,
    fontWeight: 700,
  },
  // Centred rather than bottom-anchored like the other modals: a photo is the
  // content here, not a sheet of controls that slid up over it.
  lightboxInner: {
    margin: "auto",
    maxWidth: "min(92vw, 900px)",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  // Positioned so the prev/next buttons can sit on the photo itself.
  lightboxStage: {
    position: "relative",
    display: "flex",
    justifyContent: "center",
  },
  lightboxImg: (dragging, dragPx) => ({
    maxWidth: "100%",
    maxHeight: "78vh",
    objectFit: "contain",
    borderRadius: 12,
    display: "block",
    transform: `translateX(${dragPx}px)`,
    // Follows the finger exactly while it is down, eases back or onward
    // once it lifts.
    transition: dragging ? "none" : "transform 220ms ease",
    // Sideways is ours; pinch and vertical stay the browser's, so a photo
    // can still be zoomed into.
    touchAction: "pan-y pinch-zoom",
    cursor: dragging ? "grabbing" : "grab",
    userSelect: "none",
  }),
  // On the photo rather than beside it: the stage is only as wide as the
  // picture, and a button outside it would drift with every aspect ratio.
  lightboxNav: (side) => ({
    position: "absolute",
    [side]: 8,
    top: "50%",
    transform: "translateY(-50%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 36,
    height: 36,
    borderRadius: "50%",
    color: "#fff",
    background: "rgba(20, 30, 25, 0.45)",
    border: "none",
    cursor: "pointer",
  }),
  lightboxCount: {
    flexShrink: 0,
    fontSize: 12.5,
    fontWeight: 700,
    color: "#fff",
    opacity: 0.75,
  },
  // Green on the dark overlay rather than the card-coloured link buttons:
  // the bar sits over a photo, and anything with a light fill reads as part
  // of the picture.
  lightboxAction: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    fontSize: 11.5,
    fontWeight: 600,
    color: GREEN,
    background: GREEN_BG,
    border: `1px solid ${GREEN}`,
    borderRadius: 7,
    padding: "4px 8px",
    cursor: "pointer",
  },
  lightboxBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    // Four controls beside an author name is more than a narrow phone
    // fits on one line.
    flexWrap: "wrap",
    gap: 8,
  },
  lightboxAuthor: {
    marginRight: "auto",
    fontSize: 12.5,
    color: "#fff",
    opacity: 0.85,
  },
  // Its own row rather than an icon tucked in the header: it is the one
  // control on the card that reveals more of the card, and it should look
  // like it does something rather than like a label.
  commentsHeaderRow: {
    display: "flex",
    alignItems: "center",
    // Three buttons now (komentarji, Kva rabmo, Rezerviraj sedež), which do
    // not fit side by side on a narrow phone; wrapping beats overflowing.
    flexWrap: "wrap",
    gap: 8,
  },
  commentsToggle: {
    // No alignSelf: it lives in commentsHeaderRow now, whose alignItems is
    // what lines it up with whatever sits beside it. Pinning it to flex-start
    // left it two pixels high against the taller icon next to it.
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "5px 10px",
    fontSize: 12,
    fontWeight: 700,
    color: "var(--text-secondary)",
    background: "var(--card-bg)",
    border: "1px solid var(--border)",
    borderRadius: 9,
    cursor: "pointer",
  },
  // On the card background, not the event's hue: the thread reads as a panel
  // laid over the event rather than as more of the event.
  commentsPanel: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    padding: 10,
    borderRadius: 12,
    background: "var(--card-bg)",
    border: "1px solid var(--border)",
  },
  // Capped and scrolling, so a long thread cannot push the rest of the day
  // off screen while the box for writing the next one stays in reach below.
  commentsList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    maxHeight: 220,
    overflowY: "auto",
  },
  commentsEmpty: {
    fontSize: 12.5,
    fontStyle: "italic",
    color: "var(--text-faint)",
  },
  commentRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: 8,
  },
  commentBody: {
    // Takes the slack in the row, which is what pushes the delete button to
    // the far right instead of leaving it against the text.
    flex: 1,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    gap: 1,
  },
  // Quiet until you go for it: a red button beside every one of your own
  // comments would make the thread look like a list of problems.
  commentDelete: {
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 24,
    height: 24,
    padding: 0,
    color: "var(--text-faint)",
    background: "transparent",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
  // The name and the moment share a line. The name takes the slack, which is
  // what pushes the stamp to the right-hand edge whatever the name's length,
  // so the stamps line up down the thread instead of trailing each name.
  commentAuthorRow: {
    display: "flex",
    alignItems: "baseline",
    gap: 8,
  },
  commentAuthor: {
    flex: 1,
    minWidth: 0,
    fontSize: 11.5,
    fontWeight: 700,
    color: "var(--text-heading)",
    // A long name gives way rather than pushing the stamp off the panel.
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  // Quiet and small: it is there for the one time somebody wonders whether a
  // comment is from tonight or from last week, not to be read on every row.
  commentStamp: {
    flexShrink: 0,
    fontSize: 10,
    fontWeight: 600,
    color: "var(--text-fainter)",
    whiteSpace: "nowrap",
  },
  commentText: {
    fontSize: 13,
    color: "var(--text)",
    // Free text: a pasted link or one long word has to wrap rather than push
    // the panel wider than the card holding it.
    overflowWrap: "anywhere",
    whiteSpace: "pre-wrap",
  },
  commentForm: {
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  commentInput: {
    ...inputSmallStyle,
    padding: "7px 10px",
    fontSize: 13,
  },
  commentSubmit: {
    flexShrink: 0,
    padding: "7px 12px",
    fontSize: 12.5,
    fontWeight: 700,
    color: "#fff",
    background: GREEN,
    border: "none",
    borderRadius: 9,
    cursor: "pointer",
  },
  // Square, where the comment box's is a word. "Objavi" says what happens to
  // a paragraph somebody wrote; a plus on a list says the same thing in the
  // space a one-word item deserves, and keeps the field itself as wide as
  // possible on a phone.
  needAddButton: {
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 34,
    height: 34,
    padding: 0,
    color: "#fff",
    background: GREEN,
    border: "none",
    borderRadius: 9,
    cursor: "pointer",
  },
  // The tab strip and the button that adds to it. The button is outside the
  // scrolling part on purpose: scrolled away with the tabs, the one control
  // that makes a new one would be the hardest thing on the panel to reach
  // once there were enough tabs to need scrolling at all.
  needTabsRow: {
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  needTabsStrip: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    alignItems: "center",
    gap: 6,
    overflowX: "auto",
    // Room under the tabs for the scrollbar a desktop browser puts there,
    // so it lies beneath them rather than across their bottom edge.
    paddingBottom: 4,
    WebkitOverflowScrolling: "touch",
  },
  // Never squeezed: a strip of six tabs is meant to run off the edge and be
  // dragged, not to shrink each name until none of them can be read.
  needTab: (on) => ({
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    gap: 5,
    maxWidth: 160,
    padding: "5px 11px",
    fontSize: 12,
    fontWeight: 700,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    color: on ? "#fff" : "var(--text-secondary)",
    background: on ? GREEN : "var(--card-bg)",
    border: `1px solid ${on ? GREEN : "var(--border)"}`,
    borderRadius: 999,
    cursor: "pointer",
  }),
  // Says what it does until there is more than one tab to say it instead.
  // Beside a lone "Splošno" a bare plus is still a guess -- the panel already
  // has a plus, and that one adds a thing to the list, and one pill on its
  // own does not yet read as a row of tabs. Two do, so from then on the label
  // would only be taking room from the tabs it shares the row with.
  needTabAdd: (labelled) => ({
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: labelled ? 6 : 0,
    height: 28,
    width: labelled ? "auto" : 28,
    padding: labelled ? "0 12px" : 0,
    fontSize: 12,
    fontWeight: 700,
    color: GREEN,
    background: "var(--card-bg)",
    border: `1px dashed ${GREEN}`,
    borderRadius: 999,
    cursor: "pointer",
  }),
  // Capped and scrolling, for the same reason the comment list is: a long
  // list must not push the day off screen, and the box for the next item is
  // above it, so it stays in reach however far this scrolls.
  needsList: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
    maxHeight: 220,
    overflowY: "auto",
  },
  needRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "3px 0",
  },
  // Takes the row's slack, so what is tickable is the checkbox, the text and
  // the gap after it -- everything up to whoever is bringing it. The bin sits
  // outside, where a thumb aiming for it cannot tick the line by mistake.
  needLabel: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    alignItems: "center",
    gap: 8,
    cursor: "pointer",
  },
  // Struck through and faded once somebody has it, so the half of the list
  // still to sort out is what the eye lands on. It keeps the row's slack,
  // which is what holds "Prinese:" against the right-hand edge.
  needText: (done) => ({
    flex: 1,
    minWidth: 0,
    fontSize: 13,
    color: done ? "var(--text-faint)" : "var(--text)",
    textDecorationLine: done ? "line-through" : "none",
    // A hairline rather than the browser's default 2-3px bar, and a shade
    // lighter than the text, so the struck word stays readable. 0.5px lands
    // as a true sub-pixel line on the phone screens this is read on.
    textDecorationThickness: "0.5px",
    textDecorationColor: "var(--text-fainter)",
    // Free text, same as a comment: one long word has to wrap rather than
    // push the panel wider than the card around it.
    overflowWrap: "anywhere",
  }),
  needBy: {
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    gap: 5,
  },
  needByLabel: {
    fontSize: 11.5,
    fontWeight: 600,
    color: "var(--text-faint)",
  },
  // "Prevoz". Narrow: one or two digits, and every pixel it does not take
  // is the car's name on a phone.
  carSeatsInput: {
    ...inputSmallStyle,
    flex: "0 0 56px",
    width: 56,
    padding: "7px 6px",
    fontSize: 13,
    textAlign: "center",
  },
  carsList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    maxHeight: 360,
    overflowY: "auto",
  },
  carBlock: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    padding: "8px 10px",
    borderRadius: 10,
    border: "1px solid var(--border)",
  },
  carHeader: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    color: "var(--text-heading)",
  },
  carName: {
    flex: 1,
    minWidth: 0,
    fontSize: 13,
    fontWeight: 700,
    overflowWrap: "anywhere",
  },
  // Green while there is room, faint once full: the eye should find the
  // cars it can still get into.
  carCount: (full) => ({
    flexShrink: 0,
    fontSize: 11.5,
    fontWeight: 700,
    color: full ? "var(--text-faint)" : GREEN,
  }),
  seatRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    minHeight: 30,
  },
  // Dashed like the "Dodaj kategorijo" pill: an empty place that is also
  // the button that fills it.
  seatFree: {
    // Takes the row's slack, leaving "Dodaj ročno" small on the right.
    flex: 1,
    minWidth: 0,
    display: "flex",
    alignItems: "center",
    gap: 6,
    minHeight: 30,
    padding: "0 10px",
    fontSize: 12,
    fontWeight: 700,
    color: GREEN,
    background: "transparent",
    border: `1px dashed ${GREEN}`,
    borderRadius: 8,
    cursor: "pointer",
    textAlign: "left",
  },
  // Takes the row's slack, which pushes Izstopi / × to the right edge.
  seatName: {
    flex: 1,
    minWidth: 0,
    fontSize: 13,
    color: "var(--text)",
    overflowWrap: "anywhere",
  },
  // Small and quiet beside the seat's own button: the usual way in is taking
  // the seat yourself, this is for the friend who never installed the app.
  seatManual: {
    flexShrink: 0,
    minHeight: 30,
    padding: "0 9px",
    fontSize: 11,
    fontWeight: 700,
    color: "var(--text-secondary)",
    background: "transparent",
    border: "1px solid var(--border)",
    borderRadius: 8,
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  seatGuestTag: {
    fontSize: 11,
    fontStyle: "italic",
    color: "var(--text-faint)",
  },
  seatFreeText: {
    flex: 1,
    fontSize: 12,
    fontStyle: "italic",
    color: "var(--text-faint)",
    paddingLeft: 2,
  },
  seatLeave: {
    flexShrink: 0,
    padding: "4px 10px",
    fontSize: 11.5,
    fontWeight: 700,
    color: "var(--text-secondary)",
    background: "var(--card-bg)",
    border: "1px solid var(--border)",
    borderRadius: 8,
    cursor: "pointer",
  },
  // Sits inside the day list, so it reads as the list continuing rather
  // than as a control belonging to the page around it.
  whatsNewSection: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    // Room below as well as above: the footer takes margin-top: auto, which
    // collapses to nothing on a page taller than the screen, and this section
    // was left resting against the band.
    padding: "26px 16px 28px 16px",
  },
  whatsNewToggle: {
    alignSelf: "flex-start",
    display: "flex",
    alignItems: "center",
    gap: 8,
    minWidth: 190,
    padding: "8px 12px",
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: GREEN,
    background: GREEN_BG,
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
  },
  whatsNewList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  whatsNewDay: {
    display: "flex",
    flexDirection: "column",
    gap: 7,
    padding: 14,
    borderRadius: 14,
    background: "var(--card-bg)",
    border: "1px solid var(--border)",
  },
  whatsNewDate: {
    fontSize: 11.5,
    fontWeight: 700,
    color: "var(--text-muted)",
  },
  whatsNewItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: 9,
    fontSize: 13,
    lineHeight: 1.45,
    color: "var(--text)",
  },
  // Nudged down to sit on the first line of text rather than above it.
  whatsNewBullet: {
    flexShrink: 0,
    width: 5,
    height: 5,
    marginTop: 7,
    borderRadius: "50%",
    background: GREEN,
  },
  moreDaysButton: {
    alignSelf: "center",
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    marginTop: 4,
    padding: "9px 16px",
    fontSize: 13,
    fontWeight: 700,
    color: "var(--text-secondary)",
    background: "var(--card-bg)",
    border: "1px solid var(--border)",
    borderRadius: 10,
    cursor: "pointer",
  },
  // The foot-of-page buttons' look, stretched across the whole width: of the
  // four it is the one that opens onto a list of its own.
  archiveToggle: {
    alignSelf: "stretch",
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "13px 14px",
    fontSize: 13,
    fontWeight: 800,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: GREEN,
    background: GREEN_BG,
    border: "none",
    borderRadius: 12,
    cursor: "pointer",
    // Breathing room above it when the menu scrolls it into view.
    scrollMarginTop: 16,
  },
  // No side padding: it now sits inside the foot-of-page section, which has
  // its own, rather than on a page edge of its own.
  archiveList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    marginBottom: 6,
  },
  archiveEmpty: {
    padding: "18px 4px",
    fontSize: 13,
    fontStyle: "italic",
    color: "var(--text-faint)",
  },
  // The event's own colour, but weaker than the card inside a day. These
  // stack by the dozen down a scrolling list, where the full-strength tint
  // stops reading as a highlight and starts reading as noise.
  archiveCard: (hue) => ({
    // Positioned and isolated for the image wedge, exactly as eventCard is:
    // isolation gives the card its own stacking context, which is what keeps
    // a z-index of -1 above the card's background instead of behind it.
    position: "relative",
    isolation: "isolate",
    borderRadius: 14,
    overflow: "hidden",
    background: hue ? `rgba(${hue}, 0.12)` : "var(--card-bg)",
    border: hue ? `1px solid rgba(${hue}, 0.34)` : "1px solid var(--border)",
  }),
  archiveCardHead: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: "100%",
    // A floor rather than more padding. The wedge is cut as a share of the
    // card, so height is what gives the picture its diagonal -- and a floor
    // holds that diagonal identical down the whole list, where padding alone
    // would let a long title make one card taller than its neighbours.
    minHeight: 108,
    padding: "16px 14px",
    boxSizing: "border-box",
    textAlign: "left",
    font: "inherit",
    color: "inherit",
    background: "transparent",
    border: "none",
    cursor: "pointer",
  },
  archiveCardMain: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    gap: 2,
  },
  archiveCardDate: {
    fontSize: 11.5,
    fontWeight: 600,
    color: "var(--text-muted)",
  },
  // One line: this is a list you scan, and a wrapped title would break the
  // rhythm of the dates running down the left.
  archiveCardTitle: {
    fontSize: 15,
    fontWeight: 800,
    color: "var(--text-heading)",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  // The evenings inside an open month. Inset from the month's own edge, so
  // the nesting is visible without a rule or an indent guide -- the cards
  // simply sit in from the card holding them.
  archiveMonthBody: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    padding: "0 10px 10px 10px",
  },
  archiveMonthCoverRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    paddingTop: 10,
    borderTop: "1px solid var(--divider)",
  },
  archiveCardBody: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    padding: "0 14px 14px 14px",
  },
  // Last thing in the open card, pushed to its far corner: everything above
  // it is the evening itself, and the one destructive control on the page
  // should not sit anywhere the eye lands on the way down.
  archiveCardActions: {
    display: "flex",
    justifyContent: "flex-end",
  },
  // Icon alone, no label: the word "Izbriši" under every recap would read as
  // the point of the page. Small, because it is not -- but square and no
  // smaller than this, so it stays a tap target on a phone.
  archiveDelete: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 26,
    height: 26,
    padding: 0,
    color: RED,
    background: RED_BG,
    border: `1px solid ${RED}`,
    borderRadius: 7,
    cursor: "pointer",
  },
  confirmText: {
    margin: "0 0 16px 0",
    fontSize: 13.5,
    lineHeight: 1.5,
    color: "var(--text-secondary)",
  },
  confirmActions: {
    display: "flex",
    gap: 10,
  },
  // Cancel is the plain outline beside it and this one carries the colour:
  // the safe answer should not be the one that has to be aimed for.
  confirmDelete: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    padding: "11px",
    fontSize: 13.5,
    fontWeight: 700,
    color: "#fff",
    background: RED,
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
  },
  // Bare spans inside, spaced rather than separated: inline styles do not
  // reach children for backgrounds, but font size and colour inherit, which
  // is all these need.
  archiveSummary: {
    display: "flex",
    flexWrap: "wrap",
    gap: "4px 14px",
    fontSize: 12.5,
    fontWeight: 600,
    color: "var(--text-secondary)",
  },
  archiveMoreRow: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
    padding: "18px 16px 8px 16px",
  },
  archiveMore: {
    padding: "9px 16px",
    fontSize: 13,
    fontWeight: 700,
    color: "var(--text-secondary)",
    background: "var(--card-bg)",
    border: "1px solid var(--border)",
    borderRadius: 10,
    cursor: "pointer",
  },
  archiveRange: {
    fontSize: 11.5,
    fontStyle: "italic",
    color: "var(--text-faint)",
  },
  eventAttendees: {
    display: "flex",
    flexWrap: "wrap",
    // The label is a flex item alongside the circles, so it has to be centred
    // against them rather than sitting on their top edge.
    alignItems: "center",
    gap: 6,
  },
  entryRow: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    gap: 10,
    width: "100%",
    padding: "9px 4px",
    background: "transparent",
    border: "none",
    borderBottom: "1px solid var(--divider-soft)",
    cursor: "pointer",
    textAlign: "left",
  },
  entryRowWrap: {
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  editEntryButton: {
    flexShrink: 0,
    width: 30,
    height: 30,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: GREEN,
    background: GREEN_BG,
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    marginBottom: 1,
  },
  entryDot: {
    width: 9,
    height: 9,
    borderRadius: "50%",
    flexShrink: 0,
  },
  entryTextCol: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    gap: 2,
  },
  entryName: {
    fontSize: 14,
    fontWeight: 600,
    color: "var(--text-strong)",
  },
  entryNoteText: {
    fontSize: 12,
    color: "var(--text-note)",
    fontStyle: "italic",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  entryYou: {
    fontSize: 12,
    fontWeight: 500,
    color: "var(--text-faint)",
  },
  entryQuickStatus: {
    fontSize: 12,
    fontWeight: 500,
    color: "var(--text-note)",
  },
  modalOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(27,46,36,0.45)",
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    zIndex: 50,
  },
  modalCard: {
    width: "100%",
    maxWidth: 420,
    background: "var(--card-bg)",
    borderRadius: "18px 18px 0 0",
    borderTop: `3px solid ${GREEN}`,
    padding: "18px 20px 26px 20px",
    maxHeight: "78vh",
    overflowY: "auto",
    boxSizing: "border-box",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 14,
  },
  modalEyebrow: {
    fontSize: 11,
    fontWeight: 700,
    color: "var(--text-muted)",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    marginBottom: 2,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: 800,
    color: "var(--text-heading)",
  },
  modalNote: {
    fontSize: 13,
    color: "var(--text-secondary)",
    fontStyle: "italic",
    marginTop: 4,
  },
  modalClose: {
    fontSize: 12.5,
    fontWeight: 700,
    color: "var(--text-secondary)",
    background: "var(--divider)",
    border: "none",
    borderRadius: 8,
    padding: "7px 12px",
    cursor: "pointer",
  },
  modalTable: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    marginBottom: 16,
  },
  modalRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "8px 10px",
    background: "var(--bg)",
    borderRadius: 9,
  },
  modalTime: {
    fontSize: 14,
    fontWeight: 700,
    color: "var(--text)",
  },
  modalBadge: {
    fontSize: 12,
    fontWeight: 700,
    padding: "4px 10px",
    borderRadius: 999,
  },
  modalStrip: {
    display: "flex",
    gap: 1,
    marginBottom: 4,
  },
  modalStripCell: {
    flex: 1,
    height: 16,
    borderRadius: 1.5,
  },
  modalStripLabels: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 10.5,
    color: "var(--text-fainter)",
  },
  // A band, not a paragraph. It carries the card background rather than
  // the page's, which on both themes is a step lighter -- enough to read
  // as a different surface without drawing the eye to itself.
  appFooter: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
    // auto rather than a fixed margin: on a page taller than the screen it
    // collapses to nothing and the band simply follows the content, and on
    // a short one it absorbs the slack so nothing shows underneath.
    marginTop: "auto",
    padding: "22px 20px 26px 20px",
    background: "var(--card-bg)",
    borderTop: "1px solid var(--border)",
  },
  appFooterLine: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    fontSize: 12,
    color: "var(--text-faint)",
    textAlign: "center",
  },
  settingsButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 6,
    padding: "9px 16px",
    fontSize: 12.5,
    fontWeight: 600,
    color: "var(--text-secondary)",
    background: "var(--card-bg)",
    border: "1px solid var(--border)",
    borderRadius: 10,
    cursor: "pointer",
  },
  appFooterNote: {
    maxWidth: 320,
    fontSize: 11,
    lineHeight: 1.5,
    color: "var(--text-fainter)",
    textAlign: "center",
  },
  themeOptionButton: (active) => ({
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    padding: "11px 6px",
    fontSize: 13.5,
    fontWeight: 700,
    color: active ? "#fff" : GREEN,
    background: active ? GREEN : GREEN_BG,
    border: `1.5px solid ${GREEN}`,
    borderRadius: 9,
    cursor: "pointer",
  }),
  pageDesktop: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "var(--bg)",
    fontFamily:
      "'Rubik', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
    color: "var(--text)",
  },
  desktopContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    maxWidth: 1180,
    width: "100%",
    // Or the side padding comes on top of the 100% and every window narrower
    // than the max width scrolls sideways by 16px.
    boxSizing: "border-box",
    margin: "0 auto",
    padding: "0 8px",
  },
  // The left column is a phone's width on purpose: the day rows and the
  // month grid were drawn for that, and stretched any wider the rows are a
  // date at one end and a badge at the other with nothing between.
  desktopLayout: {
    display: "grid",
    gridTemplateColumns: "minmax(340px, 380px) minmax(0, 1fr)",
    gap: 24,
    alignItems: "start",
    padding: "0 16px",
  },
  desktopSide: {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
  },
  desktopMain: {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
  },
  // recentEventsHeading without its page-edge inset: in a column the edge
  // is already the column's.
  desktopHeading: {
    fontSize: 12,
    fontWeight: 800,
    color: GREEN,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    padding: "0 4px",
    marginBottom: 14,
  },
  desktopWeek: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  // The reminder brings its own page-edge padding from the phone; pulled
  // back here so its card lines up with the day panel under it.
  desktopReminder: {
    margin: "0 -16px 18px",
  },
  // The phone's month and the desktop's are the same card now -- it sits in
  // the desktop's left column at the column's width. `compact` false is the
  // bare, fixed-width grid the desktop used to put beside its day panel.
  monthCal: (compact) => ({
    width: compact ? "100%" : 322,
    flexShrink: 0,
    boxSizing: "border-box",
    ...(compact
      ? {
          background: "var(--card-bg)",
          border: "1px solid var(--border)",
          borderRadius: 14,
          padding: 12,
        }
      : {}),
  }),
  // A rule across the list with its label sitting on it, between the seven
  // fixed days and the one picked from the calendar. The label is lettered
  // like recentEventsHeading, so it reads as one of the page's headings.
  pickedDivider: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    margin: "8px 2px 4px",
    fontSize: 12,
    fontWeight: 800,
    color: GREEN,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
  },
  pickedDividerLine: {
    flex: 1,
    height: 1,
    background: "var(--border)",
  },
  monthCalHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  monthCalTitle: {
    fontSize: 15,
    fontWeight: 800,
    color: "var(--text-heading)",
  },
  monthNavButton: (disabled) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 32,
    height: 32,
    borderRadius: 9,
    border: "1px solid var(--border)",
    background: "var(--card-bg)",
    color: disabled ? "var(--text-faint)" : "var(--text-secondary)",
    opacity: disabled ? 0.5 : 1,
    cursor: disabled ? "default" : "pointer",
    padding: 0,
  }),
  monthGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
    gap: 6,
  },
  monthCalWeekday: {
    fontSize: 11,
    fontWeight: 700,
    color: "var(--text-muted)",
    textAlign: "center",
    textTransform: "capitalize",
    paddingBottom: 2,
  },
  // A day with an event is tinted in the Dogodek badge's pink, so it can be
  // spotted across the whole month at a glance -- the dot alone was too small
  // to find without looking square by square. Selected and today keep their
  // green outline, which says where you are, and the pink fill still shows.
  monthDay: (selected, isToday, isPast, hasEvent) => ({
    aspectRatio: "1",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    borderRadius: 9,
    border:
      selected || isToday
        ? `1.5px solid ${GREEN}`
        : hasEvent
          ? `1.5px solid ${PINK}`
          : "1px solid var(--border)",
    boxShadow: !selected && isToday ? `0 0 0 3px ${GREEN_BG}` : "none",
    background: hasEvent
      ? `color-mix(in srgb, ${PINK} 22%, var(--card-bg))`
      : selected
        ? GREEN_BG
        : "var(--card-bg)",
    opacity: isPast ? 0.4 : 1,
    cursor: isPast ? "default" : "pointer",
    padding: 2,
    minWidth: 0,
  }),
  daySquareNum: {
    fontSize: 14.5,
    fontWeight: 800,
    color: "var(--text-heading)",
    lineHeight: 1.1,
  },
  daySquareDots: {
    display: "flex",
    gap: 3,
    marginTop: 2,
    height: 6,
  },
  miniDot: (color) => ({
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: color,
    display: "inline-block",
  }),
  detailPanel: {
    flex: 1,
    background: "var(--card-bg)",
    borderRadius: 16,
    border: "1px solid var(--border)",
    padding: 20,
    minHeight: 380,
  },
  detailHeaderRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    paddingBottom: 14,
    borderBottom: "1px solid var(--divider)",
  },
  detailDateNum: {
    fontSize: 24,
    fontWeight: 800,
    color: "var(--text-heading)",
    lineHeight: 1.1,
  },
  detailDateLabel: {
    fontSize: 12.5,
    color: "var(--text-muted)",
    textTransform: "capitalize",
    fontWeight: 600,
  },
  editEntryButtonLg: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    fontSize: 13,
    fontWeight: 700,
    color: GREEN,
    background: GREEN_BG,
    border: "none",
    borderRadius: 9,
    padding: "9px 14px",
    cursor: "pointer",
  },
  hourGridDesktop: {
    display: "grid",
    gridTemplateColumns: "repeat(12, 1fr)",
    gap: 5,
    marginBottom: 16,
    touchAction: "none",
    userSelect: "none",
  },
  hourCellDesktop: {
    aspectRatio: "1",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 7,
    fontSize: 11.5,
    fontWeight: 700,
    cursor: "pointer",
  },
};
