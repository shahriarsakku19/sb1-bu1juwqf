# Shikhbo.AI - Complete Sizing Specifications

## 📏 Typography Sizing System

### Heading Sizes
```css
/* Hero Titles */
.text-6xl { 
  font-size: 3.75rem;    /* 60px */
  line-height: 1;        /* 60px */
  font-weight: 700;      /* Bold */
}

/* Page Titles */
.text-5xl { 
  font-size: 3rem;       /* 48px */
  line-height: 1;        /* 48px */
  font-weight: 700;      /* Bold */
}

/* Section Titles */
.text-4xl { 
  font-size: 2.25rem;    /* 36px */
  line-height: 2.5rem;   /* 40px */
  font-weight: 700;      /* Bold */
}

/* Large Headings */
.text-3xl { 
  font-size: 1.875rem;   /* 30px */
  line-height: 2.25rem;  /* 36px */
  font-weight: 700;      /* Bold */
}

/* Card Titles */
.text-2xl { 
  font-size: 1.5rem;     /* 24px */
  line-height: 2rem;     /* 32px */
  font-weight: 600;      /* Semibold */
}

/* Subsection Headings */
.text-xl { 
  font-size: 1.25rem;    /* 20px */
  line-height: 1.75rem;  /* 28px */
  font-weight: 600;      /* Semibold */
}

/* Large Text */
.text-lg { 
  font-size: 1.125rem;   /* 18px */
  line-height: 1.75rem;  /* 28px */
  font-weight: 500;      /* Medium */
}
```

### Body Text Sizes
```css
/* Standard Body Text */
.text-base { 
  font-size: 1rem;       /* 16px */
  line-height: 1.5rem;   /* 24px */
  font-weight: 400;      /* Normal */
}

/* Small Text */
.text-sm { 
  font-size: 0.875rem;   /* 14px */
  line-height: 1.25rem;  /* 20px */
  font-weight: 400;      /* Normal */
}

/* Caption Text */
.text-xs { 
  font-size: 0.75rem;    /* 12px */
  line-height: 1rem;     /* 16px */
  font-weight: 400;      /* Normal */
}
```

## 🔘 Button Sizing System

### Primary Buttons
```css
/* Large Button */
.btn-large {
  padding: 16px 32px;     /* 16px top/bottom, 32px left/right */
  font-size: 1.125rem;    /* 18px */
  font-weight: 600;       /* Semibold */
  min-height: 56px;       /* 56px minimum height */
  border-radius: 12px;    /* 12px rounded corners */
}

/* Medium Button (Default) */
.btn-medium {
  padding: 12px 24px;     /* 12px top/bottom, 24px left/right */
  font-size: 1rem;        /* 16px */
  font-weight: 600;       /* Semibold */
  min-height: 48px;       /* 48px minimum height */
  border-radius: 12px;    /* 12px rounded corners */
}

/* Small Button */
.btn-small {
  padding: 8px 16px;      /* 8px top/bottom, 16px left/right */
  font-size: 0.875rem;    /* 14px */
  font-weight: 600;       /* Semibold */
  min-height: 40px;       /* 40px minimum height */
  border-radius: 8px;     /* 8px rounded corners */
}

/* Icon Button */
.btn-icon {
  width: 44px;            /* 44px width */
  height: 44px;           /* 44px height */
  padding: 10px;          /* 10px all around */
  border-radius: 8px;     /* 8px rounded corners */
}

/* Chat Toggle Button */
.chat-toggle {
  width: 64px;            /* 64px width */
  height: 64px;           /* 64px height */
  border-radius: 50%;     /* Perfect circle */
}
```

### Secondary Buttons
```css
/* Secondary buttons have 2px border, so padding is reduced by 2px */
.btn-secondary-large {
  padding: 14px 30px;     /* Adjusted for 2px border */
  border: 2px solid;
  min-height: 56px;
}

.btn-secondary-medium {
  padding: 10px 22px;     /* Adjusted for 2px border */
  border: 2px solid;
  min-height: 48px;
}

.btn-secondary-small {
  padding: 6px 14px;      /* Adjusted for 2px border */
  border: 2px solid;
  min-height: 40px;
}
```

