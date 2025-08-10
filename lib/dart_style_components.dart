// This is a conceptual Dart/Flutter structure for the HealthTrack app
// Note: This is a reference file showing how the app would be structured in Flutter

import 'package:flutter/material.dart';

// Main App Class (equivalent to HealthcareApp.tsx)
class HealthTrackApp extends StatefulWidget {
  @override
  _HealthTrackAppState createState() => _HealthTrackAppState();
}

class _HealthTrackAppState extends State<HealthTrackApp> {
  bool showWelcome = true;
  int currentIndex = 0;
  
  // User Data Model
  UserData userData = UserData(
    age: 30,
    weight: 70.0,
    height: 170,
    gender: Gender.male,
    activityLevel: ActivityLevel.moderate,
    goal: HealthGoal.maintain,
  );
  
  List<CalorieEntry> calorieEntries = [];
  double dailyCalorieGoal = 2000.0;

  @override
  Widget build(BuildContext context) {
    if (showWelcome) {
      return WelcomePage(
        onGetStarted: () {
          setState(() {
            showWelcome = false;
          });
        },
      );
    }

    return Scaffold(
      appBar: AppBar(
        title: Text('HealthTrack'),
        backgroundColor: Colors.blue[600],
        foregroundColor: Colors.white,
        centerTitle: true,
      ),
      body: IndexedStack(
        index: currentIndex,
        children: [
          HealthDashboard(
            userData: userData,
            dailyCalorieGoal: dailyCalorieGoal,
            todayCalories: getTodayCalories(),
            calorieEntries: calorieEntries,
          ),
          CalorieTracker(
            onAddEntry: addCalorieEntry,
            dailyCalorieGoal: dailyCalorieGoal,
            todayCalories: getTodayCalories(),
          ),
          FoodDatabase(
            onAddEntry: addCalorieEntry,
          ),
          UserProfile(
            userData: userData,
            onUpdateUserData: updateUserData,
          ),
        ],
      ),
      bottomNavigationBar: BottomNavigationBar(
        type: BottomNavigationBarType.fixed,
        currentIndex: currentIndex,
        onTap: (index) {
          setState(() {
            currentIndex = index;
          });
        },
        items: [
          BottomNavigationBarItem(
            icon: Icon(Icons.dashboard),
            label: 'Dashboard',
          ),
          BottomNavigationBarItem(
            icon: Icon(Icons.track_changes),
            label: 'Track',
          ),
          BottomNavigationBarItem(
            icon: Icon(Icons.restaurant),
            label: 'Foods',
          ),
          BottomNavigationBarItem(
            icon: Icon(Icons.person),
            label: 'Profile',
          ),
        ],
      ),
    );
  }

  // Calculate BMR using Harris-Benedict Equation
  double calculateBMR(UserData userData) {
    if (userData.gender == Gender.male) {
      return 88.362 + (13.397 * userData.weight) + (4.799 * userData.height) - (5.677 * userData.age);
    } else {
      return 447.593 + (9.247 * userData.weight) + (3.098 * userData.height) - (4.330 * userData.age);
    }
  }

  // Calculate TDEE
  double calculateTDEE(UserData userData) {
    double bmr = calculateBMR(userData);
    Map<ActivityLevel, double> multipliers = {
      ActivityLevel.sedentary: 1.2,
      ActivityLevel.light: 1.375,
      ActivityLevel.moderate: 1.55,
      ActivityLevel.active: 1.725,
      ActivityLevel.veryActive: 1.9,
    };
    
    return bmr * multipliers[userData.activityLevel]!;
  }

  void addCalorieEntry(CalorieEntry entry) {
    setState(() {
      calorieEntries.add(entry);
    });
  }

  void updateUserData(UserData newData) {
    setState(() {
      userData = newData;
      dailyCalorieGoal = calculateCalorieGoal(newData);
    });
  }

  double calculateCalorieGoal(UserData userData) {
    double tdee = calculateTDEE(userData);
    
    switch (userData.goal) {
      case HealthGoal.lose:
        return tdee - 500; // 500 cal deficit
      case HealthGoal.gain:
        return tdee + 500; // 500 cal surplus
      default:
        return tdee; // Maintain
    }
  }

  double getTodayCalories() {
    DateTime today = DateTime.now();
    return calorieEntries
        .where((entry) => 
            entry.timestamp.day == today.day &&
            entry.timestamp.month == today.month &&
            entry.timestamp.year == today.year)
        .fold(0.0, (total, entry) => total + (entry.calories * entry.quantity));
  }
}

// Data Models
class UserData {
  final int age;
  final double weight;
  final int height;
  final Gender gender;
  final ActivityLevel activityLevel;
  final HealthGoal goal;

  UserData({
    required this.age,
    required this.weight,
    required this.height,
    required this.gender,
    required this.activityLevel,
    required this.goal,
  });
}

class CalorieEntry {
  final String id;
  final String foodName;
  final double calories;
  final double quantity;
  final MealType meal;
  final DateTime timestamp;

