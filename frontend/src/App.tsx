import { useCallback, useEffect, useState } from 'react';
import { BookOpen, ListTodo, HeartPulse, Wallet, Cpu, ArrowUpRight } from 'lucide-react';
import { LoadingScreen } from './components/LoadingScreen';
import { GithubIcon } from './components/GithubIcon';
import { Contributors } from './components/Contributors';
import { RepoStats } from './components/RepoStats';
import { Faq } from './components/Faq';
import { registerWebMcpTools } from './lib/webmcp';

const ORG_URL = 'https://github.com/WeCodeOpen';

const PILLARS = [
  {
    icon: BookOpen,
    title: 'Diary',
    tag: 'journal & reflections',
    desc: 'Capture daily thoughts, moods, and private notes—searchable by you or your AI assistant.',
  },
  {
    icon: ListTodo,
    title: 'To-Do',
    tag: 'tasks & sprints',
    desc: 'Organize projects, daily tasks, and checklists—accessible from the web or directly from your AI.',
  },
  {
    icon: HeartPulse,
    title: 'Health',
    tag: 'habits & metrics',
    desc: 'Log sleep, workouts, and wellness streaks in one private space you completely own.',
  },
  {
    icon: Wallet,
    title: 'Finance',
    tag: 'budgets & ledgers',
    desc: 'Track expenses, subscriptions, and cashflow with clear summaries and zero vendor lock-in.',
  },
];

const AI_PILLAR = {
  icon: Cpu,
  title: 'AI via MCP',
  tag: 'model context protocol',
  desc: 'Bring your own model. Plug Antigravity, Claude, ChatGPT, or local agents straight into your diary, to-do, health, and finance data.',
};

export function App() {
  const [loading, setLoading] = useState(true);
  const handleLoaderDone = useCallback(() => setLoading(false), []);

  // Expose read-only tools to in-browser AI agents (WebMCP), where supported.
  useEffect(() => registerWebMcpTools(), []);

  return (
    <>
    {loading && <LoadingScreen onDone={handleLoaderDone} />}
    <div className="min-h-screen bg-[#fafafa] text-zinc-900 flex flex-col">
      {/* Top Header */}
      <header className="border-b border-zinc-200 bg-white/90 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src="/logo.png" alt="openspace logo" className="w-10 h-10 object-contain" />
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-zinc-900">openspace</span>
             
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <a
              href={ORG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-fx btn-fx-dark group px-3.5 py-1.5 rounded-lg bg-zinc-900 text-white text-xs font-medium inline-flex items-center space-x-1.5"
            >
              <GithubIcon className="w-3.5 h-3.5 group-hover:animate-wiggle" />
              <span>Join the Team</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
        {/* Hero Section */}
        <section>
          <div className="max-w-3xl space-y-6">
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 leading-[1.1]">
                We code, we build,
                <br />
                <span className="text-zinc-500">we ship.</span>
              </h1>
              <p className="text-base text-zinc-600 max-w-xl leading-relaxed">
                An open-source platform to manage your digital life —{' '}
                <strong className="font-semibold text-zinc-900">diary</strong>,{' '}
                <strong className="font-semibold text-zinc-900">to-do</strong>,{' '}
                <strong className="font-semibold text-zinc-900">health</strong>,{' '}
                <strong className="font-semibold text-zinc-900">finance</strong>, and{' '}
                <strong className="font-semibold text-zinc-900">AI</strong>, all in one connected
                space.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={ORG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fx btn-fx-dark group px-5 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-semibold shadow-sm inline-flex items-center space-x-2"
              >
                <GithubIcon className="w-4 h-4 group-hover:animate-wiggle" />
                <span>Join the Team</span>
              </a>

              <a
                href="https://github.com/WeCodeOpen/openspace"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fx btn-fx-light group px-5 py-2.5 rounded-xl border border-zinc-300 bg-white text-zinc-800 text-xs font-semibold inline-flex items-center space-x-1.5"
              >
                <span>Star &amp; Contribute</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-900" />
              </a>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-zinc-500">
              <a href="https://github.com/WeCodeOpen/openspace/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 transition-colors">• Apache-2.0 Licensed</a>
              <span>• Model Context Protocol Ready</span>
              <span>• Built by WeCodeOpen</span>
            </div>

            <Contributors />

            <RepoStats />
          </div>
        </section>

        {/* Pillars Grid */}
        <section id="features" className="space-y-6 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-zinc-200">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-semibold">
                One Connected Space
              </span>
              <h2 className="text-xl font-bold tracking-tight text-zinc-900 mt-0.5">
                Built for your entire digital life
              </h2>
            </div>
            <span className="text-xs font-mono text-zinc-500">We code · We build · We ship</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-zinc-200 bg-white p-5 space-y-3 hover:border-zinc-300 transition-colors shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-800">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500">{pillar.tag}</span>
                  </div>
                  <h3 className="text-sm font-bold text-zinc-900">{pillar.title}</h3>
                  <p className="text-xs text-zinc-600 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-zinc-300 transition-colors shadow-sm">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-9 h-9 shrink-0 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-800">
                <AI_PILLAR.icon className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-sm font-bold text-zinc-900">{AI_PILLAR.title}</h3>
                  <span className="text-[10px] font-mono text-zinc-500">{AI_PILLAR.tag}</span>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">{AI_PILLAR.desc}</p>
              </div>
            </div>
          </div>
        </section>

        <Faq />
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <div className="flex items-center space-x-2 font-mono">
            <span className="font-semibold text-zinc-800">openspace</span>
            <span>·</span>
            <span>We code, we build, we ship.</span>
          </div>
          <a
            href={ORG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono inline-flex items-center space-x-1.5 hover:text-zinc-900 transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>Open Source · WeCodeOpen</span>
          </a>
        </div>
      </footer>
    </div>
    </>
  );
}

export default App;
