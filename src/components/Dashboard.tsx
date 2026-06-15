"use client";

import { useMemo, useState } from "react";
import { CopilotSidebar } from "@copilotkit/react-core/v2";
import { CopilotIntegration } from "@/components/CopilotIntegration";
import type { DemoUser, Initiative, InitiativeStatus } from "@/lib/types";

const INITIAL_USER: DemoUser = {
  name: "Dhruvi Patel",
  role: "Software Engineer",
  team: "Product Engineering",
};

const INITIAL_INITIATIVES: Initiative[] = [
  {
    id: "1",
    title: "CopilotKit integration spike",
    status: "in-progress",
    owner: "Dhruvi Patel",
    priority: "high",
  },
  {
    id: "2",
    title: "Agent context evaluation",
    status: "planning",
    owner: "Dhruvi Patel",
    priority: "medium",
  },
  {
    id: "3",
    title: "Generative UI prototype",
    status: "review",
    owner: "Dhruvi Patel",
    priority: "high",
  },
];

const STATUS_LABELS: Record<InitiativeStatus, string> = {
  planning: "Planning",
  "in-progress": "In progress",
  review: "Review",
  done: "Done",
};

const STATUS_STYLES: Record<InitiativeStatus, string> = {
  planning: "bg-slate-100 text-slate-700 ring-slate-200",
  "in-progress": "bg-sky-50 text-sky-700 ring-sky-200",
  review: "bg-amber-50 text-amber-800 ring-amber-200",
  done: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

const PRIORITY_STYLES = {
  low: "text-slate-500",
  medium: "text-amber-600",
  high: "text-rose-600",
};

const SUGGESTED_PROMPTS = [
  "What initiatives am I working on?",
  "Add a high-priority initiative for CEO demo prep",
  "How does CopilotKit agent context work in this app?",
  "Mark the CopilotKit integration spike as done",
];

export function Dashboard() {
  const [user] = useState<DemoUser>(INITIAL_USER);
  const [initiatives, setInitiatives] = useState<Initiative[]>(
    INITIAL_INITIATIVES,
  );
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const stats = useMemo(() => {
    const active = initiatives.filter((item) => item.status !== "done").length;
    const highPriority = initiatives.filter(
      (item) => item.priority === "high" && item.status !== "done",
    ).length;

    return { total: initiatives.length, active, highPriority };
  }, [initiatives]);

  const addInitiative = (initiative: Omit<Initiative, "id">) => {
    setInitiatives((current) => [
      ...current,
      {
        ...initiative,
        id: crypto.randomUUID(),
      },
    ]);
  };

  const completeInitiative = (title: string) => {
    setInitiatives((current) =>
      current.map((item) =>
        item.title === title ? { ...item, status: "done" as const } : item,
      ),
    );
  };

  const updateStatus = (title: string, status: InitiativeStatus) => {
    setInitiatives((current) =>
      current.map((item) => (item.title === title ? { ...item, status } : item)),
    );
  };

  return (
    <>
      <CopilotIntegration
        user={user}
        initiatives={initiatives}
        highlightedId={highlightedId}
        onAddInitiative={addInitiative}
        onCompleteInitiative={completeInitiative}
        onUpdateStatus={updateStatus}
        onHighlight={setHighlightedId}
      />

      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#eef2ff_0%,_#f8fafc_45%,_#ffffff_100%)]">
        <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
            <div>
              <p className="text-sm font-medium text-indigo-600">
                CopilotKit Showcase
              </p>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                Agentic Product Workspace
              </h1>
            </div>
            <div className="rounded-full bg-slate-900 px-4 py-2 text-sm text-white">
              Built with CopilotKit v2
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-6 py-8">
          <section className="mb-8 grid gap-4 md:grid-cols-3">
            <StatCard label="Total initiatives" value={stats.total} />
            <StatCard label="Active" value={stats.active} />
            <StatCard label="High priority" value={stats.highPriority} />
          </section>

          <section className="mb-8 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              Try the copilot →
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
              Open the sidebar and ask the agent to manage this board. It reads
              live app context, calls frontend tools to update the UI, and uses
              server tools to explain CopilotKit capabilities.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <span
                  key={prompt}
                  className="rounded-full border border-indigo-200 bg-white px-3 py-1.5 text-xs text-indigo-700"
                >
                  “{prompt}”
                </span>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[280px_1fr]">
            <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Profile
              </p>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">
                {user.name}
              </h3>
              <p className="text-sm text-slate-600">{user.role}</p>
              <p className="mt-1 text-sm text-slate-500">{user.team}</p>

              <div className="mt-6 space-y-3">
                <FeaturePill
                  title="Agent Context"
                  description="User + board state shared via useAgentContext"
                />
                <FeaturePill
                  title="Frontend Tools"
                  description="Agent updates React state in the browser"
                />
                <FeaturePill
                  title="Server Tools"
                  description="Backend defineTool for CopilotKit info"
                />
              </div>
            </aside>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">
                  Initiative board
                </h2>
                <p className="text-sm text-slate-500">
                  {stats.active} active · {stats.total} total
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {initiatives.map((initiative) => (
                  <article
                    key={initiative.id}
                    className={`rounded-xl border p-4 transition-all ${
                      highlightedId === initiative.id
                        ? "border-indigo-400 bg-indigo-50 shadow-md ring-2 ring-indigo-200"
                        : "border-slate-200 bg-slate-50/50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-medium text-slate-900">
                        {initiative.title}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${STATUS_STYLES[initiative.status]}`}
                      >
                        {STATUS_LABELS[initiative.status]}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-slate-600">
                      Owner: {initiative.owner}
                    </p>
                    <p
                      className={`mt-1 text-sm font-medium capitalize ${PRIORITY_STYLES[initiative.priority]}`}
                    >
                      {initiative.priority} priority
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>

      <CopilotSidebar
        labels={{
          modalHeaderTitle: "CopilotKit Assistant",
          welcomeMessageText:
            "I can manage your initiative board and explain how this demo uses CopilotKit. What should we work on?",
        }}
      />
    </>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-slate-900">{value}</p>
    </div>
  );
}

function FeaturePill({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
      <p className="text-sm font-medium text-slate-900">{title}</p>
      <p className="mt-1 text-xs leading-5 text-slate-600">{description}</p>
    </div>
  );
}