## 📝 Form Element Sizing

### Input Fields
```css
/* Large Input */
.input-large {
  padding: 16px 20px;     /* 16px top/bottom, 20px left/right */
  font-size: 1.125rem;    /* 18px */
  min-height: 56px;       /* 56px minimum height */
  border-radius: 12px;    /* 12px rounded corners */
  border: 1px solid;
}

/* Medium Input (Default) */
.input-medium {
  padding: 12px 16px;     /* 12px top/bottom, 16px left/right */
  font-size: 1rem;        /* 16px */
  min-height: 48px;       /* 48px minimum height */
  border-radius: 12px;    /* 12px rounded corners */
  border: 1px solid;
}

/* Small Input */
.input-small {
  padding: 8px 12px;      /* 8px top/bottom, 12px left/right */
  font-size: 0.875rem;    /* 14px */
  min-height: 40px;       /* 40px minimum height */
  border-radius: 8px;     /* 8px rounded corners */
  border: 1px solid;
}

/* Input with Icon */
.input-with-icon {
  padding-left: 44px;     /* 44px left padding for icon space */
}

/* Icon inside input */
.input-icon {
  width: 20px;            /* 20px icon width */
  height: 20px;           /* 20px icon height */
  left: 12px;             /* 12px from left edge */
}
```

### Search Bar
```css
.search-bar {
  padding: 12px 16px 12px 48px;  /* Special padding for search icon */
  font-size: 1rem;               /* 16px */
  min-height: 48px;              /* 48px minimum height */
  border-radius: 12px;           /* 12px rounded corners */
}

.search-icon {
  width: 20px;                   /* 20px icon width */
  height: 20px;                  /* 20px icon height */
  left: 16px;                    /* 16px from left edge */
}
```

## 📦 Card Sizing System

### Course Cards
```css
.course-card {
  width: 100%;                   /* Full width of container */
  border-radius: 16px;           /* 16px rounded corners */
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.course-card-image {
  width: 100%;                   /* Full width */
  height: 192px;                 /* 192px fixed height */
  object-fit: cover;
}

.course-card-content {
  padding: 24px;                 /* 24px all around */
}

.course-card-title {
  font-size: 1.25rem;            /* 20px */
  line-height: 1.75rem;          /* 28px */
  font-weight: 700;              /* Bold */
  margin-bottom: 8px;            /* 8px bottom margin */
}

.course-card-description {
  font-size: 0.875rem;           /* 14px */
  line-height: 1.25rem;          /* 20px */
  margin-bottom: 16px;           /* 16px bottom margin */
}
```

### Feature Cards
```css
.feature-card {
  padding: 32px;                 /* 32px all around */
  border-radius: 16px;           /* 16px rounded corners */
  min-height: 280px;             /* 280px minimum height */
}

.feature-icon {
  width: 48px;                   /* 48px width */
  height: 48px;                  /* 48px height */
  border-radius: 12px;           /* 12px rounded corners */
  margin-bottom: 24px;           /* 24px bottom margin */
}
```

### Stats Cards
```css
.stats-card {
  padding: 24px;                 /* 24px all around */
  border-radius: 16px;           /* 16px rounded corners */
  min-height: 120px;             /* 120px minimum height */
}

.stats-icon {
  width: 48px;                   /* 48px width */
  height: 48px;                  /* 48px height */
  border-radius: 12px;           /* 12px rounded corners */
  margin-bottom: 16px;           /* 16px bottom margin */
}

.stats-value {
  font-size: 2rem;               /* 32px */
  line-height: 1;                /* 32px */
  font-weight: 700;              /* Bold */
  margin-bottom: 4px;            /* 4px bottom margin */
}

.stats-label {
  font-size: 0.875rem;           /* 14px */
  line-height: 1.25rem;          /* 20px */
  font-weight: 500;              /* Medium */
}
```

