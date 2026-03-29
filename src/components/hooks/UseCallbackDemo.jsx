import React, { useState, useCallback } from "react";

// Child Component A (NOT optimized)
const ChildA = ({ onClick }) => {
  console.log("Child A Rendered");

  return (
    <div className="flex-1 p-6 rounded-xl border-2 border-slate-700/50 bg-slate-800/40">
      <h4 className="text-lg text-white mb-2">Child A</h4>
      <p className="text-sm text-slate-400 mb-3">
        Callback NOT memoized (Re-renders every time)
      </p>
      <button
        onClick={onClick}
        className="px-3 py-2 bg-red-500 text-white rounded"
      >
        Action A
      </button>
    </div>
  );
};

// Child Component B (Optimized with React.memo)
const ChildB = React.memo(({ onClick }) => {
  console.log("Child B Rendered");

  return (
    <div className="flex-1 p-6 rounded-xl border-2 border-green-500/50 bg-green-500/10">
      <h4 className="text-lg text-white mb-2">Child B</h4>
      <p className="text-sm text-slate-400 mb-3">
        Callback Memoized (Re-render only when needed)
      </p>
      <button
        onClick={onClick}
        className="px-3 py-2 bg-green-500 text-white rounded"
      >
        Action B
      </button>
    </div>
  );
});

export default function UseCallbackDemo() {
  const [countA, setCountA] = useState(0);
  const [countB, setCountB] = useState(0);

  // ❌ WITHOUT useCallback
  // Har render pe new function banega
  const handleA = () => {
    setCountA(countA + 1);
  };

  // ✅ WITH useCallback
  // Same function reference rahegi jab tak dependency change nahi hoti
  const handleB = useCallback(() => {
    setCountB((prev) => prev + 1);
  }, []);

  return (
    <div className="p-8 text-white">
      <h2 className="text-3xl mb-6">useCallback Demo</h2>

      {/* Parent Counters */}
      <div className="flex gap-6 mb-10">
        <button
          onClick={handleA}
          className="px-4 py-2 bg-blue-500 rounded"
        >
          Counter A: {countA}
        </button>

        <button
          onClick={handleB}
          className="px-4 py-2 bg-purple-500 rounded"
        >
          Counter B: {countB}
        </button>
      </div>

      {/* Children */}
      <div className="flex gap-6">
        {/* ❌ Child A re-render hoga har parent render pe */}
        <ChildA onClick={handleA} />

        {/* ✅ Child B sirf tab re-render hoga jab dependency change hogi */}
        <ChildB onClick={handleB} />
      </div>
    </div>
  );
}