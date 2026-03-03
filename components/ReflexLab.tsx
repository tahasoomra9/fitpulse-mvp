
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ReactionLog } from '../types';

interface ReflexLabProps {
  logs: ReactionLog[];
  onSaveLog: (log: ReactionLog) => void;
}

type GameState = 'IDLE' | 'WAITING' | 'ACTIVE' | 'RESULT' | 'FOUL';

const ReflexLab: React.FC<ReflexLabProps> = ({ logs, onSaveLog }) => {
  const [gameState, setGameState] = useState<GameState>('IDLE');
  const [currentResult, setCurrentResult] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const handleStart = () => {
    setGameState('WAITING');
    setCurrentResult(null);
    const delay = Math.floor(Math.random() * 3000) + 2000; // 2-5 seconds
    timerRef.current = window.setTimeout(() => {
      setGameState('ACTIVE');
      startTimeRef.current = performance.now();
    }, delay);
  };

  const handleClick = () => {
    if (gameState === 'WAITING') {
      if (timerRef.current) clearTimeout(timerRef.current);
      setGameState('FOUL');
    } else if (gameState === 'ACTIVE') {
      const endTime = performance.now();
      const duration = Math.round(endTime - startTimeRef.current);
      setCurrentResult(duration);
      setGameState('RESULT');
      onSaveLog({
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        timeMs: duration,
      });
    }
  };

  const chartData = useMemo(() => {
    return logs.slice(-20).map((log, index) => ({
      attempt: index + 1,
      latency: log.timeMs,
    }));
  }, [logs]);

  return (
    <div className="space-y-12 animate-in fade-in duration-700 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black tracking-tighter text-white uppercase">Reflex Lab</h2>
          <p className="text-muted-foreground mt-2 font-medium">Test neuro-muscular latency and cognitive speed.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Game Area */}
        <div className="lg:col-span-7">
          <div 
            onClick={gameState === 'WAITING' || gameState === 'ACTIVE' ? handleClick : undefined}
            className={`h-[400px] rounded-[3rem] glass flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 relative overflow-hidden group ${
              gameState === 'WAITING' ? 'bg-orange-500/20 border-orange-500/30' : 
              gameState === 'ACTIVE' ? 'bg-green-500/40 border-green-500/50 scale-[1.02]' : 
              gameState === 'FOUL' ? 'bg-destructive/20 border-destructive/30' : 
              'bg-white/5 hover:bg-white/[0.08]'
            }`}
          >
            {gameState === 'IDLE' && (
              <div className="space-y-6">
                <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3l14 9-14 9V3z"/></svg>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white uppercase">Ready to engage?</h3>
                  <p className="text-sm text-muted-foreground font-medium mt-2">Click below to start the latency test.</p>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleStart(); }}
                  className="px-10 py-4 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest hover:opacity-90 transition shadow-xl"
                >
                  Start Protocol
                </button>
              </div>
            )}

            {gameState === 'WAITING' && (
              <div className="space-y-2 animate-pulse">
                <h3 className="text-4xl font-black text-white uppercase tracking-tighter">Wait for Green...</h3>
                <p className="text-[10px] font-black uppercase tracking-widest text-orange-400">Biological Synchronization in progress</p>
              </div>
            )}

            {gameState === 'ACTIVE' && (
              <div className="space-y-2">
                <h3 className="text-6xl font-black text-white uppercase tracking-tighter animate-bounce">CLICK NOW!</h3>
              </div>
            )}

            {gameState === 'RESULT' && (
              <div className="space-y-6">
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Measured Latency</h3>
                <h4 className="text-8xl font-black text-white tabular-nums">{currentResult} <span className="text-2xl font-bold text-muted-foreground">ms</span></h4>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleStart(); }}
                  className="px-8 py-3 glass bg-white/10 hover:bg-white/20 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                >
                  Rerun Test
                </button>
              </div>
            )}

            {gameState === 'FOUL' && (
              <div className="space-y-6">
                <h3 className="text-4xl font-black text-destructive uppercase tracking-tighter">Too Fast!</h3>
                <p className="text-sm text-muted-foreground font-medium">Early click detected. Resetting bio-rhythm.</p>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleStart(); }}
                  className="px-8 py-3 bg-white text-black rounded-xl text-[10px] font-black uppercase tracking-widest"
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Stats Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass p-8 rounded-[2.5rem] h-full flex flex-col justify-between">
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground mb-4">Neural Profile</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="text-sm font-bold text-muted-foreground">Best Time</span>
                  <span className="text-xl font-black text-white tabular-nums">{logs.length > 0 ? Math.min(...logs.map(l => l.timeMs)) : '--'} <small className="text-[10px] text-muted-foreground">ms</small></span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="text-sm font-bold text-muted-foreground">Average</span>
                  <span className="text-xl font-black text-white tabular-nums">{logs.length > 0 ? Math.round(logs.reduce((s, l) => s + l.timeMs, 0) / logs.length) : '--'} <small className="text-[10px] text-muted-foreground">ms</small></span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-sm font-bold text-muted-foreground">Last Session</span>
                  <span className="text-xl font-black text-chart2 tabular-nums">{logs.length > 0 ? logs[logs.length - 1].timeMs : '--'} <small className="text-[10px] text-muted-foreground">ms</small></span>
                </div>
              </div>
            </div>

            <div className="mt-8">
               <p className="text-[10px] text-muted-foreground font-medium italic opacity-50">
                 Fast reactions indicate optimal nervous system recovery. Slower times may signal CNS fatigue.
               </p>
            </div>
          </div>
        </div>
      </div>

      {/* Historical Graph */}
      <div className="glass p-10 rounded-[3rem] h-[400px]">
        <div className="flex justify-between items-center mb-10">
          <h4 className="text-sm font-black uppercase tracking-[0.3em] text-muted-foreground">Cognitive Performance Trend</h4>
          <span className="text-[10px] font-black uppercase text-muted-foreground opacity-30">Attempt History (Last 20)</span>
        </div>
        <ResponsiveContainer width="100%" height="80%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
            <XAxis dataKey="attempt" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--muted-foreground)', fontWeight: 'bold' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }} domain={['dataMin - 50', 'dataMax + 50']} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', fontSize: '12px' }}
              itemStyle={{ color: '#fff', fontWeight: 'bold' }}
            />
            <Line type="monotone" dataKey="latency" stroke="#fff" strokeWidth={3} dot={{ fill: '#fff', strokeWidth: 0, r: 4 }} activeDot={{ r: 6, fill: '#60a5fa' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ReflexLab;
