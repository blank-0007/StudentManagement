# Experiment 8: JavaScript DOM project (to-do list and sticky notes) — Viva

> AI-assisted study notes based on the supplied Web Development Lab Workbook. Review these explanations and express them in your own words for the viva.


### Q1. What is event delegation and why do you need it here?

Event delegation places one listener on a parent and uses event bubbling to handle actions on its children. It also works for tasks or notes created after the page loads.

### Q2. Why is the task data kept in an array instead of reading it back from the page?

The array is the source of truth. It makes adding, editing, filtering and deleting tasks easier, and the interface can be redrawn from that data.

### Q3. Why is putting user text into innerHTML dangerous?

innerHTML treats user input as HTML, which can allow malicious markup or scripts to execute (XSS). textContent displays the input as plain text.
