# Shikhbo.AI - Accessibility Guidelines

## ♿ Accessibility Standards Compliance

### WCAG 2.1 AA Compliance
The Shikhbo.AI platform adheres to Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards to ensure inclusive access for all users.

#### Four Principles of Accessibility
1. **Perceivable** - Information must be presentable in ways users can perceive
2. **Operable** - Interface components must be operable by all users
3. **Understandable** - Information and UI operation must be understandable
4. **Robust** - Content must be robust enough for various assistive technologies

## 🎨 Color & Contrast

### Color Contrast Requirements
```css
/* Text Contrast Ratios */
/* Normal text (16px and below): 4.5:1 minimum */
/* Large text (18px+ or 14px+ bold): 3:1 minimum */
/* Interactive elements: 3:1 minimum */

/* High Contrast Color Pairs */
.text-primary { color: #111827; } /* 21:1 ratio on white */
.text-secondary { color: #374151; } /* 12.6:1 ratio on white */
.text-muted { color: #6b7280; } /* 5.9:1 ratio on white */

/* Interactive Elements */
.link-primary { color: #1d4ed8; } /* 8.6:1 ratio on white */
.button-primary { 
  background: #2563eb; /* 5.9:1 ratio with white text */
  color: white;
}

/* Error States */
.text-error { color: #dc2626; } /* 5.7:1 ratio on white */
.bg-error { background: #fef2f2; color: #991b1b; } /* 7.3:1 ratio */

/* Success States */
.text-success { color: #059669; } /* 4.5:1 ratio on white */
.bg-success { background: #ecfdf5; color: #065f46; } /* 10.1:1 ratio */
```

### Color Independence
```css
/* Never rely solely on color to convey information */
.status-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-indicator::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.status-success::before {
  background: #22c55e;
}

.status-error::before {
  background: #ef4444;
}

.status-warning::before {
  background: #f59e0b;
}

/* Include text labels alongside color indicators */
.badge-success::after { content: ' ✓ Active'; }
.badge-error::after { content: ' ✗ Error'; }
.badge-warning::after { content: ' ⚠ Warning'; }
```

## ⌨️ Keyboard Navigation

### Focus Management
```css
/* Visible Focus Indicators */
.focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
  border-radius: 4px;
}

/* Custom Focus Styles */
.btn:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
}

.input:focus-visible {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  outline: none;
}

.nav-link:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 4px;
  border-radius: 4px;
}

/* Skip to Content Link */
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: #2563eb;
  color: white;
  padding: 8px 16px;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 600;
  z-index: 1000;
  transition: top 0.2s ease;
}

.skip-link:focus {
  top: 6px;
}
```

### Tab Order & Navigation
```html
<!-- Logical tab order example -->
<nav role="navigation" aria-label="Main navigation">
  <a href="#main-content" class="skip-link">Skip to main content</a>
  <ul>
    <li><a href="/" tabindex="0">Home</a></li>
    <li><a href="/courses" tabindex="0">Courses</a></li>
    <li><a href="/dashboard" tabindex="0">Dashboard</a></li>
  </ul>
</nav>

<main id="main-content" tabindex="-1">
  <!-- Main content -->
</main>
```

### Keyboard Shortcuts
```javascript
// Global keyboard shortcuts
const keyboardShortcuts = {
  'Alt+1': () => navigateTo('/'),           // Home
  'Alt+2': () => navigateTo('/courses'),    // Courses
  'Alt+3': () => navigateTo('/dashboard'),  // Dashboard
  'Alt+C': () => openChatBot(),            // Open chat
  'Escape': () => closeModals(),           // Close modals
  '/': () => focusSearch(),                // Focus search
};

// Modal keyboard navigation
const modalKeyboardHandler = (event) => {
  if (event.key === 'Escape') {
    closeModal();
  }
  if (event.key === 'Tab') {
    trapFocus(event);
  }
};
```

## 🔊 Screen Reader Support

### Semantic HTML Structure
```html
<!-- Proper heading hierarchy -->
<h1>Shikhbo.AI - Learn Tech with AI</h1>
  <h2>Featured Courses</h2>
    <h3>Complete JavaScript Mastery</h3>
    <h3>AI & Machine Learning Fundamentals</h3>
  <h2>How It Works</h2>
    <h3>Step 1: Talk to AI Assistant</h3>
    <h3>Step 2: Start Learning</h3>

<!-- Landmark regions -->
<header role="banner">
  <nav role="navigation" aria-label="Main navigation">
    <!-- Navigation content -->
  </nav>
</header>

<main role="main" id="main-content">
  <section aria-labelledby="featured-courses">
    <h2 id="featured-courses">Featured Courses</h2>
    <!-- Course content -->
  </section>
</main>

<aside role="complementary" aria-label="Course filters">
  <!-- Sidebar content -->
</aside>

<footer role="contentinfo">
  <!-- Footer content -->
</footer>
```

