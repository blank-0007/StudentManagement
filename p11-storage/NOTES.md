# Experiment 11: Save app data with localStorage — Viva

> AI-assisted study notes based on the supplied Web Development Lab Workbook. Review these explanations and express them in your own words for the viva.


### Q1. Why do you need JSON.stringify before saving an array?

localStorage stores strings. JSON.stringify converts the array into JSON text, preserving its structure so JSON.parse can reconstruct it later.

### Q2. Why is try/catch around JSON.parse important?

Stored data may be missing or invalid JSON. try/catch prevents parsing errors from crashing the app and allows a safe default value.

### Q3. Why is localStorage not suitable for a login token?

Scripts running on the same origin can read localStorage, so an XSS attack can steal a stored token. For session authentication, a well-configured Secure, HttpOnly, SameSite cookie is generally safer.
