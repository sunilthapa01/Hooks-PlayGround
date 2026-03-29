import React from 'react';

const hooks = [
  { id: 'useState', name: 'useState', icon: '🔢' },
  { id: 'useEffect', name: 'useEffect', icon: '⚡' },
  { id: 'useRef', name: 'useRef', icon: '🎯' },
  { id: 'useReducer', name: 'useReducer', icon: '⚙️' },
  { id: 'useContext', name: 'useContext', icon: '🌐' },
  { id: 'useMemo', name: 'useMemo', icon: '🧠' },
  { id: 'useCallback', name: 'useCallback', icon: '🔄' },
  { id: 'customHooks', name: 'Custom Hooks', icon: '🛠️' },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-72 h-full glass-panel flex flex-col rounded-2xl mx-4 my-4 overflow-hidden border border-white/10 shadow-2xl relative z-10">
      {/* Header */}
      <div className="p-6 border-b border-white/10 bg-gradient-to-r from-indigo-500/20 to-purple-500/20">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-300 drop-shadow-sm">
          Hooks Playground
        </h1>
        <p className="text-slate-400 text-sm mt-1">Interactive React Demo</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-2">
        {hooks.map((hook) => (
          <button
            key={hook.id}
            onClick={() => setActiveTab(hook.id)}
            className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-300 flex items-center gap-3 font-medium ${
              activeTab === hook.id
                ? 'bg-gradient-to-r from-indigo-500/40 to-purple-500/40 border border-indigo-400/30 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                : 'text-slate-300 hover:bg-white/5 hover:text-white border border-transparent'
            }`}
          >
            <span className="text-xl">{hook.icon}</span>
            <span>{hook.name}</span>
            
            {activeTab === hook.id && (
              <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_5px_rgba(129,140,248,0.8)]" />
            )}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-white/10 text-center">
        <div className="text-xs text-slate-500 font-medium">React Hooks Visualization</div>
      </div>
    </aside>
  );
}
