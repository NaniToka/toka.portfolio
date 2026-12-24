import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, GitMerge, GitPullRequest, Github, Grid2X2, Play } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { SectionHeading } from './SectionHeading';
import { VIEWPORT_ONCE } from '../lib/animation';
import { OPEN_SOURCE_CONTRIBUTIONS, OPEN_SOURCE_STATS } from '../data/portfolioData';

const username = 'NaniToka';

export const GitHubActivity: React.FC = () => {
  const { theme } = useTheme();
  const [view, setView] = useState<'snake' | 'grid'>('grid');
  const [filter, setFilter] = useState<'all' | 'merged' | 'open'>('all');
  const [loaded, setLoaded] = useState(false);
  const snakeUrl = theme === 'light' ? '/github-snake.svg' : '/github-snake-dark.svg';
  const gridUrl = `https://ghchart.rshah.org/2f7b5b/${username}`;

  const changeView = (next: 'snake' | 'grid') => { setLoaded(false); setView(next); };

  const visibleContributions = useMemo(() => {
    if (filter === 'all') return OPEN_SOURCE_CONTRIBUTIONS;
    return OPEN_SOURCE_CONTRIBUTIONS.filter((item) => item.status === filter);
  }, [filter]);

  return (
    <section id="github" className="section section--forest">
      <div className="shell">
        <SectionHeading
          label="02 / Open source"
          title="Building in public, one PR at a time."
          subtitle="Upstream pull requests merged and in review across Dapr, OpenVINO, Wasmtime, Google Zerocopy, WasmEdge, and MoFA."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6 }}
          className="border border-white/15 bg-[#0b1d17] p-4 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-5 border-b border-white/15 pb-5 sm:flex-row sm:items-center">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold text-[var(--on-forest)]">
                <Github size={17} /> github.com/{username}
              </p>
              <p className="mt-1 text-xs text-[var(--on-forest-muted)]">
                {OPEN_SOURCE_STATS.totalContributions} contributions · {OPEN_SOURCE_STATS.streakDays}-day streak · {OPEN_SOURCE_STATS.mergedPrs} merged PRs · {OPEN_SOURCE_STATS.organizations}+ upstream orgs
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => changeView('grid')}
                aria-pressed={view === 'grid'}
                className={`flex min-h-11 items-center gap-2 border px-4 text-[0.67rem] font-bold transition-colors ${view === 'grid' ? 'border-[#d8b18b] bg-[#d8b18b] text-[#102e26]' : 'border-white/20 text-[var(--on-forest-muted)] hover:text-white'}`}
              >
                <Grid2X2 size={14} /> Contribution grid
              </button>
              <button
                onClick={() => changeView('snake')}
                aria-pressed={view === 'snake'}
                className={`flex min-h-11 items-center gap-2 border px-4 text-[0.67rem] font-bold transition-colors ${view === 'snake' ? 'border-[#d8b18b] bg-[#d8b18b] text-[#102e26]' : 'border-white/20 text-[var(--on-forest-muted)] hover:text-white'}`}
              >
                <Play size={14} /> Snake
              </button>
            </div>
          </div>

          <div className="relative mt-6 flex min-h-[180px] items-center justify-center overflow-hidden bg-[#0b1d17]">
            {!loaded && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#0b1d17] text-xs text-[var(--on-forest-muted)]">
                Loading contribution activity…
              </div>
            )}
            <img
              key={view + theme}
              src={view === 'grid' ? gridUrl : snakeUrl}
              alt={view === 'grid' ? `GitHub contribution grid for ${username}` : `Animated GitHub contribution snake for ${username}`}
              className="mx-auto w-full max-w-4xl"
              loading="lazy"
              onLoad={() => setLoaded(true)}
              onError={() => { if (view === 'snake') changeView('grid'); else setLoaded(true); }}
            />
          </div>

          <div className="mt-8 border-t border-white/15 pt-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-sm font-bold text-[var(--on-forest)]">Upstream Pull Requests</h3>
                <p className="mt-1 text-xs text-[var(--on-forest-muted)]">
                  Verified systems, compiler, runtime, and AI SDK contributions across Go, C++, Rust, Python, and .NET.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(['all', 'merged', 'open'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setFilter(tab)}
                    aria-pressed={filter === tab}
                    className={`min-h-9 border px-3 text-[0.67rem] font-bold uppercase tracking-wider transition-colors ${
                      filter === tab
                        ? 'border-[#d8b18b] bg-[#d8b18b] text-[#102e26]'
                        : 'border-white/20 text-[var(--on-forest-muted)] hover:text-white'
                    }`}
                  >
                    {tab === 'all'
                      ? `All (${OPEN_SOURCE_CONTRIBUTIONS.length})`
                      : tab === 'merged'
                        ? `Merged (${OPEN_SOURCE_CONTRIBUTIONS.filter(c => c.status === 'merged').length})`
                        : `In Review (${OPEN_SOURCE_CONTRIBUTIONS.filter(c => c.status === 'open').length})`}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {visibleContributions.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between border border-white/10 bg-[#10271f] p-4 transition-colors hover:border-[#d8b18b]/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[0.68rem] font-bold tracking-wide text-[#d8b18b]">
                        {item.repo} #{item.number}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 border px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-wider ${
                          item.status === 'merged'
                            ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                            : 'border-amber-300/30 bg-amber-300/10 text-amber-200'
                        }`}
                      >
                        {item.status === 'merged' ? <GitMerge size={11} /> : <GitPullRequest size={11} />}
                        {item.status === 'merged' ? 'Merged' : 'Open'}
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-semibold leading-snug text-[var(--on-forest)] group-hover:text-white">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-[0.72rem] leading-relaxed text-[var(--on-forest-muted)]">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[0.65rem] text-[var(--on-forest-muted)]">
                    <span>{item.ecosystem} · {item.date}</span>
                    <span className="inline-flex items-center gap-1 text-[var(--on-forest)] group-hover:text-[#d8b18b]">
                      View PR <ArrowUpRight size={12} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center">
            <p className="text-[0.65rem] text-[var(--on-forest-muted)]">
              {view === 'grid' ? 'Live contribution heatmap' : 'Generated from the public contribution graph'}
            </p>
            <a href={`https://github.com/${username}`} target="_blank" rel="noopener noreferrer" className="text-link !text-[var(--on-forest)]">
              Explore the full GitHub profile <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
