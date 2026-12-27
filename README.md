# Advanced Sentiment Analysis Platform

![Advanced Sentiment Analysis Platform Preview](./assets/preview.svg)

> **NLP (MINOR PROJECT 04)** · Part of the [BHOWMAVERSE](https://github.com/bhowmay-tech/bhowmaverse) Project Ecosystem by **Gagan Sai Sarva Bhowma**.

## Problem Statement

Basic keyword counts misread negations ("not good") and miss emotional nuance across customer feedback.

## Solution

Applies a negation- and intensifier-aware sentiment analyzer producing normalized polarity (-1 to +1), subjectivity, five emotion channels, and sentence-by-sentence breakdown.

## Key Features

- Negation window inversion ("not bad" → positive)
- Intensifier & downtoner scaling ("very", "slightly")
- 5-channel emotion profile (joy, trust, anger, sadness, fear)
- Sentence-level polarity heatmap & batch analyzer
- Zero external dependencies with deterministic scoring

## Architecture

```mermaid
flowchart LR
  UI["Interactive Web UI (HTML/CSS/JS)"] --> API["Node.js REST API (server.mjs)"]
  API --> ENGINE["Core Engine (src/engine.mjs)"]
  ENGINE --> DEMO["Deterministic Local Demo / Algorithmic Mode"]
  ENGINE -. Optional env key .-> EXT["External AI API (Optional)"]
```

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for module responsibilities and extension points.

## Tech Stack

- **Node.js**
- **NLP Lexicon Engine**
- **REST API**
- **Data Visualization**
- **HTML/CSS/JS**

## Getting Started

### Prerequisites
- Node.js **18+** (zero external npm install required — runs natively using Node built-ins)

### Installation & Run

```bash
git clone https://github.com/bhowmay-tech/sentiment-analysis-platform.git
cd sentiment-analysis-platform
cp .env.example .env   # optional — demo/algorithmic mode works out of the box
npm start
```

Open **http://localhost:4104** in your browser.

### Run Automated Tests

```bash
npm test
```

## Environment Variables (Optional)

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP server port | `4104` |
| `AI_API_KEY` | Optional external AI API key for enhanced synthesis | _(not set — local engine active)_ |

> Never commit `.env` files or API keys.

## License

MIT License — see [LICENSE](./LICENSE).
