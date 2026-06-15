import {
  CopilotRuntime,
  copilotRuntimeNextJSAppRouterEndpoint,
} from "@copilotkit/runtime";
import { BuiltInAgent, defineTool } from "@copilotkit/runtime/v2";
import { NextRequest } from "next/server";
import { z } from "zod";

const getCopilotKitCapabilities = defineTool({
  name: "getCopilotKitCapabilities",
  description:
    "Returns CopilotKit product capabilities and how they map to this demo",
  parameters: z.object({
    topic: z
      .enum(["overview", "frontend", "backend", "context", "all"])
      .describe("Which capability area to describe"),
  }),
  execute: async ({ topic }) => {
    const capabilities = {
      overview: {
        tagline: "The frontend stack for agentic user experience",
        highlights: [
          "Drop-in chat UI (CopilotSidebar, CopilotChat, CopilotPopup)",
          "Headless hooks for custom agent UX",
          "Works with any AG-UI compatible backend",
          "Built-in Agent for rapid prototyping",
        ],
      },
      frontend: {
        features: [
          "useFrontendTool — agent actions that run in the browser",
          "useAgentContext — share live app state with the agent",
          "Generative UI — agents render React components",
          "Human-in-the-loop workflows",
        ],
        demoMapping:
          "Try asking the copilot to add or complete initiatives — those use frontend tools.",
      },
      backend: {
        features: [
          "BuiltInAgent with defineTool for server-side tools",
          "CopilotRuntime for session management and streaming",
          "MCP server integration",
          "LangGraph, Mastra, PydanticAI, and 15+ agent frameworks",
        ],
        demoMapping:
          "Ask about CopilotKit capabilities — the agent calls this server tool.",
      },
      context: {
        features: [
          "useAgentContext registers data into the agent system prompt",
          "Multiple contexts combine across components",
          "Updates automatically when React state changes",
        ],
        demoMapping:
          "The agent already knows your initiatives and profile from agent context.",
      },
    };

    if (topic === "all") return capabilities;
    return { [topic]: capabilities[topic] };
  },
});

const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-4o-mini",
  prompt: `You are an embedded AI copilot inside a product initiative dashboard built with CopilotKit.

You help users manage their initiatives, understand what CopilotKit can do, and demonstrate why agentic UX matters.

Guidelines:
- Be concise, warm, and product-focused — this demo is for showcasing CopilotKit to stakeholders.
- Use the initiative context to answer questions about the user's board.
- Use frontend tools to add, complete, or reprioritize initiatives when asked.
- Use getCopilotKitCapabilities when asked about CopilotKit features, architecture, or how this demo works.
- Proactively suggest things to try: "Add a high-priority initiative for Q3 launch", "What am I working on?", "How does agent context work here?"`,
  tools: [getCopilotKitCapabilities],
  maxSteps: 3,
});

const runtime = new CopilotRuntime({
  agents: { default: builtInAgent },
});

export const POST = async (req: NextRequest) => {
  const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
    runtime,
    endpoint: "/api/copilotkit",
  });

  return handleRequest(req);
};
