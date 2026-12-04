# StudentNex AI

![License: MIT](https://img.shields.io/badge/license-MIT-green) ![PWA](https://img.shields.io/badge/PWA-installable-5a0fc8) ![Deploy](https://img.shields.io/badge/deploy-GitHub%20Pages-blue) ![Stack](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JS-orange)

A free student productivity platform: AI study assistant, assignments, notes, career hub and focus timer in one installable web app. No build step, no backend required.

## Features
- **AI Study Assistant** (Google Gemini free tier): explain concepts, summarize text, generate MCQs, build study plans from exam dates. Real API calls, no canned answers.
- **Assignments**: add, edit, delete, priorities, completion, deadline reminders (browser notifications).
- **Dashboard**: live stats, upcoming deadlines, 7-day focus chart.
- **Notes**: subjects, search, export as TXT or PDF (print dialog), save AI answers as notes.
- **Career Hub**: internship/hackathon tracker, resume checklist, skill roadmap, GitHub portfolio progress.
- **Focus Mode**: 25-minute Pomodoro, daily goals, session tracking.
- Dark/light themes, glass UI, responsive layout, keyboard accessible, PWA with offline support.

## Screenshots
Add images to `docs/` and link them here: `![Dashboard](docs/dashboard.png)`

## Run locally
```bash
git clone https://github.com/<your-username>/studentnex-ai.git
cd studentnex-ai
python3 -m http.server 8000   # open http://localhost:8000
```

## Configure AI
Get a free key at https://aistudio.google.com, open the **AI Assistant** tab, and paste it. It is stored only in your browser. If Google renames the model, change it in the Model field.
Never commit keys. `.env.example` is only for an optional backend proxy.

## Deploy (GitHub Pages)
1. Create a new public repo named `studentnex-ai` on GitHub.
2. Upload all files (keep the `.github` folder) or run `git init && git add . && git commit -m "Initial commit" && git branch -M main && git remote add origin <url> && git push -u origin main`.
3. In **Settings → Pages**, set Source to **GitHub Actions**. The included workflow checks and deploys on every push to `main`.
4. Open `https://<your-username>.github.io/studentnex-ai/` and use your browser's Install option.

## Roadmap
Supabase auth and cloud sync, .ics calendar export, charts per subject.

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). Licensed under MIT.
