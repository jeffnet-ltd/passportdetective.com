---
name: Passport Detective (passportdetective.com)
description: The game's Airmail desk, laid out as a website. Geography Detective, by JeffNet Ltd.
colors:
  blotter: "#1b3389"
  blotter-deep: "#142767"
  blotter-glow: "#2a46a6"
  post: "#c8332a"
  post-bright: "#e0473c"
  good: "#1f6b52"
  ultra: "#2343a8"
  ink: "#14245c"
  muted: "#4a5878"
  paper: "#e9eef2"
  sheet: "#fdfcf8"
  slip: "#f8f6f0"
  folder: "#f3eee2"
  manila: "#dcbf83"
  envelope-sealed: "#cfd6e6"
  sea: "#dde7ee"
  mist: "#c9d3ec"
  rule: "#b5c0d6"
  gold: "#e3a72f"
  rose: "#ebc3b8"
  ochre: "#ead69c"
  sage: "#c5d6b0"
  sky: "#b9cfe6"
  pin-near: "#d63a2f"
  pin-mid: "#e8901f"
  pin-far: "#2f6fd0"
  phone-bezel: "#0b1233"
typography:
  display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.9rem, 11vw, 5.6rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem, 7vw, 4.6rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "1.9rem"
    fontWeight: 800
    lineHeight: 0.95
  body:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  lede:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1
  evidence:
    fontFamily: "Courier Prime, Courier New, monospace"
    fontSize: "0.85rem"
    fontWeight: 700
    lineHeight: 1.35
rounded:
  none: "0"
  phone: "2rem"
spacing:
  board-gap: "0.4rem"
  board-gap-wide: "0.55rem"
  gutter: "1.25rem"
  section: "4.5rem"
  container: "76rem"
components:
  button-post:
    backgroundColor: "{colors.post}"
    textColor: "{colors.slip}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.95rem 1.3rem"
    height: "3.1rem"
  button-post-disabled:
    backgroundColor: "transparent"
    textColor: "{colors.slip}"
  button-ink:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.8rem 1.1rem"
    height: "2.9rem"
  suspect-chip:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.6rem 0.8rem"
    height: "2.75rem"
  suspect-chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  suspect-chip-missed:
    backgroundColor: "transparent"
    textColor: "{colors.mist}"
  coming-soon-slip:
    backgroundColor: "{colors.slip}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.1rem 0.75rem 0.8rem"
  case-sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1.4rem"
  case-board:
    backgroundColor: "{colors.folder}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.board-gap}"
  envelope-sealed:
    backgroundColor: "{colors.envelope-sealed}"
    textColor: "{colors.ink}"
  envelope-next:
    backgroundColor: "{colors.manila}"
    textColor: "{colors.ink}"
  postage-score:
    backgroundColor: "{colors.post}"
    textColor: "{colors.slip}"
    width: "3.6rem"
    height: "4rem"
  caption-tag:
    backgroundColor: "{colors.manila}"
    textColor: "{colors.ink}"
    typography: "{typography.evidence}"
    padding: "0.4rem 0.75rem 0.4rem 1.3rem"
  doc-sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(1.4rem, 5vw, 3.4rem)"
    width: "50rem"
---

# Design System: Passport Detective (passportdetective.com)

## Overview

**Creative North Star: "The Detective's Desk, Open to the Public"**

The site is not a brand built for the web; it is the Passport Detective game's Airmail identity laid flat on a page. The parent world is specified in the game repo, `D:\Projects\World Wise\docs\DESIGN.md` §8 ("Visual direction: the Airmail identity"): its five rules, palette, type, motifs, map and motion all bind here. This file records only how that world landed on the site, and the site-only parts (the playable case board, the "Coming soon" slip, the Read-mode doc sheet). When the two disagree on a shared token, the game wins and this file is updated to match.

Every surface is a paper object on a desk: a deep blotter-blue desk for the moments that sell (the playable case, the passport band, the page heads), the pale airmail paper desk for the explaining sections, and on top of them sheets, slips, folders, tickets, tags, envelopes and stamps, cut square and lit by one lamp top left. Density is generous on the paper desk and tight on the case board, where eight exhibits, the map and six suspects share one folder.

