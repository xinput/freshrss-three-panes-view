# Three Panes View

FreshRSS extension. Adds a right-hand reading pane to the **Reader view**:
feed tree + article list + reading pane.

The pane only appears once an article is selected. With nothing selected,
the article list uses the full width (no empty third column).

## Requirements

- FreshRSS with the "Reader view" reading view enabled
  (Settings → Reading configuration → Reading view → Reader).
- Desktop width (≥ 841px). Below that, FreshRSS's own single-column
  layout is used instead — this extension does nothing on mobile.

## Install

```sh
cd FreshRSS/extensions
git clone git@github.com:xinput/freshrss-three-panes-view.git
```

Then enable it from FreshRSS: Settings → Extensions →
"Three Panes View" → Enable.

## How it works

FreshRSS already renders each article as a compact header
(`.flux_header`) plus its full content (`.flux_content`) stacked in the
same list item, and adds a `.current` class to whichever article was
last clicked (native behavior, unchanged). This extension:

- Hides `.flux_content` by default (`static/style.css`).
- Pins the `.current` article's `.flux_content` to a fixed pane on the
  right edge, and reserves matching space in the list so rows don't run
  underneath it.
- Toggles a `tpv-open` class on `#stream.reader` via a small
  `MutationObserver` (`static/script.js`) that watches for FreshRSS
  adding/removing `.current`, so the CSS above only applies once an
  article is actually open.
- Adds a small ✕ button on the pane to deselect the current article and
  collapse the pane again (FreshRSS itself has no "close" action once an
  article is opened).

No FreshRSS core files are modified.
