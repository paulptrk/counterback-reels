# Counterback Reels Generator

Internal tool for generating Instagram/TikTok Reel concepts using AI.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Create your .env file
cp .env.example .env
# Then edit .env and add your Anthropic API key

# 3. Run locally (starts both frontend + backend)
npm run dev
```

Opens at `http://localhost:5173`

## Get an Anthropic API Key

1. Go to https://console.anthropic.com
2. Create an account or sign in
3. Go to API Keys → Create Key
4. Copy it into your `.env` file

## Deploy to Production

### Option A: Railway (easiest)

1. Push to a GitHub repo
2. Go to https://railway.app → New Project → Deploy from GitHub
3. Add environment variable: `ANTHROPIC_API_KEY` = your key
4. Railway auto-detects the start command (`npm start`)
5. Done — you get a URL like `your-app.up.railway.app`

### Option B: Render

1. Push to GitHub
2. Go to https://render.com → New Web Service
3. Build command: `npm install && npm run build`
4. Start command: `npm start`
5. Add env var: `ANTHROPIC_API_KEY`

### Option C: VPS / any server

```bash
npm install
npm run build
ANTHROPIC_API_KEY=sk-ant-... npm start
```

The server serves both the API and the built frontend on port 3001.

## Project Structure

```
counterback-reels/
├── server/
│   └── index.js          # Express backend (proxies Anthropic API)
├── src/
│   ├── App.jsx           # Main React component (all the UI)
│   └── main.jsx          # React entry point
├── index.html            # HTML shell
├── .env.example          # Copy to .env, add your API key
├── vite.config.js        # Vite config with dev proxy
└── package.json
```

## Cost

Each generation (3 variations) costs ~$0.01-0.02 on the Anthropic API.
At casual usage by 1-2 people, expect < $2/month.
