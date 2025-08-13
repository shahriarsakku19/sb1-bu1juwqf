import { Course, User, Progress, Assignment, Submission, LeaderboardEntry, Certificate } from '../types';
import { Instructor, StudentProgress } from '../types';

// Mock transactions for payment history
export const mockTransactions = [
  {
    id: '1',
    userId: '1',
    courseId: '1',
    courseName: 'Complete JavaScript Mastery',
    amount: 2500,
    paymentMethod: 'bKash',
    status: 'completed' as const,
    transactionId: 'TXN123456789',
    createdAt: new Date('2024-01-10'),
    completedAt: new Date('2024-01-10')
  },
  {
    id: '2',
    userId: '1',
    courseId: '2',
    courseName: 'AI & Machine Learning Fundamentals',
    amount: 4500,
    paymentMethod: 'card',
    status: 'completed' as const,
    transactionId: 'TXN987654321',
    createdAt: new Date('2024-01-15'),
    completedAt: new Date('2024-01-15')
  }
];

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Complete JavaScript Mastery',
    description: 'Master JavaScript from basics to advanced concepts with practical projects',
    fullDescription: 'Comprehensive JavaScript course covering ES6+, DOM manipulation, async programming, and modern frameworks. Build real-world projects including a task manager, weather app, and e-commerce site.',
    instructor: 'Rafiq Ahmed',
    duration: '12 weeks',
    difficulty: 'Beginner',
    category: 'Web Development',
    image: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg',
    price: 2500,
    rating: 4.8,
    studentsCount: 1245,
    syllabus: [
      'JavaScript Fundamentals',
      'DOM Manipulation',
      'ES6+ Features',
      'Async Programming',
      'API Integration',
      'Project Development'
    ],
    learningOutcomes: [
      'Build interactive web applications',
      'Master modern JavaScript concepts',
      'Integrate APIs and handle data',
      'Develop problem-solving skills'
    ],
    careerPaths: ['Frontend Developer', 'Full Stack Developer', 'Web Developer'],
    prerequisites: ['Basic HTML & CSS knowledge'],
    featured: true
  },
  {
    id: '2',
    title: 'AI & Machine Learning Fundamentals',
    description: 'Start your AI journey with practical Python and machine learning concepts',
    fullDescription: 'Dive into the world of artificial intelligence and machine learning. Learn Python, data analysis, and build your first ML models with real-world datasets.',
    instructor: 'Dr. Fatema Khan',
    duration: '16 weeks',
    difficulty: 'Intermediate',
    category: 'AI & Machine Learning',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg',
    price: 4500,
    rating: 4.9,
    studentsCount: 892,
    syllabus: [
      'Python for Data Science',
      'Data Analysis with Pandas',
      'Machine Learning Basics',
      'Deep Learning Introduction',
      'Natural Language Processing',
      'Computer Vision Basics'
    ],
    learningOutcomes: [
      'Build ML models from scratch',
      'Analyze complex datasets',
      'Implement AI solutions',
      'Understand neural networks'
    ],
    careerPaths: ['Data Scientist', 'ML Engineer', 'AI Developer'],
    prerequisites: ['Basic programming knowledge', 'Mathematics foundation'],
    featured: true
  },
  {
    id: '3',
    title: 'React Native Mobile Development',
    description: 'Build cross-platform mobile apps with React Native and JavaScript',
    fullDescription: 'Create stunning mobile applications for both iOS and Android using React Native. Learn navigation, state management, and publish apps to app stores.',
    instructor: 'Shakib Hassan',
    duration: '10 weeks',
    difficulty: 'Intermediate',
    category: 'Mobile Development',
    image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg',
    price: 3500,
    rating: 4.7,
    studentsCount: 654,
    syllabus: [
      'React Native Fundamentals',
      'Navigation & Routing',
      'State Management',
      'Native Modules',
      'App Store Deployment',
      'Performance Optimization'
    ],
    learningOutcomes: [
      'Develop cross-platform mobile apps',
      'Implement complex UI components',
      'Handle device features and APIs',
      'Deploy apps to app stores'
    ],
    careerPaths: ['Mobile Developer', 'React Native Developer', 'App Developer'],
    prerequisites: ['JavaScript knowledge', 'React basics'],
    featured: true
  },
  {
    id: '4',
    title: 'Data Science with Python',
    description: 'Analyze data, create visualizations, and build predictive models',
    fullDescription: 'Comprehensive data science course covering data analysis, visualization, statistics, and machine learning with Python, Pandas, and Scikit-learn.',
    instructor: 'Nusrat Jahan',
    duration: '14 weeks',
    difficulty: 'Intermediate',
    category: 'Data Science',
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg',
    price: 4000,
    rating: 4.8,
    studentsCount: 789,
    syllabus: [
      'Python Data Analysis',
      'Data Visualization',
      'Statistical Analysis',
      'Machine Learning',
      'Big Data Processing',
      'Project Portfolio'
    ],
    learningOutcomes: [
      'Analyze complex datasets',
      'Create compelling visualizations',
      'Build predictive models',
      'Present data-driven insights'
    ],
    careerPaths: ['Data Scientist', 'Data Analyst', 'Business Intelligence Developer'],
    prerequisites: ['Basic Python knowledge', 'Statistics fundamentals']
  },
  {
    id: '5',
    title: 'Full Stack Web Development',
    description: 'Master both frontend and backend development with modern technologies',
    fullDescription: 'Complete full-stack development course using React, Node.js, Express, and MongoDB. Build and deploy scalable web applications.',
    instructor: 'Karim Rahman',
    duration: '20 weeks',
    difficulty: 'Advanced',
    category: 'Web Development',
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg',
    price: 5500,
    rating: 4.9,
    studentsCount: 432,
    syllabus: [
      'Frontend with React',
      'Backend with Node.js',
      'Database Design',
      'API Development',
      'Authentication & Security',
      'Deployment & DevOps'
    ],
    learningOutcomes: [
      'Build complete web applications',
      'Design scalable architectures',
      'Implement secure authentication',
      'Deploy to cloud platforms'
    ],
    careerPaths: ['Full Stack Developer', 'Software Engineer', 'Technical Lead'],
    prerequisites: ['HTML, CSS, JavaScript', 'Basic programming concepts']
  },
  {
    id: '6',
    title: 'DevOps & Cloud Computing',
    description: 'Learn modern DevOps practices and cloud deployment strategies',
    fullDescription: 'Master DevOps tools and practices including Docker, Kubernetes, CI/CD pipelines, and cloud platforms like AWS and Azure.',
    instructor: 'Tanvir Islam',
    duration: '12 weeks',
    difficulty: 'Advanced',
    category: 'DevOps',
    image: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg',
    price: 4500,
    rating: 4.7,
    studentsCount: 321,
    syllabus: [
      'DevOps Fundamentals',
      'Containerization with Docker',
      'Kubernetes Orchestration',
      'CI/CD Pipelines',
      'Cloud Platforms',
      'Monitoring & Logging'
    ],
    learningOutcomes: [
      'Implement DevOps workflows',
      'Deploy scalable applications',
      'Manage cloud infrastructure',
      'Automate development processes'
    ],
    careerPaths: ['DevOps Engineer', 'Cloud Architect', 'Site Reliability Engineer'],
    prerequisites: ['Linux basics', 'Programming experience', 'System administration']
  }
];

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Ahmed Rahman',
    email: 'ahmed@example.com',
    role: 'student',
    enrolledCourses: ['1', '2'],
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=150'
  },
  {
    id: '2',
    name: 'Admin User',
    email: 'admin@shikhbo.ai',
    role: 'admin',
    enrolledCourses: []
  }
];

