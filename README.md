# Student Management & Web Development Lab Repository

This repository contains Web Development Lab experiments and practical projects created by **Kaushal Dhaked** (B.Tech Computer Science & Engineering - AI & ML, MSOT Mirai Campus, Jaipur).

---

## 📑 Table of Contents

1. [Lab Practical Overview](#-lab-practical-overview)
2. [Experiment 4: Box Model, Typography and Backgrounds](#-experiment-4-box-model-typography-and-backgrounds)
   - [File Structure](#file-structure)
   - [HTML Implementation](#html-implementation)
   - [CSS Implementation](#css-implementation)
   - [Key Technical Implementations](#key-technical-implementations)
3. [Required Observation: Margin Collapsing](#-required-observation-margin-collapsing)
4. [Viva Questions & In-Depth Answers](#-viva-questions--in-depth-answers)
5. [Other Lab Experiments in this Repository](#-other-lab-experiments-in-this-repository)
6. [How to Run Locally](#-how-to-run-locally)

---

## 🚀 Lab Practical Overview

**Viva preparation:** [All 28 workbook viva questions and answers](VIVA.md). AI-assisted revision notes are also saved in NOTES.md for Experiments 5–12. Review and explain the answers in your own words.


| Experiment | Title (lab index) | Directory / File |
| :--- | :--- | :--- |
| **1** | Explain steps to set up Git and GitHub | No separate source file supplied |
| **2** | Design/develop a personal résumé/portfolio | [portfolio.html](portfolio.html) |
| **3** | Design and develop an HTML registration form | [registration.html](registration.html) |
| **4** | Design and style a responsive one-page personal profile | [p4-box-model/](p4-box-model/) |
| **5** | Responsive layout with Flexbox | [p5-flexbox/](p5-flexbox/) |
| **6** | Build an auto-responsive photo gallery and an admin dashboard | [p6-grid/](p6-grid/) |
| **7** | Enhance the Practical 2 landing page using CSS | [p7-animation/](p7-animation/) |
| **8** | To-do list and sticky notes | [p8-todo/](p8-todo/) |
| **9** | Quiz, emoji picker and dashboard/leaderboard | [p9-quiz/](p9-quiz/) |
| **10** | Fetch data from a public REST API | [p10-api/](p10-api/) |
| **11** | Save data with localStorage | [p11-storage/](p11-storage/) |
| **12** | Capstone with serverless LLM widget | [p12-capstone/](p12-capstone/) |

Numbering follows the twelve-entry handwritten lab index. The supplied workbook contains viva questions for Experiments 4–12. All Experiments 2–12 now have source files; Experiment 1 covers Git/GitHub setup rather than a standalone program. The code for Experiments 5–7 was transcribed from the supplied notebook with documented AI-assisted repairs. Viva notes are available in [VIVA.md](VIVA.md).

---

## 🎨 Experiment 4: Box Model, Typography and Backgrounds

### File Structure
```
p4-box-model/
├── index.html       # Semantic HTML5 profile card layout
├── style.css        # CSS3 box-model, typography, and background styling
└── NOTES.md         # Lab observation measurement & viva answers
```

### HTML Implementation (`p4-box-model/index.html`)
- **Semantic structure:** `<header>`, `<main>`, `<section class="card">`, `<blockquote>`, and `<ul>`.
- **Typography font pairing:** Google Fonts `Inter` (sans-serif body) & `Space Grotesk` (headings).
- **Responsive container:** Clean flexbox header with avatar profile and structured cards.

### CSS Implementation (`p4-box-model/style.css`)
- **Universal Box-Sizing:** `* { box-sizing: border-box; }` ensuring layout stability.
- **Layered Backgrounds:** Header overlay combining dual semi-transparent linear gradients with an Unsplash background image (`background-size: cover; background-position: center;`).
- **Avatar Ring:** Circular border with CSS `outline` and `outline-offset: 2px` for a modern elevated ring effect.
- **Fluid Typography:** `clamp(2rem, 4vw, 2.75rem)` on primary headings.

---

## 🔬 Required Observation: Margin Collapsing

### Experimental Measurement
- Two adjacent paragraphs are configured with class `.collapse-test`, each styled with `margin: 30px 0;`.
- **Observed measurement:** The vertical spacing between the two paragraphs is **`30px`**, not `60px`.

### Technical Explanation
Under standard CSS block formatting context rules:
> Adjacent vertical margins of in-flow block elements collapse into a single margin. The resulting gap equals the maximum of the two margins:
> $$\text{Gap} = \max(\text{margin}_{\text{bottom}}, \text{margin}_{\text{top}}) = \max(30\text{px}, 30\text{px}) = 30\text{px}$$

This prevents duplicate spacing between consecutive headings and paragraphs.

---

## 💬 Viva Questions & In-Depth Answers

### Q1. What is the difference between margin and padding?
* **Padding:**
  - The spacing located **inside** an element's border, between the content area and the inner border boundary.
  - Padding forms part of the element's clickable surface and inherits the background color or background image.
  - Negative padding values are invalid in CSS.
* **Margin:**
  - The spacing located **outside** an element's border, separating the element from sibling elements and parent containers.
  - Margins are completely transparent, do not trigger mouse events for the element, and can collapse vertically with adjacent margins.
  - Negative margins are permitted and pull elements closer or cause overlap.

---

### Q2. What does `background-size: cover` do?
* `background-size: cover` instructs the browser to scale the background image proportionally (retaining its original aspect ratio) to the smallest size required to **completely cover** the background positioning area of the container.
* No empty space or letterboxing is left behind.
* If the aspect ratio of the image does not precisely match the container box, the image is automatically cropped along whichever dimension overflows.

---

### Q3. Why is `border-box` easier to work with than `content-box`?
* Under default `box-sizing: content-box`:
  $$\text{Total Rendered Width} = \text{width} + \text{padding-left} + \text{padding-right} + \text{border-left} + \text{border-right}$$
  Setting `width: 100%` with any padding or border immediately expands the element beyond its parent container, creating horizontal scrollbars and breaking grid layouts.
* Under `box-sizing: border-box`:
  The declared `width` and `height` include the padding and border. The browser automatically reduces the inner content area to accommodate any added padding or borders:
  $$\text{Rendered Width} = \text{declared width}$$
  This makes responsive sizing, percentage widths, and responsive grid calculations simple, modular, and robust.

---

### Q4. What are the four core components of the CSS Box Model?
1. **Content Area:** The area containing text, images, or nested elements. Dimensioned by `width` and `height`.
2. **Padding Area:** The clear space buffering the content from the border.
3. **Border Area:** The perimeter surrounding the padding. Controlled by `border-width`, `border-style`, and `border-color`.
4. **Margin Area:** The outermost transparent buffer separating the box from adjacent boxes.

---

### Q5. What is the difference between `border` and `outline`?
* `border` takes up physical layout space and influences box dimensions in the layout tree.
* `outline` is drawn outside the element's border edge **without** taking up any layout space. It does not cause document reflow, supports `outline-offset` to create floating gap rings, and does not have to be rectangular in non-rectangular shapes.

---

### Q6. How does fluid typography with `clamp()` work?
The CSS `clamp(MIN, PREFERRED, MAX)` function takes three parameters:
- `MIN`: The minimum font size (e.g., `2rem`) on small viewports.
- `PREFERRED`: A viewport-relative scale (e.g., `4vw`) that grows smoothly as the screen expands.
- `MAX`: The maximum font size (e.g., `2.75rem`) on large screens.
It eliminates the need for bulky breakpoint-based media queries for font scaling.

---

## 📁 Other Lab Experiments in this Repository

- **[`portfolio.html`](portfolio.html) (Experiment 2):**
  A semantic HTML5 resume showcasing education at MSOT Mirai Campus, technical stack (C++, Python, React, Next.js, Docker), and projects like RepoScout AI.
- **[`registration.html`](registration.html) (Experiment 3):**
  A student registration portal implementing accessible form design (`<fieldset>`, `<legend>`, `<label>`), regex input patterns, and native client-side validation.

---

## 💻 How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/blank-0007/StudentManagement.git
   cd StudentManagement
   ```

2. **Open in any modern browser:**
   - Double-click `index.html` or `p4-box-model/index.html`.
   - Or start a local server using Python:
     ```bash
     python3 -m http.server 8000
     ```
   - Navigate to `http://localhost:8000` to view the student portal, or `http://localhost:8000/p4-box-model/` for Experiment 4.

## Experiments 8–12: running the apps

These experiment folders contain the HTML, CSS and JavaScript code recovered from the supplied lab handout with PDF line wraps repaired. They were checked with JavaScript syntax checks and browser smoke tests.

Start the Python server shown above and open the corresponding directory from the table. Experiment 11 reuses the quiz script from Experiment 9; keep the folder layout intact. Experiment 10 and the weather component of Experiment 11 require internet access to public APIs.

Experiment 12 requires a serverless JavaScript host for `/api/chat`. See [its setup instructions](p12-capstone/README.md). The LLM provider response was tested with a mock; a live call requires your own server-side API credentials.
