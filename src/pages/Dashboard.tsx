import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  Clock, 
  Award, 
  TrendingUp, 
  Calendar,
  Target,
  Play,
  CheckCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Dashboard() {
  const { state, toggleChat } = useApp();

  if (!state.user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please log in to access your dashboard</h2>
          <Link to="/login" className="text-blue-600 hover:text-blue-700">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  const enrolledCourses = state.courses.filter(course => 
    state.user!.enrolledCourses.includes(course.id)
  );

  const totalProgress = state.userProgress.reduce((acc, progress) => acc + progress.percentage, 0);
  const averageProgress = enrolledCourses.length > 0 ? Math.round(totalProgress / enrolledCourses.length) : 0;
  const completedCourses = state.userProgress.filter(p => p.percentage === 100).length;

  const stats = [
    {
      icon: BookOpen,
      label: 'Enrolled Courses',
      value: enrolledCourses.length,
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: TrendingUp,
      label: 'Average Progress',
      value: `${averageProgress}%`,
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Award,
      label: 'Completed',
      value: completedCourses,
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Target,
      label: 'Learning Streak',
      value: '7 days',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const upcomingTasks = [
    { title: 'Complete JavaScript Module 4', course: 'Complete JavaScript Mastery', dueDate: 'Today' },
    { title: 'Submit ML Project', course: 'AI & Machine Learning', dueDate: 'Tomorrow' },
    { title: 'Watch React Native Videos', course: 'Mobile Development', dueDate: 'This Week' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            {state.user.avatar ? (
              <img 
                src={state.user.avatar} 
                alt={state.user.name}
                className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
              />
            ) : (
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                {state.user.name.split(' ').map(n => n[0]).join('')}
              </div>
            )}
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back, {state.user.name}!
              </h1>
              <p className="text-gray-600">Continue your learning journey</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`bg-gradient-to-r ${stat.color} w-12 h-12 rounded-xl flex items-center justify-center`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Enrolled Courses */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">My Courses</h2>
                <Link 
                  to="/courses" 
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Browse More
                </Link>
              </div>

              {enrolledCourses.length > 0 ? (
                <div className="space-y-4">
                  {enrolledCourses.map((course) => {
                    const progress = state.userProgress.find(p => p.courseId === course.id);
                    return (
                      <div key={course.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start space-x-4">
                          <img 
                            src={course.image} 
                            alt={course.title}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 mb-1">{course.title}</h3>
                            <p className="text-sm text-gray-600 mb-2">{course.instructor}</p>
                            
                            {progress && (
                              <div className="mb-3">
                                <div className="flex justify-between text-sm mb-1">
                                  <span className="text-gray-600">Progress</span>
                                  <span className="font-medium">{progress.percentage}%</span>
                                </div>
                                <div className="bg-gray-200 rounded-full h-2">
                                  <div 
                                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                    style={{ width: `${progress.percentage}%` }}
                                  />
                                </div>
                              </div>
                            )}
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <span className="flex items-center space-x-1">
                                  <Clock className="h-4 w-4" />
                                  <span>{course.duration}</span>
                                </span>
                                <span className="flex items-center space-x-1">
                                  <BookOpen className="h-4 w-4" />
                                  <span>{course.difficulty}</span>
                                </span>
                              </div>
                              <Link
                                to={`/courses/${course.id}`}
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center space-x-1"
                              >
                                <Play className="h-3 w-3" />
                                <span>Continue</span>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No courses enrolled yet</h3>
                  <p className="text-gray-600 mb-6">Start your learning journey by enrolling in a course</p>
                  <Link
                    to="/courses"
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Browse Courses
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Tasks */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                Upcoming Tasks
              </h3>
              <div className="space-y-3">
                {upcomingTasks.map((task, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 text-sm mb-1">{task.title}</h4>
                    <p className="text-xs text-gray-600 mb-1">{task.course}</p>
                    <span className="text-xs text-blue-600 font-medium">{task.dueDate}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Goals */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Target className="h-5 w-5 mr-2 text-blue-600" />
                This Week's Goals
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-sm text-gray-700 line-through">Complete 2 course modules</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="h-5 w-5 border-2 border-gray-300 rounded-full" />
                  <span className="text-sm text-gray-700">Submit ML assignment</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="h-5 w-5 border-2 border-gray-300 rounded-full" />
                  <span className="text-sm text-gray-700">Practice coding problems</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
              <h3 className="text-lg font-bold mb-4">Need Help?</h3>
              <p className="text-blue-100 text-sm mb-4">
                Ask our AI assistant for personalized learning recommendations
              </p>
              <button 
                onClick={() => toggleChat(true)}
                className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium text-sm hover:bg-gray-100 transition-colors w-full"
              >
                Chat with AI
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}