The page opens on a real case, not a hero. Proof is only real game material (real screens in phones, the real Morocco exhibits, the real postcard); nothing is invented to look busy.

**Key Characteristics:**
- Two desks: blotter blue (persuade, play) and airmail paper (explain, read).
- Paper cut square; only real round objects are round (pin heads, punched holes, postmarks, phone corners).
- Flat, blur-free shadows falling down-right from one light.
- Three voices: stamp lettering for titles and numbers, a plain legible UI face for everything tapped or read, typewriter for evidence.
- Postal red is scarce and means wrong, stamped, or "do this now".
- Small hand-placed tilts (-2.5deg to 3deg) on loose paper; never on the board or body text.

## Colors

A navy-on-paper palette from the game, with one postal red, one stamp green, and four hand tints borrowed from the atlas.

### Primary
- **Blotter Blue** (blotter): the desk ground of the first viewport, the passport band and every Read-page head, always as a radial lamp-pool from **Blotter Glow** at the top through Blotter Blue to **Blotter Deep**. Blotter Deep alone is the footer. Also the theme colour.
- **Postal Red** (post): the Guess button, the "Coming soon" postage-stripe, the score stamp, NOT stamps, focus rings on paper, the "Par avion" and "Not known at this address" stamps. **Postal Bright** (post-bright) is its lamp-lit twin on the blotter: the selected suspect's dot, the missed suspect's strike-through, the current nav item underline.

### Secondary
- **Stamp Green** (good): SOLVED and "Free · no ads" stamps, the Flag Match tag. Means solved or free, nothing else.
- **Ultramarine** (ultra): airmail stripe, Classic Flags tag, numbered round counters in Today's post.

### Tertiary
- **Hand tints** (rose, ochre, sage, sky): the four Places railway tickets, passport visa stamp inks (as lifted pastels on the blotter), text selection (ochre). **Gold** (gold): the answer's tint on the map at the solve and the Flag Focus tag.
- **Pin heads** (pin-near, pin-mid, pin-far): wrong-guess pins on the map by closeness (neighbour, same region or continent, far away). Always paired with words in the status line and the NOT stamp's small line, never colour alone.

### Neutral
- **Navy Ink** (ink): all text and rules on paper; the selected suspect chip; exhibit number squares.
- **Faded Ink** (muted): secondary typed text, captions, meta lines.
- **Airmail Paper** (paper): the page background between blotter bands.
- **Writing Sheet** (sheet), **Stamp Slip** (slip), **Folder** (folder), **Manila** (manila): the paper stock. Sheet for case sheet, letter, doc sheet, airmail envelope; slip for the "Coming soon" slip, text on the blotter, stamp paper; folder for the case board; manila for caption tags, luggage-tag punches and the next envelope to open.
- **Sealed Envelope** (envelope-sealed): unopened exhibits. **Sea** (sea): the atlas water.
- **Mist** (mist) and **Rule** (rule): quiet text on the blotter, hairlines and dashed tear lines on paper.
- **Phone Bezel** (phone-bezel): only the frame round real game screenshots.

### Named Rules
**The Red Means Something Rule.** Postal red marks only wrong, stamped, or the one action to take now (game rule 3). One red button per view.

**The Paper Is Never White Rule.** No surface is #fff; the whitest stock is Writing Sheet.

**The Not By Colour Alone Rule.** Right and wrong always carry a word, a strike-through or a stamp as well as a colour.

## Typography

**Display Font:** Big Shoulders Display (with Arial Narrow fallback), variable, set at 800
**Body Font:** Atkinson Hyperlegible 400/700 (with system-ui)
**Label/Mono Font:** Courier Prime 400/700 (with Courier New)

**Character:** Condensed poster-stamp lettering over a face built for legibility, with a typewriter reserved for the case file. All three are self-hosted woff2 (latin subset), preloaded for the display and UI bold faces; no font request leaves the site.

