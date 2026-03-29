import React, { useReducer } from 'react';

export default function UseReducerDemo() {

  const initialstate = 0;
  const reducer = (state, action) => {
    
    switch (action) {
      case 'increament':
        return state + 1
      case 'decreament':
        return state - 1
      default:
        return state
    }
  }
  const [count, dispatch] = useReducer(reducer, initialstate)

  return (
    
    <div className="p-8 h-full flex flex-col">
      <div className="mb-8">
        <h2 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400 drop-shadow-sm">
          useReducer
        </h2>
        <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
          The hook for managing complex state logic that involves multiple sub-values or when the next state depends on the previous one. This demo simulates a complex shopping cart or todo list.
        </p>
      </div>

      <div className="glass-card rounded-2xl p-8 flex flex-col flex-1 relative overflow-hidden group max-w-4xl mx-auto w-full">
        <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:opacity-100 transition-opacity">
          <span className="text-4xl">🛒</span>
        </div>
        
        <h3 className="text-2xl font-semibold text-slate-200 mb-8 border-b border-white/10 pb-4">Shopping Cart Simulator</h3>
        
        <div className="flex-1 flex flex-col md:flex-row gap-8">
          
          {/* Cart Items */}
          <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
            
            <div className="flex items-center justify-between p-4 bg-slate-800/80 rounded-xl border border-slate-700 shadow-sm">
              <div>
                <h4 className="font-semibold text-slate-200">Mechanical Keyboard</h4>
                <p className="text-sm text-slate-400">$129.99</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 hover:bg-slate-600 transition" onClick={() => count > 0 ? dispatch('decreament') : 0}>-</button>
                <span className="font-medium text-slate-200 w-4 text-center">{count}</span>
                <button className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 hover:bg-slate-600 transition" onClick={ () => dispatch('increament')}>+</button>
                <button className="ml-2 w-8 h-8 rounded text-rose-400 hover:bg-rose-500/10 transition flex items-center justify-center" aria-label="Remove">
                  🗑️
                </button> 
              </div>
            </div>

            
          </div>

          {/* Cart Summary */}
          <div className="w-full md:w-72 bg-slate-900/50 rounded-xl border border-slate-700 p-6 flex flex-col h-fit">
            <h4 className="text-lg font-bold text-slate-200 mb-6">Order Summary</h4>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal (3 items)</span>
                <span>$229.97</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Shipping</span>
                <span>$10.00</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Tax</span>
                <span>$16.80</span>
              </div>
              <div className="border-t border-slate-700 pt-4 flex justify-between font-bold text-lg text-fuchsia-300">
                <span>Total</span>
                <span>$256.77</span>
              </div>
            </div>
            
            <button className="w-full py-3 rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-semibold hover:shadow-[0_0_20px_rgba(217,70,239,0.4)] transition-all">
              Checkout
            </button>
            <button className="w-full py-3 mt-3 rounded-lg border border-slate-600 text-slate-400 hover:bg-slate-800 transition-colors font-medium">
              Clear Cart
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
}
