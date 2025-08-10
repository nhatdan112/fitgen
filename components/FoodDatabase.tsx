import React, { useState } from 'react';
import { Search, Plus, Info, Leaf, Zap, Apple } from 'lucide-react';

interface CalorieEntry {
  id: string;
  foodName: string;
  calories: number;
  quantity: number;
  meal: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  timestamp: Date;
}

interface FoodDatabaseProps {
  onAddEntry: (entry: Omit<CalorieEntry, 'id' | 'timestamp'>) => void;
}

interface FoodItem {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  category: string;
  icon: string;
  benefits: string[];
}

const foodDatabase: FoodItem[] = [
  {
    name: 'Apple',
    calories: 52,
    protein: 0.3,
    carbs: 14,
    fat: 0.2,
    fiber: 2.4,
    category: 'Fruits',
    icon: '🍎',
    benefits: ['Rich in fiber', 'Good source of vitamin C', 'Antioxidants']
  },
  {
    name: 'Banana',
    calories: 89,
    protein: 1.1,
    carbs: 23,
    fat: 0.3,
    fiber: 2.6,
    category: 'Fruits',
    icon: '🍌',
    benefits: ['High in potassium', 'Natural energy', 'Vitamin B6']
  },
  {
    name: 'Chicken Breast',
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
    fiber: 0,
    category: 'Protein',
    icon: '🍗',
    benefits: ['High protein', 'Lean meat', 'B vitamins']
  },
  {
    name: 'Salmon',
    calories: 208,
    protein: 25,
    carbs: 0,
    fat: 12,
    fiber: 0,
    category: 'Protein',
    icon: '🐟',
    benefits: ['Omega-3 fatty acids', 'High protein', 'Heart healthy']
  },
  {
    name: 'Brown Rice',
    calories: 123,
    protein: 2.6,
    carbs: 23,
    fat: 0.9,
    fiber: 1.8,
    category: 'Grains',
    icon: '🍚',
    benefits: ['Complex carbs', 'Fiber', 'B vitamins']
  },
  {
    name: 'Broccoli',
    calories: 34,
    protein: 2.8,
    carbs: 7,
    fat: 0.4,
    fiber: 2.6,
    category: 'Vegetables',
    icon: '🥦',
    benefits: ['Vitamin C', 'Fiber', 'Antioxidants']
  },
  {
    name: 'Sweet Potato',
    calories: 86,
    protein: 1.6,
    carbs: 20,
    fat: 0.1,
    fiber: 3,
    category: 'Vegetables',
    icon: '🍠',
    benefits: ['Beta carotene', 'Fiber', 'Potassium']
  },
  {
    name: 'Greek Yogurt',
    calories: 100,
    protein: 10,
    carbs: 6,
    fat: 4,
    fiber: 0,
    category: 'Dairy',
    icon: '🥛',
    benefits: ['Probiotics', 'High protein', 'Calcium']
  },
  {
    name: 'Oatmeal',
    calories: 68,
    protein: 2.4,
    carbs: 12,
    fat: 1.4,
    fiber: 1.7,
    category: 'Grains',
    icon: '🥣',
    benefits: ['Beta glucan', 'Fiber', 'Sustained energy']
  },
  {
    name: 'Almonds',
    calories: 576,
    protein: 21,
    carbs: 22,
    fat: 49,
    fiber: 12,
    category: 'Nuts',
    icon: '🥜',
    benefits: ['Healthy fats', 'Vitamin E', 'Magnesium']
  },
  {
    name: 'Spinach',
    calories: 23,
    protein: 2.9,
    carbs: 3.6,
    fat: 0.4,
    fiber: 2.2,
    category: 'Vegetables',
    icon: '🥬',
    benefits: ['Iron', 'Folate', 'Vitamin K']
  },
  {
    name: 'Quinoa',
    calories: 120,
    protein: 4.4,
    carbs: 22,
    fat: 1.9,
    fiber: 2.8,
    category: 'Grains',
    icon: '🌾',
    benefits: ['Complete protein', 'Gluten-free', 'Fiber']
  }
];

const categories = ['All', 'Fruits', 'Vegetables', 'Protein', 'Grains', 'Dairy', 'Nuts'];

