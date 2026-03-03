
import React from 'react';

const ArchitectureView: React.FC = () => {
  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <div className="max-w-3xl">
        <h2 className="text-4xl font-black tracking-tighter text-white uppercase">V2 Production Architecture</h2>
        <p className="text-muted-foreground mt-2 font-medium">Design specifications for scaling to 1M+ active biometrics.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Diagram Area */}
        <div className="glass p-10 rounded-[3rem] space-y-8">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground mb-8">System Flow Diagram</h3>
          
          <div className="relative h-[400px] border border-white/5 rounded-2xl flex flex-col items-center justify-between p-8 overflow-hidden bg-black/20">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
             
             {/* Client Layer */}
             <div className="relative z-10 w-full flex justify-center">
                <div className="px-6 py-3 bg-white text-black rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl">
                   Global Edge (PWA / Mobile)
                </div>
             </div>

             <div className="h-10 w-[2px] bg-gradient-to-b from-white to-chart2"></div>

             {/* Middleware / Backend */}
             <div className="relative z-10 w-full flex justify-between gap-4">
                <div className="flex-1 px-4 py-8 glass border-chart2/20 rounded-2xl text-center space-y-2">
                   <p className="text-[10px] font-black text-chart2 uppercase tracking-widest">Auth Service</p>
                   <p className="text-[8px] text-muted-foreground font-bold">OAuth 2.1 / JWT</p>
                </div>
                <div className="flex-1 px-4 py-8 glass border-white/20 rounded-2xl text-center space-y-2 shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                   <p className="text-[10px] font-black text-white uppercase tracking-widest">Core API (Node)</p>
                   <p className="text-[8px] text-muted-foreground font-bold">Redis Caching</p>
                </div>
                <div className="flex-1 px-4 py-8 glass border-green-400/20 rounded-2xl text-center space-y-2">
                   <p className="text-[10px] font-black text-green-400 uppercase tracking-widest">AI Proxy</p>
                   <p className="text-[8px] text-muted-foreground font-bold">Gemini 3 Pro</p>
                </div>
             </div>

             <div className="h-10 w-[2px] bg-gradient-to-b from-chart2 to-white"></div>

             {/* Persistence Layer */}
             <div className="relative z-10 w-full flex justify-around">
                <div className="px-8 py-4 glass border-white/10 rounded-2xl text-center">
                   <p className="text-[10px] font-black text-white uppercase tracking-widest">PostgreSQL Cluster</p>
                   <p className="text-[8px] text-muted-foreground font-bold italic">User Biometrics</p>
                </div>
                <div className="px-8 py-4 glass border-white/10 rounded-2xl text-center">
                   <p className="text-[10px] font-black text-white uppercase tracking-widest">Vector DB</p>
                   <p className="text-[8px] text-muted-foreground font-bold italic">RAG / Context</p>
                </div>
             </div>
          </div>
        </div>

        {/* Scalability Explainer */}
        <div className="space-y-6">
          <div className="glass p-8 rounded-3xl border-white/5">
            <h4 className="text-sm font-black text-white uppercase tracking-widest mb-4">1. Data Reliability</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              To scale globally, we transition from <span className="text-white font-bold">localStorage</span> to a globally distributed 
              <span className="text-white font-bold"> PostgreSQL </span> database. This allows users to access their biometric data 
              on any device while ensuring 99.9% uptime and encrypted backups.
            </p>
          </div>

          <div className="glass p-8 rounded-3xl border-white/5">
            <h4 className="text-sm font-black text-white uppercase tracking-widest mb-4">2. AI Context Window</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              By implementing a <span className="text-green-400 font-bold">Vector Database (Pinecone)</span>, the AI coach gains 
              long-term memory. It no longer just sees "today's workout"; it analyzes 12 months of progressive overload to 
              predict plateaus before they happen.
            </p>
          </div>

          <div className="glass p-8 rounded-3xl border-white/5">
            <h4 className="text-sm font-black text-white uppercase tracking-widest mb-4">3. Security & PII</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Gemini API keys are moved to a <span className="text-chart1 font-bold">Secure Backend Proxy</span>. This prevents 
              client-side exposure and allows us to implement rate-limiting, protecting our compute budget and user privacy.
            </p>
          </div>
          
          <div className="glass p-8 rounded-3xl bg-chart2/5 border-chart2/20">
             <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 bg-chart2 rounded-full animate-ping"></div>
                <h4 className="text-xs font-black text-chart2 uppercase tracking-[0.3em]">Scalability Metric</h4>
             </div>
             <p className="text-3xl font-black text-white tabular-nums">1.2ms <span className="text-xs font-normal text-muted-foreground">Global API Latency</span></p>
             <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mt-2">Targeted via Edge Compute Infrastructure</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureView;
