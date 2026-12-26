# Experiment 6: Event-driven project (quiz, emoji picker and leaderboard) — Viva

> AI-assisted study notes based on the supplied Web Development Lab Workbook. Review these explanations and express them in your own words for the viva.


### Q1. What can go wrong if two timers are running at once?

Both timers can update the countdown or advance questions, causing inconsistent scores and skipped questions. Clear the previous timer before starting another.

### Q2. How does your program know which screen to show?

The quiz tracks its current state. The show function displays the relevant screen and hides the other screens as the player starts, answers questions, or finishes.

### Q3. Why do we use one click listener on the options container instead of one on each button?

Event delegation handles clicks on all current and newly generated option buttons using a single listener. This avoids registering new listeners for each question.
