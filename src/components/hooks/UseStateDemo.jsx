import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { decreament, DisplayName, increament } from "../../Redux/slice/countSlice";

export default function UseStateDemo() {
  const count = useSelector((state) => state.count.value);
  const name = useSelector((state) => state.count.name);
  let displayValue = count;
  if (count < 0) {
    displayValue = 0;
  } else {
    displayValue;
  }
  const dispatch = useDispatch();
  const HandleIncream = () => {
    dispatch(increament());
  };
  const HandleDecr = () => {
    dispatch(decreament());
  };

  const ResetCount = () => {
    // displayValue * 0;

    console.log(count*0)
  };
  const HandleChange = (e) => {
    dispatch(DisplayName(e.target.value))
    // console.log(name())
  }
  return (
    <div className="p-8 h-full flex flex-col">
      <div className="mb-8">
        <h2 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-emerald-400 drop-shadow-sm">
          useState
        </h2>
        <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
          The fundamental hook for state management. This demo shows how you
          might build an interactive counter and a text input without any actual
          logic—just pure, static UI.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
        {/* Counter Demo */}
        <div className="glass-card rounded-2xl p-8 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:opacity-100 transition-opacity">
            <span className="text-4xl">🔢</span>
          </div>

          <h3 className="text-xl font-semibold text-slate-200 mb-8 w-full text-center tracking-wide">
            Counter Example
          </h3>

          <div className="flex items-center gap-6 mb-8">
            <button
              onClick={HandleDecr}
              className="w-14 h-14 cursor-pointer rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center text-2xl text-slate-300 hover:bg-slate-700 hover:text-white hover:border-teal-400 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_0_15px_rgba(45,212,191,0.4)] cursor-default"
            >
              -
            </button>

            <div className="text-6xl font-bold w-24 text-center text-teal-400 text-glow">
              {displayValue}
            </div>

            <button
              onClick={HandleIncream}
              className="w-14 h-14 cursor-pointer rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center text-2xl text-slate-300 hover:bg-slate-700 hover:text-white hover:border-teal-400 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_0_15px_rgba(45,212,191,0.4)] cursor-default"
            >
              +
            </button>
          </div>

          <button
            onClick={ResetCount}
            className="cursor-pointer px-6 py-2 rounded-lg text-sm font-medium border border-slate-600 text-slate-400 hover:bg-slate-800 transition-colors cursor-default"
          >
            Reset Counter
          </button>
        </div>

        {/* Input Demo */}
        <div className="glass-card rounded-2xl p-8 flex flex-col items-start justify-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:opacity-100 transition-opacity">
            <span className="text-4xl">✍️</span>
          </div>

          <h3 className="text-xl font-semibold text-slate-200 mb-6 w-full text-center tracking-wide">
            Form Input Example
          </h3>

          <div className="w-full max-w-xs mx-auto space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Username
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name..."
                className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-all"
                onChange={HandleChange}
              />
            </div>

            <div className="p-4 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-200 text-sm">
              <span className="font-semibold">Current State:</span> {name}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
