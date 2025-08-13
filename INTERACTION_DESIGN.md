# Shikhbo.AI - Interaction Design Specifications

## 🎭 Animation & Transition System

### Core Animation Principles

#### Timing Functions
```css
/* Easing Functions */
--ease-linear: linear;
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
--ease-elastic: cubic-bezier(0.175, 0.885, 0.32, 1.275);

/* Duration Scale */
--duration-fast: 150ms;
--duration-normal: 200ms;
--duration-slow: 300ms;
--duration-slower: 500ms;
```

#### Base Transition Classes
```css
.transition-fast {
  transition-duration: 150ms;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

.transition-normal {
  transition-duration: 200ms;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

.transition-slow {
  transition-duration: 300ms;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

.transition-all { transition-property: all; }
.transition-colors { transition-property: color, background-color, border-color; }
.transition-transform { transition-property: transform; }
.transition-shadow { transition-property: box-shadow; }
.transition-opacity { transition-property: opacity; }
```

## 🖱️ Hover Interactions

### Button Hover Effects
```css
/* Primary Button Hover */
.btn-primary {
  transition: all 0.2s ease;
  transform: translateY(0);
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

.btn-primary:active {
  transform: translateY(0);
  transition-duration: 75ms;
}

/* Secondary Button Hover */
.btn-secondary {
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  background-color: #2563eb;
  color: white;
  transform: translateY(-1px);
}

/* Icon Button Hover */
.btn-icon {
  transition: all 0.2s ease;
  border-radius: 8px;
}

.btn-icon:hover {
  background-color: rgba(37, 99, 235, 0.1);
  transform: scale(1.05);
}
```

### Card Hover Effects
```css
/* Course Card Hover */
.course-card {
  transition: all 0.3s ease;
  transform: translateY(0);
}

.course-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}

.course-card:hover .course-image {
  transform: scale(1.05);
}

.course-card:hover .course-title {
  color: #2563eb;
}

/* Feature Card Hover */
.feature-card {
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

.feature-card:hover .feature-icon {
  transform: scale(1.1);
}

/* Stats Card Hover */
.stats-card {
  transition: all 0.3s ease;
  cursor: pointer;
}

.stats-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}
```

### Link Hover Effects
```css
/* Navigation Link Hover */
.nav-link {
  position: relative;
  transition: color 0.2s ease;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background-color: #2563eb;
  transition: width 0.3s ease;
}

.nav-link:hover::after {
  width: 100%;
}

.nav-link:hover {
  color: #2563eb;
}

/* Text Link Hover */
.text-link {
  position: relative;
  color: #2563eb;
  text-decoration: none;
  transition: color 0.2s ease;
}

.text-link::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 1px;
  background-color: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.3s ease;
}

.text-link:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}
```

## 🎯 Click Interactions

### Button Click Effects
```css
/* Ripple Effect */
.btn-ripple {
  position: relative;
  overflow: hidden;
}

.btn-ripple::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.3);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.btn-ripple:active::before {
  width: 300px;
  height: 300px;
}

/* Press Effect */
.btn-press:active {
  transform: scale(0.98);
  transition-duration: 75ms;
}

/* Bounce Effect */
.btn-bounce:active {
  animation: bounce 0.3s ease;
}

@keyframes bounce {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(0.95); }
}
```

### Form Input Interactions
```css
/* Input Focus Effect */
.input-field {
  transition: all 0.2s ease;
  border: 1px solid #d1d5db;
}

.input-field:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  outline: none;
}

/* Floating Label Effect */
.input-floating {
  position: relative;
}

.input-floating input {
  padding-top: 20px;
  padding-bottom: 4px;
}

.input-floating label {
  position: absolute;
  top: 12px;
  left: 12px;
  color: #9ca3af;
  transition: all 0.2s ease;
  pointer-events: none;
}

.input-floating input:focus + label,
.input-floating input:not(:placeholder-shown) + label {
  top: 4px;
  font-size: 12px;
  color: #2563eb;
}

/* Checkbox Animation */
.checkbox {
  appearance: none;
  width: 20px;
  height: 20px;
  border: 2px solid #d1d5db;
  border-radius: 4px;
  position: relative;
  transition: all 0.2s ease;
}

.checkbox:checked {
  background-color: #2563eb;
  border-color: #2563eb;
}

.checkbox:checked::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 12px;
  font-weight: bold;
}
```

## 📱 Mobile Touch Interactions

### Touch Feedback
```css
/* Touch Highlight */
.touch-target {
  -webkit-tap-highlight-color: rgba(37, 99, 235, 0.1);
  tap-highlight-color: rgba(37, 99, 235, 0.1);
}

/* Touch Scale Effect */
.touch-scale:active {
  transform: scale(0.98);
  transition: transform 0.1s ease;
}

/* Swipe Indicators */
.swipeable {
  position: relative;
  overflow: hidden;
}

.swipeable::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s ease;
}

.swipeable.swiping::after {
  left: 100%;
}
```

### Pull-to-Refresh
```css
.pull-to-refresh {
  position: relative;
  overflow: hidden;
}

.pull-indicator {
  position: absolute;
  top: -60px;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #2563eb;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  transition: all 0.3s ease;
}

.pull-to-refresh.pulling .pull-indicator {
  top: 20px;
}

.pull-to-refresh.refreshing .pull-indicator {
  animation: spin 1s linear infinite;
}
```