## 🏠 Layout Container Sizing

### Main Containers
```css
.container {
  max-width: 1280px;             /* 1280px maximum width */
  margin: 0 auto;                /* Centered */
  padding: 0 16px;               /* 16px left/right on mobile */
}

/* Responsive Container Padding */
@media (min-width: 640px) {
  .container {
    padding: 0 24px;             /* 24px left/right on tablet */
  }
}

@media (min-width: 1024px) {
  .container {
    padding: 0 32px;             /* 32px left/right on desktop */
  }
}
```

### Section Spacing
```css
/* Hero Section */
.hero-section {
  padding-top: 80px;             /* 80px top padding */
  padding-bottom: 128px;         /* 128px bottom padding */
}

/* Standard Section */
.section {
  padding-top: 80px;             /* 80px top padding */
  padding-bottom: 80px;          /* 80px bottom padding */
}

/* Compact Section */
.section-compact {
  padding-top: 64px;             /* 64px top padding */
  padding-bottom: 64px;          /* 64px bottom padding */
}
```

## 🎯 Header & Navigation Sizing

### Header
```css
.header {
  height: 64px;                  /* 64px fixed height */
  padding: 0 16px;               /* 16px left/right padding */
}

.logo {
  height: 32px;                  /* 32px logo height */
  width: auto;                   /* Auto width to maintain aspect ratio */
}

.nav-link {
  padding: 8px 0;                /* 8px top/bottom padding */
  font-size: 1rem;               /* 16px */
  font-weight: 500;              /* Medium */
}
```

### Mobile Menu
```css
.mobile-menu {
  padding: 16px;                 /* 16px all around */
  top: 64px;                     /* 64px from top (header height) */
}

.mobile-nav-link {
  padding: 12px 0;               /* 12px top/bottom padding */
  font-size: 1rem;               /* 16px */
  border-bottom: 1px solid;      /* 1px bottom border */
}
```

## 🤖 Chat Bot Sizing

### Chat Window
```css
.chat-window {
  width: 384px;                  /* 384px fixed width */
  height: 500px;                 /* 500px fixed height */
  border-radius: 16px;           /* 16px rounded corners */
  bottom: 24px;                  /* 24px from bottom */
  right: 24px;                   /* 24px from right */
}

.chat-header {
  height: 64px;                  /* 64px fixed height */
  padding: 16px;                 /* 16px all around */
  border-radius: 16px 16px 0 0;  /* Top corners rounded */
}

.chat-messages {
  padding: 16px;                 /* 16px all around */
  gap: 16px;                     /* 16px gap between messages */
}

.chat-input-container {
  padding: 16px;                 /* 16px all around */
  height: 80px;                  /* 80px fixed height */
}

.chat-input {
  padding: 8px 16px;             /* 8px top/bottom, 16px left/right */
  border-radius: 24px;           /* 24px rounded (pill shape) */
  font-size: 0.875rem;           /* 14px */
}

.chat-send-button {
  width: 36px;                   /* 36px width */
  height: 36px;                  /* 36px height */
  border-radius: 50%;            /* Perfect circle */
}
```

### Message Bubbles
```css
.message-user {
  padding: 12px 16px;            /* 12px top/bottom, 16px left/right */
  border-radius: 16px 16px 4px 16px;  /* Custom rounded corners */
  max-width: 80%;                /* 80% maximum width */
  font-size: 0.875rem;           /* 14px */
  line-height: 1.4;              /* 1.4 line height */
}

.message-ai {
  padding: 12px 16px;            /* 12px top/bottom, 16px left/right */
  border-radius: 16px 16px 16px 4px;  /* Custom rounded corners */
  max-width: 80%;                /* 80% maximum width */
  font-size: 0.875rem;           /* 14px */
  line-height: 1.4;              /* 1.4 line height */
}
```

## 🎨 Badge & Tag Sizing