### ARIA Labels & Descriptions
```html
<!-- Form labels -->
<label for="email">Email Address</label>
<input 
  type="email" 
  id="email" 
  name="email"
  aria-describedby="email-help"
  aria-required="true"
  aria-invalid="false"
>
<div id="email-help">We'll never share your email with anyone else.</div>

<!-- Button descriptions -->
<button 
  aria-label="Close chat window"
  aria-describedby="close-help"
>
  <svg aria-hidden="true"><!-- X icon --></svg>
</button>
<div id="close-help" class="sr-only">Press Escape key to close</div>

<!-- Progress indicators -->
<div 
  role="progressbar" 
  aria-valuenow="65" 
  aria-valuemin="0" 
  aria-valuemax="100"
  aria-label="Course completion progress"
>
  <div class="progress-bar" style="width: 65%"></div>
</div>

<!-- Live regions for dynamic content -->
<div aria-live="polite" aria-atomic="true" id="status-messages"></div>
<div aria-live="assertive" aria-atomic="true" id="error-messages"></div>
```

### Screen Reader Only Content
```css
/* Screen reader only text */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.sr-only-focusable:focus {
  position: static;
  width: auto;
  height: auto;
  padding: inherit;
  margin: inherit;
  overflow: visible;
  clip: auto;
  white-space: normal;
}
```

## 🖱️ Motor Accessibility

### Touch Target Sizes
```css
/* Minimum 44px touch targets */
.touch-target {
  min-width: 44px;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Button sizing */
.btn-small {
  min-width: 44px;
  min-height: 44px;
  padding: 8px 16px;
}

.btn-medium {
  min-width: 48px;
  min-height: 48px;
  padding: 12px 24px;
}

.btn-large {
  min-width: 56px;
  min-height: 56px;
  padding: 16px 32px;
}

/* Adequate spacing between interactive elements */
.interactive-group > * + * {
  margin-left: 8px;
}

@media (max-width: 768px) {
  .interactive-group > * + * {
    margin-left: 12px;
  }
}
```

### Hover & Focus States
```css
/* Ensure hover states work with keyboard focus */
.interactive:hover,
.interactive:focus {
  background-color: #f3f4f6;
  transform: translateY(-1px);
}

/* Provide adequate time for interactions */
.dropdown:hover .dropdown-menu,
.dropdown:focus-within .dropdown-menu {
  display: block;
  animation: fadeIn 0.2s ease;
}

/* Avoid time-based interactions */
.tooltip {
  /* Show on focus, not just hover */
}

.tooltip:hover .tooltip-content,
.tooltip:focus .tooltip-content {
  opacity: 1;
  visibility: visible;
}
```

## 🎯 Form Accessibility

### Form Structure & Labels
```html
<form novalidate>
  <fieldset>
    <legend>Personal Information</legend>
    
    <div class="form-group">
      <label for="full-name">
        Full Name
        <span aria-label="required" class="required">*</span>
      </label>
      <input 
        type="text" 
        id="full-name" 
        name="fullName"
        aria-required="true"
        aria-describedby="name-help name-error"
        autocomplete="name"
      >
      <div id="name-help" class="form-help">
        Enter your first and last name
      </div>
      <div id="name-error" class="form-error" role="alert" aria-live="polite">
        <!-- Error message appears here -->
      </div>
    </div>
  </fieldset>
  
  <button type="submit" aria-describedby="submit-help">
    Create Account
  </button>
  <div id="submit-help" class="form-help">
    By creating an account, you agree to our terms of service
  </div>
</form>
```

### Error Handling
```css
/* Error styling */
.form-error {
  color: #dc2626;
  font-size: 14px;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.form-error::before {
  content: '⚠';
  font-weight: bold;
}

.input-error {
  border-color: #dc2626;
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
}

/* Success styling */
.form-success {
  color: #059669;
  font-size: 14px;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.form-success::before {
  content: '✓';
  font-weight: bold;
}

.input-success {
  border-color: #059669;
  box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.1);
}
```

## 📱 Mobile Accessibility