export const mockProgress: Progress[] = [
  {
    userId: '1',
    courseId: '1',
    completedModules: 3,
    totalModules: 6,
    percentage: 50,
    lastAccessed: new Date('2024-01-15')
  },
  {
    userId: '1',
    courseId: '2',
    completedModules: 1,
    totalModules: 6,
    percentage: 17,
    lastAccessed: new Date('2024-01-10')
  }
];

export const mockAssignments: Assignment[] = [
  {
    id: '1',
    title: 'JavaScript Fundamentals Quiz',
    courseId: '1',
    courseName: 'Complete JavaScript Mastery',
    description: 'Test your understanding of JavaScript basics, variables, functions, and control structures.',
    maxScore: 100,
    dueDate: new Date('2024-02-15'),
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    title: 'Build a Todo App',
    courseId: '1',
    courseName: 'Complete JavaScript Mastery',
    description: 'Create a fully functional todo application using vanilla JavaScript.',
    maxScore: 150,
    dueDate: new Date('2024-02-20'),
    createdAt: new Date('2024-01-18')
  },
  {
    id: '3',
    title: 'Machine Learning Model Implementation',
    courseId: '2',
    courseName: 'AI & Machine Learning Fundamentals',
    description: 'Implement a linear regression model using Python and scikit-learn.',
    maxScore: 200,
    dueDate: new Date('2024-02-25'),
    createdAt: new Date('2024-01-20')
  },
  {
    id: '4',
    title: 'Data Visualization Project',
    courseId: '4',
    courseName: 'Data Science with Python',
    description: 'Create interactive visualizations using matplotlib and seaborn.',
    maxScore: 120,
    dueDate: new Date('2024-02-28'),
    createdAt: new Date('2024-01-22')
  }
];

