# Experiment 12: Deploy your app and add a serverless LLM widget (capstone) — Viva

> AI-assisted study notes based on the supplied Web Development Lab Workbook. Review these explanations and express them in your own words for the viva.


### Q1. What is a serverless function, and why use one instead of calling the AI service directly from the browser?

A serverless function is backend code run on demand by a hosting provider. The browser calls the function, and the function calls the AI service, keeping the API key off the client.

### Q2. What is an environment variable and why do we use one for secrets?

An environment variable is a configuration value supplied by the runtime environment. Server-side variables keep API keys outside the source code and repository.

### Q3. What is a system prompt?

A system prompt is a high-priority instruction given to an AI model that defines its role, behavior and response constraints.

### Q4. How does your site update when you push to GitHub?

If the hosting platform is connected to the repository and configured for automatic deployment, a push triggers a new build and deployment of the updated site.