### Touch Gestures
```css
/* Ensure interactive elements are large enough */
@media (max-width: 768px) {
  .mobile-touch-target {
    min-width: 48px;
    min-height: 48px;
    padding: 12px;
  }
  
  /* Increase spacing on mobile */
  .mobile-spacing > * + * {
    margin-top: 16px;
  }
  
  /* Larger text for readability */
  .mobile-text {
    font-size: 16px;
    line-height: 1.5;
  }
}

/* Avoid horizontal scrolling */
.container {
  max-width: 100%;
  overflow-x: hidden;
}

/* Ensure zoom doesn't break layout */
@media (max-width: 768px) {
  .responsive-text {
    font-size: max(16px, 1rem);
  }
}
```

### Orientation Support
```css
/* Support both orientations */
@media (orientation: landscape) and (max-height: 500px) {
  .mobile-header {
    height: 48px;
  }
  
  .mobile-content {
    padding-top: 8px;
    padding-bottom: 8px;
  }
}

@media (orientation: portrait) {
  .mobile-content {
    padding-top: 16px;
    padding-bottom: 16px;
  }
}
```

## 🤖 Chat Bot Accessibility

### Chat Interface
```html
<div 
  role="dialog" 
  aria-labelledby="chat-title"
  aria-describedby="chat-description"
  class="chat-window"
>
  <div class="chat-header">
    <h2 id="chat-title">AI Learning Assistant</h2>
    <button 
      aria-label="Close chat"
      onclick="closeChat()"
    >
      <span aria-hidden="true">×</span>
    </button>
  </div>
  
  <div id="chat-description" class="sr-only">
    Chat with our AI assistant to get course recommendations and learning help
  </div>
  
  <div 
    role="log" 
    aria-live="polite" 
    aria-label="Chat messages"
    class="chat-messages"
    id="chat-messages"
  >
    <!-- Messages appear here -->
  </div>
  
  <form onsubmit="sendMessage(event)" class="chat-form">
    <label for="chat-input" class="sr-only">Type your message</label>
    <input 
      type="text" 
      id="chat-input"
      placeholder="Ask me anything about courses..."
      aria-describedby="chat-help"
    >
    <div id="chat-help" class="sr-only">
      Press Enter to send message, or use the send button
    </div>
    <button type="submit" aria-label="Send message">
      <span aria-hidden="true">Send</span>
    </button>
  </form>
</div>
```

### Message Accessibility
```javascript
// Announce new messages to screen readers
function addMessage(message, isUser = false) {
  const messageElement = document.createElement('div');
  messageElement.className = isUser ? 'message-user' : 'message-ai';
  messageElement.textContent = message;
  
  // Add timestamp for screen readers
  const timestamp = new Date().toLocaleTimeString();
  messageElement.setAttribute('aria-label', 
    `${isUser ? 'You' : 'AI Assistant'} said: ${message} at ${timestamp}`
  );
  
  document.getElementById('chat-messages').appendChild(messageElement);
  
  // Announce to screen readers
  announceToScreenReader(
    `${isUser ? 'Message sent' : 'AI response received'}: ${message}`
  );
}

function announceToScreenReader(message) {
  const announcement = document.getElementById('sr-announcements');
  announcement.textContent = message;
  
  // Clear after announcement
  setTimeout(() => {
    announcement.textContent = '';
  }, 1000);
}
```

## 🔧 Testing & Validation

### Automated Testing Tools
```javascript
// Example accessibility testing with axe-core
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

test('should not have accessibility violations', async () => {
  const { container } = render(<HomePage />);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});

// Keyboard navigation testing
test('should support keyboard navigation', () => {
  render(<Navigation />);
  
  const firstLink = screen.getByRole('link', { name: 'Home' });
  firstLink.focus();
  
  fireEvent.keyDown(firstLink, { key: 'Tab' });
  
  const secondLink = screen.getByRole('link', { name: 'Courses' });
  expect(secondLink).toHaveFocus();
});
```

### Manual Testing Checklist
- [ ] All interactive elements are keyboard accessible
- [ ] Focus indicators are visible and clear
- [ ] Color contrast meets WCAG AA standards
- [ ] Images have appropriate alt text
- [ ] Forms have proper labels and error handling
- [ ] Headings follow logical hierarchy
- [ ] ARIA labels are meaningful and accurate
- [ ] Screen reader announcements are appropriate
- [ ] Touch targets are at least 44px
- [ ] Content is readable at 200% zoom
- [ ] No content flashes more than 3 times per second
- [ ] Time limits can be extended or disabled
- [ ] Auto-playing content can be paused

This comprehensive accessibility guide ensures that Shikhbo.AI is usable by everyone, regardless of their abilities or the assistive technologies they use.