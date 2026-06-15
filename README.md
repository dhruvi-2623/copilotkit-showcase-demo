# CopilotKit Showcase Demo

A small [CopilotKit](https://docs.showcase.copilotkit.ai/) demo built to showcase agentic UX — embedded AI chat, live app context, frontend tools, and server tools — in a polished product workspace.

## What this demonstrates

| CopilotKit feature | Where in this demo |
| --- | --- |
| **CopilotSidebar** | Floating chat UI on every page |
| **Agent Context** (`useAgentContext`) | Agent knows your profile and initiative board |
| **Frontend Tools** (`useFrontendTool`) | Agent adds, completes, and highlights initiatives |
| **Server Tools** (`defineTool`) | Agent explains CopilotKit capabilities on request |
| **Built-in Agent** | No separate agent backend required |

## Quick start

### 1. Clone and install

```bash
git clone <your-repo-url>
cd copilotkit-showcase-demo
npm install
```

### 2. Add your API key

```bash
cp .env.example .env.local
```

Add your OpenAI API key to `.env.local`:

```
OPENAI_API_KEY=sk-...
```

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and click the copilot sidebar.

## Things to try with the copilot

- "What initiatives am I working on?"
- "Add a high-priority initiative for CEO demo prep"
- "Mark the CopilotKit integration spike as done"
- "How does agent context work in this app?"
- "What can CopilotKit do?"

## Project structure

```
src/
├── app/
│   ├── api/copilotkit/route.ts   # BuiltInAgent + server tools
│   ├── layout.tsx                # CopilotKit provider
│   └── page.tsx
├── components/
│   ├── Dashboard.tsx             # Main UI + CopilotSidebar
│   └── CopilotIntegration.tsx    # Agent context + frontend tools
└── lib/types.ts
```

## Deploy

Works on [Vercel](https://vercel.com) out of the box. Set `OPENAI_API_KEY` in your project environment variables.

## Learn more

- [CopilotKit docs](https://docs.showcase.copilotkit.ai/)
- [Quickstart](https://docs.showcase.copilotkit.ai/built-in-agent/quickstart)
- [Agent Context](https://docs.showcase.copilotkit.ai/built-in-agent/agent-app-context)
- [Frontend Tools](https://docs.showcase.copilotkit.ai/built-in-agent/frontend-tools)
- [Server Tools](https://docs.showcase.copilotkit.ai/built-in-agent/server-tools)
