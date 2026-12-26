# Experiment 10: Fetch data from a public REST API — Viva

> AI-assisted study notes based on the supplied Web Development Lab Workbook. Review these explanations and express them in your own words for the viva.


### Q1. What does await do, and why must the function be marked async?

await pauses execution of the current async function until a promise settles, without blocking the main JavaScript thread. async allows await inside the function and makes its return value a promise.

### Q2. Why do you need to check response.ok?

fetch does not reject automatically for HTTP errors such as 404 or 500. response.ok tells whether the HTTP status is in the successful 200–299 range.

### Q3. What is the Network tab showing you?

The Network tab displays requests made by the page, including URLs, methods, status codes, timing and response data. It helps debug API calls.
