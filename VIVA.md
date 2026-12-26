# Web Development Lab — Viva Questions and Answers

> AI-assisted study notes based on the supplied Web Development Lab Workbook. Review these explanations and express them in your own words for the viva.

All 28 workbook questions, grouped by repository experiment. The workbook’s nine practicals correspond to Experiments 4–12 in the handwritten lab index. The workbook does not supply separate viva questions for Experiments 1–3.

## Experiment 4: Box model, typography and backgrounds

### Q1. What is the difference between margin and padding?

Padding is the space inside the border, between the content and the border. Margin is the space outside the border, separating the element from other elements.

### Q2. What does background-size: cover do?

It scales a background image proportionally until it covers the entire area. Extra parts of the image may be cropped.

### Q3. Why is border-box easier to work with than content-box?

With border-box, the specified width and height include padding and borders. With content-box, padding and borders add to the specified size, making layouts harder to calculate.

## Experiment 5: Responsive layout with Flexbox

### Q1. What is the difference between justify-content and align-items?

justify-content aligns or distributes flex items along the main axis. align-items aligns items along the cross axis.

### Q2. What do the three values in flex: 1 1 260px mean?

The values are flex-grow (1), flex-shrink (1), and flex-basis (260px). The item starts at 260px and can grow or shrink to fit available space.

### Q3. When would you choose Flexbox instead of Grid?

Use Flexbox for a one-dimensional layout such as a navbar or a row of buttons. Use Grid when rows and columns must be controlled together.

## Experiment 6: Page layout with CSS Grid

### Q1. When would you use Grid rather than Flexbox?

Use Grid for two-dimensional layouts requiring control over rows and columns, such as galleries or dashboards.

### Q2. What does 1fr mean, and how is it different from 100%?

1fr means one share of the available space after fixed track sizes and gaps. 100% means the full size of the containing block.

### Q3. What is the difference between auto-fit and a fixed number of columns?

auto-fit adjusts the number of columns that fit the container (typically using minmax) and collapses empty tracks. A fixed number always creates that specified number of columns.

## Experiment 7: Transitions, animations and media queries

### Q1. What is the difference between a transition and an animation?

A transition smoothly changes a property when its value changes. An animation uses keyframes to control one or more stages and can run automatically or repeat.

### Q2. Why do developers write mobile-first CSS?

They start with styles suited to small screens, then add larger-screen layouts using min-width media queries. This keeps the base layout simple and responsive.

### Q3. Why should a site respect prefers-reduced-motion?

Some users experience dizziness or discomfort from motion. The media query lets the site reduce or disable unnecessary animation for those users.

## Experiment 8: JavaScript DOM project (to-do list and sticky notes)

### Q1. What is event delegation and why do you need it here?

Event delegation places one listener on a parent and uses event bubbling to handle actions on its children. It also works for tasks or notes created after the page loads.

### Q2. Why is the task data kept in an array instead of reading it back from the page?

The array is the source of truth. It makes adding, editing, filtering and deleting tasks easier, and the interface can be redrawn from that data.

### Q3. Why is putting user text into innerHTML dangerous?

innerHTML treats user input as HTML, which can allow malicious markup or scripts to execute (XSS). textContent displays the input as plain text.

## Experiment 9: Event-driven project (quiz, emoji picker and leaderboard)

### Q1. What can go wrong if two timers are running at once?

Both timers can update the countdown or advance questions, causing inconsistent scores and skipped questions. Clear the previous timer before starting another.

### Q2. How does your program know which screen to show?

The quiz tracks its current state. The show function displays the relevant screen and hides the other screens as the player starts, answers questions, or finishes.

### Q3. Why do we use one click listener on the options container instead of one on each button?

Event delegation handles clicks on all current and newly generated option buttons using a single listener. This avoids registering new listeners for each question.

## Experiment 10: Fetch data from a public REST API

### Q1. What does await do, and why must the function be marked async?

await pauses execution of the current async function until a promise settles, without blocking the main JavaScript thread. async allows await inside the function and makes its return value a promise.

### Q2. Why do you need to check response.ok?

fetch does not reject automatically for HTTP errors such as 404 or 500. response.ok tells whether the HTTP status is in the successful 200–299 range.

### Q3. What is the Network tab showing you?

The Network tab displays requests made by the page, including URLs, methods, status codes, timing and response data. It helps debug API calls.

## Experiment 11: Save app data with localStorage

### Q1. Why do you need JSON.stringify before saving an array?

localStorage stores strings. JSON.stringify converts the array into JSON text, preserving its structure so JSON.parse can reconstruct it later.

### Q2. Why is try/catch around JSON.parse important?

Stored data may be missing or invalid JSON. try/catch prevents parsing errors from crashing the app and allows a safe default value.

### Q3. Why is localStorage not suitable for a login token?

Scripts running on the same origin can read localStorage, so an XSS attack can steal a stored token. For session authentication, a well-configured Secure, HttpOnly, SameSite cookie is generally safer.

## Experiment 12: Deploy your app and add a serverless LLM widget (capstone)

### Q1. What is a serverless function, and why use one instead of calling the AI service directly from the browser?

A serverless function is backend code run on demand by a hosting provider. The browser calls the function, and the function calls the AI service, keeping the API key off the client.

### Q2. What is an environment variable and why do we use one for secrets?

An environment variable is a configuration value supplied by the runtime environment. Server-side variables keep API keys outside the source code and repository.

### Q3. What is a system prompt?

A system prompt is a high-priority instruction given to an AI model that defines its role, behavior and response constraints.

### Q4. How does your site update when you push to GitHub?

If the hosting platform is connected to the repository and configured for automatic deployment, a push triggers a new build and deployment of the updated site.
