import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft,
  Users, 
  Star, 
  BookOpen, 
  Award,
  Calendar,
  Mail,
  MapPin,
  Linkedin,
  Twitter,
  Github,
  Globe,
  Edit,
  Plus,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  BarChart3
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockInstructors, mockStudentProgress, mockAssignments, mockSubmissions } from '../data/mockData';

export default function InstructorProfile() {
  const { id } = useParams<{ id: string }>();
  const { state } = useApp();
  const [activeTab, setActiveTab] = useState('overview');

  const instructor = mockInstructors.find(i => i.id === id);
  const isOwnProfile = state.user?.email === instructor?.email;
  const isAdmin = state.user?.role === 'admin';
  const canEdit = isOwnProfile || isAdmin;

  if (!instructor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Instructor Not Found</h2>
          <Link to="/instructors" className="text-blue-600 hover:text-blue-700">
            Back to Instructors
          </Link>
        </div>
      </div>
    );
  }

  // Get instructor's students
  const instructorStudents = mockStudentProgress.filter(progress => 
    instructor.coursesTeaching.includes(progress.courseId)
  );

  // Get instructor's assignments
  const instructorAssignments = mockAssignments.filter(assignment =>
    instructor.coursesTeaching.includes(assignment.courseId)
  );

  // Get submissions for instructor's assignments
  const instructorSubmissions = mockSubmissions.filter(submission =>
    instructorAssignments.some(assignment => assignment.id === submission.assignmentId)
  );

  const stats = [
    {
      icon: Users,
      label: 'Total Students',
      value: instructor.totalStudents,
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: BookOpen,
      label: 'Courses Teaching',
      value: instructor.coursesTeaching.length,
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Star,
      label: 'Average Rating',
      value: instructor.rating,
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      icon: Award,
      label: 'Achievements',
      value: instructor.achievements.length,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    ...(canEdit ? [
      { id: 'students', label: 'My Students', icon: Users },
      { id: 'assignments', label: 'Assignments', icon: FileText },
      { id: 'submissions', label: 'Submissions', icon: CheckCircle }
    ] : [])
  ];

  const renderOverview = () => (
    <div className="space-y-8">
      {/* About */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">About</h3>
        <p className="text-gray-600 leading-relaxed mb-6">{instructor.bio}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Experience</h4>
            <p className="text-gray-600">{instructor.experience}</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Education</h4>
            <p className="text-gray-600">{instructor.education}</p>
          </div>
        </div>
      </div>

      {/* Expertise */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Expertise</h3>
        <div className="flex flex-wrap gap-3">
          {instructor.expertise.map((skill, index) => (
            <span 
              key={index}
              className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Achievements</h3>
        <div className="space-y-3">
          {instructor.achievements.map((achievement, index) => (
            <div key={index} className="flex items-center space-x-3">
              <Award className="h-5 w-5 text-yellow-500" />
              <span className="text-gray-700">{achievement}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStudents = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-900">My Students ({instructorStudents.length})</h3>
        <div className="flex space-x-2">
          <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="all">All Students</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {instructorStudents.map((student) => (
          <div key={`${student.studentId}-${student.courseId}`} className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <img 
                  src={student.studentAvatar} 
                  alt={student.studentName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{student.studentName}</h4>
                  <p className="text-sm text-blue-600 font-medium">{student.courseName}</p>
                  <div className="mt-2 space-y-1 text-sm text-gray-600">
                    <p>Enrolled: {student.enrollmentDate.toLocaleDateString()}</p>
                    <p>Last Activity: {student.lastActivity.toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="flex items-center space-x-2 mb-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    student.status === 'completed' ? 'bg-green-100 text-green-800' :
                    student.status === 'active' ? 'bg-blue-100 text-blue-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {student.status}
                  </span>
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  Progress: {student.progress}%
                </div>
                <div className="bg-gray-200 rounded-full h-2 w-32">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${student.progress}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-lg font-bold text-gray-900">{student.assignmentsCompleted}/{student.totalAssignments}</div>
                  <div className="text-xs text-gray-600">Assignments</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-900">{student.averageScore}%</div>
                  <div className="text-xs text-gray-600">Avg Score</div>
                </div>
                <div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                    Update Grade
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAssignments = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-900">Assignments ({instructorAssignments.length})</h3>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Create Assignment</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {instructorAssignments.map((assignment) => {
          const submissions = instructorSubmissions.filter(s => s.assignmentId === assignment.id);
          const averageScore = submissions.length > 0 
            ? Math.round(submissions.reduce((acc, s) => acc + (s.score / s.maxScore * 100), 0) / submissions.length)
            : 0;
          
          return (
            <div key={assignment.id} className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">{assignment.title}</h4>
                <p className="text-sm text-gray-600 mb-2">{assignment.description}</p>
                <p className="text-xs text-blue-600 font-medium">{assignment.courseName}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                <div>
                  <span className="font-medium text-gray-700">Due Date:</span>
                  <p className="text-gray-600">{assignment.dueDate.toLocaleDateString()}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Max Score:</span>
                  <p className="text-gray-600">{assignment.maxScore}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">{submissions.length}</span> submissions
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">{averageScore}%</span> avg score
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderSubmissions = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-gray-900">Recent Submissions ({instructorSubmissions.length})</h3>
      
      <div className="space-y-4">
        {instructorSubmissions.map((submission) => {
          const assignment = instructorAssignments.find(a => a.id === submission.assignmentId);
          const percentage = Math.round((submission.score / submission.maxScore) * 100);
          
          return (
            <div key={submission.id} className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <img 
                    src={submission.userAvatar} 
                    alt={submission.userName}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{submission.userName}</h4>
                    <p className="text-sm text-gray-600 mb-1">{assignment?.title}</p>
                    <p className="text-xs text-blue-600">{assignment?.courseName}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Submitted {submission.submittedAt.toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-2xl font-bold text-gray-900">
                      {submission.score}/{submission.maxScore}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      percentage >= 90 ? 'bg-green-100 text-green-800' :
                      percentage >= 80 ? 'bg-blue-100 text-blue-800' :
                      percentage >= 70 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {percentage}%
                    </span>
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                    Grade & Feedback
                  </button>
                </div>
              </div>
              
              {submission.feedback && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Feedback:</span> {submission.feedback}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-8">
          <Link 
            to="/instructors"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Instructors
          </Link>
        </div>

        {/* Profile Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-6">
              <img 
                src={instructor.avatar} 
                alt={instructor.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-white/20"
              />
              <div>
                <h1 className="text-3xl font-bold mb-2">{instructor.name}</h1>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="h-5 w-5 text-yellow-300 fill-current" />
                    <span className="text-lg font-semibold">{instructor.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-5 w-5" />
                    <span>{instructor.totalStudents} students</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-5 w-5" />
                    <span>Joined {instructor.joinedDate.toLocaleDateString()}</span>
                  </div>
                </div>
                
                {/* Social Links */}
                <div className="flex space-x-4">
                  <a href={`mailto:${instructor.email}`} className="text-white/80 hover:text-white">
                    <Mail className="h-5 w-5" />
                  </a>
                  {instructor.socialLinks?.linkedin && (
                    <a href={instructor.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white">
                      <Linkedin className="h-5 w-5" />
                    </a>
                  )}
                  {instructor.socialLinks?.twitter && (
                    <a href={instructor.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white">
                      <Twitter className="h-5 w-5" />
                    </a>
                  )}
                  {instructor.socialLinks?.github && (
                    <a href={instructor.socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white">
                      <Github className="h-5 w-5" />
                    </a>
                  )}
                  {instructor.socialLinks?.website && (
                    <a href={instructor.socialLinks.website} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white">
                      <Globe className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
            
            {canEdit && (
              <button className="bg-white/20 text-white px-4 py-2 rounded-lg font-medium hover:bg-white/30 transition-colors flex items-center space-x-2">
                <Edit className="h-4 w-4" />
                <span>Edit Profile</span>
              </button>
            )}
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
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-lg mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
          <div className="p-6">
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'students' && renderStudents()}
            {activeTab === 'assignments' && renderAssignments()}
            {activeTab === 'submissions' && renderSubmissions()}
          </div>
        </div>
      </div>
    </div>
  );
}