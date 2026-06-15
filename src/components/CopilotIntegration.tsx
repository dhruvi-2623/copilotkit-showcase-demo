"use client";

import { useAgentContext, useFrontendTool } from "@copilotkit/react-core/v2";
import { z } from "zod";
import type { DemoUser, Initiative, InitiativeStatus } from "@/lib/types";

type CopilotIntegrationProps = {
  user: DemoUser;
  initiatives: Initiative[];
  highlightedId: string | null;
  onAddInitiative: (initiative: Omit<Initiative, "id">) => void;
  onCompleteInitiative: (title: string) => void;
  onUpdateStatus: (title: string, status: InitiativeStatus) => void;
  onHighlight: (id: string | null) => void;
};

export function CopilotIntegration({
  user,
  initiatives,
  highlightedId,
  onAddInitiative,
  onCompleteInitiative,
  onUpdateStatus,
  onHighlight,
}: CopilotIntegrationProps) {
  useAgentContext({
    description: "The currently logged-in user",
    value: user,
  });

  useAgentContext({
    description: "The user's active product initiatives on the board",
    value: initiatives,
  });

  useAgentContext({
    description: "The currently highlighted initiative id, if any",
    value: highlightedId,
  });

  useFrontendTool({
    name: "addInitiative",
    description: "Add a new product initiative to the board",
    parameters: z.object({
      title: z.string().describe("Initiative title"),
      owner: z.string().describe("Person responsible"),
      priority: z
        .enum(["low", "medium", "high"])
        .describe("Priority level"),
      status: z
        .enum(["planning", "in-progress", "review", "done"])
        .default("planning")
        .describe("Current status"),
    }),
    handler: async ({ title, owner, priority, status }) => {
      onAddInitiative({ title, owner, priority, status });
      return `Added initiative "${title}" with ${priority} priority.`;
    },
  });

  useFrontendTool({
    name: "completeInitiative",
    description: "Mark an initiative as done by title",
    parameters: z.object({
      title: z.string().describe("Exact or partial initiative title"),
    }),
    handler: async ({ title }) => {
      const match = initiatives.find((item) =>
        item.title.toLowerCase().includes(title.toLowerCase()),
      );

      if (!match) {
        return `No initiative found matching "${title}".`;
      }

      onCompleteInitiative(match.title);
      return `Marked "${match.title}" as done.`;
    },
  });

  useFrontendTool({
    name: "updateInitiativeStatus",
    description: "Update the status of an initiative",
    parameters: z.object({
      title: z.string().describe("Initiative title"),
      status: z
        .enum(["planning", "in-progress", "review", "done"])
        .describe("New status"),
    }),
    handler: async ({ title, status }) => {
      const match = initiatives.find((item) =>
        item.title.toLowerCase().includes(title.toLowerCase()),
      );

      if (!match) {
        return `No initiative found matching "${title}".`;
      }

      onUpdateStatus(match.title, status);
      return `Updated "${match.title}" to ${status}.`;
    },
  });

  useFrontendTool({
    name: "highlightInitiative",
    description: "Visually highlight an initiative card on the board",
    parameters: z.object({
      title: z.string().describe("Initiative title to highlight"),
    }),
    handler: async ({ title }) => {
      const match = initiatives.find((item) =>
        item.title.toLowerCase().includes(title.toLowerCase()),
      );

      if (!match) {
        onHighlight(null);
        return `No initiative found matching "${title}".`;
      }

      onHighlight(match.id);
      return `Highlighted "${match.title}".`;
    },
  });

  return null;
}