### Difficulty Badges
```css
.badge {
  padding: 4px 12px;             /* 4px top/bottom, 12px left/right */
  border-radius: 24px;           /* 24px rounded (pill shape) */
  font-size: 0.75rem;            /* 12px */
  font-weight: 500;              /* Medium */
  line-height: 1;                /* 1 line height */
}

.badge-large {
  padding: 6px 16px;             /* 6px top/bottom, 16px left/right */
  font-size: 0.875rem;           /* 14px */
}
```

### Status Indicators
```css
.status-dot {
  width: 8px;                    /* 8px width */
  height: 8px;                   /* 8px height */
  border-radius: 50%;            /* Perfect circle */
}

.status-dot-large {
  width: 12px;                   /* 12px width */
  height: 12px;                  /* 12px height */
}
```

## 📊 Progress Bar Sizing

### Progress Bars
```css
.progress-container {
  height: 8px;                   /* 8px height */
  border-radius: 4px;            /* 4px rounded corners */
  width: 100%;                   /* Full width */
}

.progress-bar {
  height: 100%;                  /* Full height of container */
  border-radius: 4px;            /* 4px rounded corners */
  transition: width 0.3s ease;   /* Smooth width transition */
}

.progress-large {
  height: 12px;                  /* 12px height for large variant */
  border-radius: 6px;            /* 6px rounded corners */
}
```

## 🖼️ Avatar Sizing

### User Avatars
```css
.avatar-xs {
  width: 24px;                   /* 24px width */
  height: 24px;                  /* 24px height */
  border-radius: 50%;            /* Perfect circle */
}

.avatar-sm {
  width: 32px;                   /* 32px width */
  height: 32px;                  /* 32px height */
  border-radius: 50%;            /* Perfect circle */
}

.avatar-md {
  width: 48px;                   /* 48px width */
  height: 48px;                  /* 48px height */
  border-radius: 50%;            /* Perfect circle */
}

.avatar-lg {
  width: 64px;                   /* 64px width */
  height: 64px;                  /* 64px height */
  border-radius: 50%;            /* Perfect circle */
}

.avatar-xl {
  width: 96px;                   /* 96px width */
  height: 96px;                  /* 96px height */
  border-radius: 50%;            /* Perfect circle */
}
```

## 📱 Mobile Responsive Sizing

### Mobile Breakpoint Adjustments
```css
/* Mobile (max-width: 767px) */
@media (max-width: 767px) {
  .text-6xl { font-size: 2.5rem; }      /* 40px on mobile */
  .text-5xl { font-size: 2rem; }        /* 32px on mobile */
  .text-4xl { font-size: 1.75rem; }     /* 28px on mobile */
  
  .btn-large { 
    padding: 14px 28px;                  /* Slightly smaller on mobile */
    min-height: 52px;                    /* 52px minimum height */
  }
  
  .course-card-image {
    height: 160px;                       /* 160px on mobile */
  }
  
  .course-card-content {
    padding: 20px;                       /* 20px on mobile */
  }
  
  .chat-window {
    width: calc(100vw - 32px);           /* Full width minus 32px margin */
    height: calc(100vh - 120px);         /* Full height minus margins */
    bottom: 16px;                        /* 16px from bottom */
    right: 16px;                         /* 16px from right */
    left: 16px;                          /* 16px from left */
  }
}
```

## 🎯 Touch Target Sizing (Mobile)

### Minimum Touch Targets
```css
.touch-target {
  min-width: 44px;               /* 44px minimum width */
  min-height: 44px;              /* 44px minimum height */
  display: flex;
  align-items: center;
  justify-content: center;
}

.touch-target-large {
  min-width: 48px;               /* 48px minimum width */
  min-height: 48px;              /* 48px minimum height */
}
```

This comprehensive sizing guide covers every element in the Shikhbo.AI design system. All measurements are precisely specified to ensure pixel-perfect implementation and consistent visual hierarchy throughout the platform.