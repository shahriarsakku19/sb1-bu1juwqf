import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Star, 
  BookOpen, 
  Award, 
  Plus,
  Search,
  Filter,
  MapPin,
  Calendar,
  Linkedin,
  Twitter,
  Github,
  Globe,
  Mail
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { mockInstructors } from '../data/mockData';

export default function Instructors() {
  const { state } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExpertise, setSelectedExpertise] = useState('');
  const [instructors, setInstructors] = useState(mockInstructors);

  const isAdmin = state.user?.role === 'admin';

  // Get unique expertise areas
  const expertiseAreas = Array.from(
    new Set(instructors.flatMap(instructor => instructor.expertise))
  ).sort();

  const filteredInstructors = instructors.filter(instructor => {
    const matchesSearch = instructor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         instructor.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         instructor.expertise.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesExpertise = !selectedExpertise || instructor.expertise.includes(selectedExpertise);
    
    return matchesSearch && matchesExpertise && instructor.isActive;
  });

  const handleDeleteInstructor = (instructorId: string) => {
    if (window.confirm('Are you sure you want to remove this instructor?')) {
      setInstructors(prev => prev.map(instructor => 
        instructor.id === instructorId 
          ? { ...instructor, isActive: false }
          : instructor
      ));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Meet Our Expert Instructors
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn from industry professionals with years of practical experience and passion for teaching
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search instructors by name, skills, or expertise..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Expertise Filter */}
            <div className="md:w-64">
              <select
                value={selectedExpertise}
                onChange={(e) => setSelectedExpertise(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Expertise</option>
                {expertiseAreas.map(skill => (
                  <option key={skill} value={skill}>{skill}</option>
                ))}
              </select>
            </div>

            {/* Admin Add Button */}
            {isAdmin && (
              <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <Plus className="h-5 w-5" />
                <span>Add Instructor</span>
              </button>
            )}
          </div>

          <div className="text-gray-600">
            Showing {filteredInstructors.length} of {instructors.filter(i => i.isActive).length} instructors
          </div>
        </div>

        {/* Instructors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredInstructors.map((instructor) => (
            <div key={instructor.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
                <div className="flex items-center space-x-4">
                  <img 
                    src={instructor.avatar} 
                    alt={instructor.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-white/20"
                  />
                  <div>
                    <h3 className="text-xl font-bold">{instructor.name}</h3>
                    <div className="flex items-center space-x-1 mt-1">
                      <Star className="h-4 w-4 text-yellow-300 fill-current" />
                      <span className="text-sm">{instructor.rating}</span>
                      <span className="text-sm text-blue-100">({instructor.totalStudents} students)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {instructor.bio}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <Users className="h-5 w-5 text-blue-600 mx-auto mb-1" />
                    <div className="text-lg font-bold text-gray-900">{instructor.totalStudents}</div>
                    <div className="text-xs text-gray-600">Students</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <BookOpen className="h-5 w-5 text-green-600 mx-auto mb-1" />
                    <div className="text-lg font-bold text-gray-900">{instructor.coursesTeaching.length}</div>
                    <div className="text-xs text-gray-600">Courses</div>
                  </div>
                </div>

                {/* Expertise */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Expertise</h4>
                  <div className="flex flex-wrap gap-1">
                    {instructor.expertise.slice(0, 4).map((skill, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                    {instructor.expertise.length > 4 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                        +{instructor.expertise.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex space-x-2">
                    {instructor.socialLinks?.linkedin && (
                      <a href={instructor.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700">
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                    {instructor.socialLinks?.twitter && (
                      <a href={instructor.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-500">
                        <Twitter className="h-4 w-4" />
                      </a>
                    )}
                    {instructor.socialLinks?.github && (
                      <a href={instructor.socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-gray-900">
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                    {instructor.socialLinks?.website && (
                      <a href={instructor.socialLinks.website} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-green-700">
                        <Globe className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <div className="text-xs text-gray-500">
                    Joined {instructor.joinedDate.toLocaleDateString()}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <Link
                    to={`/instructors/${instructor.id}`}
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg text-center font-medium hover:bg-blue-700 transition-colors"
                  >
                    View Profile
                  </Link>
                  {isAdmin && (
                    <button
                      onClick={() => handleDeleteInstructor(instructor.id)}
                      className="bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredInstructors.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No instructors found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search criteria or filters.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedExpertise('');
              }}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}