## 🔄 Loading States

### Skeleton Loading
```css
.skeleton {
  background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%);
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s infinite;
  border-radius: 4px;
}

@keyframes skeleton-loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* Skeleton Variants */
.skeleton-text {
  height: 16px;
  margin-bottom: 8px;
}

.skeleton-text:last-child {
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

### Progress Indicators
```css
/* Linear Progress */
.progress-linear {
  width: 100%;
  height: 4px;
  background: #e5e7eb;
  border-radius: 2px;
  overflow: hidden;
}

.progress-linear-bar {
  height: 100%;
  background: linear-gradient(90deg, #2563eb, #7c3aed);
  border-radius: 2px;
  transition: width 0.3s ease;
}

.progress-linear-indeterminate .progress-linear-bar {
  width: 30%;
  animation: progress-indeterminate 2s infinite;
}

@keyframes progress-indeterminate {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(400%); }
}

/* Circular Progress */
.progress-circular {
  width: 40px;
  height: 40px;
  border: 3px solid #e5e7eb;
  border-top: 3px solid #2563eb;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Dots Loading */
.loading-dots {
  display: flex;
  gap: 4px;
}

.loading-dot {
  width: 8px;
  height: 8px;
  background: #2563eb;
  border-radius: 50%;
  animation: loading-dots 1.4s infinite ease-in-out;
}

.loading-dot:nth-child(2) { animation-delay: 0.2s; }
.loading-dot:nth-child(3) { animation-delay: 0.4s; }

@keyframes loading-dots {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-10px); }
}
```

## 🎨 Page Transitions

### Route Transitions
```css
/* Fade Transition */
.page-fade-enter {
  opacity: 0;
}

.page-fade-enter-active {
  opacity: 1;
  transition: opacity 0.3s ease;
}

.page-fade-exit {
  opacity: 1;
}

.page-fade-exit-active {
  opacity: 0;
  transition: opacity 0.3s ease;
}

/* Slide Transition */
.page-slide-enter {
  transform: translateX(100%);
}

.page-slide-enter-active {
  transform: translateX(0);
  transition: transform 0.3s ease;
}

.page-slide-exit {
  transform: translateX(0);
}

.page-slide-exit-active {
  transform: translateX(-100%);
  transition: transform 0.3s ease;
}
```

### Modal Transitions
```css
/* Modal Backdrop */
.modal-backdrop-enter {
  opacity: 0;
}

.modal-backdrop-enter-active {
  opacity: 1;
  transition: opacity 0.2s ease;
}

.modal-backdrop-exit {
  opacity: 1;
}

.modal-backdrop-exit-active {
  opacity: 0;
  transition: opacity 0.2s ease;
}

/* Modal Content */
.modal-content-enter {
  opacity: 0;
  transform: scale(0.9) translateY(-10px);
}

.modal-content-enter-active {
  opacity: 1;
  transform: scale(1) translateY(0);
  transition: all 0.2s ease;
}

.modal-content-exit {
  opacity: 1;
  transform: scale(1) translateY(0);
}

.modal-content-exit-active {
  opacity: 0;
  transform: scale(0.9) translateY(-10px);
  transition: all 0.2s ease;
}
```

## 🤖 Chat Bot Interactions

### Chat Window Animation
```css
.chat-window {
  transform-origin: bottom right;
  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.chat-window.entering {
  transform: scale(0) translateY(20px);
  opacity: 0;
}

.chat-window.entered {
  transform: scale(1) translateY(0);
  opacity: 1;
}

.chat-window.exiting {
  transform: scale(0) translateY(20px);
  opacity: 0;
}
```

### Message Animations
```css
.message-enter {
  opacity: 0;
  transform: translateY(10px);
}

.message-enter-active {
  opacity: 1;
  transform: translateY(0);
  transition: all 0.3s ease;
}

.typing-indicator {
  animation: typing-pulse 1.5s infinite;
}

@keyframes typing-pulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}
```

## 🎯 Micro-interactions

### Success States
```css
.success-checkmark {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #22c55e;
  position: relative;
  animation: success-scale 0.3s ease;
}

.success-checkmark::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-weight: bold;
  animation: success-check 0.3s ease 0.1s both;
}

@keyframes success-scale {
  0% { transform: scale(0); }
  100% { transform: scale(1); }
}

@keyframes success-check {
  0% { opacity: 0; transform: translate(-50%, -50%) scale(0); }
  100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}
```

### Error States
```css
.error-shake {
  animation: error-shake 0.5s ease;
}

@keyframes error-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

.error-highlight {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
  animation: error-pulse 0.5s ease;
}

@keyframes error-pulse {
  0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
  100% { box-shadow: 0 0 0 6px rgba(239, 68, 68, 0); }
}
```

### Notification Animations
```css
.notification-slide-in {
  animation: notification-slide-in 0.3s ease;
}

@keyframes notification-slide-in {
  0% {
    transform: translateX(100%);
    opacity: 0;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}

.notification-slide-out {
  animation: notification-slide-out 0.3s ease;
}

@keyframes notification-slide-out {
  0% {
    transform: translateX(0);
    opacity: 1;
  }
  100% {
    transform: translateX(100%);
    opacity: 0;
  }
}
```

This comprehensive interaction design specification ensures smooth, engaging, and intuitive user experiences across all touchpoints of the Shikhbo.AI platform.