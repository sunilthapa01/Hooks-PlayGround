import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser } from "../../Redux/slice/userSlice";

export default function UseEffectDemo() {
  const dispatch = useDispatch();
  const { data, isLoading } = useSelector((state) => state.users);
  console.log(data);
  useEffect(() => {
    setTimeout(() => {
      dispatch(fetchUser());
    }, 2000);
  }, [dispatch]);

  return (
    <div className="p-8 h-full flex flex-col">
      <div className="mb-8">
        <h2 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-500 drop-shadow-sm">
          useEffect
        </h2>
        <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
          The hook for managing side-effects like data fetching, subscriptions,
          or DOM manipulations. This static UI demonstrates a loading skeleton
          and a simulated API data feed.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1">
        {/* API Fetch Loading State */}
        {isLoading ? (
          <div className="glass-card rounded-2xl p-6 flex flex-col relative overflow-hidden group">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-200 tracking-wide flex items-center gap-2">
                <span className="animate-pulse w-2 h-2 rounded-full bg-amber-400"></span>
                Fetching Data...
              </h3>
              <span className="text-sm px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-400">
                Loading
              </span>
            </div>

            <div className="space-y-4 w-full flex-1">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-full flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-white/5"
                >
                  <div className="w-12 h-12 rounded-full bg-slate-700/50 animate-pulse"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-slate-700/50 rounded w-3/4 animate-pulse"></div>
                    <div className="h-3 bg-slate-700/50 rounded w-1/2 animate-pulse"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
        <div className="glass-card rounded-2xl p-6 flex flex-col relative overflow-hidden group">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-slate-200 tracking-wide flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
              Data Loaded
            </h3>
            <span className="text-sm px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300">
              Success
            </span>
          </div>

          <div className="space-y-4 w-full flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {/* Loaded Items */}
            {data?.map((u) => (
              <div
                key={u.id}
                className="w-full flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-slate-800/50 hover:bg-slate-800 transition-colors"
              >
                <img
                  src="https://i.pravatar.cc/150?img=1"
                  alt="Avatar"
                  className="w-12 h-12 rounded-full border-2 border-slate-600"
                />
                <div>
                  <p className="font-semibold text-slate-200">{u.name}</p>
                  <p className="text-sm text-slate-400">{u.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        )
        
        }

        {/* API Fetch Loaded State */}
      
      </div>
    </div>
  );
}
