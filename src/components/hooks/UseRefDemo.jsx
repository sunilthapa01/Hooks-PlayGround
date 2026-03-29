  import React, { useEffect, useRef, useState } from 'react';

  export default function UseRefDemo() {

    const refPoint = useRef();
    const countRef = useRef(0);
    const [Render, setrender] = useState(0)

    const HandleClick = () => {
      setrender(prev => prev + 1)
    }

    const HandleChange = () => {
      refPoint.current.focus();
      console.log('Worked')
    }
    
    useEffect(() => {
      countRef.current++;
      setrender(countRef.current)
      console.log(countRef.current)
    },[setrender])

    return (
      <div className="p-8 h-full flex flex-col">
        <div className="mb-8">
          <h2 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-rose-500 drop-shadow-sm">
            useRef
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
            The hook for mutable values that persist across renders without causing re-renders, or for direct DOM element access. This shows a static mock of input focusing and render tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
          
          {/* DOM Ref Demo */}
          <div className="glass-card rounded-2xl p-8 flex flex-col justify-center relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:opacity-100 transition-opacity">
              <span className="text-4xl">🎯</span>
            </div>
            
            <h3 className="text-xl font-semibold text-slate-200 mb-6 text-center tracking-wide">DOM Access (Focus)</h3>
            
            <div className="w-full max-w-sm mx-auto space-y-6">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-rose-500 to-red-500 rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <input 
                  type="text" 
                  ref={refPoint}
                  placeholder="I am being focused..." 
                  className="relative w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 placeholder-slate-500 outline-none focus:ring-2 focus:ring-rose-500 transition-all focus:shadow-[0_0_15px_rgba(244,63,94,0.3)]"
                />
              </div>  
              
              <div className="flex justify-center">
                <button onClick={HandleChange} className="px-6 py-3 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/30 hover:bg-rose-500/30 transition-colors font-medium flex items-center gap-2 cursor-default">
                  Click to Focus Input
                </button>
              </div>
            </div>
          </div>

          {/* Mutable Value Demo */}
          <div className="glass-card rounded-2xl p-8 flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:opacity-100 transition-opacity">
              <span className="text-4xl">⏱️</span>
            </div>
            
            <h3 className="text-xl font-semibold text-slate-200 mb-6 text-center tracking-wide">Mutable Persisted Value</h3>
            
            <div className="text-center space-y-8">
              <div className="inline-block p-6 rounded-2xl bg-slate-800/80 border border-slate-700 shadow-inner">
                <p className="text-sm font-medium text-slate-400 mb-2 uppercase tracking-widest">Render Count</p>
                <div className="text-7xl font-mono font-bold text-rose-400 text-glow">
                  {Render}
                </div>
              </div>
              
              <p className="text-slate-400 text-sm max-w-xs mx-auto">
                This value (stored in a ref) updates on every render cycle without triggering a render itself.
              </p>
              
              <div className="flex justify-center gap-4">
                <button onClick={HandleClick} className="cursor-pointer px-4 py-2 rounded border border-slate-600 text-slate-300 hover:bg-slate-700 transition cursor-default">
                  Force Render
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  }
