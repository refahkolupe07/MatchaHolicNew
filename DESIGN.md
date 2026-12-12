## Claymorphism Layer (aktif di style.css)

Tampilan memakai gaya claymorphism: objek empuk seperti tanah liat, bukan flat Threads.

- Palet matcha pastel: canvas `#e9f2e4`, surface `#f6faf2`, field `#e3efdc`, deep `#c9dcbf`
- Teks hijau tua `#2f4a37`, soft `#5c7a64`, muted `#8ba493`
- Aksen tombol `#74ad46` → `#558b31` (gradient `145deg`)
- Radius besar: `16 / 20 / 26 / 34 / 38px` + pill `999px`
- Shadow clay wajib: drop luar + inset highlight putih (atas-kiri) + inset gelap lembut (bawah-kanan)
- Interaksi: hover naik (`translateY(-2..5px)`), pressed pakai `--clay-in` (cekung)
- Input/field pakai shadow cekung (`--clay-in-sm`), fokus ring matcha 3px
- Font rounded: `ui-rounded, "Segoe UI Variable Display", "Segoe UI", "Nunito", system-ui...`

Token lengkap ada di `:root` `style.css`.

---

## Overview

Threads is a reading surface first and a brand second. The signed-out web app is a three-part shell on pure white: a 230px left rail with a black wordmark and outline icons, a 640px feed column, and a 337px sign-in panel. Everything is set in the system face at 15px in black. There is no hero and no marketing band; the first thing on screen is other people's posts.

Content is separated by hairlines, not cards. Post rows have no fill or radius; a 1px rule between them and one rounded outline around the column do the structuring. Shape gets generous only where the reader is asked to sign in: the grey panel at 24px, the modal at 16px, the choice tiles at 16–20px.

Color is almost absent. Black carries the one solid button (Log in), blue marks topic tags, mentions and the verified tick, and a yellow highlighter stroke behind "Trending:" is the only flourish. A 70% black scrim and the white "Say more with Threads" modal open over the page on load.

**Key Characteristics:**
- System font stack only, 15px body with 21px line height, weights 400–800
- Pure white canvas with black text and one black filled button
- One 640px feed column outlined in `{colors.hairline-column}` with 24px bottom corners and a faint 12px shadow
- Post rows separated by 1px `{colors.hairline}` rules, never boxed
- Grey `{colors.surface-soft}` sign-in panel with a white choice tile inside it
- Blue reserved for links, topic tags and the verified badge
- A yellow marker-pen highlight behind trending labels as the only ornament

## Colors

### Brand & Accent
- **Threads Black** (`{colors.primary}`): the fill of the Log in button and the color of the wordmark and every outline icon.
- **On Black** (`{colors.on-primary}`): the label on the Log in button and the tick inside the verified badge.
- **Link Blue** (`{colors.link-blue}`): topic tags beside usernames ("Star Wars", "Los Angeles"), @mentions inside post text, and the verified badge fill.
- **Trending Yellow** (`{colors.trending-highlight}`): the hand-drawn highlighter stroke behind "Trending: …" labels
- **Trending Green Ink** (`{colors.trending-ink}`): the near-black green text printed on the yellow marker.

### Surface
- **White** (`{colors.canvas}`): page, left rail, feed column, post rows, the modal and the choice tiles.
- **Panel Grey** (`{colors.surface-soft}`): the sign-in panel in the right column.
- **Field Grey** (`{colors.surface-field}`): the search field, avatar placeholders and media frames while they load.
- **Selected Grey** (`{colors.surface-selected}`): the rounded highlight behind the current page in the left rail.
- **Scrim** (`{colors.scrim}`): the solid read of the 70% black backdrop behind the sign-up modal.
- **Hairline** (`{colors.hairline}`): rules between post rows, the sign-in panel outline, the search field outline and the dialog choice tile outline.
- **Column Line** (`{colors.hairline-column}`): the slightly darker outline around the feed column.

### Text
- **Ink** (`{colors.ink}`): usernames, post text, headings and rail labels.
- **Ink Soft** (`{colors.ink-secondary}`): like, reply, repost and share counts beside the action icons.
- **Ink Muted** (`{colors.ink-muted}`): time stamps, the panel subtitle, "Log in with username instead", the search placeholder and footer links.

### Semantic
- **Focus Blue** (`{colors.focus-blue}`): the 2px ring (outside a 2px white gap) that marks the selected choice tile in the sign-up modal.
- **Notification Red** (`{colors.notification-red}`): the small dot on the Home icon that flags new activity.

## Typography

### Font Family
Threads loads no web font. Every element uses the stack `system-ui, -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif`: SF Pro on Apple devices, Segoe UI on Windows, Roboto on Android.

### Hierarchy

