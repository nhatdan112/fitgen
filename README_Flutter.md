# HealthTrack - Flutter Healthcare App

A comprehensive mobile healthcare application built with Flutter for calorie tracking, health monitoring, and personalized nutrition guidance.

## 🚀 Features

### Core Functionality
- **Smart Calorie Tracking**: Advanced BMR and TDEE calculations using Harris-Benedict equation
- **Health Dashboard**: Real-time progress monitoring with BMI calculations
- **Food Database**: Comprehensive nutrition database with 10+ food items
- **User Profile**: Personalized health metrics and goal setting
- **Welcome Onboarding**: Smooth introduction to app features

### Health Calculations
- **BMR (Basal Metabolic Rate)**: Accurate calculations based on age, weight, height, and gender
- **TDEE (Total Daily Energy Expenditure)**: Activity level-adjusted calorie needs
- **BMI (Body Mass Index)**: Health status monitoring
- **Goal-based Calorie Targets**: Weight loss, maintenance, or gain

### User Experience
- **Material Design 3**: Modern, clean UI following Google's design principles
- **Responsive Design**: Optimized for various screen sizes
- **Intuitive Navigation**: Bottom navigation with 4 main sections
- **Progress Tracking**: Visual progress indicators and charts

## 📱 App Structure

```
lib/
├── main.dart                 # App entry point and theme configuration
├── dart_style_components.dart # Main app components and data models
├── screens/
│   ├── welcome_page.dart
│   ├── health_dashboard.dart
│   ├── calorie_tracker.dart
│   ├── food_database.dart
│   └── user_profile.dart
├── models/
│   ├── user_data.dart
│   ├── calorie_entry.dart
│   └── food_item.dart
├── services/
│   ├── health_calculations.dart
│   ├── database_service.dart
│   └── storage_service.dart
├── widgets/
│   ├── custom_card.dart
│   ├── progress_indicator.dart
│   └── feature_card.dart
└── utils/
    ├── constants.dart
    ├── colors.dart
    └── text_styles.dart
```

## 🎨 Design System

### Colors
- **Primary**: Blue (#2563EB)
- **Secondary**: Green (#16A34A)
- **Accent**: Purple (#9333EA)
- **Background**: Light Gray (#F9FAFB)
- **Surface**: White (#FFFFFF)

### Typography
- **Heading 1**: 32px, Bold
- **Heading 2**: 24px, SemiBold
- **Heading 3**: 20px, SemiBold
- **Body**: 16px, Regular
- **Caption**: 12px, Regular

### Components
- **Cards**: 16px border radius, 2px elevation
- **Buttons**: 16px border radius, Material Design ripple
- **Inputs**: 12px border radius, outlined style
- **Navigation**: Bottom navigation with 4 tabs

## 🔧 Installation & Setup

### Prerequisites
- Flutter SDK (>=3.10.0)
- Dart (>=3.0.0)
- Android Studio / VS Code
- Android emulator or physical device

### Dependencies
```yaml
dependencies:
  flutter:
    sdk: flutter
  provider: ^6.1.1           # State management
  shared_preferences: ^2.2.2 # Local storage
  sqflite: ^2.3.0           # Local database
  fl_chart: ^0.65.0         # Charts and graphs
  http: ^1.1.0              # API calls
  intl: ^0.18.1             # Date formatting
  cached_network_image: ^3.3.0 # Image caching
```

### Setup Steps
1. **Clone the repository**
   ```bash
   git clone <repository_url>
   cd healthtrack
   ```

2. **Install dependencies**
   ```bash
   flutter pub get
   ```

3. **Run the app**
   ```bash
   flutter run
   ```

## 📊 Health Calculations

### BMR (Basal Metabolic Rate)
```dart
// For males
BMR = 88.362 + (13.397 × weight) + (4.799 × height) - (5.677 × age)

// For females  
BMR = 447.593 + (9.247 × weight) + (3.098 × height) - (4.330 × age)
```

### TDEE (Total Daily Energy Expenditure)
```dart
TDEE = BMR × Activity Multiplier

Activity Levels:
- Sedentary: 1.2
- Light: 1.375
- Moderate: 1.55
- Active: 1.725
- Very Active: 1.9
```

### Calorie Goals
```dart
Weight Loss: TDEE - 500 calories
Maintenance: TDEE
Weight Gain: TDEE + 500 calories
```

## 🗃️ Data Models

### User Data
```dart
class UserData {
  final int age;
  final double weight;
  final int height;
  final Gender gender;
  final ActivityLevel activityLevel;
  final HealthGoal goal;
}
```

### Calorie Entry
```dart
class CalorieEntry {
  final String id;
  final String foodName;
  final double calories;
  final double quantity;
  final MealType meal;
  final DateTime timestamp;
}
```

### Food Item
```dart
class FoodItem {
  final String name;
  final double calories;
  final double protein;
  final double carbs;
  final double fat;
  final double fiber;
  final String category;
  final List<String> benefits;
}
```

## 🎯 Key Features Implementation

### 1. Welcome Page
- Gradient background design
- Feature highlights with icons
- Smooth animations
- Call-to-action button

### 2. Health Dashboard
- Real-time calorie tracking
- Progress indicators
- BMI calculation display
- Today's meal breakdown
- Health tips and insights

### 3. Calorie Tracker
- Quick-add food items
- Custom food entry
- Meal categorization
- Portion size tracking
- Search functionality

### 4. Food Database
- Comprehensive nutrition info
- Category filtering
- Health benefits display
- Quick add to meals
- Detailed nutritional breakdown

### 5. User Profile
- Personal health metrics
- BMR/TDEE calculations
- Activity level selection
- Goal setting
- Health statistics

## 🔮 Future Enhancements

- **Cloud Sync**: Backup data to cloud storage
- **Progress Charts**: Weekly/monthly progress visualization
- **Meal Planning**: AI-powered meal suggestions
- **Exercise Tracking**: Integrate fitness activities
- **Social Features**: Share progress with friends
- **Barcode Scanner**: Quick food entry via scanning
- **Recipe Database**: Healthy recipe suggestions
- **Water Tracking**: Daily hydration monitoring
- **Sleep Tracking**: Integrate sleep data
- **Health Insights**: AI-powered health recommendations

## 📱 Platform Support

- **Android**: Minimum SDK 21 (Android 5.0)
- **iOS**: Minimum iOS 12.0
- **Web**: Progressive Web App support
- **Desktop**: Windows, macOS, Linux (Flutter 3.0+)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support, email support@healthtrack.app or join our community Discord server.

---

**HealthTrack** - Your journey to better health starts here! 🌟