### Hierarchy
- **Display** (800, clamp(2.9rem, 11vw, 5.6rem), 4.5rem fixed at 64rem and up beside the board, line-height 0.88, balanced): the case-sheet H1 only; Read-page heads use clamp(3rem, 9vw, 5.6rem).
- **Headline** (800, clamp(2.6rem, 7vw, 4.6rem), 0.88): section H2s; the letter close runs larger (to 5.2rem), the verdict smaller (to 3.6rem).
- **Title** (800, 1.5 to 2rem, 0.95 to 1): ticket and tag names, doc-sheet H2s, the score numeral (2rem, tabular).
- **Body** (400, 1.0625rem, 1.55): running text; ledes at 1.12 to 1.15rem capped at 34 to 52ch; doc text capped at 68ch.
- **Label** (700, 0.92 to 1.0625rem): buttons, suspects, nav, summary rows. Everything tappable speaks in this face.
- **Evidence** (Courier Prime 700, 0.66 to 0.95rem, 1.2 to 1.5): the status line, captions, file lines, ticket lines and stubs, stamp sublines, meta lines, the map legend, the viewer's exhibit label.

### Named Rules
**The Typewriter Is For Evidence Rule.** Courier Prime sets clues, captions, dates and case notes; never a button, a nav item or a heading.

**The Stamp Face Is For Titles And Numbers Rule.** Big Shoulders carries headings, counts, prices and rubber-stamp words, and nothing that runs past a line or two.

## Layout

