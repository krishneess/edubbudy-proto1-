import { BookOpen, Users, Award, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Hero() {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl md:text-5xl mb-6">
              Learn Without Limits
            </h1>
            <p className="text-xl mb-8 text-purple-100">
              Start, switch, or advance your career with thousands of courses, Professional Certificates, and degrees from world-class universities and companies.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => navigate('/auth')}
                className="bg-white text-purple-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Get Started
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-purple-600 transition-colors">
                Explore Courses
              </button>
            </div>
          </div>

          {/* Right Stats */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 hover:bg-white/20 transition-colors">
              <BookOpen className="w-10 h-10 mb-3" />
              <div className="text-3xl mb-2">10,000+</div>
              <div className="text-purple-100">Courses</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 hover:bg-white/20 transition-colors">
              <Users className="w-10 h-10 mb-3" />
              <div className="text-3xl mb-2">50M+</div>
              <div className="text-purple-100">Students</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 hover:bg-white/20 transition-colors">
              <Award className="w-10 h-10 mb-3" />
              <div className="text-3xl mb-2">300+</div>
              <div className="text-purple-100">Certificates</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 hover:bg-white/20 transition-colors">
              <TrendingUp className="w-10 h-10 mb-3" />
              <div className="text-3xl mb-2">95%</div>
              <div className="text-purple-100">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}