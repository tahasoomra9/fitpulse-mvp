
import React, { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  streak: number;
}

const Icons = {
  Dashboard: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
  ),
  Workouts: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6.5 6.5 11 11"/><path d="m11.8 14.5 1.4-1.4"/><path d="M7 21a2 2 0 0 1-2-2v-4l-3-3 3-3V5a2 2 0 0 1 2-2h4l3-3 3 3h4a2 2 0 0 1 2 2v4l3 3-3 3v4a2 2 0 0 1-2 2h-4l-3 3-3-3H7Z"/></svg>
  ),
  Sleep: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
  ),
  Calories: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 21 8 22c-4 0-6.3-3-7-7 2.7 0 4-2 4-4 0-2.5-2-3-2-5 4-2 6 1 6 3"/><path d="M22 20c-2 2-2 2-4 4s-4-2-6-4l2-2c2 1 2 1 4 3 2-2 2-2 4-4Z"/></svg>
  ),
  MealPlanner: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>
  ),
  Reflex: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>
  ),
  Pulse: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
  )
};

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, streak }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <Icons.Dashboard /> },
    { id: 'workouts', label: 'Workouts', icon: <Icons.Workouts /> },
    { id: 'sleep', label: 'Sleep', icon: <Icons.Sleep /> },
    { id: 'calories', label: 'Calories', icon: <Icons.Calories /> },
    { id: 'meal-planner', label: 'AI Meals', icon: <Icons.MealPlanner /> },
    { id: 'reflex', label: 'Reflex Lab', icon: <Icons.Reflex /> },
  ];

  return (
    <div className="flex h-screen overflow-hidden text-foreground">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-72 glass-dark z-20">
        <div className="p-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-black font-black text-xl shadow-[0_0_20px_rgba(255,255,255,0.2)]">FP</div>
            <h1 className="text-xl font-black tracking-tight text-white">FitPulse</h1>
          </div>
        </div>
        
        <div className="px-6 mb-6">
           <div className="glass bg-white/5 border-white/5 rounded-2xl p-5 flex items-center gap-4 group">
              <div className="w-12 h-12 bg-chart2/20 border border-chart2/30 rounded-xl flex items-center justify-center text-chart2 shadow-lg shadow-chart2/20">
                <Icons.Pulse />
              </div>
              <div>
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest leading-none mb-1">Pulse Streak</p>
                <p className="text-2xl font-black leading-none text-white">{streak} <span className="text-[10px] font-bold text-muted-foreground">DAYS</span></p>
              </div>
           </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeTab === item.id 
                ? 'bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.05)] translate-x-1' 
                : 'text-muted-foreground hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className={activeTab === item.id ? 'text-white' : 'text-muted-foreground/60'}>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-8 border-t border-white/5">
          <p className="text-[10px] uppercase tracking-[0.2em] font-black text-muted-foreground opacity-30">FITPULSE MVP SYSTEM</p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <main className="flex-1 overflow-y-auto p-4 md:p-12 scroll-smooth z-10">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
