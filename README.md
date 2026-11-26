# CyberShield Simulator

CyberShield is a cyber-awareness quiz with five topics, randomized questions, personalized certificates, Byte the Cyber Buddy, and a Gemini-powered cyber-safety tutor.

## Features

- Five topics worth up to 100 points each: Scam Chats, Password Safety, Phishing Websites, Privacy & Data Protection, and Device Security & Incident Response.
- Winner certificates are awarded for scores of 200 or more; lower scores receive participation certificates.
- Question pools are shuffled and avoid repeating questions until a pool has been used.
- Byte the Cyber Buddy provides playful feedback and jokes.
- The AI Coach teaches defensive cyber-safety, supports Tanglish, and personalizes answers using the participant's first name and score.
- Certificate downloads are generated in the browser as PNG images.

## Run the static quiz locally

The quiz and certificate can be previewed without the AI backend:

1. Open a terminal in the project folder.
2. Run `python -m http.server 4173`.
3. Open `http://localhost:4173` in your browser.

Avoid opening the page directly as a `file://` URL, since browsers can block certificate image export. The AI Coach needs the Vercel API and will not work with Python's static HTTP server alone.

## Deploy the complete site to Vercel

1. Push the project files, including the `api` folder, to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Select **Other** as the framework preset and deploy with the existing `vercel.json` settings.
4. Create a Gemini API key in Google AI Studio.
5. In Vercel, open the project **Settings → Environment Variables** and add `GEMINI_API_KEY`. Set the key as its value and enable it for Production and any Preview/Development environments you use.
6. Redeploy after saving the environment variable.

The API key is read only by `api/cyber-coach.js`; never put it in `index.html`, `script.js`, or any other browser-delivered file. If a key has been shared or committed, revoke it and create a replacement.

## Test the AI Coach locally

The Gemini endpoint is a Vercel serverless function, so `python -m http.server` cannot serve it. To test the full app locally, install Node.js and the Vercel CLI, link the project, pull the Development environment variables into the ignored `.env.local` file, then run:

```text
npm install --global vercel
vercel login
vercel link
vercel env pull .env.local
vercel dev
```

Open the localhost URL printed by `vercel dev`. Keep `.env.local` private and never commit it.

## Privacy and usage

When a question is sent, the current question, recent conversation, participant's first name, and quiz score are sent to the server and Google Gemini. Do not enter passwords, one-time codes, recovery keys, API keys, or private documents. AI answers can be incorrect; verify important advice with official sources.

The included request limit is best-effort per running serverless instance. For a public deployment, also configure Gemini usage quotas and Vercel Firewall or another durable rate limit.
