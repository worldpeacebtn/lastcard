import React, { useState } from 'react';

// Fictional, self-contained dataset for the sci-fi narrative prototype
const INITIAL_EVIDENCE = [
  {
    id: 'ev-01',
    code: 'LOG // 04-A',
    title: 'Encrypted Harbour Telemetry',
    category: 'Signal Intercept',
    summary: 'Automated drone routing logs showing unauthorized nocturnal cargo transfers across Sector 4 docks.',
    impact: { hope: 15, clarity: 25 },
    linked: false,
    assetTag: 'AUDIO_WAVE_01.DAT'
  },
  {
    id: 'ev-02',
    code: 'LOG // 09-C',
    title: 'Neon Alley Holo-Fragment',
    category: 'Visual Archive',
    summary: 'Recovered street-terminal projection revealing recruitment promises targeting young dockworkers.',
    impact: { hope: 20, clarity: 20 },
    linked: false,
    assetTag: 'HOLO_STILL_09.RAW'
  },
  {
    id: 'ev-03',
    code: 'LOG // 12-X',
    title: 'Sub-Grid Ledger Schematic',
    category: 'Data Core',
    summary: 'Fictional syndicate resource flow showing how false promises mask high-risk debt traps.',
    impact: { hope: 25, clarity: 30 },
    linked: false,
    assetTag: 'NET_MAP_12.JSON'
  },
  {
    id: 'ev-04',
    code: 'LOG // 18-F',
    title: 'Community Beacon Blueprint',
    category: 'Civic Archive',
    summary: 'Open-source schematic for converting abandoned industrial piers into youth tech & art sanctuaries.',
    impact: { hope: 30, clarity: 15 },
    linked: false,
    assetTag: 'BLUEPRINT_18.SVG'
  }
];

const SCENARIO_NODES = [
  {
    id: 'start',
    chapter: 'ACT I // THE TWILIGHT HARBOUR',
    prompt: 'Rain reflects the twilight orange glow across the Neo-Hanseatic waterfront. A young courier approaches the terminal with an encrypted data-shard, unsure whether to take a high-risk syndicate run or seek out the community sanctuary.',
    choices: [
      {
        text: 'Decrypt the public warning broadcast to expose the syndicate trap',
        hopeDelta: 22,
        nextId: 'broadcast'
      },
      {
        text: 'Keep the shard hidden and observe from the shadows',
        hopeDelta: -12,
        nextId: 'shadows'
      }
    ]
  },
  {
    id: 'broadcast',
    chapter: 'ACT II // SIGNAL IN THE STATIC',
    prompt: 'The truth cuts through the harbour fog. Across the district, holographic billboards flicker with verified stories from former insiders, breaking the illusion of easy fortune.',
    choices: [
      {
        text: 'Channel district resources into the Pier Sanctuary initiative',
        hopeDelta: 28,
        nextId: 'dawn'
      },
      {
        text: 'Trace the remaining signal relays to secure the grid',
        hopeDelta: 15,
        nextId: 'dawn'
      }
    ]
  },
  {
    id: 'shadows',
    chapter: 'ACT II // ECHOES OF DESPAIR',
    prompt: 'Silence lets the rumors grow louder. Without transparent evidence, more youth are drawn toward the neon mirage of the underworld.',
    choices: [
      {
        text: 'Override the local relay and release the archive now',
        hopeDelta: 20,
        nextId: 'dawn'
      },
      {
        text: 'Remain offline and let the status quo persist',
        hopeDelta: -20,
        nextId: 'status_quo'
      }
    ]
  },
  {
    id: 'dawn',
    chapter: 'EPILOGUE // DAWN OVER THE NORTHERN PEARL',
    prompt: 'First light breaks through the violet clouds. Empowered by shared truth and community solidarity, the district shifts away from cycles of harm toward a thriving, creative future.',
    choices: [
      {
        text: 'Restart Simulation Cycle',
        hopeDelta: 0,
        nextId: 'reset'
      }
    ]
  },
  {
    id: 'status_quo',
    chapter: 'EPILOGUE // THE STATIC NIGHT',
    prompt: 'The twilight lingers indefinitely. Without intervention, the cycle repeats—waiting for someone brave enough to bring the truth into the light.',
    choices: [
      {
        text: 'Rewind & Alter Fate',
        hopeDelta: 0,
        nextId: 'reset'
      }
    ]
  }
];

