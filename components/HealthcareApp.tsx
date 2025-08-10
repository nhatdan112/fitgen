import React, { useState, useEffect } from 'react';
import { CalorieTracker } from './CalorieTracker';
import { HealthDashboard } from './HealthDashboard';
import { FoodDatabase } from './FoodDatabase';
import { UserProfile } from './UserProfile';
import { WelcomePage } from './WelcomePage';
import { Home, User, Database, Activity } from 'lucide-react';

interface UserData {
  age: number;
  weight: number;
  height: number;
  gender: 'male' | 'female';
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';
  goal: 'lose' | 'maintain' | 'gain';
}

interface CalorieEntry {
  id: string;
  foodName: string;
  calories: number;
  quantity: number;
  meal: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  timestamp: Date;
}

export function HealthcareApp() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'tracker' | 'database' | 'profile'>('dashboard');
  const [userData, setUserData] = useState<UserData>({
    age: 30,
    weight: 70,
    height: 170,
    gender: 'male',
    activityLevel: 'moderate',
    goal: 'maintain'
  });
  const [calorieEntries, setCalorieEntries] = useState<CalorieEntry[]>([]);
  const [dailyCalorieGoal, setDailyCalorieGoal] = useState<number>(2000);

  // Calculate BMR using Harris-Benedict Equation
  const calculateBMR = (userData: UserData): number => {
    const { weight, height, age, gender } = userData;
    
    if (gender === 'male') {
      return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
      return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }
  };

  // Calculate Total Daily Energy Expenditure (TDEE)
  const calculateTDEE = (userData: UserData): number => {
    const bmr = calculateBMR(userData);
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      'very-active': 1.9
    };
    
    return bmr * activityMultipliers[userData.activityLevel];
  };

  // Calculate calorie goal based on user's goal
  const calculateCalorieGoal = (userData: UserData): number => {
    const tdee = calculateTDEE(userData);
    
    switch (userData.goal) {
      case 'lose':
        return Math.round(tdee - 500); // 500 cal deficit for 1 lb/week loss
      case 'gain':
        return Math.round(tdee + 500); // 500 cal surplus for 1 lb/week gain
      default:
        return Math.round(tdee); // Maintain current weight
    }
  };

  useEffect(() => {
    const goal = calculateCalorieGoal(userData);
    setDailyCalorieGoal(goal);
  }, [userData]);

  const addCalorieEntry = (entry: Omit<CalorieEntry, 'id' | 'timestamp'>) => {
    const newEntry: CalorieEntry = {
      ...entry,
      id: Date.now().toString(),
      timestamp: new Date()
    };
    setCalorieEntries(prev => [...prev, newEntry]);
  };

  const getTodayCalories = (): number => {
    const today = new Date().toDateString();
    return calorieEntries
      .filter(entry => entry.timestamp.toDateString() === today)
      .reduce((total, entry) => total + (entry.calories * entry.quantity), 0);
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <HealthDashboard
            userData={userData}
            dailyCalorieGoal={dailyCalorieGoal}
            todayCalories={getTodayCalories()}
            calorieEntries={calorieEntries}
          />
        );
      case 'tracker':
        return (
          <CalorieTracker
            onAddEntry={addCalorieEntry}
            dailyCalorieGoal={dailyCalorieGoal}
            todayCalories={getTodayCalories()}
          />
        );
      case 'database':
        return <FoodDatabase onAddEntry={addCalorieEntry} />;
      case 'profile':
        return (
          <UserProfile
            userData={userData}
            onUpdateUserData={setUserData}
          />
        );
      default:
        return null;
    }
  };

  // Show welcome page on first visit
  if (showWelcome) {
    return (
      <div className="h-screen max-w-md mx-auto">
        <WelcomePage onGetStarted={() => setShowWelcome(false)} />
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-50 flex flex-col max-w-md mx-auto">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4 shadow-lg">
        <h1 className="text-center">HealthTrack</h1>
        <p className="text-center text-blue-100 text-sm">Your Personal Health Assistant</p>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {renderActiveTab()}
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center p-2 rounded-lg ${
              activeTab === 'dashboard'
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-500'
            }`}
          >
            <Home size={24} />
            <span className="text-xs mt-1">Dashboard</span>
          </button>
          
          <button
            onClick={() => setActiveTab('tracker')}
            className={`flex flex-col items-center p-2 rounded-lg ${
              activeTab === 'tracker'
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-500'
            }`}
          >
            <Activity size={24} />
            <span className="text-xs mt-1">Track</span>
          </button>
          
          <button
            onClick={() => setActiveTab('database')}
            className={`flex flex-col items-center p-2 rounded-lg ${
              activeTab === 'database'
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-500'
            }`}
          >
            <Database size={24} />
            <span className="text-xs mt-1">Foods</span>
          </button>
          
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center p-2 rounded-lg ${
              activeTab === 'profile'
                ? 'text-blue-600 bg-blue-50'
                : 'text-gray-500'
            }`}
          >
            <User size={24} />
            <span className="text-xs mt-1">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}