# Three Panes View

FreshRSS extension. Adds a right-hand reading pane to **Reader view** and
to **Normal view with "collapse posts" on**: feed tree + article list +
reading pane.

The pane only appears once an article is selected. With nothing selected,
the article list uses the full width (no empty third column).

## Requirements

- Reading view set to either:
  - **Reader** (Settings → Reading configuration → Reading view → Reader), or
  - **Normal**, with **Collapse posts** turned on
    (Settings → Reading configuration → Collapse posts).

  Normal view with "collapse posts" off is untouched — every article's
  content is meant to show inline there, so this extension does nothing.
- Desktop width (≥ 841px). Below that, FreshRSS's own single-column
  layout is used instead — this extension does nothing on mobile.

## Behavior notes

- **Close the pane** with the ✕ button or **Esc**. Closing keeps the
  article as FreshRSS's current one, so next/previous shortcuts continue
  from it.
- Opening an article moves keyboard focus into the pane, so arrow keys and
  Page Up/Down scroll the article.
- **Mark articles as read while scrolling** (a FreshRSS reading option): in
  Reader view the list now shows titles only, so scrolling past a row marks
  that article read without its content having been on screen. Turn the
  option off if that is not what you want. Normal view with "collapse
  posts" already behaved this way.
- The pane starts right below FreshRSS's header; its height is measured at
  load and on resize, so it lines up with any theme.

## Install

```sh
cd FreshRSS/extensions
git clone git@github.com:xinput/freshrss-three-panes-view.git
```

Then enable it from FreshRSS: Settings → Extensions →
"Three Panes View" → Enable.

## How it works

In both eligible views, FreshRSS already renders each article as a
compact header (`.flux_header`) plus its full content (`.flux_content`)
stacked in the same list item, and adds an `.active` class to whichever
article is currently expanded (native behavior, unchanged — it's the
same class FreshRSS itself uses to expand/collapse an entry in Normal
view). This extension:

- Hides `.flux_content` by default (`static/style.css`).
- Pins the `.active` article's `.flux_content` to a fixed pane on the
  right edge, and reserves matching space in the list so rows don't run
  underneath it.
- Toggles a `tpv-open` class on `#stream` via a small `MutationObserver`
  (`static/script.js`) that watches for FreshRSS adding/removing
  `.active`, so the CSS above only applies once an article is actually
  open.
- Adds a small ✕ button on the pane to deselect the current article and
  collapse the pane again.

No FreshRSS core files are modified.

## License

[AGPL-3.0-or-later](LICENSE), same as FreshRSS.
