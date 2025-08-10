import React from 'react';
import { ArrowRight, Heart, Activity, Target, Users } from 'lucide-react';

interface WelcomePageProps {
  onGetStarted: () => void;
}

export function WelcomePage({ onGetStarted }: WelcomePageProps) {
  const features = [
    {
      icon: <Activity className="text-blue-600" size={32} />,
      title: 'Smart Calorie Tracking',
      description: 'Advanced algorithms calculate your BMR, TDEE, and personalized calorie goals'
    },
    {
      icon: <Heart className="text-red-500" size={32} />,
      title: 'Health Insights',
      description: 'Track BMI, nutrition facts, and get personalized health recommendations'
    },
    {
      icon: <Target className="text-green-600" size={32} />,
      title: 'Goal Achievement',
      description: 'Set weight goals and track your progress with detailed analytics'
    },
    {
      icon: <Users className="text-purple-600" size={32} />,
      title: 'Expert Database',
      description: 'Access comprehensive food database with nutritional information'
    }
  ];

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex flex-col">
      {/* Header */}
      <div className="flex-1 flex flex-col justify-center px-6">
        {/* Logo/Icon */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Heart className="text-white" size={40} />
          </div>
          <h1 className="text-4xl mb-3 bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            HealthTrack
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Your Personal Health Assistant
          </p>
          <p className="text-gray-500 mt-2">
            Track calories, monitor health, achieve your goals
          </p>
        </div>

        {/* Features */}
        <div className="space-y-6 mb-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-white/50"
              style={{ 
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
              }}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center">
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg mb-2 text-gray-800">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Statistics */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-sm border border-white/50">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl text-blue-600 mb-1">10k+</div>
              <div className="text-xs text-gray-600">Foods Tracked</div>
            </div>
            <div>
              <div className="text-2xl text-green-600 mb-1">95%</div>
              <div className="text-xs text-gray-600">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-2xl text-purple-600 mb-1">24/7</div>
              <div className="text-xs text-gray-600">Health Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="p-6 pb-8">
        <button
          onClick={onGetStarted}
          className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white p-4 rounded-2xl shadow-lg active:scale-95 transition-all duration-200 flex items-center justify-center space-x-3"
        >
          <span className="text-lg">Get Started</span>
          <ArrowRight size={24} />
        </button>
        
        <div className="text-center mt-4">
          <p className="text-gray-500 text-sm">
            Join thousands of users on their health journey
          </p>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}