export function FoodDatabase({ onAddEntry }: FoodDatabaseProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [quantity, setQuantity] = useState('100');
  const [selectedMeal, setSelectedMeal] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');

  const filteredFoods = foodDatabase.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || food.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddFood = () => {
    if (selectedFood && quantity) {
      const quantityNum = parseFloat(quantity);
      const calories = Math.round((selectedFood.calories * quantityNum) / 100);
      
      onAddEntry({
        foodName: `${selectedFood.name} (${quantity}g)`,
        calories,
        quantity: 1,
        meal: selectedMeal
      });
      
      setSelectedFood(null);
      setQuantity('100');
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2>Food Database</h2>
        <p className="text-gray-600">Browse and add nutritious foods</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search foods..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Category Filter */}
      <div className="flex overflow-x-auto space-x-2 pb-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
              selectedCategory === category
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Food List */}
      <div className="space-y-3">
        {filteredFoods.map((food, index) => (
          <div key={index} className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-2xl">{food.icon}</span>
                  <div>
                    <h3 className="text-lg">{food.name}</h3>
                    <span className="text-sm text-gray-500">{food.category}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                  <div className="flex items-center space-x-1">
                    <Zap size={14} className="text-orange-500" />
                    <span>{food.calories} cal/100g</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="text-blue-500">💪</span>
                    <span>{food.protein}g protein</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="text-green-500">🌾</span>
                    <span>{food.carbs}g carbs</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Leaf size={14} className="text-green-600" />
                    <span>{food.fiber}g fiber</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {food.benefits.slice(0, 2).map((benefit, idx) => (
                    <span key={idx} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                      {benefit}
                    </span>
                  ))}
                  {food.benefits.length > 2 && (
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      +{food.benefits.length - 2} more
                    </span>
                  )}
                </div>
              </div>
              
              <button
                onClick={() => setSelectedFood(food)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-1"
              >
                <Plus size={16} />
                <span>Add</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredFoods.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Apple size={48} className="mx-auto mb-4 text-gray-300" />
          <p>No foods found</p>
          <p className="text-sm">Try adjusting your search or category filter</p>
        </div>
      )}

      {/* Add Food Modal */}
      {selectedFood && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3>Add {selectedFood.name}</h3>
              <button
                onClick={() => setSelectedFood(null)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              {/* Food Info */}
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-2xl">{selectedFood.icon}</span>
                  <div>
                    <h4>{selectedFood.name}</h4>
                    <p className="text-sm text-gray-600">{selectedFood.category}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>Calories: {Math.round((selectedFood.calories * parseFloat(quantity || '100')) / 100)}</div>
                  <div>Protein: {Math.round((selectedFood.protein * parseFloat(quantity || '100')) / 100)}g</div>
                  <div>Carbs: {Math.round((selectedFood.carbs * parseFloat(quantity || '100')) / 100)}g</div>
                  <div>Fiber: {Math.round((selectedFood.fiber * parseFloat(quantity || '100')) / 100)}g</div>
                </div>
              </div>

              {/* Quantity Input */}
              <div>
                <label className="block text-sm text-gray-600 mb-1">Quantity (grams)</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="1"
                />
              </div>

              {/* Meal Selection */}
              <div>
                <label className="block text-sm text-gray-600 mb-2">Add to meal</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: 'breakfast', label: 'Breakfast', icon: '🌅' },
                    { value: 'lunch', label: 'Lunch', icon: '☀️' },
                    { value: 'dinner', label: 'Dinner', icon: '🌙' },
                    { value: 'snack', label: 'Snack', icon: '🍎' }
                  ].map((meal) => (
                    <button
                      key={meal.value}
                      onClick={() => setSelectedMeal(meal.value as typeof selectedMeal)}
                      className={`p-3 rounded-xl border transition-all ${
                        selectedMeal === meal.value
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-lg mb-1">{meal.icon}</div>
                      <div className="text-xs">{meal.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleAddFood}
                className="w-full bg-green-600 text-white p-3 rounded-xl hover:bg-green-700 transition-colors"
              >
                Add to {selectedMeal.charAt(0).toUpperCase() + selectedMeal.slice(1)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}