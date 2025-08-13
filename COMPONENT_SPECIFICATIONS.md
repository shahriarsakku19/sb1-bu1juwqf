# Shikhbo.AI - Component Specifications

## 🧩 Component Library Detailed Specifications

### Header Component

#### Structure
```
Header
├── Container (max-width: 1280px)
│   ├── Logo Section
│   │   ├── Brain Icon (gradient fill)
│   │   └── Wordmark "Shikhbo.AI"
│   ├── Navigation Menu (Desktop)
│   │   ├── Home Link
│   │   ├── Courses Link
│   │   ├── Dashboard Link (authenticated)
│   │   └── Admin Link (admin only)
│   ├── User Section
│   │   ├── User Avatar/Menu (authenticated)
│   │   └── Login Button (unauthenticated)
│   └── Mobile Menu Toggle
└── Mobile Navigation (collapsible)
```

#### Visual Specifications
- **Height**: 64px (4rem)
- **Background**: rgba(255, 255, 255, 0.95) with backdrop-filter: blur(10px)
- **Border**: 1px solid rgba(229, 231, 235, 0.8)
- **Position**: Sticky top with z-index: 50
- **Logo Size**: 32px icon + wordmark
- **Navigation Links**: 16px font, medium weight, 8px spacing

#### Interactive States
- **Link Hover**: Color transition to blue-600
- **Active Link**: Blue-600 color with 2px bottom border
- **User Menu**: Dropdown with 192px width, rounded-lg, shadow-lg

### Course Card Component

#### Structure
```
Course Card
├── Image Container
│   ├── Course Image (aspect-ratio: 16/9)
│   ├── Difficulty Badge (top-left)
│   └── Featured Badge (top-right, conditional)
├── Content Section
│   ├── Category Label
│   ├── Course Title
│   ├── Description (2-line clamp)
│   ├── Metadata Row
│   │   ├── Duration (Clock icon)
│   │   ├── Students Count (Users icon)
│   │   └── Rating (Star icon)
│   └── Footer Row
│       ├── Price
│       └── CTA Button
```

#### Visual Specifications
- **Card Size**: Full width, auto height
- **Border Radius**: 16px
- **Shadow**: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
- **Image Height**: 192px (12rem)
- **Content Padding**: 24px
- **Hover Effect**: translateY(-2px) + enhanced shadow

#### Badge Specifications
- **Difficulty Badges**:
  - Beginner: bg-green-100, text-green-800
  - Intermediate: bg-yellow-100, text-yellow-800
  - Advanced: bg-red-100, text-red-800
- **Featured Badge**: gradient orange-400 to red-500
- **Badge Padding**: 8px 12px
- **Badge Radius**: 9999px (full)

### Button Components

#### Primary Button
```css
.btn-primary {
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  color: white;
  padding: 12px 24px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 16px;
  line-height: 1.5;
  transition: all 0.2s ease;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.btn-primary:active {
  transform: translateY(0);
}

.btn-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}
```

#### Secondary Button
```css
.btn-secondary {
  background: white;
  color: #2563eb;
  border: 2px solid #2563eb;
  padding: 10px 22px; /* Adjusted for border */
  border-radius: 12px;
  font-weight: 600;
  font-size: 16px;
  line-height: 1.5;
  transition: all 0.2s ease;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-secondary:hover {
  background: #2563eb;
  color: white;
}
```

#### Button Sizes
- **Small**: padding: 8px 16px, font-size: 14px
- **Medium**: padding: 12px 24px, font-size: 16px (default)
- **Large**: padding: 16px 32px, font-size: 18px

### Form Components

#### Input Field
```css
.input-field {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  font-size: 16px;
  line-height: 1.5;
  transition: all 0.2s ease;
  background: white;
}

.input-field:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

.input-field::placeholder {
  color: #9ca3af;
}

/* With Icon */
.input-with-icon {
  padding-left: 44px;
}

.input-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  width: 20px;
  height: 20px;
}
```

#### Search Bar
```css
.search-bar {
  position: relative;
  width: 100%;
}

.search-input {
  width: 100%;
  padding: 12px 16px 12px 48px;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  font-size: 16px;
  background: white;
  transition: all 0.2s ease;
}

.search-icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  width: 20px;
  height: 20px;
}
```

### Progress Components

#### Progress Bar
```css
.progress-container {
  width: 100%;
  background: #e5e7eb;
  border-radius: 9999px;
  height: 8px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #2563eb 0%, #7c3aed 100%);
  border-radius: 9999px;
  transition: width 0.3s ease;
}

/* With Label */
.progress-with-label {
  display: flex;
  justify-content: between;
  align-items: center;
  margin-bottom: 8px;
  font-size: 14px;
}

.progress-label {
  color: #6b7280;
}

.progress-value {
  font-weight: 600;
  color: #374151;
}
```

