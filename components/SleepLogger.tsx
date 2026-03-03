
import React, { useState } from 'react';
import { SleepLog } from '../types';

interface SleepLoggerProps {
  sleepLogs: SleepLog[];
  onAddSleep: (log: SleepLog) => void;
}

const SleepLogger: React.FC<SleepLoggerProps> = ({ sleepLogs, onAddSleep }) => {
  const [duration, setDuration] = useState(8);
  const [quality, setQuality] = useState(3);
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddSleep({
      id: Math.random().toString(36).substr(2, 9),
      date,
      duration,
      quality,
      notes
    });
    setNotes('');
  };

  const getQualityLabel = (q: number) => {
    switch (q) {
      case 1: return 'POOR';
      case 2: return 'FAIR';
      case 3: return 'GOOD';
      case 4: return 'GREAT';
      case 5: return 'ELITE';
      default: return '';
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-black tracking-tight">Sleep Recovery</h2>
        <p className="text-muted-foreground mt-1">Optimize your circadian rhythm and rest periods.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <form onSubmit={handleSubmit} className="bg-card p-8 rounded-[2.5rem] border border-border shadow-xl space-y-8">
            <div>
              <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-3">Recording Date</label>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-5 py-3 bg-secondary border border-border rounded-xl text-foreground font-medium outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Duration</label>
                <span className="text-xl font-black text-primary">{duration} <span className="text-[10px] font-bold text-muted-foreground">HRS</span></span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="15" 
                step="0.5"
                value={duration}
                onChange={(e) => setDuration(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">System Quality</label>
                <span className="text-[10px] font-black bg-primary text-primary-foreground px-2 py-0.5 rounded tracking-widest">{getQualityLabel(quality)}</span>
              </div>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(q => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQuality(q)}
                    className={`flex-1 py-3 rounded-xl text-sm font-black transition-all ${
                      quality === q ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-3">Rest Notes</label>
              <textarea 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Observed fatigue or REM notes..."
                className="w-full px-5 py-4 bg-secondary border border-border rounded-xl h-28 resize-none text-sm outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <button className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:opacity-90 transition shadow-xl shadow-primary/10">
              Update Bio-Data
            </button>
          </form>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <h3 className="text-xl font-bold tracking-tight border-b border-border pb-4">Sleep Archives</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {sleepLogs.slice().reverse().map(log => (
              <div key={log.id} className="bg-card p-8 rounded-[2rem] border border-border shadow-sm group hover:border-muted transition-all relative overflow-hidden">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                  <div className={`w-3 h-3 rounded-full ${log.quality >= 4 ? 'bg-green-500' : log.quality >= 3 ? 'bg-chart1' : 'bg-destructive'}`} />
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-foreground">{log.duration}</span>
                  <span className="text-muted-foreground text-[10px] font-black uppercase tracking-widest">Hours</span>
                </div>
                <div className="mt-4 pt-4 border-t border-border/50">
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Quality Score: {log.quality}/5</p>
                  {log.notes && <p className="text-sm text-muted-foreground/80 font-medium leading-relaxed italic line-clamp-2">"{log.notes}"</p>}
                </div>
              </div>
            ))}
            {sleepLogs.length === 0 && (
              <div className="col-span-full py-24 text-center text-muted-foreground bg-secondary/20 rounded-[2.5rem] border-2 border-dashed border-border flex flex-col items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-4 opacity-30"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
                <p className="font-bold uppercase text-[10px] tracking-widest opacity-40">No sleep data recorded in system.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SleepLogger;