export default function App() {
  // State for evidence puzzle board
  const [evidenceList, setEvidenceList] = useState(INITIAL_EVIDENCE);
  const [selectedEvidence, setSelectedEvidence] = useState(INITIAL_EVIDENCE[0]);

  // State for interactive narrative simulation
  const [currentNodeId, setCurrentNodeId] = useState('start');
  const [hopeIndex, setHopeIndex] = useState(35);

  // State for custom asset slot testing (allows user to test their own asset titles/notes in-session)
  const [customAssetName, setCustomAssetName] = useState('');
  const [customAssetNote, setCustomAssetNote] = useState('');
  const [assetError, setAssetError] = useState('');

  // Toggle evidence node connection in the puzzle matrix
  const toggleEvidenceLink = (id) => {
    setEvidenceList((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const updated = { ...item, linked: !item.linked };
          setHopeIndex((h) =>
            Math.min(100, Math.max(0, h + (updated.linked ? 8 : -8)))
          );
          if (selectedEvidence.id === id) {
            setSelectedEvidence(updated);
          }
          return updated;
        }
        return item;
      })
    );
  };

  // Handle adding a fictional prototype asset slot
  const handleAddCustomAsset = (e) => {
    e.preventDefault();
    try {
      if (!customAssetName.trim()) {
        setAssetError('Please enter a valid fictional asset identifier.');
        return;
      }
      setAssetError('');
      const newAsset = {
        id: `ev-${Date.now()}`,
        code: `USR // 0${evidenceList.length + 1}`,
        title: customAssetName.trim(),
        category: 'Custom Prototype Asset',
        summary:
          customAssetNote.trim() ||
          'Custom media asset loaded into the local narrative matrix for testing.',
        impact: { hope: 15, clarity: 20 },
        linked: true,
        assetTag: customAssetName.trim().toUpperCase().replace(/\s+/g, '_')
      };
      setEvidenceList((prev) => [...prev, newAsset]);
      setSelectedEvidence(newAsset);
      setHopeIndex((h) => Math.min(100, h + 10));
      setCustomAssetName('');
      setCustomAssetNote('');
    } catch (err) {
      setAssetError('Unable to register asset slot.');
    }
  };

  // Handle interactive decision choices
  const handleChoice = (choice) => {
    if (choice.nextId === 'reset') {
      setCurrentNodeId('start');
      setHopeIndex(35);
      setEvidenceList(INITIAL_EVIDENCE);
      setSelectedEvidence(INITIAL_EVIDENCE[0]);
      return;
    }
    setHopeIndex((prev) => Math.min(100, Math.max(0, prev + choice.hopeDelta)));
    setCurrentNodeId(choice.nextId);
  };

  const currentNode =
    SCENARIO_NODES.find((node) => node.id === currentNodeId) || SCENARIO_NODES[0];
  const linkedCount = evidenceList.filter((e) => e.linked).length;

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 relative overflow-x-hidden font-sans selection:bg-[#ff7a18]/30 selection:text-[#ffb347]">
      {/* Embedded CSS Keyframes & Theme Utilities (Zero external dependencies) */}
      <style>{`
        @keyframes driftCloud {
          0% { transform: translateX(-15%) translateY(0px); opacity: 0.18; }
          50% { transform: translateX(15%) translateY(-12px); opacity: 0.28; }
          100% { transform: translateX(-15%) translateY(0px); opacity: 0.18; }
        }

        @keyframes floatAsh {
          0% { transform: translateY(105vh) translateX(0px) rotate(0deg); opacity: 0; }
          15% { opacity: 0.75; }
          85% { opacity: 0.6; }
          100% { transform: translateY(-10vh) translateX(35px) rotate(180deg); opacity: 0; }
        }

        @keyframes riseLeaf {
          0% { transform: translateY(105vh) translateX(0px) rotate(0deg) scale(0.8); opacity: 0; }
          20% { opacity: 0.85; }
          50% { transform: translateY(45vh) translateX(-28px) rotate(120deg) scale(1); }
          85% { opacity: 0.7; }
          100% { transform: translateY(-10vh) translateX(22px) rotate(260deg) scale(0.9); opacity: 0; }
        }

        @keyframes shimmerHolo {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .holo-text {
          background: linear-gradient(120deg, #ff7a18, #ffb347, #7ee8fa, #a06bff, #ff7a18);
          background-size: 250% 250%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: shimmerHolo 9s ease infinite;
        }

        .glass-panel {
          background: rgba(13, 20, 36, 0.68);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid rgba(126, 232, 250, 0.16);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08);
        }

        .glass-panel-warm {
          background: rgba(18, 17, 32, 0.72);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid rgba(255, 122, 24, 0.25);
          box-shadow: 0 8px 32px rgba(255, 122, 24, 0.08), inset 0 1px 0 rgba(255, 179, 71, 0.12);
        }

        .cloud-layer {
          animation: driftCloud 26s ease-in-out infinite;
        }

        .ash-particle {
          animation: floatAsh linear infinite;
        }

        .leaf-particle {
          animation: riseLeaf ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .cloud-layer,
          .ash-particle,
          .leaf-particle,
          .holo-text {
            animation: none !important;
          }
          .ash-particle,
          .leaf-particle {
            display: none !important;
          }
        }
      `}</style>

      {/* Decorative Atmospheric Background Layer (aria-hidden for screen readers) */}
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden z-0"
        aria-hidden="true"
      >
        {/* Twilight Sky & Cyber Horizon Gradients */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 15%, rgba(160, 107, 255, 0.18), transparent 45%), radial-gradient(circle at 82% 22%, rgba(126, 232, 250, 0.14), transparent 42%), radial-gradient(circle at 50% 92%, rgba(255, 122, 24, 0.22), transparent 55%)'
          }}
        />

        {/* Drifting Cloud Ribbons */}
        <div
          className="cloud-layer absolute top-12 -left-1/4 w-[150%] h-56 rounded-full blur-3xl"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(160, 107, 255, 0.22), rgba(126, 232, 250, 0.18), transparent)'
          }}
        />
        <div
          className="cloud-layer absolute bottom-20 -left-1/4 w-[150%] h-64 rounded-full blur-3xl"
          style={{
            animationDelay: '-11s',
            background:
              'linear-gradient(90deg, transparent, rgba(255, 122, 24, 0.2), rgba(255, 179, 71, 0.15), transparent)'
          }}
        />

        {/* Floating Twilight Ash Particles */}
        {[
          { left: '8%', dur: '14s', delay: '0s', size: '3px' },
          { left: '19%', dur: '18s', delay: '-4s', size: '4px' },
          { left: '33%', dur: '15s', delay: '-9s', size: '2px' },
          { left: '47%', dur: '20s', delay: '-2s', size: '3px' },
          { left: '61%', dur: '16s', delay: '-7s', size: '4px' },
          { left: '74%', dur: '19s', delay: '-12s', size: '3px' },
          { left: '88%', dur: '14s', delay: '-5s', size: '2px' },
          { left: '94%', dur: '17s', delay: '-8s', size: '3px' }
        ].map((ash, idx) => (
          <span
            key={`ash-${idx}`}
            className="ash-particle absolute rounded-full bg-[#ffb347]"
            style={{
              left: ash.left,
              width: ash.size,
              height: ash.size,
              animationDuration: ash.dur,
              animationDelay: ash.delay,
              boxShadow: '0 0 8px #ff7a18'
            }}
          />
        ))}

        {/* Rising Emerald Leaf Particles (Symbolizing Renewal & Hope) */}
        {[
          { left: '14%', dur: '17s', delay: '-3s' },
          { left: '29%', dur: '21s', delay: '-10s' },
          { left: '52%', dur: '19s', delay: '-6s' },
          { left: '69%', dur: '22s', delay: '-14s' },
          { left: '83%', dur: '18s', delay: '-2s' }
        ].map((leaf, idx) => (
          <svg
            key={`leaf-${idx}`}
            className="leaf-particle absolute w-4 h-4 text-emerald-400/75"
            style={{
              left: leaf.left,
              animationDuration: leaf.dur,
              animationDelay: leaf.delay,
              filter: 'drop-shadow(0 0 6px rgba(52, 211, 153, 0.5))'
            }}
            viewBox="0 0 24 24"
            fill="currentColor"
            role="img"
            aria-label="Decorative rising leaf particle"
          >
            <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
          </svg>
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Semantic Header */}
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-slate-800/80">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff7a18]/15 border border-[#ff7a18]/40 text-xs font-mono tracking-widest uppercase text-[#ffb347] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#7ee8fa]" />
              <span>Interactive Sci-Fi Narrative Prototype</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight holo-text">
              HARBOUR LIGHT // XPERIENCE
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              A fictional cyber-noir decision prototype exploring how transparency, community solidarity, and informed choices transform a city&apos;s horizon from twilight despair to dawn.
            </p>
          </div>

          {/* City Fate Meter Widget */}
          <aside
            aria-label="City Horizon Fate Index"
            className="glass-panel-warm rounded-2xl p-4 sm:p-5 min-w-[260px]"
          >
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
              <span>Horizon Trajectory</span>
              <span className="text-[#7ee8fa] font-semibold">{hopeIndex}% DAWN</span>
            </div>
            <div
              className="w-full h-3 rounded-full bg-slate-900/90 overflow-hidden border border-slate-700/70"
              role="progressbar"
              aria-valuenow={hopeIndex}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Percentage shift toward a hopeful city future"
            >
              <div
                className="h-full transition-all duration-500 rounded-full"
                style={{
                  width: `${hopeIndex}%`,
                  background:
                    hopeIndex >= 60
                      ? 'linear-gradient(90deg, #7ee8fa, #34d399)'
                      : 'linear-gradient(90deg, #ff7a18, #a06bff)'
                }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-400">
              {hopeIndex >= 65
                ? 'Status: Beacon of Renewal — Community resilience rising.'
                : hopeIndex >= 40
                ? 'Status: Crossroads — Signals converging in the twilight.'
                : 'Status: Twilight Mirage — High risk of narrative distortion.'}
            </p>
          </aside>
        </header>

        {/* Main Interactive Workspace */}
        <main className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Column: Evidence Matrix & Custom Asset Loader (7 cols) */}
          <section
            aria-labelledby="evidence-matrix-heading"
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="glass-panel rounded-2xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2
                    id="evidence-matrix-heading"
                    className="text-lg sm:text-xl font-bold text-white flex items-center gap-2"
                  >
                    <span className="text-[#ff7a18]">◆</span> Story Clue &amp; Asset Matrix
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    Select a fictional archive node to inspect its details, or link clues to illuminate the truth.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-lg bg-[#7ee8fa]/10 border border-[#7ee8fa]/30 text-xs font-mono text-[#7ee8fa]">
                  {linkedCount} / {evidenceList.length} LINKED
                </span>
              </div>

              {/* Grid of Interactive Clue Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {evidenceList.map((item) => {
                  const isSelected = selectedEvidence.id === item.id;
                  return (
                    <article
                      key={item.id}
                      onClick={() => setSelectedEvidence(item)}
                      className={`cursor-pointer rounded-xl p-4 transition-all duration-200 border ${
                        isSelected
                          ? 'bg-slate-800/80 border-[#7ee8fa] shadow-[0_0_20px_rgba(126,232,250,0.18)]'
                          : 'bg-slate-900/55 border-slate-800 hover:border-[#ffb347]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-mono mb-1.5">
                        <span className="text-[#ffb347]">{item.code}</span>
                        <span className="text-slate-400">{item.category}</span>
                      </div>
                      <h3 className="font-semibold text-slate-100 text-sm sm:text-base">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                        {item.summary}
                      </p>
                      <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between">
                        <span className="text-[11px] font-mono text-[#a06bff]">
                          {item.assetTag}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleEvidenceLink(item.id);
                          }}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                            item.linked
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                              : 'bg-[#ff7a18]/20 text-[#ffb347] border border-[#ff7a18]/40 hover:bg-[#ff7a18]/30'
                          }`}
                        >
                          {item.linked ? '✓ Verified' : '+ Link Clue'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Selected Evidence Inspector */}
              {selectedEvidence && (
                <div className="mt-5 rounded-xl bg-slate-950/75 border border-[#a06bff]/35 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#7ee8fa]">
                      Active Archive Inspector // {selectedEvidence.assetTag}
                    </span>
                    <span className="text-xs font-mono text-emerald-400">
                      Clarity +{selectedEvidence.impact.clarity}%
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white">
                    {selectedEvidence.title}
                  </h4>
                  <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                    {selectedEvidence.summary}
                  </p>
                </div>
              )}
            </div>

            {/* Prototype Asset Slot Registration Form */}
            <form
              onSubmit={handleAddCustomAsset}
              className="glass-panel rounded-2xl p-5 sm:p-6"
              aria-labelledby="asset-slot-heading"
            >
              <h2
                id="asset-slot-heading"
                className="text-base sm:text-lg font-bold text-white mb-1"
              >
                Load Fictional Prototype Asset Slot
              </h2>
              <p className="text-xs text-slate-400 mb-4">
                Test how your team&apos;s fictional scene titles or media placeholders appear in the clue board (stored locally in memory only).
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="asset-title-input"
                    className="block text-xs font-mono text-slate-300 mb-1"
                  >
                    Asset Title / File Tag
                  </label>
                  <input
                    id="asset-title-input"
                    type="text"
                    value={customAssetName}
                    onChange={(e) => setCustomAssetName(e.target.value)}
                    placeholder="e.g., PIER_DRONE_CLIP_04"
                    className="w-full rounded-lg bg-slate-900/90 border border-slate-700 px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7ee8fa]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="asset-note-input"
                    className="block text-xs font-mono text-slate-300 mb-1"
                  >
                    Fictional Scene Description
                  </label>
                  <input
                    id="asset-note-input"
                    type="text"
                    value={customAssetNote}
                    onChange={(e) => setCustomAssetNote(e.target.value)}
                    placeholder="e.g., Cyber-harbour dawn transition"
                    className="w-full rounded-lg bg-slate-900/90 border border-slate-700 px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7ee8fa]"
                  />
                </div>
              </div>
              {assetError && (
                <p role="alert" className="mt-2 text-xs text-[#ff7a18]">
                  {assetError}
                </p>
              )}
              <div className="mt-4 flex justify-end">
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-950 transition-transform active:scale-95"
                  style={{
                    background: 'linear-gradient(135deg, #ff7a18, #ffb347)'
                  }}
                >
                  Mount Asset to Board
                </button>
              </div>
            </form>
          </section>

          {/* Right Column: Interactive Decision Engine (5 cols) */}
          <section
            aria-labelledby="decision-engine-heading"
            className="lg:col-span-5 flex flex-col justify-between glass-panel-warm rounded-2xl p-5 sm:p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
                <span className="text-xs font-mono tracking-widest uppercase text-[#a06bff]">
                  {currentNode.chapter}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff7a18]" />
              </div>

              <h2
                id="decision-engine-heading"
                className="mt-4 text-xl sm:text-2xl font-bold text-white"
              >
                Narrative Crossroads
              </h2>

              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                {currentNode.prompt}
              </p>

              {/* Choice Buttons */}
              <div className="mt-6 flex flex-col gap-3">
                {currentNode.choices.map((choice, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleChoice(choice)}
                    className="w-full text-left p-4 rounded-xl bg-slate-900/80 hover:bg-slate-800/95 border border-slate-700/80 hover:border-[#7ee8fa] transition-all duration-200 group"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-slate-100 group-hover:text-[#7ee8fa] transition-colors">
                        {choice.text}
                      </span>
                      <span className="text-xs font-mono text-[#ffb347] shrink-0">
                        →
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Footer Note inside Decision Panel */}
            <div className="mt-8 pt-4 border-t border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
              <span>Fictional Simulation Mode</span>
              <span className="font-mono text-[#7ee8fa]">CSS-ONLY // 60FPS</span>
            </div>
          </section>
        </main>

        {/* Semantic Footer */}
        <footer className="mt-10 pt-6 border-t border-slate-800/70 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            Dark Cyber City Prototype — Built with semantic HTML, accessible reduced-motion support, and pure CSS keyframe animations.
          </p>
          <p className="font-mono text-slate-500">
            ALL CHARACTERS &amp; LOGS ARE FICTIONAL
          </p>
        </footer>
      </div>
    </div>
  );
}
