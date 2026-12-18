# Schaltwerk

Learn IT fundamentals by troubleshooting a virtual university campus. Explore a Linux file system, diagnose a network outage and work through your first IT support tickets in English or Russian.

[Open Schaltwerk](https://schaltwerk-1c781c.asima-dev.workers.dev/) · [Try the terminal](https://schaltwerk-1c781c.asima-dev.workers.dev/#terminal) · [Настройка на русском](START-RU.txt)

![Schaltwerk home screen showing the Inside a computer lesson](docs/preview.jpg)
## Product Demo
https://github.com/user-attachments/assets/a9e857aa-0f41-48f6-874f-c53eee4daa25


## Try it in a minute

Choose **Explore as guest → Lab → Virtual terminal → 02 · Explore the campus**. Run each command on its own line.

```sh
ls
cd University
ls
```

Watch the prompt change as you enter the directory. The simulator checks each step and offers hints as you type. All commands run against a fictional file system in browser memory.

## What you can do

- **Learn** through eight lessons with practical cases, quizzes and a searchable bilingual glossary. Switch languages without losing your place.
- **Practice Linux** in guided exercises, a sandbox and campus missions. Try file operations, permissions and resource checks without installing Linux.
- **Investigate incidents** in the Störfall service desk. Passing a lesson unlocks its support ticket.
- **Run four simulations** covering CPU and memory usage, network connectivity, web requests and read-only SQL queries.
- **Ask the AI tutor** a question, request a simpler explanation or try a follow-up quiz.
- **Track progress** as a guest or sign in with Google to sync across devices. Export a JSON backup and take a 16-question final assessment.

## Architecture

The frontend uses HTML, CSS and vanilla JavaScript. Cloudflare Workers serves the static assets and handles API requests. D1 stores profiles, sessions and usage counters. Workers AI runs Llama 3.3 70B with a local course lookup fallback.

Guest progress lives in the browser. Terminal history and simulated file changes disappear on reload. Completed tasks persist. AI requests include the question, language and up to three recent exchanges. Avoid entering passwords or personal data.

## Run the tests

Use Node.js 24 from the project root.

```sh
npm test
```

The suite runs offline with local SQLite and mock Google OAuth and AI responses. It covers learning progress, terminal behavior in both languages, live hints, tutor fallback, session handling and rate limits.

## Deploy your own instance

```sh
npm install
npm run deploy
```

The first run opens Cloudflare authorization, creates a D1 database and writes a local `wrangler.json`. Keep this file for updates. Deploying from a fresh clone without it creates a separate instance.

For optional Google sign-in, register a web OAuth client with the redirect URI `https://<your-worker-host>/api/callback`. Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` as Worker secrets in Cloudflare. Keep credentials out of the repository.

## Photography
Stock photography from Unsplash under https://unsplash.com/license. The following source images are included as part of the learning experience.
- 1.jpg https://images.unsplash.com/photo-1518770660439-4636190af475
- 16.jpg https://images.unsplash.com/photo-1555617981-dac3880eac6e
- 9.jpg https://images.unsplash.com/photo-1597852074816-d933c7d2b988
- 14.jpg https://images.unsplash.com/photo-1531297484001-80022131f5a1
- 7.jpg https://images.unsplash.com/photo-1544197150-b99a580bb7a8
- 6.jpg https://images.unsplash.com/photo-1555066931-4365d14bab8c
- 4.jpg https://images.unsplash.com/photo-1558494949-ef010cbdcc31
- 5.jpg https://images.unsplash.com/photo-1550751827-4bd374c3f58b
- 17.jpg https://images.unsplash.com/photo-1550745165-9bc0b252726f
