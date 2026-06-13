import { useState } from 'react';

const tools = [
  {
    id: 'vite',
    name: 'Vite',
    color: '#646cff',
    accent: '#a78bfa',
    logo: '⚡',
    year: 2020,
    author: 'Evan You (Vue creator)',
    approach: 'Native ESM in dev, Rollup for production build',
    devServer: 'Instant start — browser requests files on demand',
    hmr: '< 50ms — only the changed module is updated',
    coldStart: '< 300ms',
    build: 'Rollup (fast, tree-shaking out of the box)',
    config: '~20 lines',
    strengths: [
      'Instant cold start regardless of project size',
      'HMR speed does not degrade as codebase grows',
      'Minimal configuration',
      'Native TypeScript, JSX, CSS Modules support',
    ],
    weaknesses: [
      'Smaller plugin ecosystem than Webpack',
      'Module Federation requires a third-party plugin',
      'Dev and prod bundlers differ (ESM vs Rollup) — rare edge cases',
    ],
    useWhen: [
      'Starting a new project from scratch',
      'SPA or SSR with Nuxt / SvelteKit',
      'Team up to ~50 developers',
      'DX speed matters more than legacy support',
    ],
  },
  {
    id: 'webpack',
    name: 'Webpack',
    color: '#8dd6f9',
    accent: '#1c78c0',
    logo: '📦',
    year: 2012,
    author: 'Tobias Koppers',
    approach: 'Dependency graph — bundles everything before dev server starts',
    devServer: 'Full rebuild on start — takes seconds or minutes',
    hmr: '200ms–2s — rebuilds part of the dependency graph',
    coldStart: '5–60+ seconds',
    build: 'Own bundler (flexible but complex)',
    config: '100–300+ lines',
    strengths: [
      'Native Module Federation (micro-frontends)',
      'Largest ecosystem of loaders and plugins',
      'Fine-grained control over every build aspect',
      'Battle-tested in enterprise since 2014',
    ],
    weaknesses: [
      'Slow cold start on large projects',
      'HMR degrades as codebase grows',
      'Verbose config with many concepts to learn',
    ],
    useWhen: [
      'Micro-frontends with Module Federation',
      'Legacy project already on Webpack',
      'Need specific loaders (SASS, assets, i18n)',
      'Enterprise with strict build requirements',
    ],
  },
];

const metrics = [
  { label: 'Cold Start', vite: '< 300ms', webpack: '15–60s', winner: 'vite', icon: '🚀' },
  { label: 'HMR Speed', vite: '< 50ms', webpack: '200ms–2s', winner: 'vite', icon: '♻️' },
  { label: 'Production Build', vite: 'Rollup (fast)', webpack: 'Slower but flexible', winner: 'vite', icon: '🏗️' },
  { label: 'Module Federation', vite: 'Via plugin', webpack: 'Native out of the box', winner: 'webpack', icon: '🧩' },
  { label: 'Config size', vite: '~20 lines', webpack: '100–300 lines', winner: 'vite', icon: '⚙️' },
  { label: 'Ecosystem', vite: 'Growing fast', webpack: 'Largest (12+ years)', winner: 'webpack', icon: '📚' },
  { label: 'AI code gen', vite: 'Config mistakes common', webpack: 'More training examples', winner: 'webpack', icon: '🤖' },
];

const aiTips = [
  {
    icon: '⚡',
    tool: 'Vite',
    color: '#646cff',
    tip: 'Tell AI: "Vite 5, React 18, vite.config.js" — without this you\'ll get outdated CRA syntax',
  },
  {
    icon: '📦',
    tool: 'Webpack',
    color: '#8dd6f9',
    tip: 'Tell AI: "Webpack 5, ModuleFederationPlugin, singleton React" — AI often forgets singleton:true',
  },
  {
    icon: '🤖',
    tool: 'Both',
    color: '#4ade80',
    tip: 'Before asking AI for code: define project structure, list dependencies with versions — your code will work on the first try',
  },
];

