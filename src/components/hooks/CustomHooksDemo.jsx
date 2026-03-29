import React from 'react';

export default function CustomHooksDemo() {
  return (
    <div className="p-8 h-full flex flex-col">
      <div className="mb-8">
        <h2 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 drop-shadow-sm">
          Custom Hooks
        </h2>
        <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
          Extracting component logic into reusable functions. This demo illustrates a `useFetch` custom hook fetching user data and a `useLocalStorage` hook persisting a theme preference.
        </p>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* useFetch Demo */}
        <div className="glass-card rounded-2xl p-6 relative flex flex-col">
          <div className="absolute top-4 right-4 text-3xl opacity-50">🌐</div>
          
          <h3 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2">
            <span className="text-cyan-400 font-mono text-sm bg-cyan-400/10 px-2 py-1 rounded">useFetch</span>
            Network Request
          </h3>
          
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 mb-4 flex-1">
            {/* Code Snippet Fake */}
            <pre className="text-xs font-mono text-slate-300 overflow-x-auto custom-scrollbar pb-2">
              <span className="text-pink-400">const</span> {'{'} data, loading, error {'}'} = <span className="text-cyan-400">useFetch</span>(
              <br/>  <span className="text-green-400">'https://api.example.com/users/1'</span>
              <br/>);
            </pre>
            
            <div className="mt-4 border-t border-slate-700 pt-4">
              <div className="flex justify-between items-center mb-3 text-sm">
                <span className="text-slate-400">Status</span>
                <span className="text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-500/20">Success</span>
              </div>
              
              <div className="bg-slate-800 rounded p-3 text-sm text-slate-300 border border-slate-700 shadow-inner">
                <span className="block text-slate-500 mb-1 font-mono text-xs">// data output</span>
                {'{'}
                <br />
                &nbsp;&nbsp;"id": 1,
                <br />
                &nbsp;&nbsp;"name": "Leanne Graham",
                <br />
                &nbsp;&nbsp;"username": "Bret"
                <br />
                {'}'}
              </div>
            </div>
          </div>
          
          <button className="w-full py-2 bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 border border-cyan-500/30 rounded-lg transition text-sm font-medium">Re-fetch Data</button>
        </div>

        {/* useLocalStorage Demo */}
        <div className="glass-card rounded-2xl p-6 relative flex flex-col">
          <div className="absolute top-4 right-4 text-3xl opacity-50">💾</div>
          
          <h3 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2">
            <span className="text-blue-400 font-mono text-sm bg-blue-400/10 px-2 py-1 rounded">useLocalStorage</span>
            Persistence
          </h3>
          
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 mb-4 flex-1">
            {/* Code Snippet Fake */}
            <pre className="text-xs font-mono text-slate-300 overflow-x-auto custom-scrollbar pb-2">
              <span className="text-pink-400">const</span> [theme, setTheme] = <span className="text-blue-400">useLocalStorage</span>(
              <br/>  <span className="text-green-400">'app-theme'</span>, <span className="text-yellow-300">'dark'</span>
              <br/>);
            </pre>
            
            <div className="mt-4 border-t border-slate-700 pt-4 flex flex-col items-center justify-center space-y-6">
              
              <div className="flex items-center gap-4 bg-slate-800 p-2 rounded-lg border border-slate-600 shadow-inner">
                <button className="px-4 py-2 rounded bg-slate-700 text-slate-300 text-sm hover:bg-slate-600 transition">Light</button>
                <div className="h-4 w-px bg-slate-600"></div>
                <button className="px-4 py-2 rounded bg-blue-500 text-white shadow shadow-blue-500/40 text-sm font-medium">Dark</button>
              </div>
              
              <div className="w-full bg-slate-800 rounded p-3 text-sm text-slate-300 border border-slate-700 flex justify-between items-center">
                <span className="text-slate-500 font-mono text-xs">localStorage.getItem('app-theme')</span>
                <span className="text-blue-300 font-mono">"dark"</span>
              </div>
              
            </div>
          </div>
          
          <button className="w-full py-2 bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 border border-blue-500/30 rounded-lg transition text-sm font-medium">Clear Storage</button>
        </div>
        
      </div>
    </div>
  );
}
