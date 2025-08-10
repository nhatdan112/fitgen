import React, { useState } from 'react';
import { User, Target, Activity, Save, Info } from 'lucide-react';

interface UserData {
  age: number;
  weight: number;
  height: number;
  gender: 'male' | 'female';
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';
  goal: 'lose' | 'maintain' | 'gain';
}

interface UserProfileProps {
  userData: UserData;
  onUpdateUserData: (data: UserData) => void;
}

export function UserProfile({ userData, onUpdateUserData }: UserProfileProps) {
  const [formData, setFormData] = useState<UserData>(userData);
  const [showInfo, setShowInfo] = useState(false);
  const [saved, setSaved] = useState(false);

  // Calculate BMR using Harris-Benedict Equation
  const calculateBMR = (data: UserData): number => {
    const { weight, height, age, gender } = data;
    
    if (gender === 'male') {
      return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
      return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }
  };

  // Calculate TDEE
  const calculateTDEE = (data: UserData): number => {
    const bmr = calculateBMR(data);
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      'very-active': 1.9
    };
    
    return bmr * activityMultipliers[data.activityLevel];
  };

  // Calculate BMI
  const calculateBMI = (data: UserData): number => {
    return data.weight / ((data.height / 100) ** 2);
  };

  const getBMICategory = (bmi: number): { category: string; color: string } => {
    if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-600' };
    if (bmi < 25) return { category: 'Normal Weight', color: 'text-green-600' };
    if (bmi < 30) return { category: 'Overweight', color: 'text-yellow-600' };
    return { category: 'Obese', color: 'text-red-600' };
  };

  const handleSave = () => {
    onUpdateUserData(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const bmr = calculateBMR(formData);
  const tdee = calculateTDEE(formData);
  const bmi = calculateBMI(formData);
  const bmiInfo = getBMICategory(bmi);

  const activityLevels = [
    { value: 'sedentary', label: 'Sedentary', description: 'Little to no exercise' },
    { value: 'light', label: 'Lightly Active', description: 'Light exercise 1-3 days/week' },
    { value: 'moderate', label: 'Moderately Active', description: 'Moderate exercise 3-5 days/week' },
    { value: 'active', label: 'Very Active', description: 'Hard exercise 6-7 days/week' },
    { value: 'very-active', label: 'Extremely Active', description: 'Very hard exercise, physical job' }
  ];

  const goals = [
    { value: 'lose', label: 'Lose Weight', description: '500 cal deficit/day', icon: '📉' },
    { value: 'maintain', label: 'Maintain Weight', description: 'Current TDEE', icon: '⚖️' },
    { value: 'gain', label: 'Gain Weight', description: '500 cal surplus/day', icon: '📈' }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <User className="text-blue-600" size={32} />
        </div>
        <h2>Your Profile</h2>
        <p className="text-gray-600">Personalize your health journey</p>
      </div>

      {/* Health Metrics */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="flex items-center space-x-2 mb-4">
          <Activity className="text-green-600" size={20} />
          <h3>Health Metrics</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center p-3 bg-gray-50 rounded-xl">
            <div className="text-2xl text-blue-600">{bmr.toFixed(0)}</div>
            <div className="text-xs text-gray-600">BMR (kcal/day)</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-xl">
            <div className="text-2xl text-green-600">{tdee.toFixed(0)}</div>
            <div className="text-xs text-gray-600">TDEE (kcal/day)</div>
          </div>
        </div>
        
        <div className="text-center p-3 bg-gray-50 rounded-xl">
          <div className="text-2xl">{bmi.toFixed(1)}</div>
          <div className={`text-sm ${bmiInfo.color}`}>BMI - {bmiInfo.category}</div>
        </div>
      </div>

      {/* Basic Info */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <h3 className="mb-4">Basic Information</h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Age</label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => setFormData(prev => ({ ...prev, age: parseInt(e.target.value) || 0 }))}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="1"
                max="120"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Gender</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData(prev => ({ ...prev, gender: e.target.value as 'male' | 'female' }))}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Weight (kg)</label>
              <input
                type="number"
                value={formData.weight}
                onChange={(e) => setFormData(prev => ({ ...prev, weight: parseFloat(e.target.value) || 0 }))}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="1"
                step="0.1"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Height (cm)</label>
              <input
                type="number"
                value={formData.height}
                onChange={(e) => setFormData(prev => ({ ...prev, height: parseInt(e.target.value) || 0 }))}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="1"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Activity Level */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h3>Activity Level</h3>
          <button
            onClick={() => setShowInfo(!showInfo)}
            className="text-gray-400 hover:text-gray-600"
          >
            <Info size={20} />
          </button>
        </div>
        
        {showInfo && (
          <div className="mb-4 p-3 bg-blue-50 rounded-xl border border-blue-100">
            <p className="text-blue-800 text-sm">
              Activity level affects your Total Daily Energy Expenditure (TDEE) calculation, 
              which determines your daily calorie goal.
            </p>
          </div>
        )}
        
        <div className="space-y-2">
          {activityLevels.map(level => (
            <button
              key={level.value}
              onClick={() => setFormData(prev => ({ ...prev, activityLevel: level.value as typeof prev.activityLevel }))}
              className={`w-full p-3 text-left border rounded-xl transition-all ${
                formData.activityLevel === level.value
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-sm">{level.label}</div>
              <div className="text-xs text-gray-500">{level.description}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Goals */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="flex items-center space-x-2 mb-4">
          <Target className="text-purple-600" size={20} />
          <h3>Health Goal</h3>
        </div>
        
        <div className="space-y-3">
          {goals.map(goal => (
            <button
              key={goal.value}
              onClick={() => setFormData(prev => ({ ...prev, goal: goal.value as typeof prev.goal }))}
              className={`w-full p-4 text-left border rounded-xl transition-all ${
                formData.goal === goal.value
                  ? 'border-purple-500 bg-purple-50 text-purple-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{goal.icon}</span>
                <div>
                  <div className="text-sm">{goal.label}</div>
                  <div className="text-xs text-gray-500">{goal.description}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className={`w-full p-4 rounded-2xl text-white transition-all ${
          saved
            ? 'bg-green-600'
            : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
        }`}
      >
        <div className="flex items-center justify-center space-x-2">
          {saved ? (
            <>
              <span>✓</span>
              <span>Profile Saved!</span>
            </>
          ) : (
            <>
              <Save size={20} />
              <span>Save Profile</span>
            </>
          )}
        </div>
      </button>

      {/* Info Card */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
        <h4 className="text-purple-800 mb-2">📊 About Your Calculations</h4>
        <div className="text-purple-700 text-sm space-y-1">
          <p><strong>BMR:</strong> Calories burned at rest</p>
          <p><strong>TDEE:</strong> Total daily calories needed</p>
          <p><strong>BMI:</strong> Body Mass Index health indicator</p>
        </div>
      </div>
    </div>
  );
}