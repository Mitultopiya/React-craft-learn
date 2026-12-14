import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Play, RotateCcw, X } from 'lucide-react';

// ============================================================
// W3SCHOOLS-STYLE EXAMPLE BOX + LIVE RUNNER MODAL
// Styled in ReactCraft's Crafted Studio theme (Light + Dark)
// ============================================================

const INDEX_HTML_TEMPLATE = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>ReactCraft Live Example</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`;

// Lightweight syntax highlighter (zero dependencies)
const TOKEN_REGEX =
  /(\/\/.*$|\/\*[\s\S]*?\*\/|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|\b(?:import|export|default|from|function|return|const|let|var|if|else|async|await|try|catch|new|true|false|null|undefined)\b|<\/?[A-Za-z][A-Za-z0-9]*|\b\d+(?:\.\d+)?\b)/gm;

export function HighlightedCode({ code }) {
  const parts = [];
  let lastIndex = 0;
  let match;

  TOKEN_REGEX.lastIndex = 0;
  while ((match = TOKEN_REGEX.exec(code)) !== null) {
    if (match.index > lastIndex) {
      parts.push(code.slice(lastIndex, match.index));
    }
    const token = match[0];
    let cls = 'tok-plain';
    if (token.startsWith('//') || token.startsWith('/*')) {
      cls = 'tok-comment';
    } else if (token.startsWith("'") || token.startsWith('"') || token.startsWith('`')) {
      cls = 'tok-string';
    } else if (token.startsWith('<')) {
      cls = 'tok-tag';
    } else if (/^\d/.test(token)) {
      cls = 'tok-number';
    } else {
      cls = 'tok-keyword';
    }
    parts.push(
      <span key={match.index} className={cls}>
        {token}
      </span>
    );
    lastIndex = TOKEN_REGEX.lastIndex;
  }

  if (lastIndex < code.length) {
    parts.push(code.slice(lastIndex));
  }

  return <pre className="example-code-pre"><code>{parts}</code></pre>;
}

