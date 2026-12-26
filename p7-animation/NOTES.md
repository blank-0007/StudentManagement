# Experiment 7 — CSS transitions and animations

Source: supplied handwritten notebook pages, transcribed with AI assistance. Minor repairs: corrected incomplete tags and CSS declarations; restored referenced but missing keyframes, scroll-reveal styles, the CTA class, desktop layout, footer, and reduced-motion support.

Open `index.html`. The CTA pulses, the cards enter with staggered fade-up timing, the section reveals when scrolled into view, and the loading spinner rotates.

See [viva questions and study answers](../VIVA.md).

## Viva preparation (AI-assisted study notes)

### Q1. What is the difference between a transition and an animation?

A transition smoothly changes a property when its value changes. An animation uses keyframes to control one or more stages and can run automatically or repeat.

### Q2. Why do developers write mobile-first CSS?

They start with styles suited to small screens, then add larger-screen layouts using min-width media queries. This keeps the base layout simple and responsive.

### Q3. Why should a site respect prefers-reduced-motion?

Some users experience dizziness or discomfort from motion. The media query lets the site reduce or disable unnecessary animation for those users.
