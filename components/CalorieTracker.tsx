import React, { useState } from 'react';
import { Plus, Search, Clock } from 'lucide-react';

interface CalorieEntry {
  id: string;
  foodName: string;
  calories: number;
  quantity: number;
  meal: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  timestamp: Date;
}

interface CalorieTrackerProps {
  onAddEntry: (entry: Omit<CalorieEntry, 'id' | 'timestamp'>) => void;
  dailyCalorieGoal: number;
  todayCalories: number;
}

interface QuickAddFood {
  name: string;
  caloriesPer100g: number;
  commonServing: number;
  category: string;
}

const quickFoods: QuickAddFood[] = [
  { name: 'Apple', caloriesPer100g: 52, commonServing: 150, category: 'Fruits' },
  { name: 'Banana', caloriesPer100g: 89, commonServing: 120, category: 'Fruits' },
  { name: 'Brown Rice', caloriesPer100g: 123, commonServing: 150, category: 'Grains' },
  { name: 'Chicken Breast', caloriesPer100g: 165, commonServing: 100, category: 'Protein' },
  { name: 'Salmon', caloriesPer100g: 208, commonServing: 100, category: 'Protein' },
  { name: 'Broccoli', caloriesPer100g: 34, commonServing: 100, category: 'Vegetables' },
  { name: 'Sweet Potato', caloriesPer100g: 86, commonServing: 150, category: 'Vegetables' },
  { name: 'Greek Yogurt', caloriesPer100g: 100, commonServing: 170, category: 'Dairy' },
  { name: 'Oatmeal', caloriesPer100g: 68, commonServing: 200, category: 'Grains' },
  { name: 'Almonds', caloriesPer100g: 576, commonServing: 30, category: 'Nuts' }
];

export function CalorieTracker({ onAddEntry, dailyCalorieGoal, todayCalories }: CalorieTrackerProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');
  const [searchTerm, setSearchTerm] = useState('');
  const [customFood, setCustomFood] = useState({
    name: '',
    calories: '',
    quantity: '1'
  });

  const filteredFoods = quickFoods.filter(food =>
    food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    food.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleQuickAdd = (food: QuickAddFood) => {
    const calories = Math.round((food.caloriesPer100g * food.commonServing) / 100);
    onAddEntry({
      foodName: `${food.name} (${food.commonServing}g)`,
      calories,
      quantity: 1,
      meal: selectedMeal
    });
    setShowAddForm(false);
  };

  const handleCustomAdd = () => {
    if (customFood.name && customFood.calories) {
      onAddEntry({
        foodName: customFood.name,
        calories: parseInt(customFood.calories),
        quantity: parseFloat(customFood.quantity),
        meal: selectedMeal
      });
      setCustomFood({ name: '', calories: '', quantity: '1' });
      setShowAddForm(false);
    }
  };

  const getMealTime = (meal: string) => {
    const times = {
      breakfast: '7:00 AM',
      lunch: '12:00 PM',
      dinner: '7:00 PM',
      snack: 'Anytime'
    };
    return times[meal as keyof typeof times];
  };

  const remainingCalories = dailyCalorieGoal - todayCalories;

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <div className="text-center">
          <h3 className="mb-2">Track Your Food</h3>
          <div className="text-2xl mb-2">
            <span className={remainingCalories >= 0 ? 'text-green-600' : 'text-red-600'}>
              {Math.abs(remainingCalories)}
            </span>
            <span className="text-gray-500 text-lg"> kcal {remainingCalories >= 0 ? 'remaining' : 'over goal'}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                todayCalories > dailyCalorieGoal ? 'bg-red-500' : 'bg-blue-600'
              }`}
              style={{ width: `${Math.min((todayCalories / dailyCalorieGoal) * 100, 100)}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Meal Selection */}
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <h3 className="mb-4">Select Meal</h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: 'breakfast', label: 'Breakfast', icon: '🌅' },
            { value: 'lunch', label: 'Lunch', icon: '☀️' },
            { value: 'dinner', label: 'Dinner', icon: '🌙' },
            { value: 'snack', label: 'Snack', icon: '🍎' }
          ].map((meal) => (
            <button
              key={meal.value}
              onClick={() => setSelectedMeal(meal.value as typeof selectedMeal)}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedMeal === meal.value
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-2xl mb-1">{meal.icon}</div>
              <div className="text-sm">{meal.label}</div>
              <div className="text-xs text-gray-500">{getMealTime(meal.value)}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Add Food Button */}
      <button
        onClick={() => setShowAddForm(true)}
        className="w-full bg-blue-600 text-white p-4 rounded-2xl flex items-center justify-center space-x-2 shadow-md active:scale-95 transition-transform"
      >
        <Plus size={20} />
        <span>Add Food to {selectedMeal.charAt(0).toUpperCase() + selectedMeal.slice(1)}</span>
      </button>

      {/* Add Food Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3>Add Food</h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>

            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search foods..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Quick Add Foods */}
            <div className="space-y-3 mb-6">
              <h4 className="text-sm text-gray-600">Quick Add</h4>
              <div className="max-h-60 overflow-y-auto space-y-2">
                {filteredFoods.map((food, index) => {
                  const calories = Math.round((food.caloriesPer100g * food.commonServing) / 100);
                  return (
                    <button
                      key={index}
                      onClick={() => handleQuickAdd(food)}
                      className="w-full p-3 text-left border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <div>{food.name}</div>
                          <div className="text-xs text-gray-500">{food.category} • {food.commonServing}g serving</div>
                        </div>
                        <div className="text-blue-600">{calories} kcal</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Food Entry */}
            <div className="border-t pt-4">
              <h4 className="text-sm text-gray-600 mb-3">Custom Food</h4>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Food name"
                  value={customFood.name}
                  onChange={(e) => setCustomFood(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    placeholder="Calories"
                    value={customFood.calories}
                    onChange={(e) => setCustomFood(prev => ({ ...prev, calories: e.target.value }))}
                    className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="number"
                    placeholder="Quantity"
                    value={customFood.quantity}
                    onChange={(e) => setCustomFood(prev => ({ ...prev, quantity: e.target.value }))}
                    step="0.1"
                    className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button
                  onClick={handleCustomAdd}
                  disabled={!customFood.name || !customFood.calories}
                  className="w-full bg-green-600 text-white p-3 rounded-xl disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  Add Custom Food
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 border border-green-100">
        <div className="flex items-start space-x-2">
          <Clock className="text-green-600 mt-1" size={20} />
          <div>
            <h4 className="text-green-800 mb-1">Tracking Tips</h4>
            <ul className="text-green-700 text-sm space-y-1">
              <li>• Log meals immediately after eating</li>
              <li>• Use a food scale for accurate portions</li>
              <li>• Don't forget to track beverages and snacks</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}