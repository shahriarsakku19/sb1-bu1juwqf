# Shikhbo.AI - AI-Powered Learning Platform

A comprehensive learning management system built with React, TypeScript, and Tailwind CSS, featuring AI-powered course recommendations and student performance tracking.

## Features

### 🎓 Core Learning Features
- **Course Catalog**: Browse and filter courses by category, difficulty, and price
- **Personalized Dashboard**: Track progress, view enrolled courses, and manage learning goals
- **Interactive Course Pages**: Detailed course information with syllabus, outcomes, and prerequisites
- **Progress Tracking**: Visual progress indicators and completion tracking

### 🤖 AI Integration
- **AI Chat Assistant**: Get personalized course recommendations and learning guidance
- **Smart Recommendations**: AI-powered course suggestions based on user goals and progress
- **Real-time Support**: Instant help and answers to learning-related questions

### 🏆 Gamification & Social Learning
- **Student Leaderboard**: Track performance and compete with peers
- **Assignment System**: Submit assignments and receive feedback
- **Achievement Badges**: Earn badges for various accomplishments
- **Performance Analytics**: Detailed insights into learning progress

### 👨‍💼 Admin Features
- **Course Management**: Create, edit, and manage course content
- **Student Analytics**: Monitor student progress and engagement
- **Assignment Grading**: Review and grade student submissions
- **Platform Statistics**: Comprehensive dashboard with key metrics

## Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Build Tool**: Vite
- **AI Integration**: OpenAI GPT-3.5 Turbo (configurable)
- **Deployment**: Netlify

## Getting Started

### Prerequisites
- Node.js 16+ and npm
- OpenAI API key (optional, for AI features)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd shikhbo-ai-platform
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Add your OpenAI API key to `.env`:
```env
REACT_APP_OPENAI_API_KEY=your_openai_api_key_here
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:5173](http://localhost:5173) in your browser.

## AI Chatbot Configuration

The platform supports multiple AI providers:

### OpenAI (Recommended)
1. Get an API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Add to `.env`: `REACT_APP_OPENAI_API_KEY=your_key_here`

### Alternative Providers
The codebase is structured to easily support other AI providers:
- Anthropic Claude
- Google Gemini
- Custom AI endpoints

## Demo Accounts

For testing purposes, use these demo accounts:

**Student Account:**
- Email: `ahmed@example.com`
- Password: `password`

**Admin Account:**
- Email: `admin@shikhbo.ai`
- Password: `admin`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AI/             # AI chatbot components
│   ├── Course/         # Course-related components
│   └── Layout/         # Layout components (Header, Footer)
├── context/            # React Context for state management
├── data/               # Mock data and API utilities
├── pages/              # Page components
├── types/              # TypeScript type definitions
└── styles/             # Global styles and Tailwind config
```

## Key Features Implementation

### Leaderboard System
- **Performance Tracking**: Students are ranked based on assignment scores and course completion
- **Achievement Badges**: Dynamic badge system recognizing various accomplishments
- **Real-time Updates**: Leaderboard updates automatically as students submit assignments

### AI Integration
- **Context-Aware Responses**: AI assistant understands user progress and course enrollment
- **Fallback System**: Graceful degradation to mock responses if AI API is unavailable
- **Customizable Prompts**: Easy to modify AI behavior and responses

### Responsive Design
- **Mobile-First**: Optimized for all device sizes
- **Touch-Friendly**: Large touch targets and intuitive gestures
- **Accessibility**: WCAG 2.1 AA compliant with proper ARIA labels

## Deployment

The application is configured for easy deployment to Netlify:

1. Build the project:
```bash
npm run build
```

2. Deploy to Netlify:
- Connect your repository to Netlify
- Set build command: `npm run build`
- Set publish directory: `dist`
- Add environment variables in Netlify dashboard

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Email: info@shikhbo.ai
- Documentation: [Project Wiki]
- Issues: [GitHub Issues]

---

Built with ❤️ for Bangladeshi learners by the Shikhbo.AI team.