export const mockSubmissions: Submission[] = [
  {
    id: '1',
    assignmentId: '1',
    userId: '1',
    userName: 'Ahmed Rahman',
    userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=150',
    score: 95,
    maxScore: 100,
    submittedAt: new Date('2024-02-10'),
    feedback: 'Excellent work! Great understanding of JavaScript fundamentals.'
  },
  {
    id: '2',
    assignmentId: '2',
    userId: '1',
    userName: 'Ahmed Rahman',
    userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=150',
    score: 140,
    maxScore: 150,
    submittedAt: new Date('2024-02-18'),
    feedback: 'Well-structured code with good functionality. Minor improvements needed in error handling.'
  },
  {
    id: '3',
    assignmentId: '1',
    userId: '3',
    userName: 'Fatema Khan',
    userAvatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?w=150',
    score: 88,
    maxScore: 100,
    submittedAt: new Date('2024-02-12'),
    feedback: 'Good understanding of concepts. Work on code optimization.'
  },
  {
    id: '4',
    assignmentId: '3',
    userId: '4',
    userName: 'Rashid Ahmed',
    userAvatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=150',
    score: 185,
    maxScore: 200,
    submittedAt: new Date('2024-02-23'),
    feedback: 'Outstanding implementation! Shows deep understanding of ML concepts.'
  },
  {
    id: '5',
    assignmentId: '4',
    userId: '5',
    userName: 'Nusrat Jahan',
    userAvatar: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?w=150',
    score: 110,
    maxScore: 120,
    submittedAt: new Date('2024-02-26'),
    feedback: 'Creative visualizations with good insights. Excellent work!'
  }
];

// Generate additional mock users for leaderboard
export const mockLeaderboardUsers: User[] = [
  ...mockUsers,
  {
    id: '3',
    name: 'Fatema Khan',
    email: 'fatema@example.com',
    role: 'student',
    enrolledCourses: ['1', '2'],
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?w=150'
  },
  {
    id: '4',
    name: 'Rashid Ahmed',
    email: 'rashid@example.com',
    role: 'student',
    enrolledCourses: ['2', '4'],
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=150'
  },
  {
    id: '5',
    name: 'Nusrat Jahan',
    email: 'nusrat@example.com',
    role: 'student',
    enrolledCourses: ['4', '5'],
    avatar: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?w=150'
  },
  {
    id: '6',
    name: 'Karim Hassan',
    email: 'karim@example.com',
    role: 'student',
    enrolledCourses: ['1', '3', '5'],
    avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?w=150'
  },
  {
    id: '7',
    name: 'Salma Begum',
    email: 'salma@example.com',
    role: 'student',
    enrolledCourses: ['2', '3'],
    avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?w=150'
  }
];