function InteractiveDemo({ demoType }) {
  const [count, setCount] = useState(0);
  const [log, setLog] = useState('Click a button to test state updates.');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [score, setScore] = useState(92);
  const [selectedProd, setSelectedProd] = useState('');
  const [stopBubble, setStopBubble] = useState(true);
  const [eventLog, setEventLog] = useState('Click the inner button to test bubbling.');
  const [unread, setUnread] = useState(0);
  const [tasks, setTasks] = useState([
    { id: 't1', name: 'Learn Vite Setup' },
    { id: 't2', name: 'Master useState' },
    { id: 't3', name: 'Build Product Cart' }
  ]);
  const [form, setForm] = useState({ name: '', email: '' });
  const [formMsg, setFormMsg] = useState('');
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (demoType !== 'effect-stopwatch' || !running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [demoType, running]);

  if (demoType === 'counter-functional') {
    return (
      <>
        <div
          style={{
            padding: '10px 22px',
            borderRadius: 10,
            background: 'var(--accent-primary-soft)',
            border: '1px solid var(--accent-primary-border)',
            fontSize: '1.35rem',
            fontWeight: 700,
            color: 'var(--accent-primary)'
          }}
        >
          Count: {count}
        </div>
        <div className="btn-group">
          <button
            className="btn-primary"
            onClick={() => {
              setCount((prev) => prev + 1);
              setLog(`Functional +1 applied (${count} -> ${count + 1})`);
            }}
          >
            +1 Directly
          </button>
          <button
            className="btn-warm"
            onClick={() => {
              setCount((prev) => prev + 1);
              setCount((prev) => prev + 1);
              setCount((prev) => prev + 1);
              setLog(`Functional +3 queued safely (${count} -> ${count + 3})`);
            }}
          >
            +3 (Functional)
          </button>
          <button
            className="btn-outline"
            onClick={() => {
              setCount(0);
              setLog('Counter reset to 0.');
            }}
          >
            Reset
          </button>
        </div>
        <small style={{ color: 'var(--text-muted)', textAlign: 'center' }}>{log}</small>
      </>
    );
  }

  if (demoType === 'es6-products') {
    const items = [
      { id: 1, name: 'Mechanical Keyboard', price: 3200, inStock: true },
      { id: 2, name: 'USB-C Hub', price: 1450, inStock: false },
      { id: 3, name: 'Laptop Stand', price: 1200, inStock: true }
    ];
    const shown = inStockOnly ? items.filter((p) => p.inStock) : items;
    const total = shown.reduce((sum, p) => sum + p.price, 0);
    return (
      <div style={{ width: '100%', maxWidth: 320 }}>
        <button className="btn-outline" onClick={() => setInStockOnly((v) => !v)} style={{ marginBottom: 12 }}>
          {inStockOnly ? 'Showing: In-Stock Only' : 'Showing: All Products'}
        </button>
        {shown.map((p) => (
          <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid var(--border-light)', fontSize: '0.92rem' }}>
            <span>{p.name}</span>
            <strong>₹{p.price}</strong>
          </div>
        ))}
        <div style={{ marginTop: 10, fontWeight: 700, color: 'var(--accent-primary)', fontSize: '1rem' }}>Total: ₹{total}</div>
      </div>
    );
  }

  if (demoType === 'jsx-card') {
    return (
      <div style={{ padding: 16, borderRadius: 10, border: '1px solid var(--border-light)', borderLeft: '4px solid var(--accent-primary)', background: 'var(--bg-surface)', width: '100%', maxWidth: 300 }}>
        <strong style={{ display: 'block', fontSize: '1.05rem' }}>Aarav Patel</strong>
        <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Score: {score}% — {score >= 75 ? 'Distinction' : 'Pass'}</span>
        <div style={{ marginTop: 12 }}>
          <button className="btn-outline" onClick={() => setScore((s) => (s === 92 ? 68 : 92))}>
            Toggle Score ({score}%)
          </button>
        </div>
      </div>
    );
  }

  if (demoType === 'props-card') {
    return (
      <div style={{ textAlign: 'center' }}>
        <div className="btn-group" style={{ justifyContent: 'center' }}>
          <button className="btn-primary" onClick={() => setSelectedProd('React Handbook (₹499)')}>
            Select Book
          </button>
          <button className="btn-outline" onClick={() => setSelectedProd('Desk Lamp (₹899)')}>
            Select Lamp
          </button>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: 12 }}>
          {selectedProd ? `Callback received: ${selectedProd}` : 'Click a ProductCard to trigger onSelect prop.'}
        </p>
      </div>
    );
  }

  if (demoType === 'events-bubbling') {
    return (
      <div style={{ width: '100%', maxWidth: 300, textAlign: 'center' }}>
        <label style={{ fontSize: '0.86rem', display: 'block', marginBottom: 10 }}>
          <input type="checkbox" checked={stopBubble} onChange={(e) => setStopBubble(e.target.checked)} /> Enable <code>e.stopPropagation()</code>
        </label>
        <div
          onClick={() => setEventLog('Parent DIV clicked!')}
          style={{ padding: 16, borderRadius: 8, border: '1px dashed var(--accent-warm)', background: 'var(--accent-warm-soft)', cursor: 'pointer' }}
        >
          <button
            className="btn-primary"
            onClick={(e) => {
              if (stopBubble) e.stopPropagation();
              setEventLog(stopBubble ? 'Child button ONLY (stopped bubbling!)' : 'Child clicked -> bubbled to Parent!');
            }}
          >
            Click Child Button
          </button>
        </div>
        <small style={{ display: 'block', marginTop: 10, color: 'var(--text-secondary)' }}>{eventLog}</small>
      </div>
    );
  }

  if (demoType === 'conditional-states') {
    return (
      <div style={{ textAlign: 'center' }}>
        <div className="btn-group" style={{ justifyContent: 'center', marginBottom: 12 }}>
          <button className="btn-outline" onClick={() => setUnread(0)}>Set count = 0</button>
          <button className="btn-primary" onClick={() => setUnread((c) => c + 1)}>+1 Notification</button>
        </div>
        <div style={{ fontSize: '0.9rem' }}>
          <div>Buggy <code>count &amp;&amp; ...</code>: <strong>{unread && `${unread} new`}</strong> {unread === 0 && '(prints 0!)'}</div>
          <div style={{ color: 'var(--accent-primary)', marginTop: 6 }}>
            Safe <code>count &gt; 0 &amp;&amp; ...</code>: <strong>{unread > 0 ? `${unread} unread` : '(cleanly hidden)'}</strong>
          </div>
        </div>
      </div>
    );
  }

  if (demoType === 'lists-keys') {
    return (
      <div style={{ width: '100%', maxWidth: 300 }}>
        {tasks.map((t) => (
          <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid var(--border-light)', fontSize: '0.9rem' }}>
            <span>{t.name}</span>
            <button className="btn-outline" style={{ padding: '3px 10px', fontSize: '0.78rem' }} onClick={() => setTasks((prev) => prev.filter((x) => x.id !== t.id))}>
              Delete
            </button>
          </div>
        ))}
        {tasks.length === 0 && (
          <button className="btn-primary" onClick={() => setTasks([{ id: 't1', name: 'Learn Vite Setup' }, { id: 't2', name: 'Master useState' }])}>
            Restore List
          </button>
        )}
      </div>
    );
  }

  if (demoType === 'forms-controlled') {
    return (
      <form
        style={{ width: '100%', maxWidth: 290, display: 'flex', flexDirection: 'column', gap: 10 }}
        onSubmit={(e) => {
          e.preventDefault();
          setFormMsg(!form.email.includes('@') ? 'Error: Enter a valid email' : `Signed up as ${form.name || 'Learner'}!`);
        }}
      >
        <input
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid var(--border-strong)', background: 'var(--bg-surface)', color: 'var(--text-primary)' }}
        />
        <input
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid var(--border-strong)', background: 'var(--bg-surface)', color: 'var(--text-primary)' }}
        />
        <button type="submit" className="btn-primary">Test Submit</button>
        {formMsg && <small style={{ color: formMsg.startsWith('Error') ? 'var(--danger-text)' : 'var(--accent-primary)' }}>{formMsg}</small>}
      </form>
    );
  }

  if (demoType === 'effect-stopwatch') {
    return (
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'var(--font-mono)', marginBottom: 12 }}>
          {seconds}s
        </div>
        <div className="btn-group" style={{ justifyContent: 'center' }}>
          <button className="btn-primary" onClick={() => setRunning((r) => !r)}>
            {running ? 'Pause' : 'Start Timer'}
          </button>
          <button className="btn-outline" onClick={() => { setRunning(false); setSeconds(0); }}>
            Reset
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', maxWidth: 290 }}>
      <input
        ref={inputRef}
        placeholder="Click button below to focus..."
        style={{ padding: '8px 12px', borderRadius: 6, border: '1px solid var(--border-strong)', background: 'var(--bg-surface)', color: 'var(--text-primary)' }}
      />
      <button className="btn-primary" onClick={() => inputRef.current?.focus()}>
        Focus Input via useRef
      </button>
    </div>
  );
}

