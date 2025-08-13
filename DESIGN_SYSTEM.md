# Shikhbo.AI - Complete UI/UX Design System

## 🎨 Brand Identity

### Logo & Brand Mark
- **Primary Logo**: Brain icon with gradient fill (#2563EB → #7C3AED)
- **Wordmark**: "Shikhbo.AI" in Inter font, gradient text effect
- **Icon Usage**: 24px, 32px, 48px, 64px sizes
- **Spacing**: Minimum 16px clear space around logo
- **Background**: Works on white, light backgrounds, and dark overlays

### Brand Colors
```css
/* Primary Palette */
--blue-50: #eff6ff;
--blue-100: #dbeafe;
--blue-200: #bfdbfe;
--blue-300: #93c5fd;
--blue-400: #60a5fa;
--blue-500: #3b82f6;
--blue-600: #2563eb; /* Primary Brand */
--blue-700: #1d4ed8;
--blue-800: #1e40af;
--blue-900: #1e3a8a;

/* Secondary Palette */
--purple-500: #8b5cf6;
--purple-600: #7c3aed; /* Secondary Brand */
--purple-700: #6d28d9;

/* Success */
--green-100: #dcfce7;
--green-500: #22c55e;
--green-600: #16a34a;
--green-800: #166534;

/* Warning */
--yellow-100: #fef3c7;
--yellow-400: #fbbf24;
--yellow-500: #f59e0b;

/* Error */
--red-100: #fee2e2;
--red-500: #ef4444;
--red-600: #dc2626;

/* Neutral Palette */
--gray-50: #f9fafb;
--gray-100: #f3f4f6;
--gray-200: #e5e7eb;
--gray-300: #d1d5db;
--gray-400: #9ca3af;
--gray-500: #6b7280;
--gray-600: #4b5563;
--gray-700: #374151;
--gray-800: #1f2937;
--gray-900: #111827;
```

### Gradients
```css
/* Primary Gradients */
.gradient-primary { background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%); }
.gradient-blue { background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); }
.gradient-purple { background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%); }
.gradient-success { background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); }
.gradient-warning { background: linear-gradient(135deg, #f59e0b 0%, #ea580c 100%); }

/* Background Gradients */
.bg-gradient-hero { background: linear-gradient(135deg, #eff6ff 0%, #e0e7ff 50%, #f3e8ff 100%); }
.bg-gradient-cta { background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%); }
```

## 📝 Typography System

### Font Stack
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

### Type Scale
```css
/* Headings */
.text-6xl { font-size: 3.75rem; line-height: 1; } /* 60px - Hero titles */
.text-5xl { font-size: 3rem; line-height: 1; } /* 48px - Page titles */
.text-4xl { font-size: 2.25rem; line-height: 2.5rem; } /* 36px - Section titles */
.text-3xl { font-size: 1.875rem; line-height: 2.25rem; } /* 30px - Card titles */
.text-2xl { font-size: 1.5rem; line-height: 2rem; } /* 24px - Subsections */
.text-xl { font-size: 1.25rem; line-height: 1.75rem; } /* 20px - Large text */
.text-lg { font-size: 1.125rem; line-height: 1.75rem; } /* 18px - Emphasized text */

/* Body Text */
.text-base { font-size: 1rem; line-height: 1.5rem; } /* 16px - Body text */
.text-sm { font-size: 0.875rem; line-height: 1.25rem; } /* 14px - Small text */
.text-xs { font-size: 0.75rem; line-height: 1rem; } /* 12px - Captions */

/* Font Weights */
.font-light { font-weight: 300; }
.font-normal { font-weight: 400; }
.font-medium { font-weight: 500; }
.font-semibold { font-weight: 600; }
.font-bold { font-weight: 700; }
```

### Typography Usage Guidelines
- **Headlines**: Bold weight, tight line-height (1.1-1.2)
- **Body Text**: Normal weight, comfortable line-height (1.5-1.6)
- **UI Text**: Medium weight for buttons, semibold for emphasis
- **Captions**: Light or normal weight, smaller size

## 📐 Spacing System

### 8px Grid System
```css
/* Spacing Scale (based on 8px grid) */
.space-1 { margin/padding: 0.25rem; } /* 4px */
.space-2 { margin/padding: 0.5rem; } /* 8px */
.space-3 { margin/padding: 0.75rem; } /* 12px */
.space-4 { margin/padding: 1rem; } /* 16px */
.space-6 { margin/padding: 1.5rem; } /* 24px */
.space-8 { margin/padding: 2rem; } /* 32px */
.space-12 { margin/padding: 3rem; } /* 48px */
.space-16 { margin/padding: 4rem; } /* 64px */
.space-20 { margin/padding: 5rem; } /* 80px */
.space-24 { margin/padding: 6rem; } /* 96px */
.space-32 { margin/padding: 8rem; } /* 128px */
```

### Layout Spacing
- **Component Internal**: 16px, 24px, 32px
- **Between Components**: 32px, 48px, 64px
- **Section Spacing**: 80px, 96px, 128px
- **Container Max Width**: 1280px (7xl)
- **Container Padding**: 16px mobile, 24px tablet, 32px desktop

## 🎯 Component Library

### Buttons

#### Primary Button
```css
.btn-primary {
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  color: white;
  padding: 12px 24px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 16px;
  transition: all 0.2s ease;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}
```

#### Secondary Button
```css
.btn-secondary {
  background: white;
  color: #2563eb;
  border: 2px solid #2563eb;
  padding: 10px 22px;
  border-radius: 12px;
  font-weight: 600;
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  background: #2563eb;
  color: white;
}
```

#### Button Sizes
- **Small**: 8px 16px padding, 14px font
- **Medium**: 12px 24px padding, 16px font (default)
- **Large**: 16px 32px padding, 18px font

### Cards

#### Basic Card
```css
.card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  padding: 24px;
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}
```

#### Course Card
```css
.course-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border: 1px solid #f3f4f6;
}

.course-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

.course-card img {
  transition: transform 0.3s ease;
}

.course-card:hover img {
  transform: scale(1.05);
}
```

### Form Elements

#### Input Fields
```css
.input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  font-size: 16px;
  transition: all 0.2s ease;
}

.input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.input-with-icon {
  padding-left: 44px;
}
```

#### Select Dropdowns
```css
.select {
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6,9 12,15 18,9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 12px center;
  background-size: 16px;
  padding-right: 40px;
}
```

### Navigation

#### Header Navigation
```css
.header {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(229, 231, 235, 0.8);
  position: sticky;
  top: 0;
  z-index: 50;
}

.nav-link {
  font-weight: 500;
  color: #6b7280;
  transition: color 0.2s ease;
  position: relative;
}

.nav-link:hover {
  color: #2563eb;
}

.nav-link.active {
  color: #2563eb;
  border-bottom: 2px solid #2563eb;
  padding-bottom: 4px;
}
```

## 📱 Responsive Design System

### Breakpoints
```css
/* Mobile First Approach */
@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
@media (min-width: 1536px) { /* 2xl */ }
```

### Grid System
```css
/* Container */
.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 16px;
}

@media (min-width: 640px) {
  .container { padding: 0 24px; }
}

@media (min-width: 1024px) {
  .container { padding: 0 32px; }
}

/* Grid Layouts */
.grid-1 { grid-template-columns: 1fr; }
.grid-2 { grid-template-columns: repeat(2, 1fr); }
.grid-3 { grid-template-columns: repeat(3, 1fr); }
.grid-4 { grid-template-columns: repeat(4, 1fr); }

/* Responsive Grid */
.grid-responsive {
  display: grid;
  gap: 24px;
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .grid-responsive { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .grid-responsive { grid-template-columns: repeat(3, 1fr); }
}
```

## 🎭 Animation & Interactions

### Transition System
```css
/* Standard Transitions */
.transition-fast { transition: all 0.15s ease; }
.transition-normal { transition: all 0.2s ease; }
.transition-slow { transition: all 0.3s ease; }

/* Specific Property Transitions */
.transition-colors { transition: color 0.2s ease, background-color 0.2s ease; }
.transition-transform { transition: transform 0.2s ease; }
.transition-shadow { transition: box-shadow 0.2s ease; }
```

### Hover Effects
```css
/* Lift Effect */
.hover-lift:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

/* Scale Effect */
.hover-scale:hover {
  transform: scale(1.05);
}

/* Glow Effect */
.hover-glow:hover {
  box-shadow: 0 0 20px rgba(37, 99, 235, 0.3);
}
```

### Loading States
```css
/* Skeleton Loading */
.skeleton {
  background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* Pulse Animation */
.pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

## 🎨 Page-Specific Designs

### Homepage Layout
```
Header (Sticky)
├── Hero Section (Gradient Background)
│   ├── Main Headline (text-6xl, gradient text)
│   ├── Subtitle (text-xl, gray-600)
│   └── CTA Buttons (Primary + Secondary)
├── Stats Section (White Background)
│   └── 4-Column Grid (Icons + Numbers)
├── Features Section (Gray-50 Background)
│   └── 4-Column Grid (Feature Cards)
├── Categories Section (White Background)
│   └── 4-Column Grid (Interactive Cards)
├── Featured Courses (Gray-50 Background)
│   └── 3-Column Grid (Course Cards)
├── How It Works (White Background)
│   └── 3-Step Process (Numbered Cards)
├── Testimonials (Gray-50 Background)
│   └── 3-Column Grid (Testimonial Cards)
└── CTA Section (Gradient Background)
    └── Centered Content (Headline + Buttons)
Footer
```

### Course Catalog Layout
```
Header
├── Page Title Section
├── Search & Filters (White Card)
│   ├── Search Bar (Full Width)
│   └── Filter Panel (Collapsible)
├── Results Summary
└── Course Grid (3-Column Responsive)
```

### Dashboard Layout
```
Header
├── Welcome Section
│   ├── User Avatar + Greeting
│   └── Stats Cards (4-Column Grid)
└── Main Content (2/3 + 1/3 Split)
    ├── Enrolled Courses (Main Column)
    └── Sidebar Widgets
        ├── Upcoming Tasks
        ├── Learning Goals
        └── AI Assistant CTA
```

## 🤖 AI Chatbot Design

### Chat Interface
```css
.chat-toggle {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.chat-window {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 384px;
  height: 500px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  transform-origin: bottom right;
}

.message-user {
  background: #2563eb;
  color: white;
  padding: 12px 16px;
  border-radius: 16px 16px 4px 16px;
  margin-left: 20%;
}

.message-ai {
  background: #f3f4f6;
  color: #374151;
  padding: 12px 16px;
  border-radius: 16px 16px 16px 4px;
  margin-right: 20%;
}
```

## 🎯 Accessibility Guidelines

### Color Contrast
- **Normal Text**: Minimum 4.5:1 contrast ratio
- **Large Text**: Minimum 3:1 contrast ratio
- **Interactive Elements**: Minimum 3:1 contrast ratio

### Focus States
```css
.focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
}
```

### Touch Targets
- **Minimum Size**: 44px × 44px
- **Spacing**: Minimum 8px between targets
- **Mobile Optimization**: Larger touch areas on mobile

## 📊 Design Tokens

### Shadows
```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
--shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
--shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
```

### Border Radius
```css
--radius-sm: 4px;
--radius: 8px;
--radius-md: 12px;
--radius-lg: 16px;
--radius-xl: 20px;
--radius-2xl: 24px;
--radius-full: 9999px;
```

### Z-Index Scale
```css
--z-dropdown: 1000;
--z-sticky: 1020;
--z-fixed: 1030;
--z-modal-backdrop: 1040;
--z-modal: 1050;
--z-popover: 1060;
--z-tooltip: 1070;
--z-toast: 1080;
```

## 🎨 Icon System

### Icon Usage
- **Library**: Lucide React
- **Sizes**: 16px, 20px, 24px, 32px, 48px
- **Stroke Width**: 2px (default), 1.5px (thin), 2.5px (bold)
- **Colors**: Inherit from parent, or specific color tokens

### Common Icons
- **Navigation**: Menu, X, ChevronDown, ArrowRight
- **Actions**: Plus, Edit, Trash2, Eye, Download
- **Status**: CheckCircle, AlertCircle, Info, X
- **Content**: BookOpen, Users, Clock, Star, Award
- **Tech**: Code, Database, Smartphone, Brain, Bot

This comprehensive design system ensures consistency, scalability, and maintainability across the entire Shikhbo.AI platform while providing clear guidelines for future development and design decisions.