# Experiment 12: TaskMate

Open `index.html` from a local HTTP server to use the task list.
The chat widget requires a host supporting the `api/chat.js` serverless function.

When deploying, set the project root to this folder and configure these
server-side environment variables in the hosting dashboard:

- `AI_API_KEY`: your API key
- `AI_MODEL`: your enabled model identifier
- `AI_API_VERSION`: the provider's API version

Never commit a real API key or put it in browser JavaScript. A static web server
will not run the chat endpoint. The task list and chat history are saved in
localStorage. The handler was verified against a mock provider; live responses
require valid server credentials.