| Token | Size | Weight | Line height | Letter spacing | Use |
|---|---|---|---|---|---|
| `display` | 32px | 800 | 44.8px | 0 | Modal headline "Say more with Threads" |
| `title` | 20px | 700 | 25px | 0 | Panel heading "Log in or sign up for Threads" |
| `page-title` | 20px | 600 | 25px | 0 | Column header "Home", "Search" |
| `choice` | 16px | 700 | 21px | 0 | Modal choice label "Continue with Instagram" |
| `body` | 15px | 400 | 21px | 0 | Post text, rail labels, time stamps, search input |
| `body-strong` | 15px | 600 | 21px | 0 | Usernames, topic tags, Log in, panel choice label |
| `meta` | 13px | 400 | 18.2px | 0 | Action counts, "Trending:" prefix |
| `meta-strong` | 13px | 600 | 18.2px | 0 | Trending topic name on the marker |
| `caption` | 12px | 400 | 16.8px | 0 | Footer links and copyright |

### Principles
- Body copy and nearly all chrome share 15/21. Hierarchy inside a post comes from weight (600 username against 400 text) and color (black against grey time), not size.
- Weight 800 appears only on the modal headline; panel headings stop at 700, the page header at 600.
- Line heights are a fixed 1.4 ratio on small text (13/18.2, 12/16.8) and 1.25 on 20px headings.
- No uppercase, no tracking changes, no italics in the chrome.

### Note on Font Substitutes
Use `system-ui` first. Where a fixed face is required, Inter at the same sizes and weights is the closest neutral match.

## Layout

### Spacing System
Spacing runs from `{spacing.xxs}` 4px to `{spacing.section}` 48px in small, mostly even steps. Post rows use 12px vertical by 24px horizontal padding; the sign-in panel uses 32/24/28; the modal opens with 48px on top and 56px on the other sides.

### Grid & Container
At 1440px the shell is three fixed columns: the 230px rail (200px-wide items), the 640px feed column starting at x=250, and the 337px panel 12px to its right. A 72px header strip above the column holds the page title; the column outline starts below it.

### Whitespace Philosophy
Posts stack tightly, separated only by a rule, so a screen holds five or six. The generous space lives around the shell: empty canvas right of the panel and a long empty rail above More.

### Responsive Strategy

#### Breakpoints

| Breakpoint | Behavior |
|---|---|
| ≥ 1200px | Full three-column shell: rail, 640px feed, sign-in panel |
| 1024–1199px | Sign-in panel drops; rail and feed remain |
| 700–1023px | Rail collapses to a 68px icon strip; feed column stays centered |
| ≤ 699px | Single column; the rail becomes a bottom bar and a 102px signed-out header appears |
| ≤ 520px | Feed spans the full width without its outline radius |

#### Touch Targets
Rail items are 32px tall across a 200px width, post action buttons are 36px tall, the Log in button is 34px and the choice tiles are 80–95px.

#### Collapsing Strategy
Content keeps priority: the panel goes first, then rail labels, and the feed column is never narrowed below its readable width before it becomes full-bleed.

#### Image Behavior
Post media sits in an 8px-rounded frame aligned with the post text, at its own aspect ratio. Avatars are 36px circles.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat, no shadow | Rail, post rows, page header, panel |
| 1 | `rgba(0,0,0,0.04) 0 0 12px` plus 1px `{colors.hairline-column}` outline | Feed column |
| 2 | White surface over a 70% black scrim | Sign-up modal |
| Ring | 2px white gap then 2px `{colors.focus-blue}` | Selected choice tile in the modal |

### Decorative Depth
No gradients, glows or layered shadows. The column's 12px shadow reads as a soft edge; the modal's depth comes from the scrim, not a shadow.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `none` | 0px | Post rows, text link, post action buttons |
| `sm` | 8px | Rail items, media frames |
| `md` | 10px | Log in button |
| `lg` | 16px | Search field, panel choice tile, modal |
| `xl` | 20px | Modal choice tile |
| `xxl` | 24px | Sign-in panel, feed column bottom corners |
| `full` | 9999px | Avatars, overflow button, verified badge, notification dot |

### Photography Geometry
Avatars are circles. Post images keep their native aspect ratio inside an 8px-rounded frame and never bleed to the column edge.

## Components

### Buttons

**`button-primary`**: the black "Log in" button at the foot of the rail's link list. A 200 × 34px block filled with `{colors.primary}`, white `body-strong` label, `{rounded.md}` 10px corners, 0 16px padding and a 1px border of the same black. It is the only filled button on the signed-out pages.

**`button-choice`**: the "Continue with Instagram" tile inside the grey sign-in panel. A white 287 × 80px tile with `{rounded.lg}` corners and 28px padding, an Instagram glyph on the left and a `body-strong` label. It has no border; the white-on-grey contrast defines it.

**`button-choice-dialog`**: the larger "Continue with Instagram" tile inside the modal. 408 × 95px, white, `{rounded.xl}` 20px corners, padding 24/20/24/24, a full-color Instagram app icon, a centered 16px/700 `choice` label and a chevron on the right. It carries a 1px `{colors.hairline}` outline and, by default, the double focus ring in `{colors.focus-blue}`.

**`button-text-link`**: "Log in with username instead" under the panel tile. Plain `body` text in `{colors.ink-muted}` on the panel grey, centered, with no fill, border or padding of its own.

