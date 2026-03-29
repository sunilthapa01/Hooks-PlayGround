import React from 'react';
import Sidebar from './Sidebar';

export default function Layout({ children, activeTab, setActiveTab }) {
  return (
    <div className="min-h-screen w-full flex bg-slate-900 text-slate-100 overflow-hidden font-sans">
      {/* Minimal background gradients are applied globally in index.css */}
      
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden py-4 pr-4">
        <div className="flex-1 glass-panel rounded-2xl relative overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
