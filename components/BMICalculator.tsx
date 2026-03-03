
import React, { useState, useMemo } from 'react';

const BMICalculator: React.FC = () => {
  const [weight, setWeight] = useState<number>(82);
  const [height, setHeight] = useState<number>(182);

  const bmiData = useMemo(() => {
    const heightInMeters = height / 100;
    const bmi = heightInMeters > 0 ? weight / (heightInMeters * heightInMeters) : 0;
    
    let category = '';
    let colorClass = '';
    let description = '';

    if (bmi < 18.5) {
      category = 'UNDERWEIGHT';
      colorClass = 'text-chart2';
      description = 'System mass is below optimal threshold. Increase caloric density and monitor nutrient absorption.';
    } else if (bmi >= 18.5 && bmi < 24.9) {
      category = 'HEALTHY';
      colorClass = 'text-green-500';
      description = 'Mass distribution is within optimal biological range. Maintain current homeostasis and activity levels.';
    } else if (bmi >= 25 && bmi < 29.9) {
      category = 'OVERWEIGHT';
      colorClass = 'text-chart1';
      description = 'Mass exceeds recommended parameters. Adjust energy output and optimize macro distribution.';
    } else {
      category = 'OBESE';
      colorClass = 'text-destructive';
      description = 'Critical mass deviation detected. Strategic metabolic intervention required to reduce long-term risk.';
    }

    return { bmi: bmi.toFixed(1), category, colorClass, description };
  }, [weight, height]);

  return (
    <div className="max-w-xl mx-auto space-y-12 py-6 animate-in fade-in duration-700">
      <div className="text-center">
        <h2 className="text-4xl font-black tracking-tighter uppercase mb-2">Mass Index</h2>
        <p className="text-muted-foreground text-sm font-medium">Quantifying biological mass relative to stature.</p>
      </div>

      <div className="bg-card p-10 rounded-[3rem] border border-border shadow-2xl space-y-10 relative overflow-hidden">
        <div className="space-y-8 relative z-10">
          <div>
            <div className="flex justify-between items-center mb-4">
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Height</label>
              <span className="text-lg font-black">{height} <span className="text-[10px] text-muted-foreground">cm</span></span>
            </div>
            <input 
              type="range" 
              min="120" 
              max="240" 
              value={height}
              onChange={(e) => setHeight(parseInt(e.target.value))}
              className="w-full h-1.5 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-4">
              <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Weight</label>
              <span className="text-lg font-black">{weight} <span className="text-[10px] text-muted-foreground">kg</span></span>
            </div>
            <input 
              type="range" 
              min="40" 
              max="180" 
              value={weight}
              onChange={(e) => setWeight(parseInt(e.target.value))}
              className="w-full h-1.5 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
        </div>

        <div className="pt-10 border-t border-border text-center flex flex-col items-center">
          <div className="relative mb-6">
            <div className="w-48 h-48 rounded-full border-[10px] border-secondary flex flex-col items-center justify-center transition-all">
              <h3 className="text-5xl font-black text-foreground tabular-nums">{bmiData.bmi}</h3>
              <p className="text-[10px] text-muted-foreground font-black tracking-[0.3em] uppercase mt-1">Calculated</p>
            </div>
          </div>
          
          <h4 className={`text-2xl font-black tracking-tight mb-4 ${bmiData.colorClass}`}>{bmiData.category}</h4>
          
          <div className="p-8 bg-background/50 rounded-3xl border border-border backdrop-blur-sm">
            <p className="text-sm text-muted-foreground leading-relaxed font-medium">"{bmiData.description}"</p>
          </div>
        </div>
      </div>
      
      <div className="p-5 bg-secondary/30 rounded-2xl border border-border text-center">
        <p className="text-[10px] font-bold text-muted-foreground leading-normal uppercase tracking-widest opacity-60">
          BMI is a diagnostic proxy and may not reflect specific athletic body compositions.
        </p>
      </div>
    </div>
  );
};

export default BMICalculator;
