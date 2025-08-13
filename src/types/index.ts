export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  enrolledCourses: string[];
  avatar?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  instructor: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: 'Web Development' | 'AI & Machine Learning' | 'Mobile Development' | 'Data Science' | 'DevOps';
  image: string;
  price: number;
  rating: number;
  studentsCount: number;
  syllabus: string[];
  learningOutcomes: string[];
  careerPaths: string[];
  prerequisites: string[];
  featured?: boolean;
}

export interface Progress {
  userId: string;
  courseId: string;
  completedModules: number;
  totalModules: number;
  percentage: number;
  lastAccessed: Date;
}

export interface ChatMessage {
  id: string;
  userId: string;
  message: string;
  response: string;
  timestamp: Date;
  type: 'course_recommendation' | 'general' | 'progress_inquiry';
}

export interface Assignment {
  id: string;
  title: string;
  courseId: string;
  courseName: string;
  description: string;
  maxScore: number;
  dueDate: Date;
  createdAt: Date;
}

export interface Submission {
  id: string;
  assignmentId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  score: number;
  maxScore: number;
  submittedAt: Date;
  feedback?: string;
}

export interface LeaderboardEntry {
  userId: string;
  userName: string;
  userAvatar?: string;
  totalScore: number;
  totalAssignments: number;
  averageScore: number;
  rank: number;
  coursesCompleted: number;
  badges: string[];
}

export interface Certificate {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  courseId: string;
  courseName: string;
  issueDate: Date;
  certificateNumber: string;
  status: 'pending' | 'issued' | 'revoked';
  finalScore: number;
  completionDate: Date;
}

export interface Instructor {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio: string;
  expertise: string[];
  experience: string;
  education: string;
  rating: number;
  totalStudents: number;
  coursesTeaching: string[];
  joinedDate: Date;
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    website?: string;
  };
  achievements: string[];
  isActive: boolean;
}

export interface StudentProgress {
  studentId: string;
  studentName: string;
  studentAvatar?: string;
  courseId: string;
  courseName: string;
  enrollmentDate: Date;
  progress: number;
  lastActivity: Date;
  assignmentsCompleted: number;
  totalAssignments: number;
  averageScore: number;
  status: 'active' | 'completed' | 'dropped';
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'mobile' | 'bank';
  name: string;
  icon: string;
  description: string;
}

export interface PaymentDetails {
  courseId: string;
  courseName: string;
  coursePrice: number;
  discount?: number;
  tax: number;
  total: number;
  paymentMethod: string;
  transactionId?: string;
}

export interface Transaction {
  id: string;
  userId: string;
  courseId: string;
  courseName: string;
  amount: number;
  paymentMethod: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  transactionId: string;
  createdAt: Date;
  completedAt?: Date;
}