  CalorieEntry({
    required this.id,
    required this.foodName,
    required this.calories,
    required this.quantity,
    required this.meal,
    required this.timestamp,
  });
}

// Enums
enum Gender { male, female }
enum ActivityLevel { sedentary, light, moderate, active, veryActive }
enum HealthGoal { lose, maintain, gain }
enum MealType { breakfast, lunch, dinner, snack }

// Welcome Page Widget
class WelcomePage extends StatelessWidget {
  final VoidCallback onGetStarted;

  const WelcomePage({Key? key, required this.onGetStarted}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [
              Colors.blue[50]!,
              Colors.white,
              Colors.green[50]!,
            ],
          ),
        ),
        child: SafeArea(
          child: Padding(
            padding: EdgeInsets.all(24.0),
            child: Column(
              children: [
                Expanded(
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      // App Icon
                      Container(
                        width: 100,
                        height: 100,
                        decoration: BoxDecoration(
                          gradient: LinearGradient(
                            colors: [Colors.blue[600]!, Colors.green[600]!],
                          ),
                          borderRadius: BorderRadius.circular(24),
                          boxShadow: [
                            BoxShadow(
                              color: Colors.black.withOpacity(0.1),
                              blurRadius: 10,
                              offset: Offset(0, 5),
                            ),
                          ],
                        ),
                        child: Icon(
                          Icons.favorite,
                          color: Colors.white,
                          size: 50,
                        ),
                      ),
                      SizedBox(height: 24),
                      
                      // Title
                      ShaderMask(
                        shaderCallback: (bounds) => LinearGradient(
                          colors: [Colors.blue[600]!, Colors.green[600]!],
                        ).createShader(bounds),
                        child: Text(
                          'HealthTrack',
                          style: TextStyle(
                            fontSize: 32,
                            fontWeight: FontWeight.bold,
                            color: Colors.white,
                          ),
                        ),
                      ),
                      SizedBox(height: 8),
                      
                      Text(
                        'Your Personal Health Assistant',
                        style: TextStyle(
                          fontSize: 18,
                          color: Colors.grey[600],
                        ),
                      ),
                      SizedBox(height: 4),
                      
                      Text(
                        'Track calories, monitor health, achieve your goals',
                        style: TextStyle(
                          fontSize: 14,
                          color: Colors.grey[500],
                        ),
                        textAlign: TextAlign.center,
                      ),
                      SizedBox(height: 40),
                      
                      // Features List
                      _buildFeatureCard(
                        icon: Icons.track_changes,
                        iconColor: Colors.blue[600]!,
                        title: 'Smart Calorie Tracking',
                        description: 'Advanced algorithms calculate your BMR, TDEE, and personalized calorie goals',
                      ),
                      SizedBox(height: 16),
                      
                      _buildFeatureCard(
                        icon: Icons.favorite,
                        iconColor: Colors.red[500]!,
                        title: 'Health Insights',
                        description: 'Track BMI, nutrition facts, and get personalized health recommendations',
                      ),
                      SizedBox(height: 16),
                      
                      _buildFeatureCard(
                        icon: Icons.flag,
                        iconColor: Colors.green[600]!,
                        title: 'Goal Achievement',
                        description: 'Set weight goals and track your progress with detailed analytics',
                      ),
                    ],
                  ),
                ),
                
                // Get Started Button
                Container(
                  width: double.infinity,
                  height: 56,
                  decoration: BoxDecoration(
                    gradient: LinearGradient(
                      colors: [Colors.blue[600]!, Colors.green[600]!],
                    ),
                    borderRadius: BorderRadius.circular(16),
                    boxShadow: [
                      BoxShadow(
                        color: Colors.blue.withOpacity(0.3),
                        blurRadius: 10,
                        offset: Offset(0, 5),
                      ),
                    ],
                  ),
                  child: Material(
                    color: Colors.transparent,
                    child: InkWell(
                      onTap: onGetStarted,
                      borderRadius: BorderRadius.circular(16),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Text(
                            'Get Started',
                            style: TextStyle(
                              color: Colors.white,
                              fontSize: 18,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                          SizedBox(width: 8),
                          Icon(
                            Icons.arrow_forward,
                            color: Colors.white,
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
                SizedBox(height: 16),
                
                Text(
                  'Join thousands of users on their health journey',
                  style: TextStyle(
                    color: Colors.grey[500],
                    fontSize: 12,
                  ),
                  textAlign: TextAlign.center,
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildFeatureCard({
    required IconData icon,
    required Color iconColor,
    required String title,
    required String description,
  }) {
    return Container(
      padding: EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.8),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: Colors.white.withOpacity(0.5)),
      ),
      child: Row(
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(
              color: Colors.grey[50],
              borderRadius: BorderRadius.circular(12),
            ),
            child: Icon(
              icon,
              color: iconColor,
              size: 24,
            ),
          ),
          SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.w600,
                    color: Colors.grey[800],
                  ),
                ),
                SizedBox(height: 4),
                Text(
                  description,
                  style: TextStyle(
                    fontSize: 12,
                    color: Colors.grey[600],
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// Health Dashboard Widget
class HealthDashboard extends StatelessWidget {
  final UserData userData;
  final double dailyCalorieGoal;
  final double todayCalories;
  final List<CalorieEntry> calorieEntries;

  const HealthDashboard({
    Key? key,
    required this.userData,
    required this.dailyCalorieGoal,
    required this.todayCalories,
    required this.calorieEntries,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    double remainingCalories = dailyCalorieGoal - todayCalories;
    double calorieProgress = (todayCalories / dailyCalorieGoal) * 100;
    double bmi = userData.weight / ((userData.height / 100) * (userData.height / 100));

    return SingleChildScrollView(
      padding: EdgeInsets.all(16),
      child: Column(
        children: [
          // Greeting Card
          Card(
            elevation: 2,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
            child: Padding(
              padding: EdgeInsets.all(20),
              child: Column(
                children: [
                  Text(
                    'Good ${_getTimeOfDay()}!',
                    style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
                  ),
                  SizedBox(height: 8),
                  Text(
                    'Let\'s track your health today',
                    style: TextStyle(color: Colors.grey[600]),
                  ),
                ],
              ),
            ),
          ),
          SizedBox(height: 16),
          
          // Calorie Progress Card
          Card(
            elevation: 2,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
            child: Padding(
              padding: EdgeInsets.all(20),
              child: Column(
                children: [
                  Row(
                    children: [
                      Icon(Icons.track_changes, color: Colors.blue[600]),
                      SizedBox(width: 8),
                      Text(
                        'Daily Calories',
                        style: TextStyle(fontSize: 18, fontWeight: FontWeight.w600),
                      ),
                      Spacer(),
                      Text(
                        DateTime.now().toString().split(' ')[0],
                        style: TextStyle(color: Colors.grey[500], fontSize: 12),
                      ),
                    ],
                  ),
                  SizedBox(height: 20),
                  
                  Text(
                    '${remainingCalories.abs().toInt()}',
                    style: TextStyle(
                      fontSize: 32,
                      fontWeight: FontWeight.bold,
                      color: remainingCalories >= 0 ? Colors.green[600] : Colors.red[600],
                    ),
                  ),
                  Text(
                    'kcal ${remainingCalories >= 0 ? "left" : "over"}',
                    style: TextStyle(color: Colors.grey[600]),
                  ),
                  SizedBox(height: 8),
                  Text(
                    '${todayCalories.toInt()} / ${dailyCalorieGoal.toInt()} calories',
                    style: TextStyle(color: Colors.grey[600]),
                  ),
                  SizedBox(height: 16),
                  
                  // Progress Bar
                  LinearProgressIndicator(
                    value: calorieProgress / 100,
                    backgroundColor: Colors.grey[200],
                    valueColor: AlwaysStoppedAnimation<Color>(
                      calorieProgress > 100 ? Colors.red : Colors.blue[600]!,
                    ),
                  ),
                  SizedBox(height: 8),
                  Text(
                    '${calorieProgress.toStringAsFixed(1)}% of daily goal',
                    style: TextStyle(color: Colors.grey[500], fontSize: 12),
                  ),
                ],
              ),
            ),
          ),
          SizedBox(height: 16),
          
          // Health Stats Row
          Row(
            children: [
              Expanded(
                child: Card(
                  elevation: 2,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                  child: Padding(
                    padding: EdgeInsets.all(16),
                    child: Column(
                      children: [
                        Row(
                          children: [
                            Icon(Icons.fitness_center, color: Colors.green[600], size: 18),
                            SizedBox(width: 4),
                            Text('BMI', style: TextStyle(color: Colors.grey[600], fontSize: 12)),
                          ],
                        ),
                        SizedBox(height: 8),
                        Text(
                          bmi.toStringAsFixed(1),
                          style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
                        ),
                        Text(
                          _getBMICategory(bmi),
                          style: TextStyle(color: Colors.grey[500], fontSize: 10),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
              SizedBox(width: 12),
              Expanded(
                child: Card(
                  elevation: 2,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                  child: Padding(
                    padding: EdgeInsets.all(16),
                    child: Column(
                      children: [
                        Row(
                          children: [
                            Icon(Icons.trending_up, color: Colors.purple[600], size: 18),
                            SizedBox(width: 4),
                            Text('Weight', style: TextStyle(color: Colors.grey[600], fontSize: 12)),
                          ],
                        ),
                        SizedBox(height: 8),
                        Text(
                          userData.weight.toStringAsFixed(0),
                          style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
                        ),
                        Text(
                          'kg',
                          style: TextStyle(color: Colors.grey[500], fontSize: 10),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  String _getTimeOfDay() {
    int hour = DateTime.now().hour;
    if (hour < 12) return 'Morning';
    if (hour < 17) return 'Afternoon';
    return 'Evening';
  }

  String _getBMICategory(double bmi) {
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  }
}

// Note: Additional widgets like CalorieTracker, FoodDatabase, and UserProfile
// would follow similar Flutter/Material Design patterns with Dart syntax