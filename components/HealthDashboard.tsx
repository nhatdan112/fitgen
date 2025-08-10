import React from 'react';
import { Activity, Target, TrendingUp, Calendar } from 'lucide-react';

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

interface HealthDashboardProps {
  userData: UserData;
  dailyCalorieGoal: number;
  todayCalories: number;
  calorieEntries: CalorieEntry[];
}

export function HealthDashboard({ userData, dailyCalorieGoal, todayCalories, calorieEntries }: HealthDashboardProps) {
  const calorieProgress = (todayCalories / dailyCalorieGoal) * 100;
  const remainingCalories = dailyCalorieGoal - todayCalories;
  
  // Calculate BMI
  const bmi = userData.weight / ((userData.height / 100) ** 2);
  const getBMICategory = (bmi: number): string => {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  };

  // Get today's meals
  const today = new Date().toDateString();
  const todayEntries = calorieEntries.filter(entry => 
    entry.timestamp.toDateString() === today
  );

  const mealCalories = {
    breakfast: todayEntries
      .filter(entry => entry.meal === 'breakfast')
      .reduce((total, entry) => total + (entry.calories * entry.quantity), 0),
    lunch: todayEntries
      .filter(entry => entry.meal === 'lunch')
      .reduce((total, entry) => total + (entry.calories * entry.quantity), 0),
    dinner: todayEntries
      .filter(entry => entry.meal === 'dinner')
      .reduce((total, entry) => total + (entry.calories * entry.quantity), 0),
    snack: todayEntries
      .filter(entry => entry.meal === 'snack')
      .reduce((total, entry) => total + (entry.calories * entry.quantity), 0)
  };

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="text-center">
        <h2>Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}!</h2>
        <p className="text-gray-600">Let's track your health today</p>
      </div>

      {/* Calorie Progress Card */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Target className="text-blue-600" size={20} />
            <h3>Daily Calories</h3>
          </div>
          <span className="text-sm text-gray-500">{new Date().toLocaleDateString()}</span>
        </div>
        
        <div className="text-center mb-4">
          <div className="text-3xl mb-2">
            <span className={remainingCalories >= 0 ? 'text-green-600' : 'text-red-600'}>
              {Math.abs(remainingCalories)}
            </span>
            <span className="text-gray-500 text-lg"> kcal {remainingCalories >= 0 ? 'left' : 'over'}</span>
          </div>
          <p className="text-gray-600">{todayCalories} / {dailyCalorieGoal} calories</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div 
            className={`h-3 rounded-full transition-all duration-300 ${
              calorieProgress > 100 ? 'bg-red-500' : 'bg-blue-600'
            }`}
            style={{ width: `${Math.min(calorieProgress, 100)}%` }}
          ></div>
        </div>
        
        <div className="text-center text-sm text-gray-500">
          {calorieProgress.toFixed(1)}% of daily goal
        </div>
      </div>

      {/* Health Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <Activity className="text-green-600" size={18} />
            <span className="text-sm text-gray-600">BMI</span>
          </div>
          <div>
            <div className="text-2xl">{bmi.toFixed(1)}</div>
            <div className="text-xs text-gray-500">{getBMICategory(bmi)}</div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-4 shadow-md">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="text-purple-600" size={18} />
            <span className="text-sm text-gray-600">Weight</span>
          </div>
          <div>
            <div className="text-2xl">{userData.weight}</div>
            <div className="text-xs text-gray-500">kg</div>
          </div>
        </div>
      </div>

      {/* Today's Meals */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="flex items-center space-x-2 mb-4">
          <Calendar className="text-orange-600" size={20} />
          <h3>Today's Meals</h3>
        </div>
        
        <div className="space-y-3">
          {[
            { name: 'Breakfast', calories: mealCalories.breakfast, color: 'bg-yellow-100 text-yellow-800' },
            { name: 'Lunch', calories: mealCalories.lunch, color: 'bg-green-100 text-green-800' },
            { name: 'Dinner', calories: mealCalories.dinner, color: 'bg-blue-100 text-blue-800' },
            { name: 'Snacks', calories: mealCalories.snack, color: 'bg-purple-100 text-purple-800' }
          ].map((meal) => (
            <div key={meal.name} className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${meal.color.split(' ')[0].replace('100', '600')}`}></div>
                <span>{meal.name}</span>
              </div>
              <span className="text-gray-600">{meal.calories} kcal</span>
            </div>
          ))}
        </div>
        
        {todayEntries.length === 0 && (
          <div className="text-center text-gray-500 py-4">
            <p>No meals logged today</p>
            <p className="text-sm">Tap "Track" to add your first meal!</p>
          </div>
        )}
      </div>

      {/* Quick Tips */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
        <h3 className="text-blue-800 mb-2">💡 Health Tip</h3>
        <p className="text-blue-700 text-sm">
          {remainingCalories > 500 
            ? "You have plenty of calories left! Consider adding a healthy snack."
            : remainingCalories > 0
            ? "You're doing great! Stay within your calorie goal."
            : "You've exceeded your daily goal. Consider light exercise to balance it out."
          }
        </p>
      </div>
    </div>
  );
}