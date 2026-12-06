/**
 * WebMCP: exposes read-only tools to AI agents running in the browser
 * (e.g. Gemini in Chrome, Copilot in Edge) via the W3C draft
 * `modelContext.registerTool()` API.
 *
 * The spec is still a Community Group draft and has been moving, so this:
 *  - feature-detects (no-op in browsers without WebMCP),
 *  - looks for the API on both `navigator` and `document`,
 *  - handles both unregister styles seen across spec revisions.
 *
 * Spec: https://github.com/webmachinelearning/webmcp
 */
import { FAQS } from '../data/faq';
import { REPO, REPO_URL, fetchGitHub, readCache } from './github';

type ToolResult = { content: { type: 'text'; text: string }[] };

type WebMcpTool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: { readOnlyHint?: boolean };
  execute: (input: Record<string, unknown>) => Promise<ToolResult> | ToolResult;
};

type ModelContext = {
  registerTool: (tool: WebMcpTool) => { unregister?: () => void } | void;
  unregisterTool?: (name: string) => void;
};

const SITE_URL = 'https://openspacemcp.vercel.app/';
const ORG_URL = 'https://github.com/WeCodeOpen';

const text = (value: unknown): ToolResult => ({
  content: [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }],
});

const timeout = () => AbortSignal.timeout(10_000);

const SECTIONS = { top: null, features: 'features', faq: 'faq' } as const;

const TOOLS: WebMcpTool[] = [
  {
    name: 'get_project_info',
    description:
      'Get an overview of openspace: what it is, its license, the four focus areas, and links to the website, GitHub repository and WeCodeOpen organization.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: () =>
      text({
        name: 'openspace',
        tagline: 'We code, we build, we ship.',
        description:
          'An open-source platform to manage your digital life — productivity, finance, health, and AI, all in one connected space.',
        status: 'Early development, built in public.',
        license: 'Apache-2.0',
        areas: ['Productivity', 'Finance', 'Health', 'AI via MCP'],
        links: { website: SITE_URL, repository: REPO_URL, organization: ORG_URL },
      }),
  },
  {
    name: 'get_repo_stats',
    description: 'Get live GitHub stats for the openspace repository: stars and open issues/pull requests.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () => {
      type Repo = { stargazers_count: number; open_issues_count: number; pushed_at: string };
      const r = await fetchGitHub<Repo>('', 'openspace:webmcp-repo', timeout());
      return text({
        repository: REPO,
        stars: r.stargazers_count,
        open_issues_and_prs: r.open_issues_count,
        last_push: r.pushed_at,
        url: REPO_URL,
      });
    },
  },
  {
    name: 'get_contributors',
    description: 'List the people who have contributed to the openspace repository, with contribution counts.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () => {
      type C = { login: string; html_url: string; contributions: number; type: string };
      const list =
        readCache<C[]>('openspace:contributors') ??
        (await fetchGitHub<C[]>('/contributors?per_page=100', 'openspace:contributors', timeout(), (d) =>
          d.filter((c) => c.type !== 'Bot'),
        ));
      return text(list.map(({ login, html_url, contributions }) => ({ login, profile: html_url, contributions })));
    },
  },
  {
    name: 'get_faq',
    description:
      'Get answers from the openspace FAQ (pricing, self-hosting, supported AI models, contributing). Optionally filter by a keyword.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Optional keyword to filter questions, e.g. "self-host".' },
      },
    },
    annotations: { readOnlyHint: true },
    execute: ({ query }) => {
      const q = typeof query === 'string' ? query.trim().toLowerCase() : '';
      const matches = FAQS.filter(
        (f) => !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q),
      );
      const items = matches.length ? matches : FAQS;
      return text(items.map(({ q: question, a: answer, link }) => ({ question, answer, link: link?.href })));
    },
  },
  {
    name: 'scroll_to_section',
    description: 'Scroll the openspace page to a section so the user can see it.',
    inputSchema: {
      type: 'object',
      properties: {
        section: { type: 'string', enum: Object.keys(SECTIONS), description: 'Section to show.' },
      },
      required: ['section'],
    },
    execute: ({ section }) => {
      const key = section as keyof typeof SECTIONS;
      if (!(key in SECTIONS)) return text(`Unknown section. Use one of: ${Object.keys(SECTIONS).join(', ')}.`);
      const id = SECTIONS[key];
      if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return text(`Scrolled to ${key}.`);
    },
  },
];

function getModelContext(): ModelContext | null {
  const candidates = [
    (navigator as unknown as { modelContext?: ModelContext }).modelContext,
    (document as unknown as { modelContext?: ModelContext }).modelContext,
  ];
  return candidates.find((mc) => mc && typeof mc.registerTool === 'function') ?? null;
}

/** Registers the tools if WebMCP is available. Returns a cleanup function. */
export function registerWebMcpTools(): () => void {
  const mc = getModelContext();
  if (!mc) {
    if (import.meta.env.DEV) {
      console.info('[WebMCP] not available in this browser — enable it in chrome://flags (search "WebMCP").');
    }
    return () => {};
  }

  const cleanups: (() => void)[] = [];
  for (const tool of TOOLS) {
    try {
      const handle = mc.registerTool(tool);
      cleanups.push(() => {
        try {
          if (handle && typeof handle.unregister === 'function') handle.unregister();
          else mc.unregisterTool?.(tool.name);
        } catch {
          /* already gone */
        }
      });
    } catch (err) {
      console.warn(`[WebMCP] could not register ${tool.name}`, err);
    }
  }
  if (import.meta.env.DEV) {
    console.info(
      `[WebMCP] registered ${cleanups.length} tools:`,
      TOOLS.map((t) => t.name).join(', '),
    );
  }
  return () => cleanups.forEach((fn) => fn());
}
