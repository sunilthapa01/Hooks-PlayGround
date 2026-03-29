import React, { useContext } from "react";
import { ThemeContext } from "../../context/theme";

export default function UseContextDemo() {
  const { darkTheme, setdarkTheme, lightTheme, setlightTheme ,AuthDetail} =
    useContext(ThemeContext);

  const DarkThemeClick = () => {
    setdarkTheme(darkTheme === "dark" ? "light" : "dark");
  };
  const LigthThemeClick = () => {
    setlightTheme(lightTheme === "light" ? "dark" : "light");
  };
  // console.log("Check Clicked:-",);
  console.log(AuthDetail.navbar)
  return (
    <div className="p-8 h-full flex flex-col">
      <div className="mb-8">
        <h2 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 drop-shadow-sm">
          useContext
        </h2>
        <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
          The hook for subscribing to React context without introducing nesting.
          This visually demonstrates theme toggling and user profile data shared
          deeply across components.
        </p>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-8">
        {/* Theme Context Demo */}
        <div className="flex-1 glass-card rounded-2xl p-8 relative overflow-hidden group flex flex-col justify-between">
          <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:opacity-100 transition-opacity">
            <span className="text-4xl">🌗</span>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-slate-200 mb-4 tracking-wide border-b border-white/10 pb-2">
              Theme Context
            </h3>
            <p className="text-slate-400 text-sm mb-8">
              Provides current theme (dark/light) to deeply nested components.
            </p>
          </div>

          <div className="w-full max-w-sm mx-auto flex flex-col items-center">
            {/* Dark Theme Mock */}
            <div
              className={`w-full h-40 ${darkTheme === "light" ? "bg-zinc-100" : "bg-slate-800"} rounded-t-xl border border-slate-600 p-6 shadow-lg relative flex flex-col justify-center items-center`}
            >
              <span className="absolute top-3 left-3 text-xs font-mono text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded">
                Deeply Nested Card (Dark)
              </span>
              <div className="text-slate-200 font-medium">
                Current Theme:
                <span className="text-cyan-400 font-bold">{darkTheme}</span>
              </div>
              <button
                className="mt-4 px-4 py-2 rounded-lg bg-slate-700 border border-slate-500 text-sm hover:bg-slate-600 transition cursor-pointer"
                onClick={DarkThemeClick}
              >
                Swap Theme
              </button>
            </div>

            {/* Light Theme Mock (visual reference) */}
            <div
              className={`w-full h-40 ${lightTheme === "dark" ? "bg-slate-800" : "bg-zinc-100"} rounded-b-xl border border-zinc-300 p-6 shadow-lg relative flex flex-col justify-center items-center opacity-50 block filter grayscale transition hover:grayscale-0 hover:opacity-100`}
            >
              <span className="absolute top-3 left-3 text-xs font-mono text-blue-600 bg-blue-100 px-2 py-1 rounded border border-blue-200">
                Deeply Nested Card (Light)
              </span>
              <div className="text-slate-800 font-medium">
                Current Theme:
                <span className="text-blue-500 font-bold">{lightTheme}</span>
              </div>
              <button
                onClick={LigthThemeClick}
                className="mt-4 px-4 py-2 rounded-lg bg-white border border-slate-300 text-slate-700 text-sm hover:bg-slate-100 shadow-sm transition cursor-pointer"
              >
                Swap Theme
              </button>
            </div>
          </div>
        </div>

        {/* User Context Demo */}
        <div className="flex-1 glass-card rounded-2xl p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-30 group-hover:opacity-100 transition-opacity">
            <span className="text-4xl">👤</span>
          </div>

          <h3 className="text-xl font-semibold text-slate-200 mb-4 tracking-wide border-b border-white/10 pb-2">
            Auth Context
          </h3>
          <p className="text-slate-400 text-sm mb-8">
            Provides authenticated user data without heavy prop-drilling.
          </p>

          <div className="space-y-6">
            <div className="p-4 rounded-xl border-l-4 border-cyan-400 bg-cyan-400/10 backdrop-blur">
              <p className="text-sm font-medium text-cyan-200 mb-1">
                Navbar Component
              </p>
              <div className="flex items-center gap-3 mt-3">
                <img
                  src={AuthDetail.navbar.avatar}
                  alt="User"
                  className="w-10 h-10 rounded-full border border-cyan-500"
                />
                <span className="text-slate-200 font-medium">
                  {AuthDetail.navbar.welcomeMessage}
                </span>
                <button className="ml-auto text-xs text-rose-400 hover:text-rose-300">
                  {AuthDetail.navbar.actions[0].label}
                </button>
              </div>
            </div>

            <div className="ml-8 p-4 rounded-xl border-l-4 border-blue-400 bg-blue-400/10 backdrop-blur">
              <p className="text-sm font-medium text-blue-200 mb-1">
                Profile Component
              </p>
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2 text-slate-300 text-sm">
                  <span className="font-semibold w-16">Email:</span>
                  {/* <span>{AuthDetail.profile}</span> */}
                </div>
                <div className="flex items-center gap-2 text-slate-300 text-sm">
                  <span className="font-semibold w-16">Role:</span>
                  <span className="px-2 py-0.5 rounded text-xs bg-slate-700 border border-slate-600">
                    { }
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