export const mockLeaderboard: LeaderboardEntry[] = [
  {
    userId: '4',
    userName: 'Rashid Ahmed',
    userAvatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=150',
    totalScore: 185,
    totalAssignments: 1,
    averageScore: 92.5,
    rank: 1,
    coursesCompleted: 1,
    badges: ['Top Performer', 'AI Expert']
  },
  {
    userId: '1',
    userName: 'Ahmed Rahman',
    userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=150',
    totalScore: 235,
    totalAssignments: 2,
    averageScore: 91.8,
    rank: 2,
    coursesCompleted: 0,
    badges: ['Consistent Learner', 'JavaScript Pro']
  },
  {
    userId: '5',
    userName: 'Nusrat Jahan',
    userAvatar: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?w=150',
    totalScore: 110,
    totalAssignments: 1,
    averageScore: 91.7,
    rank: 3,
    coursesCompleted: 1,
    badges: ['Data Wizard', 'Creative Thinker']
  },
  {
    userId: '3',
    userName: 'Fatema Khan',
    userAvatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?w=150',
    totalScore: 88,
    totalAssignments: 1,
    averageScore: 88.0,
    rank: 4,
    coursesCompleted: 0,
    badges: ['Rising Star']
  },
  {
    userId: '6',
    userName: 'Karim Hassan',
    userAvatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?w=150',
    totalScore: 165,
    totalAssignments: 2,
    averageScore: 82.5,
    rank: 5,
    coursesCompleted: 1,
    badges: ['Multi-skilled']
  },
  {
    userId: '7',
    userName: 'Salma Begum',
    userAvatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?w=150',
    totalScore: 145,
    totalAssignments: 2,
    averageScore: 72.5,
    rank: 6,
    coursesCompleted: 0,
    badges: ['Dedicated Student']
  }
];

export const mockCertificates: Certificate[] = [
  {
    id: '1',
    userId: '4',
    userName: 'Rashid Ahmed',
    userAvatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=150',
    courseId: '2',
    courseName: 'AI & Machine Learning Fundamentals',
    issueDate: new Date('2024-01-25'),
    certificateNumber: 'SHIKHBO-AI-2024-001',
    status: 'issued',
    finalScore: 92.5,
    completionDate: new Date('2024-01-20')
  },
  {
    id: '2',
    userId: '5',
    userName: 'Nusrat Jahan',
    userAvatar: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?w=150',
    courseId: '4',
    courseName: 'Data Science with Python',
    issueDate: new Date('2024-01-28'),
    certificateNumber: 'SHIKHBO-DS-2024-001',
    status: 'issued',
    finalScore: 91.7,
    completionDate: new Date('2024-01-26')
  },
  {
    id: '3',
    userId: '6',
    userName: 'Karim Hassan',
    userAvatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?w=150',
    courseId: '5',
    courseName: 'Full Stack Web Development',
    issueDate: new Date(),
    certificateNumber: 'SHIKHBO-FS-2024-001',
    status: 'pending',
    finalScore: 88.3,
    completionDate: new Date('2024-01-30')
  },
  {
    id: '4',
    userId: '1',
    userName: 'Ahmed Rahman',
    userAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=150',
    courseId: '1',
    courseName: 'Complete JavaScript Mastery',
    issueDate: new Date(),
    certificateNumber: 'SHIKHBO-JS-2024-001',
    status: 'pending',
    finalScore: 94.2,
    completionDate: new Date('2024-02-01')
  }
];

