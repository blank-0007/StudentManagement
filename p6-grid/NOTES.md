# Experiment 6 — CSS Grid gallery and admin dashboard

Source: supplied handwritten notebook pages, transcribed with AI assistance. Minor repairs: closed the sidebar element, restored the missing base dashboard named-area layout, and kept the gallery usable at narrow widths without viewport media queries. Gallery images retain the notebook's original Picsum URLs; an internet connection is required to load them.

Open `index.html` for the dashboard or `gallery.html` for the photo gallery. Gallery layout, dashboard reordering, and navigation were checked in Chromium at desktop and mobile widths; the remote Picsum images were unavailable in the test environment.

See [viva questions and study answers](../VIVA.md).

## Viva preparation (AI-assisted study notes)

### Q1. When would you use Grid rather than Flexbox?

Use Grid for two-dimensional layouts requiring control over rows and columns, such as galleries or dashboards.

### Q2. What does 1fr mean, and how is it different from 100%?

1fr means one share of the available space after fixed track sizes and gaps. 100% means the full size of the containing block.

### Q3. What is the difference between auto-fit and a fixed number of columns?

auto-fit adjusts the number of columns that fit the container (typically using minmax) and collapses empty tracks. A fixed number always creates that specified number of columns.
