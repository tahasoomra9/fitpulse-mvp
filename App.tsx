
import React, { useState, useEffect, useMemo } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import WorkoutLogger from './components/WorkoutLogger';
import SleepLogger from './components/SleepLogger';
import CalorieTracker from './components/CalorieTracker';
import MealPlanner from './components/MealPlanner';
import BMICalculator from './components/BMICalculator';
import ReflexLab from './components/ReflexLab';
import { WorkoutSession, SleepLog, CalorieLog, UserProfile, WaterLog, ReactionLog, WorkoutTemplate } from './types';

const MOCK_DATA = {
  workouts: (): WorkoutSession[] => {
    const today = new Date();
    return Array.from({ length: 12 }).map((_, i) => {
      const d = new Date();
      d.setDate(today.getDate() - (i * 2 + 1));
      return {
        id: `w${i}`,
        date: d.toISOString().split('T')[0],
        exercises: [
          { id: `e${i}-1`, name: i % 2 === 0 ? 'Deadlifts' : 'Bench Press', sets: 4, reps: 8, weight: 80 + (i * 2), duration: 15 },
          { id: `e${i}-2`, name: i % 2 === 0 ? 'Pull Ups' : 'Dumbbell Rows', sets: 3, reps: 12, weight: i % 2 === 0 ? 0 : 25, duration: 10 }
        ]
      };
    });
  },
  sleep: (): SleepLog[] => {
    return Array.from({ length: 14 }).map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const hours = 7 + Math.random() * 2;
      const quality = Math.floor(Math.random() * 3) + 3;
      return {
        id: `s${i}`,
        date: d.toISOString().split('T')[0],
        duration: parseFloat(hours.toFixed(1)),
        quality,
        notes: quality > 4 ? "Deep recovery phase." : "Standard rest cycle."
      };
    });
  },
  calories: (): CalorieLog[] => {
    const today = new Date().toISOString().split('T')[0];
    return [
      { id: 'c1', date: today, calories: 550, label: 'Post-Workout Oats' },
      { id: 'c2', date: today, calories: 850, label: 'Salmon & Sweet Potato' },
      { id: 'c3', date: today, calories: 300, label: 'Pre-Workout Stack' }
    ];
  },
  water: (): WaterLog[] => {
    const today = new Date().toISOString().split('T')[0];
    return [{ id: 'wa1', date: today, amount: 2000 }];
  },
  reflex: (): ReactionLog[] => {
    return Array.from({ length: 10 }).map((_, i) => ({
      id: `r${i}`,
      timestamp: Date.now() - (i * 3600000),
      timeMs: 250 + Math.floor(Math.random() * 100),
    }));
  },
  templates: (): WorkoutTemplate[] => {
    return [
      {
        id: 't1',
        name: 'Standard Push',
        exercises: [
          { name: 'Bench Press', sets: 4, reps: 8 },
          { name: 'Overhead Press', sets: 3, reps: 10 },
          { name: 'Lateral Raises', sets: 3, reps: 15 },
          { name: 'Tricep Drips', sets: 4, reps: 12 },
          {name: 'Push Ups', sets: 3, reps: 20 }
        ]
      }
    ];
  }
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const [workouts, setWorkouts] = useState<WorkoutSession[]>(() => {
    const saved = localStorage.getItem('fp_workouts');
    return saved ? JSON.parse(saved) : MOCK_DATA.workouts();
  });
  
  const [sleepLogs, setSleepLogs] = useState<SleepLog[]>(() => {
    const saved = localStorage.getItem('fp_sleep');
    return saved ? JSON.parse(saved) : MOCK_DATA.sleep();
  });
  
  const [calorieLogs, setCalorieLogs] = useState<CalorieLog[]>(() => {
    const saved = localStorage.getItem('fp_calories');
    return saved ? JSON.parse(saved) : MOCK_DATA.calories();
  });

  const [waterLogs, setWaterLogs] = useState<WaterLog[]>(() => {
    const saved = localStorage.getItem('fp_water');
    return saved ? JSON.parse(saved) : MOCK_DATA.water();
  });

  const [reactionLogs, setReactionLogs] = useState<ReactionLog[]>(() => {
    const saved = localStorage.getItem('fp_reflex');
    return saved ? JSON.parse(saved) : MOCK_DATA.reflex();
  });

  const [templates, setTemplates] = useState<WorkoutTemplate[]>(() => {
    const saved = localStorage.getItem('fp_templates');
    return saved ? JSON.parse(saved) : MOCK_DATA.templates();
  });
  
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('fp_profile');
    return saved ? JSON.parse(saved) : {
      id: 'usr_01',
      name: 'Senior Lead',
      weight: 85,
      height: 185,
      age: 26,
      gender: 'male',
      goal: 'bulk',
      activityLevel: 1.725
    };
  });

  useEffect(() => localStorage.setItem('fp_workouts', JSON.stringify(workouts)), [workouts]);
  useEffect(() => localStorage.setItem('fp_sleep', JSON.stringify(sleepLogs)), [sleepLogs]);
  useEffect(() => localStorage.setItem('fp_calories', JSON.stringify(calorieLogs)), [calorieLogs]);
  useEffect(() => localStorage.setItem('fp_water', JSON.stringify(waterLogs)), [waterLogs]);
  useEffect(() => localStorage.setItem('fp_reflex', JSON.stringify(reactionLogs)), [reactionLogs]);
  useEffect(() => localStorage.setItem('fp_templates', JSON.stringify(templates)), [templates]);
  useEffect(() => localStorage.setItem('fp_profile', JSON.stringify(userProfile)), [userProfile]);

  const streak = useMemo(() => {
    const allDates = new Set([
      ...workouts.map(w => w.date),
      ...sleepLogs.map(s => s.date),
      ...calorieLogs.map(c => c.date)
    ]);
    if (allDates.size === 0) return 0;
    const sortedDates = Array.from(allDates).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    const latestDate = sortedDates[0];
    if (latestDate !== today && latestDate !== yesterdayStr) return 0;
    let currentStreak = 0;
    let checkDate = new Date(latestDate);
    for (let i = 0; i < sortedDates.length; i++) {
        const dStr = checkDate.toISOString().split('T')[0];
        if (allDates.has(dStr)) {
            currentStreak++;
            checkDate.setDate(checkDate.getDate() - 1);
        } else { break; }
    }
    return currentStreak;
  }, [workouts, sleepLogs, calorieLogs]);

  const handleAddWater = (amount: number) => {
    const today = new Date().toISOString().split('T')[0];
    const existing = waterLogs.find(l => l.date === today);
    if (existing) {
      setWaterLogs(waterLogs.map(l => l.date === today ? { ...l, amount: l.amount + amount } : l));
    } else {
      setWaterLogs([...waterLogs, { id: Math.random().toString(36).substr(2, 9), date: today, amount }]);
    }
  };

  const handleSaveTemplate = (template: WorkoutTemplate) => {
    setTemplates(prev => [...prev, template]);
  };

  const handleDeleteTemplate = (id: string) => {
    setTemplates(prev => prev.filter(t => t.id !== id));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard workouts={workouts} sleepLogs={sleepLogs} calorieLogs={calorieLogs} waterLogs={waterLogs} userProfile={userProfile} streak={streak} onAddWater={handleAddWater} />;
      case 'workouts':
        return <WorkoutLogger 
          workouts={workouts} 
          templates={templates}
          onAddWorkout={(w) => setWorkouts([...workouts, w])} 
          onSaveTemplate={handleSaveTemplate}
          onDeleteTemplate={handleDeleteTemplate}
        />;
      case 'sleep':
        return <SleepLogger sleepLogs={sleepLogs} onAddSleep={(s) => setSleepLogs([...sleepLogs, s])} />;
      case 'calories':
        return <CalorieTracker logs={calorieLogs} userProfile={userProfile} onAddLog={(l) => setCalorieLogs([...calorieLogs, l])} onUpdateProfile={setUserProfile} />;
      case 'meal-planner':
        return <MealPlanner />;
      case 'reflex':
        return <ReflexLab logs={reactionLogs} onSaveLog={(l) => setReactionLogs([...reactionLogs, l])} />;
      default:
        return <Dashboard workouts={workouts} sleepLogs={sleepLogs} calorieLogs={calorieLogs} waterLogs={waterLogs} userProfile={userProfile} streak={streak} onAddWater={handleAddWater} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} streak={streak}>
      {renderContent()}
    </Layout>
  );
};

export default App;