**`button-post-action`**: the four actions under every post (like, reply, repost, share). Each is a 36px-tall transparent hit area holding a 20px black outline icon and, when non-zero, a `meta` count in `{colors.ink-secondary}`.

**`button-overflow`**: the "…" control at the right end of each post header. A 20px circular hit area with three black dots and no fill.

### Cards & Containers

**`feed-column`**: the 640px white column holding the posts, with a 1px `{colors.hairline-column}` outline, square top corners under the page header, `{rounded.xxl}` 24px bottom corners and the faint 12px shadow.

**`post-row`**: one post. Padding 12px 24px, a 36px avatar on the left, then a header line (username, optional topic tag, time, overflow button), the text, optional media and the action row. A 1px `{colors.hairline}` top border separates it from the post above; there is no fill or radius.

**`signin-panel`**: the right-column panel. `{colors.surface-soft}` fill, 1px `{colors.hairline}` outline, `{rounded.xxl}` corners and 32/24/28 padding. It holds the heading "Log in or sign up for Threads", a muted subtitle, the `button-choice` tile and the text link.

**`dialog-signup`**: the modal that opens on load. A 520 × 330px white box with `{rounded.lg}` corners and 48/56/56 padding, the 32px/800 headline "Say more with Threads", a two-line `{colors.ink-muted}` subtitle and the `button-choice-dialog` tile. It has no close button in view; Escape dismisses it, and it opens again as the reader scrolls the feed.

**`dialog-scrim`**: the full-viewport backdrop behind the modal, a 70% black layer that reads as `{colors.scrim}` and dims the whole shell.

**`media-frame`**: the container for images and video posters in a post. `{rounded.sm}` 8px corners with a `{colors.surface-field}` placeholder until the media loads.

**`avatar-frame`**: the 36px circle that holds each profile photo, `{rounded.full}` with a `{colors.surface-field}` placeholder fill. The photo itself is user content.

### Inputs & Forms

**`search-field`**: the only input, at the top of the Search page's column. A 590 × 44px `{colors.surface-field}` field with a 1px `{colors.hairline}` outline, `{rounded.lg}` corners and 12px 16px padding. A grey magnifier icon sits on the left and the placeholder "Search" is `{colors.ink-muted}` in `body`; typed text is `{colors.ink}`.

### Navigation

**`nav-sidebar`**: the fixed 230px left rail with 0 15px padding. From top to bottom: the wordmark, Home, New thread, Search, a gap, Messages, Activity, Profile, Insights, the Log in button and, pinned to the bottom, More. Each item pairs a 20px outline icon with a `body` label.

**`nav-item`**: a rail row, 200 × 32px, white with `{rounded.sm}` corners, black icon and label. No borders or dividers.

**`nav-item-active`**: the current page's row, identical in size but filled with `{colors.surface-selected}`, and its icon switches from outline to solid (the filled house on Home, the bold magnifier on Search).

**`nav-wordmark`**: the black "threads" logotype with its @-shaped mark, 123 × 24px, at the top left of the rail.

**`page-header`**: the 72px strip above the feed column with the current page name ("Home", "Search") in 20px/600 `page-title`.

**`footer-links`**: the centered list under the sign-in panel: © 2026, Threads Terms, Privacy Policy, Cookies Policy and others, in 12px `caption` `{colors.ink-muted}` and wrapping over three centered lines.

### Signature Components

**`trending-marker`**: the label above a promoted post. A small trend-arrow icon, then "Trending:" in 13px `meta` and the topic name in `meta-strong`, both in `{colors.trending-ink}`, printed over a hand-drawn `{colors.trending-highlight}` highlighter stroke with ragged ends rather than a rectangle.

**`topic-tag`**: the community or topic link after a username, separated by a small grey chevron and preceded by an emoji-sized icon. Set in `body-strong` `{colors.link-blue}`.

**`mention-link`**: an @handle inside post text, `body` weight in `{colors.link-blue}` with no underline.

**`post-meta`**: the relative time ("21h", "9h") after the username or topic tag, `body` in `{colors.ink-muted}`.

**`verified-badge`**: the small `{colors.link-blue}` scalloped badge with a white tick that follows verified usernames.

**`notification-dot`**: a small `{colors.notification-red}` dot on the top-right of the Home icon in the rail.

## Do's and Don'ts

### Do
- Keep the canvas pure white and the text pure black; let grey carry only secondary information.
- Build hierarchy with weight on a 15/21 system-font base.
- Separate posts with a single 1px hairline and keep rows unfilled and square.
- Reserve generous radii (16–24px) for panels, tiles and the modal that ask the reader to act.
- Use black for the one filled button and keep it to one per view.
- Keep blue for links, topic tags and the verified badge only.
- Use outline icons for inactive rail items and solid icons for the active one.
- Place the yellow marker only behind trending labels.

### Don't
- Don't wrap individual posts in cards, shadows or tinted fills.
- Don't introduce a brand font, uppercase labels or letter spacing.
- Don't use blue or yellow for buttons or backgrounds.
- Don't round the top corners of the feed column; it hangs from the page header.
- Don't add borders between rail items or color their labels.
- Don't take colors from avatars, post images or videos into the interface.
