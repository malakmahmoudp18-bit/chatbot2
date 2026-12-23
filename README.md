# Vodafone Business Platform Navigation Assistant

A local AI assistant that helps users understand and navigate a business platform. It answers from a JSON knowledge base using the `qwen2.5:7b` model running on [Ollama](https://ollama.com).

## Features

- Answers questions about the platform screens: Streams, Analytics Dashboard, Trigger Dispatching, Create New Stream, Scripts, Catalogues and Campaigns
- Instructs the model not to invent buttons, menus or navigation steps
- Gives a fixed fallback reply when information is unavailable
- Includes a Next.js web UI, a command-line chat and a Flask API

## Project structure

```
Agent/         Python files and KnowledgeBase.json
vodafone-ui/   Next.js web UI
```

| File in `Agent` | Description |
|---|---|
| `AgentKnowledgeBase.py` | Builds the prompt, calls Ollama, and provides a command-line chat |
| `app.py` | Flask API with a `/chat` endpoint |
| `KnowledgeBase.json` | Screens, actions and typical business flow |
| `AgentTest.py` | Quick check that Ollama and the model respond |

The web UI uses Next.js 16, React 19, TypeScript, Tailwind CSS 4 and shadcn/ui.

## Requirements

- Python 3
- Node.js 20.9 or later, with npm
- Ollama, running on `http://127.0.0.1:11434`

## Setup

```bash
ollama pull qwen2.5:7b
pip install flask flask-cors requests
```

## Usage

Run the Python commands from `Agent/`.

Check the model connection:

```bash
python AgentTest.py
```

Run the command-line assistant. It answers five sample questions first, then accepts your own. Type `exit` to quit.

```bash
python AgentKnowledgeBase.py
```

Start the API on port 5000:

```bash
python app.py
```

## Web UI

With the API running, open a second terminal:

```bash
cd vodafone-ui
npm install
npm run dev
```

Then open http://localhost:3000.

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run format` and `npm run typecheck`.

## API

`POST /chat`

```bash
curl -X POST http://127.0.0.1:5000/chat \
  -H "Content-Type: application/json" \
  -d '{"question": "Where do I create an SMS campaign?"}'
```

Response:

```json
{ "answer": "..." }
```

## Notes

This setup is intended for local development. `app.py` runs with debug mode on and allows requests from any origin, so change both before deploying it.
