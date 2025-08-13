import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { User, Course, Progress, ChatMessage, Transaction } from '../types';
import { mockCourses, mockUsers, mockProgress, mockInstructors } from '../data/mockData';

// OpenAI API configuration
const OPENAI_API_KEY = import.meta.env.VITE_REACT_APP_OPENAI_API_KEY || '';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

interface AppState {
  user: User | null;
  courses: Course[];
  userProgress: Progress[];
  chatHistory: ChatMessage[];
  isLoading: boolean;
  isChatOpen: boolean;
}

type AppAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_COURSES'; payload: Course[] }
  | { type: 'SET_PROGRESS'; payload: Progress[] }
  | { type: 'ADD_CHAT_MESSAGE'; payload: ChatMessage }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'ENROLL_COURSE'; payload: string }
  | { type: 'UPDATE_PROGRESS'; payload: { courseId: string; progress: number } }
  | { type: 'TOGGLE_CHAT'; payload: boolean };

const initialState: AppState = {
  user: null,
  courses: mockCourses,
  userProgress: [],
  chatHistory: [],
  isLoading: false,
  isChatOpen: false
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  enrollInCourse: (courseId: string) => void;
  sendChatMessage: (message: string) => Promise<string>;
  toggleChat: (open?: boolean) => void;
}>({
  state: initialState,
  dispatch: () => {},
  login: async () => false,
  logout: () => {},
  enrollInCourse: () => {},
  sendChatMessage: async () => '',
  toggleChat: () => {}
});

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_COURSES':
      return { ...state, courses: action.payload };
    case 'SET_PROGRESS':
      return { ...state, userProgress: action.payload };
    case 'ADD_CHAT_MESSAGE':
      return { ...state, chatHistory: [...state.chatHistory, action.payload] };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'ENROLL_COURSE':
      if (state.user) {
        const updatedUser = {
          ...state.user,
          enrolledCourses: [...state.user.enrolledCourses, action.payload]
        };
        return { ...state, user: updatedUser };
      }
      return state;
    case 'UPDATE_PROGRESS':
      const updatedProgress = state.userProgress.map(p =>
        p.courseId === action.payload.courseId
          ? { ...p, percentage: action.payload.progress, lastAccessed: new Date() }
          : p
      );
      return { ...state, userProgress: updatedProgress };
    case 'TOGGLE_CHAT':
      return { ...state, isChatOpen: action.payload };
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    // Mock authentication
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = mockUsers.find(u => u.email === email);
    if (user) {
      dispatch({ type: 'SET_USER', payload: user });
      dispatch({ type: 'SET_PROGRESS', payload: mockProgress.filter(p => p.userId === user.id) });
      localStorage.setItem('shikhbo_user', JSON.stringify(user));
      dispatch({ type: 'SET_LOADING', payload: false });
      return true;
    }
    
    dispatch({ type: 'SET_LOADING', payload: false });
    return false;
  };

  const logout = () => {
    dispatch({ type: 'SET_USER', payload: null });
    dispatch({ type: 'SET_PROGRESS', payload: [] });
    localStorage.removeItem('shikhbo_user');
  };

  const enrollInCourse = (courseId: string) => {
    if (state.user && !state.user.enrolledCourses.includes(courseId)) {
      dispatch({ type: 'ENROLL_COURSE', payload: courseId });
      
      // Add initial progress
      const newProgress: Progress = {
        userId: state.user.id,
        courseId,
        completedModules: 0,
        totalModules: 6,
        percentage: 0,
        lastAccessed: new Date()
      };
      
      dispatch({ type: 'SET_PROGRESS', payload: [...state.userProgress, newProgress] });
    }
  };

  const sendChatMessage = async (message: string): Promise<string> => {
    if (!state.user) return "Please log in to use the AI assistant.";

    try {
      // If OpenAI API key is available, use real AI
      if (OPENAI_API_KEY) {
        const response = await fetch(OPENAI_API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${OPENAI_API_KEY}`
          },
          body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'system',
                content: `You are an AI learning assistant for Shikhbo.AI, a Bangladeshi tech education platform. You help students with course recommendations, learning guidance, and career advice. 
                
                Available courses:
                - Complete JavaScript Mastery (Beginner, Web Development)
                - AI & Machine Learning Fundamentals (Intermediate, AI/ML)
                - React Native Mobile Development (Intermediate, Mobile)
                - Data Science with Python (Intermediate, Data Science)
                - Full Stack Web Development (Advanced, Web Development)
                - DevOps & Cloud Computing (Advanced, DevOps)
                
                User info: ${state.user.name}, enrolled in ${state.user.enrolledCourses.length} courses.
                
                Be helpful, encouraging, and provide specific course recommendations based on their goals and experience level. Keep responses concise and actionable.`
              },
              {
                role: 'user',
                content: message
              }
            ],
            max_tokens: 200,
            temperature: 0.7
          })
        });

        if (response.ok) {
          const data = await response.json();
          const aiResponse = data.choices[0]?.message?.content || "I'm here to help you with your learning journey!";
          
          const chatMessage: ChatMessage = {
            id: Date.now().toString(),
            userId: state.user.id,
            message,
            response: aiResponse,
            timestamp: new Date(),
            type: 'general'
          };

          dispatch({ type: 'ADD_CHAT_MESSAGE', payload: chatMessage });
          return aiResponse;
        }
      }
    } catch (error) {
      console.error('OpenAI API error:', error);
    }

    // Fallback to mock responses if API fails or key not available
    let response = "I'm here to help you with your learning journey! ";
    
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('course') || lowerMessage.includes('learn')) {
      if (lowerMessage.includes('beginner') || lowerMessage.includes('start')) {
        response += "For beginners, I recommend starting with our Complete JavaScript Mastery course. It covers all the fundamentals you need to become a web developer.";
      } else if (lowerMessage.includes('ai') || lowerMessage.includes('machine learning')) {
        response += "Our AI & Machine Learning Fundamentals course is perfect for diving into artificial intelligence. You'll learn Python and build your first ML models!";
      } else if (lowerMessage.includes('mobile') || lowerMessage.includes('app')) {
        response += "Check out our React Native Mobile Development course to build cross-platform mobile apps for both iOS and Android.";
      } else if (lowerMessage.includes('data')) {
        response += "Our Data Science with Python course will teach you to analyze data, create visualizations, and build predictive models.";
      } else {
        response += "We have courses in Web Development, AI & Machine Learning, Mobile Development, Data Science, and DevOps. What interests you most?";
      }
    } else if (lowerMessage.includes('progress') || lowerMessage.includes('how am i doing')) {
      const enrolledCount = state.user.enrolledCourses.length;
      const avgProgress = state.userProgress.reduce((acc, p) => acc + p.percentage, 0) / Math.max(1, state.userProgress.length);
      response += `You're enrolled in ${enrolledCount} course${enrolledCount !== 1 ? 's' : ''} with an average progress of ${Math.round(avgProgress)}%. Keep up the great work!`;
    } else if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
      response += "I can help you choose courses, track your progress, and answer questions about our platform. Try asking me things like 'What course should I start with?' or 'How is my progress?'";
    } else {
      response += "I can help you find the right courses, track your progress, and guide your learning journey. What would you like to know about?";
    }

    const chatMessage: ChatMessage = {
      id: Date.now().toString(),
      userId: state.user.id,
      message,
      response,
      timestamp: new Date(),
      type: 'general'
    };

    dispatch({ type: 'ADD_CHAT_MESSAGE', payload: chatMessage });
    return response;
  };

  const toggleChat = (open?: boolean) => {
    const newState = open !== undefined ? open : !state.isChatOpen;
    dispatch({ type: 'TOGGLE_CHAT', payload: newState });
  };

  // Load user from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('shikhbo_user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      dispatch({ type: 'SET_USER', payload: user });
      dispatch({ type: 'SET_PROGRESS', payload: mockProgress.filter(p => p.userId === user.id) });
    }
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch, login, logout, enrollInCourse, sendChatMessage, toggleChat }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};