export default function App({ bundler = 'vite' }) {
  const [tab, setTab] = useState('compare');
  const tool = tools.find(t => t.id === bundler);

  return (
    <div style={s.root}>
      {/* Header */}
      <div style={{ ...s.header, borderBottom: `3px solid ${tool.color}` }}>
        <div style={s.headerInner}>
          <span style={{ fontSize: 36 }}>{tool.logo}</span>
          <div>
            <h1 style={{ ...s.title, color: tool.color }}>{tool.name}</h1>
            <p style={s.subtitle}>Bundled by {tool.name} · {tool.year} · by {tool.author}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={s.tabs}>
        {[
          { id: 'compare', label: '⚖️ Compare' },
          { id: 'metrics', label: '📊 Metrics' },
          { id: 'when', label: '🎯 When to use' },
          { id: 'ai', label: '🤖 AI tips' },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{ ...s.tab, ...(tab === t.id ? { ...s.tabActive, borderBottomColor: tool.color, color: tool.color } : {}) }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={s.content}>

        {/* COMPARE */}
        {tab === 'compare' && (
          <div style={s.grid2}>
            {tools.map(t => (
              <div key={t.id} style={{ ...s.card, borderColor: t.color, opacity: t.id === bundler ? 1 : 0.65 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                  <span style={{ fontSize: 28 }}>{t.logo}</span>
                  <h2 style={{ margin: 0, color: t.color }}>{t.name}</h2>
                  {t.id === bundler && <span style={{ ...s.badge, background: t.color }}>YOU ARE HERE</span>}
                </div>
                <div style={s.infoRow}><span style={s.label}>Approach</span><span>{t.approach}</span></div>
                <div style={s.infoRow}><span style={s.label}>Dev server</span><span>{t.devServer}</span></div>
                <div style={s.infoRow}><span style={s.label}>HMR</span><span style={{ color: t.id === 'vite' ? '#4ade80' : '#fbbf24' }}>{t.hmr}</span></div>
                <div style={s.infoRow}><span style={s.label}>Cold start</span><span style={{ color: t.id === 'vite' ? '#4ade80' : '#fbbf24' }}>{t.coldStart}</span></div>
                <div style={s.infoRow}><span style={s.label}>Config</span><span>{t.config}</span></div>
              </div>
            ))}
          </div>
        )}

        {/* METRICS */}
        {tab === 'metrics' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {metrics.map(m => (
              <div key={m.label} style={s.metricRow}>
                <div style={s.metricIcon}>{m.icon}</div>
                <div style={s.metricLabel}>{m.label}</div>
                <div style={{ ...s.metricVal, borderColor: m.winner === 'vite' ? '#646cff33' : 'transparent', background: m.winner === 'vite' ? 'rgba(100,108,255,0.1)' : 'transparent' }}>
                  {m.winner === 'vite' && <span style={s.winBadge}>✓</span>}
                  <span>{m.vite}</span>
                </div>
                <div style={{ ...s.metricVal, borderColor: m.winner === 'webpack' ? '#8dd6f933' : 'transparent', background: m.winner === 'webpack' ? 'rgba(141,214,249,0.1)' : 'transparent' }}>
                  {m.winner === 'webpack' && <span style={{ ...s.winBadge, background: '#8dd6f9', color: '#0f172a' }}>✓</span>}
                  <span>{m.webpack}</span>
                </div>
              </div>
            ))}
            <div style={s.scoreRow}>
              <div />
              <div />
              <div style={{ textAlign: 'center', color: '#646cff', fontWeight: 700 }}>Vite wins 5/7</div>
              <div style={{ textAlign: 'center', color: '#8dd6f9', fontWeight: 700 }}>Webpack wins 2/7</div>
            </div>
          </div>
        )}

        {/* WHEN */}
        {tab === 'when' && (
          <div style={s.grid2}>
            {tools.map(t => (
              <div key={t.id} style={{ ...s.card, borderColor: t.color }}>
                <h2 style={{ color: t.color, margin: '0 0 16px' }}>{t.logo} Choose {t.name} when:</h2>
                {t.useWhen.map(w => (
                  <div key={w} style={s.checkRow}>
                    <span style={{ color: t.color, fontSize: 18 }}>✓</span>
                    <span>{w}</span>
                  </div>
                ))}
                <div style={{ marginTop: 20, borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 16 }}>
                  <div style={{ fontSize: 12, opacity: 0.5, marginBottom: 8 }}>Avoid if:</div>
                  {t.weaknesses.map(w => (
                    <div key={w} style={s.checkRow}>
                      <span style={{ color: '#f87171', fontSize: 18 }}>✗</span>
                      <span style={{ opacity: 0.7 }}>{w}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* AI */}
        {tab === 'ai' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={s.infoBanner}>
              <strong>Why AI matters here:</strong> Vite and Webpack have completely different config syntax.
              If you don't tell AI which tool and version you're using — you'll get broken code.
            </div>
            {aiTips.map(tip => (
              <div key={tip.tool} style={{ ...s.card, borderColor: tip.color }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 32 }}>{tip.icon}</span>
                  <div>
                    <div style={{ color: tip.color, fontWeight: 700, marginBottom: 6 }}>{tip.tool}</div>
                    <div style={{ lineHeight: 1.6, opacity: 0.85 }}>{tip.tip}</div>
                  </div>
                </div>
              </div>
            ))}
            <div style={{ ...s.card, borderColor: '#4ade80' }}>
              <h3 style={{ color: '#4ade80', margin: '0 0 14px' }}>✅ Checklist before generating code with AI</h3>
              {[
                'Name the tool and version: "Vite 5" or "Webpack 5"',
                'Name the framework: "React 18 with TypeScript"',
                'Describe what you need in one sentence',
                'If you have an existing config — paste it as context',
                'After generation: check that all required deps are in package.json',
              ].map((item, i) => (
                <div key={i} style={s.checkRow}>
                  <span style={{ color: '#4ade80' }}>✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  root: { fontFamily: 'system-ui, sans-serif', background: '#0a0a0f', minHeight: '100vh', color: '#e2e8f0', boxSizing: 'border-box' },
  header: { background: '#0f0f1a', padding: '20px 40px' },
  headerInner: { maxWidth: 960, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 16 },
  title: { margin: 0, fontSize: 32, fontWeight: 800 },
  subtitle: { margin: '4px 0 0', opacity: 0.5, fontSize: 13 },
  tabs: { background: '#0f0f1a', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '0 40px', display: 'flex', maxWidth: 960, margin: '0 auto' },
  tab: { background: 'none', border: 'none', borderBottom: '2px solid transparent', color: '#64748b', padding: '12px 18px', cursor: 'pointer', fontSize: 14 },
  tabActive: { fontWeight: 700 },
  content: { maxWidth: 960, margin: '32px auto', padding: '0 40px' },
  grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 },
  card: { background: 'rgba(255,255,255,0.03)', border: '1px solid', borderRadius: 14, padding: 24 },
  badge: { fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 20, color: '#fff' },
  infoRow: { display: 'flex', gap: 12, padding: '7px 0', borderBottom: '1px solid rgba(255,255,255,0.04)', fontSize: 14 },
  label: { minWidth: 110, opacity: 0.45, fontSize: 12, paddingTop: 2 },
  metricRow: { display: 'grid', gridTemplateColumns: '40px 180px 1fr 1fr', gap: 12, alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' },
  metricIcon: { fontSize: 22, textAlign: 'center' },
  metricLabel: { fontWeight: 600, fontSize: 14 },
  metricVal: { padding: '8px 14px', borderRadius: 8, border: '1px solid transparent', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 },
  winBadge: { background: '#646cff', color: '#fff', borderRadius: 4, padding: '1px 6px', fontSize: 11, fontWeight: 700 },
  scoreRow: { display: 'grid', gridTemplateColumns: '40px 180px 1fr 1fr', gap: 12, paddingTop: 12 },
  checkRow: { display: 'flex', gap: 10, padding: '6px 0', fontSize: 14, alignItems: 'flex-start' },
  infoBanner: { background: 'rgba(100,108,255,0.08)', border: '1px solid rgba(100,108,255,0.2)', borderRadius: 10, padding: '14px 18px', fontSize: 14, lineHeight: 1.6 },
};