export default function LivePlayground({ playground }) {
  const [code, setCode] = useState(playground.starterCode);
  const [copied, setCopied] = useState(false);
  const [runnerOpen, setRunnerOpen] = useState(false);
  const [activeFileTab, setActiveFileTab] = useState('main');

  useEffect(() => {
    setCode(playground.starterCode);
    setActiveFileTab('main');
  }, [playground.starterCode]);

  useEffect(() => {
    if (!runnerOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setRunnerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [runnerOpen]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <>
      {/* W3Schools-Style Clean Example Box in ReactCraft Website Colors */}
      <section id="playground" className="example-box-card">
        <div className="example-box-header">
          <h3 className="example-box-heading">Example:</h3>
          <button type="button" className="example-copy-btn" onClick={handleCopy}>
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? 'Copied' : 'Copy Code'}
          </button>
        </div>

        <div className="example-file-tab">{playground.fileName || 'main.jsx'}</div>

        <div className="example-code-surface">
          <HighlightedCode code={code} />
        </div>

        <div className="example-box-footer">
          <button
            type="button"
            className="example-run-btn"
            onClick={() => setRunnerOpen(true)}
          >
            <Play size={14} />
            Run Example »
          </button>
        </div>
      </section>

      {/* Spacious W3Schools Tryit-Style Live Runner Modal in ReactCraft Theme */}
      {runnerOpen && (
        <div className="tryit-overlay" onClick={() => setRunnerOpen(false)}>
          <div className="tryit-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tryit-topbar">
              <div className="tryit-topbar-left">
                <span className="tryit-badge">Live React 19</span>
                <strong className="tryit-title">{playground.title}</strong>
              </div>
              <div className="tryit-topbar-actions">
                <button
                  type="button"
                  className="btn-outline"
                  style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                  onClick={() => setCode(playground.starterCode)}
                >
                  <RotateCcw size={13} /> Reset
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  style={{ padding: '6px 12px', fontSize: '0.82rem' }}
                  onClick={handleCopy}
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  style={{ padding: '6px 14px', fontSize: '0.82rem' }}
                  onClick={() => setRunnerOpen(false)}
                >
                  <X size={14} /> Close
                </button>
              </div>
            </div>

            <div className="tryit-split">
              {/* Left Pane: File Tabs + Editable Code */}
              <div className="tryit-editor-pane">
                <div className="tryit-tabs">
                  <button
                    type="button"
                    className={`tryit-tab ${activeFileTab === 'main' ? 'active' : ''}`}
                    onClick={() => setActiveFileTab('main')}
                  >
                    {playground.fileName || 'main.jsx'}
                  </button>
                  <button
                    type="button"
                    className={`tryit-tab ${activeFileTab === 'html' ? 'active' : ''}`}
                    onClick={() => setActiveFileTab('html')}
                  >
                    index.html
                  </button>
                </div>

                {activeFileTab === 'main' ? (
                  <textarea
                    className="tryit-textarea"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    spellCheck={false}
                    aria-label="Editable React example code"
                  />
                ) : (
                  <textarea
                    className="tryit-textarea"
                    value={INDEX_HTML_TEMPLATE}
                    readOnly
                    spellCheck={false}
                    aria-label="index.html template"
                  />
                )}
              </div>

              {/* Right Pane: Browser Window Preview */}
              <div className="tryit-preview-pane">
                <div className="tryit-browser-bar">
                  <div className="browser-dots">
                    <span className="dot-red" />
                    <span className="dot-yellow" />
                    <span className="dot-green" />
                  </div>
                  <div className="browser-address">localhost:5173</div>
                </div>
                <div className="tryit-preview-stage">
                  <InteractiveDemo demoType={playground.demoType} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