#### Stats Card
```css
.stats-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.stats-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.stats-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.stats-value {
  font-size: 32px;
  font-weight: 700;
  color: #111827;
  line-height: 1;
  margin-bottom: 4px;
}

.stats-label {
  font-size: 14px;
  color: #6b7280;
  font-weight: 500;
}
```

### Modal Components

#### Modal Overlay
```css
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1050;
  padding: 16px;
}

.modal-content {
  background: white;
  border-radius: 16px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  padding: 24px 24px 0 24px;
  display: flex;
  align-items: center;
  justify-content: between;
}

.modal-title {
  font-size: 20px;
  font-weight: 600;
  color: #111827;
}

.modal-close {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  transition: all 0.2s ease;
}

.modal-close:hover {
  background: #f3f4f6;
  color: #374151;
}

.modal-body {
  padding: 24px;
}

.modal-footer {
  padding: 0 24px 24px 24px;
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}
```

### Chat Components

#### Chat Toggle Button
```css
.chat-toggle {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  color: white;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  z-index: 1000;
}

.chat-toggle:hover {
  transform: scale(1.05);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}
```

#### Chat Window
```css
.chat-window {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 384px;
  height: 500px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  border: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  z-index: 1000;
  transform-origin: bottom right;
  transition: all 0.3s ease;
}

.chat-header {
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  color: white;
  padding: 16px;
  border-radius: 16px 16px 0 0;
  display: flex;
  align-items: center;
  justify-content: between;
}

.chat-messages {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.chat-input-container {
  padding: 16px;
  border-top: 1px solid #e5e7eb;
  display: flex;
  gap: 8px;
}

.chat-input {
  flex: 1;
  padding: 8px 16px;
  border: 1px solid #d1d5db;
  border-radius: 9999px;
  font-size: 14px;
}

.chat-send-button {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #2563eb;
  color: white;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}
```

#### Message Bubbles
```css
.message-user {
  background: #2563eb;
  color: white;
  padding: 12px 16px;
  border-radius: 16px 16px 4px 16px;
  max-width: 80%;
  align-self: flex-end;
  font-size: 14px;
  line-height: 1.4;
}

.message-ai {
  background: #f3f4f6;
  color: #374151;
  padding: 12px 16px;
  border-radius: 16px 16px 16px 4px;
  max-width: 80%;
  align-self: flex-start;
  font-size: 14px;
  line-height: 1.4;
}

.typing-indicator {
  display: flex;
  gap: 4px;
  padding: 12px 16px;
  background: #f3f4f6;
  border-radius: 16px 16px 16px 4px;
  align-self: flex-start;
}

.typing-dot {
  width: 8px;
  height: 8px;
  background: #9ca3af;
  border-radius: 50%;
  animation: typing 1.4s infinite ease-in-out;
}

.typing-dot:nth-child(2) {
  animation-delay: 0.2s;
}

.typing-dot:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes typing {
  0%, 60%, 100% {
    transform: translateY(0);
  }
  30% {
    transform: translateY(-10px);
  }
}
```

### Badge Components

#### Status Badges
```css
.badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
}

.badge-success {
  background: #dcfce7;
  color: #166534;
}

.badge-warning {
  background: #fef3c7;
  color: #92400e;
}

.badge-error {
  background: #fee2e2;
  color: #991b1b;
}

.badge-info {
  background: #dbeafe;
  color: #1e40af;
}

.badge-gray {
  background: #f3f4f6;
  color: #374151;
}
```

#### Difficulty Badges
```css
.difficulty-beginner {
  background: #dcfce7;
  color: #166534;
}

.difficulty-intermediate {
  background: #fef3c7;
  color: #92400e;
}

.difficulty-advanced {
  background: #fee2e2;
  color: #991b1b;
}
```

### Loading Components

#### Skeleton Loader
```css
.skeleton {
  background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 4px;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

.skeleton-text {
  height: 16px;
  margin-bottom: 8px;
}

.skeleton-text:last-child {
  margin-bottom: 0;
  width: 60%;
}

.skeleton-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
}

.skeleton-card {
  height: 200px;
  border-radius: 12px;
}
```

#### Spinner
```css
.spinner {
  width: 24px;
  height: 24px;
  border: 2px solid #e5e7eb;
  border-top: 2px solid #2563eb;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.spinner-large {
  width: 48px;
  height: 48px;
  border-width: 4px;
}
```

This component specification provides detailed implementation guidelines for all UI components used in the Shikhbo.AI platform, ensuring consistency and maintainability across the entire application.