One container (`min(100% - 2.5rem, 76rem)`, centred). Bands alternate desks: blotter (first viewport), paper (the game), airmail envelope band (Today's post), paper (modes), blotter (passport), paper (the letter close), blotter-deep footer edged with a 10px airmail stripe.

- **First viewport, 64rem and up:** two columns, case sheet `minmax(21rem, 25rem)` beside the case board `minmax(0, 1fr)`, 2.8rem gap; the board stands at least 34rem tall.
- **Below 64rem:** single column; the case sheet keeps only headline and pitch (the how-to, file line and slip hide), and the "Coming soon" slip moves under the board, centred.
- **Below 40rem:** the exhibit rows become a horizontal swipe strip, 44% per exhibit with scroll-snap, so each exhibit stays readable; suspects wrap and the Guess button drops under them full width; the solved stamp moves to the top of the board.
- **Section rhythm:** 4.5rem bands (4rem for the envelope band, 5rem/4rem for the close); content grids switch to two columns between 48rem and 62rem depending on the section.
- **Read pages:** blotter page head (3rem foot), then a single doc sheet max 50rem, pulled up 1.8rem over the head's edge.
- **Breakpoints in use:** 40rem, 48rem, 52rem, 56rem, 60rem, 62rem, 64rem (min-width), with matching .99 max-widths.

## Elevation & Depth

Depth is paper on paper under one lamp top left. Every shadow is a hard, unblurred offset falling down-right, in navy (on paper) or near-black navy (on the blotter). Shadows show how thick and how loose an object is, never state. The only state-driven change is the red button pressing into its shadow.

### Shadow Vocabulary
- **Slip** (`3px 4px 0 rgba(20, 36, 92, 0.2)`): thin loose paper on paper: the slip, caption tags, mail link, press asset thumbnails; as a `drop-shadow` on perforated and notched shapes (score stamp, tickets).
- **Sheet** (`6px 7px 0 rgba(20, 36, 92, 0.16)`): large sheets lying on the paper desk: airmail envelope, letter, doc sheet.
- **Desk** (`8px 10px 0 rgba(6, 12, 40, 0.38)`): objects on the blotter: case sheet, case board, postcard, phones.
- **Chip** (`2px 3px 0 rgba(6, 12, 40, 0.35)`): suspect chips on the blotter. **Envelope** (`2px 3px 0 rgba(20, 36, 92, 0.25)`): sealed exhibits inside the board.
- **Red button** (`3px 4px 0 rgba(20, 36, 92, 0.3)`, pressed to `1px 2px 0` with a 2px down-right translate).

### Named Rules
**The One Lamp Rule.** Shadows have zero blur and fall down-right. Nothing glows, nothing floats on a soft halo.

**The Grain Rule.** Paper and blotter carry a baked SVG noise tile (`--grain`); rubber stamps carry a baked worn-ink mask (`--worn`), never a live filter.

## Shapes

Paper is cut square: radius 0 on every card, sheet, chip, button and slip. Round appears only where a real object is round: pin heads, the punched holes on luggage and caption tags, the postmark, the "Coming soon" roundel, and the phone frame (2rem). Silhouettes come from real stationery: railway tickets with semicircular notches cut into both sides, luggage and caption tags with cut corners on the left, perforated stamp edges (a 5px radial-dot border), a double rule round the case board, envelope flaps drawn as diagonal hairlines, the airmail stripe (red, slip, ultramarine at -45deg) as a 12px envelope border and 10px footer edge. Loose paper sits at a small hand-set tilt via `--tilt`.

## Components

### Buttons
- **Shape:** square (0).
- **Post button (primary):** postal red, slip text, Atkinson 700 1.0625rem, 0.95rem 1.3rem padding, at least 3.1rem tall; presses into its shadow on `:active`. Disabled it becomes a hollow mist outline ("Pick a suspect"). One per view: Guess.
- **Ink button (secondary):** 2px currentColor outline, transparent, 0.8rem 1.1rem; nudges down 1px on press. "Play it again".
- **Focus:** 3px postal-red outline, 3px offset; ochre on the blotter (`.on-blotter`).

### Suspect chips
- **Style:** sheet slips with the chip shadow, Atkinson 700 1rem, at least 2.75rem tall, wrapping row.
- **Selected:** inked navy with a sheet text and a 2px sheet ring, a postal-bright dot before the name; a red aim pin appears on the map.
- **Missed:** hollow, mist text, struck through in postal-bright, disabled with "already ruled out".

### Case sheet (signature)
A typed sheet of Writing Sheet with grain, clipped to the blotter by a drawn paper clip, tilted -1deg (-0.6deg on phones), desk shadow. Holds the display headline, a body pitch, a typewriter how-to, a ruled typed file line ("Case No. 001 · Destination unknown") and the slip (bordered in 2px ink, shadow removed, when it sits on a sheet).

### Case board (signature)
A folder-coloured board with a 1px ink edge and an inset double rule, desk shadow. Three rows: four exhibit slots, the engraved atlas pane (sea, Natural Earth 1:110m image, typed legend bottom right), four exhibit slots.
- **Exhibit slots:** 16:10 buttons; open ones show the real exhibit card with an ink number square bottom right and deal in (drop, -5deg, fade, 0.5s); press shrinks to 0.96.
- **Envelopes:** sealed exhibits are envelope-blue with drawn flaps and a stamp-face "?"; the next one turns manila and reads "Open / −2 pts" (its real cost), lighter on hover.
- **Viewer:** an opened exhibit lifts over the board on a navy scrim with a typed label ("NEW EVIDENCE · EXHIBIT 4 OF 8 · BANKNOTE"), previous/next and "Back to the map"; Escape and arrow keys work.
- **Pins:** wrong guesses drop as navy-needle pins with a closeness-coloured head.
- **Status line:** typewriter, mist with slip emphasis, live region; says closeness and distance in words.

### Stamp slam (signature)
Worn rubber stamp: Big Shoulders 800 uppercase, 3px border plus 1px outline at 2px offset, worn-ink mask, typed small line. NOT {country} in postal red with the closeness in words slams onto the board (scale 2.3 to 1 from -26deg to about -11deg, overshooting spring, 0.42s), holds about 1.1s and lifts away. SOLVED in stamp green with "N EXHIBITS · N GUESSES" stays, larger, lower left (top on phones). The same stamp style makes visa stamps, "Free · no ads", "Par avion" and the 404's "Not known at this address".

### Postage-stamp score
A perforated red postage stamp, 3.6 x 4rem, tilted 3deg, top right of the board: the current worth in stamp numerals (tabular) over typed "PTS". Steps 10, 8, 6, 4, 3, 2, 1 and bumps (scale 1.3 to 1) on every change. The perforated stamp also frames the mark in the letter close.

### "Coming soon" slip
A paid-postage slip: an airmail-stripe roundel, "Coming soon to Google Play" in stamp lettering, a typed subline ("Free on Android · iPhone later", or "194 more cases inside" after the solve). It stands in for the store badge and must not link anywhere.

### Railway tickets and luggage tags
Places modes are railway tickets in hand tints (sage, ochre, rose, sky): side notches, slight tilts, stamp-face name, typed route line, body, dashed tear line and a typed stub with an icon. Flags modes are luggage tags in solid inks (gold, ultra, post, near-black, good) with a punched hole and cut corners. Icons are one line set on a 24px grid, 1.8 stroke, currentColor.

### Airmail envelope band
Today's post sits in a Writing Sheet envelope edged with a 12px airmail stripe, sheet shadow; numbered rounds counted in ultramarine stamp numerals over dashed rules; a worn postmark (real date, set by script) and a "Free · no ads" stamp.

### Phones and caption tags
Real 1170x2532 screenshots sit in a navy-bezel phone (2rem corners), tilted, desk shadow, overlapped in a fan of three (two on phones); each carries a manila caption tag naming what it shows.

### Letter close
A grained Writing Sheet tilted -0.6deg: headline, body, the slip (ink-bordered), and a stamp column with the perforated mark, a red "Par avion" stamp and a typed "To: you, wherever you are / From: Passport Detective".

### Read-page doc sheet
Privacy, support, press and 404 share a blotter page head (nav, display H1, mist lede) and a single grained Writing Sheet: typed meta line over a rule, stamp-face H2s, red list markers, ruled tables with typed headers, FAQ disclosures with a stamp-face +/−, a large stamp-face mail slip for the support address, press asset thumbnails on paper with slip shadows, and a typed fact sheet.

### Navigation
Header on the blotter: the airmail-letter mark at 3rem and "Passport Detective" in stamp lettering, then Atkinson 700 links, an underline-free row whose hover and current item get a 2px postal-bright underline; on phones only Press and Support remain. Footer: blotter-deep, airmail-stripe top edge, slip links, typed copyright line naming JeffNet Ltd.

### Motion and sound
All motion uses `cubic-bezier(0.16, 1, 0.3, 1)` except the stamp's spring (`cubic-bezier(0.2, 1.6, 0.4, 1)`). The solve flies the map to Morocco (1.1s, cubic ease-out) with the answer tinted gold, then the postcard drops onto the desk (40px, 6deg, 0.7s) at 1.3s. Sounds are the game's desk sounds synthesised with Web Audio, started only by a tap: pencil tap (suspect), paper slide (new exhibit, postcard), stamp thump (NOT), thump plus counter bell (SOLVED); a wrong guess also vibrates where supported. *Reduce motion* cuts animation and the map flight to instant, and scrolls without smoothing.

## Do's and Don'ts

### Do:
- **Do** treat the game's DESIGN.md §8 as the parent world; change a shared token there first, then here.
- **Do** cut every surface square and give loose paper a flat down-right shadow from the Shadow Vocabulary.
- **Do** keep postal red to the one "do this now" button, wrong answers and stamps.
- **Do** use only real game material as proof: real screens in phone frames with caption tags, real exhibits, real postcard.
- **Do** show "Coming soon to Google Play" as the postage slip, unlinked, until a real Google Play listing exists; then replace every slip with Google's official badge, unmodified, with its trademark line, linking to the listing.
- **Do** say right and wrong in words or stamps as well as colour.
- **Do** keep fonts and every asset self-hosted; no third-party request.

### Don't:
- **Don't** round a card, chip, button or sheet; only real round objects are round.
- **Don't** blur a shadow or add glow.
- **Don't** use Courier Prime on anything tapped, or Big Shoulders for running text.
- **Don't** use pure white paper.
- **Don't** show a Google Play badge, a Play link or a link to the web test build before the listing is live.
- **Don't** invent reviews, ratings, download counts, press quotes or awards to fill a slot.
- **Don't** imitate a real postal service's or country's branding on stamps, postmarks or the passport.