export const mockInstructors: Instructor[] = [
  {
    id: '1',
    name: 'Rafiq Ahmed',
    email: 'rafiq@shikhbo.ai',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=150',
    bio: 'Senior Full Stack Developer with 8+ years of experience in JavaScript, React, and Node.js. Passionate about teaching and helping students build real-world applications.',
    expertise: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Express.js', 'TypeScript'],
    experience: '8+ years in software development',
    education: 'M.S. Computer Science, BUET',
    rating: 4.9,
    totalStudents: 1245,
    coursesTeaching: ['1'],
    joinedDate: new Date('2023-01-15'),
    socialLinks: {
      linkedin: 'https://linkedin.com/in/rafiqahmed',
      github: 'https://github.com/rafiqahmed',
      website: 'https://rafiqahmed.dev'
    },
    achievements: ['Top Rated Instructor', 'Student Choice Award 2023', '1000+ Students Taught'],
    isActive: true
  },
  {
    id: '2',
    name: 'Dr. Fatema Khan',
    email: 'fatema@shikhbo.ai',
    avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?w=150',
    bio: 'AI Research Scientist and Machine Learning expert with PhD in Computer Science. Specializes in deep learning, NLP, and computer vision.',
    expertise: ['Python', 'TensorFlow', 'PyTorch', 'Machine Learning', 'Deep Learning', 'NLP'],
    experience: '10+ years in AI research',
    education: 'Ph.D. Computer Science, MIT',
    rating: 4.95,
    totalStudents: 892,
    coursesTeaching: ['2'],
    joinedDate: new Date('2023-02-01'),
    socialLinks: {
      linkedin: 'https://linkedin.com/in/fatemakhan',
      twitter: 'https://twitter.com/fatemakhan_ai'
    },
    achievements: ['AI Excellence Award', 'Research Publication: 50+ Papers', 'Google AI Grant Recipient'],
    isActive: true
  },
  {
    id: '3',
    name: 'Shakib Hassan',
    email: 'shakib@shikhbo.ai',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=150',
    bio: 'Mobile App Developer with expertise in React Native and Flutter. Built 20+ mobile apps with millions of downloads.',
    expertise: ['React Native', 'Flutter', 'iOS', 'Android', 'JavaScript', 'Dart'],
    experience: '6+ years in mobile development',
    education: 'B.S. Software Engineering, NSU',
    rating: 4.8,
    totalStudents: 654,
    coursesTeaching: ['3'],
    joinedDate: new Date('2023-03-10'),
    socialLinks: {
      linkedin: 'https://linkedin.com/in/shakibhassan',
      github: 'https://github.com/shakibhassan'
    },
    achievements: ['Mobile App of the Year 2022', 'React Native Expert', 'App Store Featured Developer'],
    isActive: true
  },
  {
    id: '4',
    name: 'Nusrat Jahan',
    email: 'nusrat@shikhbo.ai',
    avatar: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?w=150',
    bio: 'Data Scientist with expertise in statistical analysis, machine learning, and data visualization. Worked with Fortune 500 companies.',
    expertise: ['Python', 'R', 'SQL', 'Tableau', 'Power BI', 'Statistics', 'Machine Learning'],
    experience: '7+ years in data science',
    education: 'M.S. Statistics, University of Dhaka',
    rating: 4.85,
    totalStudents: 789,
    coursesTeaching: ['4'],
    joinedDate: new Date('2023-04-05'),
    socialLinks: {
      linkedin: 'https://linkedin.com/in/nusratjahan',
      twitter: 'https://twitter.com/nusrat_data'
    },
    achievements: ['Data Science Excellence Award', 'Kaggle Competition Winner', 'Industry Speaker'],
    isActive: true
  }
];

export const mockStudentProgress: StudentProgress[] = [
  {
    studentId: '1',
    studentName: 'Ahmed Rahman',
    studentAvatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=150',
    courseId: '1',
    courseName: 'Complete JavaScript Mastery',
    enrollmentDate: new Date('2024-01-05'),
    progress: 65,
    lastActivity: new Date('2024-01-20'),
    assignmentsCompleted: 3,
    totalAssignments: 5,
    averageScore: 92,
    status: 'active'
  },
  {
    studentId: '3',
    studentName: 'Fatema Khan',
    studentAvatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?w=150',
    courseId: '1',
    courseName: 'Complete JavaScript Mastery',
    enrollmentDate: new Date('2024-01-08'),
    progress: 45,
    lastActivity: new Date('2024-01-18'),
    assignmentsCompleted: 2,
    totalAssignments: 5,
    averageScore: 88,
    status: 'active'
  },
  {
    studentId: '6',
    studentName: 'Karim Hassan',
    studentAvatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?w=150',
    courseId: '1',
    courseName: 'Complete JavaScript Mastery',
    enrollmentDate: new Date('2023-12-15'),
    progress: 100,
    lastActivity: new Date('2024-01-10'),
    assignmentsCompleted: 5,
    totalAssignments: 5,
    averageScore: 95,
    status: 'completed'
  },
  {
    studentId: '4',
    studentName: 'Rashid Ahmed',
    studentAvatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?w=150',
    courseId: '2',
    courseName: 'AI & Machine Learning Fundamentals',
    enrollmentDate: new Date('2024-01-10'),
    progress: 80,
    lastActivity: new Date('2024-01-22'),
    assignmentsCompleted: 4,
    totalAssignments: 6,
    averageScore: 94,
    status: 'active'
  }
];