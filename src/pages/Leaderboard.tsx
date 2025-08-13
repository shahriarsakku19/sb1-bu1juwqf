import React, { useState } from 'react';
import { 
  Trophy, 
  Medal, 
  Award, 
  TrendingUp, 
  Users, 
  Target,
  Crown,
  Star,
  BookOpen,
  Calendar,
  Filter,
  FileText,
  Download,
  Check,
  X,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockLeaderboard, mockSubmissions, mockAssignments, mockCertificates } from '../data/mockData';

export default function Leaderboard() {
  const { state } = useApp();
  const [activeTab, setActiveTab] = useState('overall');
  const [timeFilter, setTimeFilter] = useState('all');
  const [certificates, setCertificates] = useState(mockCertificates);
  
  // Check if user is authenticated
  const isAuthenticated = !!state.user;
  const isAdmin = state.user?.role === 'admin';

  const handleCertificateAction = (certificateId: string, action: 'approve' | 'reject') => {
    if (!isAdmin) return; // Only admin can perform certificate actions
    setCertificates(prev => prev.map(cert => 
      cert.id === certificateId 
        ? { ...cert, status: action === 'approve' ? 'issued' : 'revoked' as const }
        : cert
    ));
  };

  const generateCertificateNumber = (courseName: string) => {
    const courseCode = courseName.split(' ').map(word => word.charAt(0)).join('').toUpperCase();
    const year = new Date().getFullYear();
    const randomNum = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `SHIKHBO-${courseCode}-${year}-${randomNum}`;
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />;
      default:
        return <span className="text-lg font-bold text-gray-600">#{rank}</span>;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'from-yellow-400 to-yellow-600';
      case 2:
        return 'from-gray-300 to-gray-500';
      case 3:
        return 'from-amber-400 to-amber-600';
      default:
        return 'from-blue-400 to-blue-600';
    }
  };

  const getBadgeColor = (badge: string) => {
    const colors = {
      'Top Performer': 'bg-red-100 text-red-800',
      'AI Expert': 'bg-purple-100 text-purple-800',
      'Consistent Learner': 'bg-green-100 text-green-800',
      'JavaScript Pro': 'bg-yellow-100 text-yellow-800',
      'Data Wizard': 'bg-blue-100 text-blue-800',
      'Creative Thinker': 'bg-pink-100 text-pink-800',
      'Rising Star': 'bg-orange-100 text-orange-800',
      'Multi-skilled': 'bg-indigo-100 text-indigo-800',
      'Dedicated Student': 'bg-teal-100 text-teal-800'
    };
    return colors[badge as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const topThree = mockLeaderboard.slice(0, 3);
  const restOfLeaderboard = mockLeaderboard.slice(3);

  const recentSubmissions = mockSubmissions
    .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
    .slice(0, 5);

  const stats = [
    {
      icon: Users,
      label: 'Total Students',
      value: mockLeaderboard.length,
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Target,
      label: 'Assignments Completed',
      value: mockSubmissions.length,
      color: 'from-green-500 to-green-600'
    },
    {
      icon: BookOpen,
      label: 'Active Assignments',
      value: mockAssignments.length,
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: TrendingUp,
      label: 'Average Score',
      value: '87.2%',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 flex items-center justify-center">
            <Trophy className="h-10 w-10 text-yellow-500 mr-3" />
            Student Leaderboard
          </h1>
          <p className="text-xl text-gray-600">
            Celebrate achievements and track progress across all courses
          </p>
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
              {[
                { id: 'overall', label: 'Overall Ranking', icon: Trophy },
                ...(isAuthenticated ? [
                  { id: 'recent', label: 'Recent Submissions', icon: Calendar },
                  { id: 'assignments', label: 'Assignments', icon: BookOpen },
                  { id: 'certificates', label: 'Certificates', icon: FileText }
                ] : [])
              ].map((tab) => (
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
            {activeTab === 'overall' && (
              <div className="space-y-8">
                {/* Top 3 Podium */}
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Top Performers</h3>
                  <div className="flex justify-center items-end space-x-8">
                    {/* 2nd Place */}
                    <div className="text-center">
                      <div className="relative mb-4">
                        <img 
                          src={topThree[1]?.userAvatar} 
                          alt={topThree[1]?.userName}
                          className="w-20 h-20 rounded-full object-cover mx-auto border-4 border-gray-300"
                        />
                        <div className="absolute -top-2 -right-2 bg-gray-400 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                          2
                        </div>
                      </div>
                      <h4 className="font-semibold text-gray-900">{topThree[1]?.userName}</h4>
                      <p className="text-sm text-gray-600">{topThree[1]?.averageScore}% avg</p>
                      <div className="bg-gray-300 h-24 w-24 mx-auto mt-4 rounded-t-lg flex items-end justify-center pb-2">
                        <Medal className="h-6 w-6 text-gray-600" />
                      </div>
                    </div>

                    {/* 1st Place */}
                    <div className="text-center">
                      <div className="relative mb-4">
                        <img 
                          src={topThree[0]?.userAvatar} 
                          alt={topThree[0]?.userName}
                          className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-yellow-400"
                        />
                        <div className="absolute -top-2 -right-2 bg-yellow-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                          1
                        </div>
                      </div>
                      <h4 className="font-semibold text-gray-900">{topThree[0]?.userName}</h4>
                      <p className="text-sm text-gray-600">{topThree[0]?.averageScore}% avg</p>
                      <div className="bg-yellow-400 h-32 w-24 mx-auto mt-4 rounded-t-lg flex items-end justify-center pb-2">
                        <Crown className="h-6 w-6 text-yellow-800" />
                      </div>
                    </div>

                    {/* 3rd Place */}
                    <div className="text-center">
                      <div className="relative mb-4">
                        <img 
                          src={topThree[2]?.userAvatar} 
                          alt={topThree[2]?.userName}
                          className="w-20 h-20 rounded-full object-cover mx-auto border-4 border-amber-400"
                        />
                        <div className="absolute -top-2 -right-2 bg-amber-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                          3
                        </div>
                      </div>
                      <h4 className="font-semibold text-gray-900">{topThree[2]?.userName}</h4>
                      <p className="text-sm text-gray-600">{topThree[2]?.averageScore}% avg</p>
                      <div className="bg-amber-500 h-20 w-24 mx-auto mt-4 rounded-t-lg flex items-end justify-center pb-2">
                        <Award className="h-6 w-6 text-amber-800" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Full Leaderboard */}
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900">Complete Rankings</h3>
                  {!isAuthenticated && (
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
                      <p className="text-blue-800 text-sm">
                        <strong>Note:</strong> You're viewing the public leaderboard. 
                        <a href="/login" className="text-blue-600 hover:text-blue-700 underline ml-1">
                          Login or sign up
                        </a> to access detailed performance data, assignments, and certificates.
                      </p>
                    </div>
                  )}
                  {mockLeaderboard.map((entry, index) => (
                    <div key={entry.userId} className={`bg-white border-2 rounded-xl p-6 transition-all duration-300 hover:shadow-lg ${
                      index < 3 ? 'border-yellow-200 bg-gradient-to-r from-yellow-50 to-orange-50' : 'border-gray-200'
                    }`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center justify-center w-12 h-12">
                            {getRankIcon(entry.rank)}
                          </div>
                          <img 
                            src={entry.userAvatar} 
                            alt={entry.userName}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div>
                            <h4 className="font-semibold text-gray-900">{entry.userName}</h4>
                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                              <span>{isAuthenticated ? `${entry.totalAssignments} assignments` : 'Assignments: Hidden'}</span>
                              <span>{isAuthenticated ? `${entry.coursesCompleted} completed` : 'Courses: Hidden'}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-6">
                          <div className="text-right">
                            <div className="text-2xl font-bold text-gray-900">{entry.averageScore}%</div>
                            <div className="text-sm text-gray-600">Average Score</div>
                          </div>
                          {isAuthenticated && (
                            <div className="text-right">
                              <div className="text-lg font-semibold text-blue-600">{entry.totalScore}</div>
                              <div className="text-sm text-gray-600">Total Points</div>
                            </div>
                          )}
                        </div>
                      </div>

                      {entry.badges.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {entry.badges.map((badge, badgeIndex) => (
                            <span 
                              key={badgeIndex}
                              className={`px-3 py-1 rounded-full text-xs font-medium ${getBadgeColor(badge)}`}
                            >
                              {badge}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'recent' && isAuthenticated && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900">Recent Submissions</h3>
                <div className="space-y-4">
                  {recentSubmissions.map((submission) => {
                    const assignment = mockAssignments.find(a => a.id === submission.assignmentId);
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
                              <p className="text-xs text-gray-500">{assignment?.courseName}</p>
                              <p className="text-xs text-gray-500">
                                Submitted {new Date(submission.submittedAt).toLocaleDateString()}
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
                            {submission.feedback && (
                              <p className="text-sm text-gray-600 max-w-xs">{submission.feedback}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'assignments' && isAuthenticated && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900">All Assignments</h3>
                  {isAdmin && (
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                      Create Assignment
                    </button>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {mockAssignments.map((assignment) => {
                    const submissions = mockSubmissions.filter(s => s.assignmentId === assignment.id);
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
                        
                        <div className="flex items-center justify-between text-sm">
                          <div className="space-y-1">
                            <p className="text-gray-600">
                              <span className="font-medium">Due:</span> {new Date(assignment.dueDate).toLocaleDateString()}
                            </p>
                            <p className="text-gray-600">
                              <span className="font-medium">Max Score:</span> {assignment.maxScore}
                            </p>
                          </div>
                          <div className="text-right space-y-1">
                            <p className="text-gray-600">
                              <span className="font-medium">{submissions.length}</span> submissions
                            </p>
                            <p className="text-gray-600">
                              <span className="font-medium">{averageScore}%</span> avg score
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'certificates' && isAuthenticated && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900">Certificate Management</h3>
                  {isAdmin && (
                    <div className="flex space-x-2">
                      <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option value="all">All Certificates</option>
                        <option value="pending">Pending Approval</option>
                        <option value="issued">Issued</option>
                        <option value="revoked">Revoked</option>
                      </select>
                    </div>
                  )}
                </div>

                {/* Certificate Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-blue-600 font-medium">Total Issued</p>
                        <p className="text-2xl font-bold text-blue-900">
                          {certificates.filter(c => c.status === 'issued').length}
                        </p>
                      </div>
                      <FileText className="h-8 w-8 text-blue-600" />
                    </div>
                  </div>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-yellow-600 font-medium">Pending</p>
                        <p className="text-2xl font-bold text-yellow-900">
                          {certificates.filter(c => c.status === 'pending').length}
                        </p>
                      </div>
                      <AlertCircle className="h-8 w-8 text-yellow-600" />
                    </div>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-green-600 font-medium">This Month</p>
                        <p className="text-2xl font-bold text-green-900">
                          {certificates.filter(c => 
                            new Date(c.issueDate).getMonth() === new Date().getMonth()
                          ).length}
                        </p>
                      </div>
                      <Calendar className="h-8 w-8 text-green-600" />
                    </div>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-purple-600 font-medium">Avg Score</p>
                        <p className="text-2xl font-bold text-purple-900">
                          {Math.round(certificates.reduce((acc, c) => acc + c.finalScore, 0) / certificates.length)}%
                        </p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-purple-600" />
                    </div>
                  </div>
                </div>

                {/* Certificates List */}
                <div className="space-y-4">
                  {certificates.map((certificate) => (
                    <div key={certificate.id} className={`border-2 rounded-xl p-6 transition-all duration-300 ${
                      certificate.status === 'pending' ? 'border-yellow-200 bg-yellow-50' :
                      certificate.status === 'issued' ? 'border-green-200 bg-green-50' :
                      'border-red-200 bg-red-50'
                    }`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4">
                          <img 
                            src={certificate.userAvatar} 
                            alt={certificate.userName}
                            className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md"
                          />
                          <div>
                            <h4 className="font-bold text-gray-900 text-lg">{certificate.userName}</h4>
                            <p className="text-blue-600 font-semibold">{certificate.courseName}</p>
                            <div className="mt-2 space-y-1 text-sm text-gray-600">
                              <p><span className="font-medium">Final Score:</span> {certificate.finalScore}%</p>
                              <p><span className="font-medium">Completed:</span> {new Date(certificate.completionDate).toLocaleDateString()}</p>
                              <p><span className="font-medium">Certificate #:</span> {certificate.certificateNumber}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-3">
                          <div className="text-right">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              certificate.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              certificate.status === 'issued' ? 'bg-green-100 text-green-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {certificate.status === 'pending' ? 'Pending Approval' :
                               certificate.status === 'issued' ? 'Issued' : 'Revoked'}
                            </span>
                            {certificate.status === 'issued' && (
                              <p className="text-xs text-gray-500 mt-1">
                                Issued: {new Date(certificate.issueDate).toLocaleDateString()}
                              </p>
                            )}
                          </div>

                          {isAdmin && certificate.status === 'pending' && (
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleCertificateAction(certificate.id, 'approve')}
                                className="bg-green-600 text-white p-2 rounded-lg hover:bg-green-700 transition-colors"
                                title="Approve Certificate"
                              >
                                <Check className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleCertificateAction(certificate.id, 'reject')}
                                className="bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition-colors"
                                title="Reject Certificate"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </div>
                          )}

                          {certificate.status === 'issued' && (
                            <button 
                              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                              disabled={!isAuthenticated}
                              title={!isAuthenticated ? "Login required to download certificates" : "Download certificate"}
                            >
                              <Download className="h-4 w-4" />
                              <span>{isAuthenticated ? 'Download' : 'Login Required'}</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {certificate.status === 'issued' && (
                        <div className="mt-4 p-4 bg-white rounded-lg border border-gray-200">
                          <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                            <div className="flex items-center space-x-1">
                              <Award className="h-4 w-4 text-gold-500" />
                              <span>Certificate of Completion</span>
                            </div>
                            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                            <span>Shikhbo.AI Platform</span>
                            <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                            <span>Verified Achievement</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {certificates.length === 0 && (
                  <div className="text-center py-12">
                    <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No certificates found</h3>
                    <p className="text-gray-600">Certificates will appear here when students complete courses.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}