# Shikhbo.AI - Layout Specifications

## 📐 Layout System Architecture

### Grid System Foundation

#### Container System
```css
/* Base Container */
.container {
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding-left: 16px;
  padding-right: 16px;
}

/* Responsive Container Sizes */
@media (min-width: 640px) {
  .container {
    max-width: 640px;
    padding-left: 24px;
    padding-right: 24px;
  }
}

@media (min-width: 768px) {
  .container {
    max-width: 768px;
  }
}

@media (min-width: 1024px) {
  .container {
    max-width: 1024px;
    padding-left: 32px;
    padding-right: 32px;
  }
}

@media (min-width: 1280px) {
  .container {
    max-width: 1280px;
  }
}

@media (min-width: 1536px) {
  .container {
    max-width: 1536px;
  }
}
```

#### Grid Layout Classes
```css
/* Basic Grid */
.grid {
  display: grid;
  gap: 24px;
}

.grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
.grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.grid-cols-12 { grid-template-columns: repeat(12, minmax(0, 1fr)); }

/* Responsive Grid */
@media (min-width: 768px) {
  .md\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .md\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .md\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}

@media (min-width: 1024px) {
  .lg\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .lg\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}

/* Gap Utilities */
.gap-4 { gap: 16px; }
.gap-6 { gap: 24px; }
.gap-8 { gap: 32px; }
.gap-12 { gap: 48px; }
```

## 🏠 Homepage Layout Structure

### Overall Layout Hierarchy
```
App Container
├── Header (Sticky, z-index: 50)
├── Main Content
│   ├── Hero Section
│   ├── Stats Section
│   ├── Features Section
│   ├── Categories Section
│   ├── Featured Courses Section
│   ├── How It Works Section
│   ├── Testimonials Section
│   └── CTA Section
├── Footer
└── Chat Bot (Fixed Position)
```

### Hero Section Layout
```css
.hero-section {
  background: linear-gradient(135deg, #eff6ff 0%, #e0e7ff 50%, #f3e8ff 100%);
  padding-top: 80px;
  padding-bottom: 128px;
}

.hero-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 16px;
  text-align: center;
}

.hero-content {
  max-width: 768px;
  margin: 0 auto;
}

.hero-title {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 24px;
  color: #111827;
}

.hero-subtitle {
  font-size: 1.25rem;
  line-height: 1.6;
  color: #6b7280;
  margin-bottom: 32px;
}

.hero-buttons {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: center;
}

@media (min-width: 640px) {
  .hero-buttons {
    flex-direction: row;
    justify-content: center;
  }
}
```

### Stats Section Layout
```css
.stats-section {
  padding: 64px 0;
  background: white;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;
}

@media (min-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.stat-item {
  text-align: center;
}

.stat-icon {
  width: 64px;
  height: 64px;
  background: #dbeafe;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
}

.stat-label {
  color: #6b7280;
  font-size: 1rem;
}
```

### Features Section Layout
```css
.features-section {
  padding: 80px 0;
  background: #f9fafb;
}

.features-header {
  text-align: center;
  margin-bottom: 64px;
  max-width: 768px;
  margin-left: auto;
  margin-right: auto;
}

.features-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
}

@media (min-width: 768px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .features-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.feature-card {
  background: white;
  padding: 32px;
  border-radius: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}
```

## 📚 Course Pages Layout

### Course Catalog Layout
```css
.courses-page {
  min-height: 100vh;
  background: #f9fafb;
  padding-top: 32px;
}

.courses-header {
  text-align: center;
  margin-bottom: 48px;
}

.courses-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 16px;
}

.courses-subtitle {
  font-size: 1.25rem;
  color: #6b7280;
  max-width: 768px;
  margin: 0 auto;
}

.search-filters-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  padding: 24px;
  margin-bottom: 32px;
}

.search-bar {
  position: relative;
  margin-bottom: 24px;
}

.filters-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
}

@media (min-width: 768px) {
  .filters-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.courses-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  margin-bottom: 48px;
}

@media (min-width: 768px) {
  .courses-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .courses-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

### Course Detail Layout
```css
.course-detail-page {
  min-height: 100vh;
  background: #f9fafb;
}

.course-hero {
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  color: white;
  padding: 48px 0;
}

.course-hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  align-items: center;
}

@media (min-width: 1024px) {
  .course-hero-grid {
    grid-template-columns: 2fr 1fr;
  }
}

.course-content {
  padding: 48px 0;
}

.course-content-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
}

@media (min-width: 1024px) {
  .course-content-grid {
    grid-template-columns: 2fr 1fr;
  }
}

.course-main-content {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.course-sidebar {
  display: flex;
  flex-direction: column;
  gap: 32px;
}
```

## 📊 Dashboard Layout

### Dashboard Structure
```css
.dashboard-page {
  min-height: 100vh;
  background: #f9fafb;
  padding: 32px 0;
}

.dashboard-header {
  margin-bottom: 32px;
}

.welcome-section {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.user-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 4px solid white;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin-bottom: 32px;
}

@media (min-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.dashboard-main-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
}

@media (min-width: 1024px) {
  .dashboard-main-grid {
    grid-template-columns: 2fr 1fr;
  }
}

.enrolled-courses-section {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  padding: 24px;
}

.dashboard-sidebar {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.sidebar-widget {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  padding: 24px;
}
```

## 🔧 Admin Layout

### Admin Dashboard Structure
```css
.admin-page {
  min-height: 100vh;
  background: #f9fafb;
}

.admin-header {
  padding: 32px 0;
  margin-bottom: 32px;
}

.admin-title {
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 8px;
}

.admin-subtitle {
  color: #6b7280;
}

.admin-tabs-container {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  margin-bottom: 32px;
}

.admin-tabs {
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  padding: 0 24px;
}

.admin-tab {
  padding: 16px 4px;
  margin-right: 32px;
  border-bottom: 2px solid transparent;
  font-weight: 500;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s ease;
  cursor: pointer;
}

.admin-tab.active {
  border-bottom-color: #2563eb;
  color: #2563eb;
}

.admin-content {
  padding: 24px;
}

.admin-stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin-bottom: 32px;
}

@media (min-width: 1024px) {
  .admin-stats-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.admin-content-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
}

@media (min-width: 1024px) {
  .admin-content-grid {
    grid-template-columns: 1fr 1fr;
  }
}
```

## 📱 Mobile Layout Considerations

### Mobile-First Breakpoints
```css
/* Mobile (default) */
/* 320px - 639px */

/* Small tablets */
@media (min-width: 640px) {
  /* sm: 640px+ */
}

/* Tablets */
@media (min-width: 768px) {
  /* md: 768px+ */
}

/* Small laptops */
@media (min-width: 1024px) {
  /* lg: 1024px+ */
}

/* Desktops */
@media (min-width: 1280px) {
  /* xl: 1280px+ */
}

/* Large desktops */
@media (min-width: 1536px) {
  /* 2xl: 1536px+ */
}
```

### Mobile Navigation
```css
.mobile-menu {
  display: block;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border-top: 1px solid #e5e7eb;
  padding: 16px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

@media (min-width: 768px) {
  .mobile-menu {
    display: none;
  }
}

.mobile-nav-link {
  display: block;
  padding: 12px 0;
  font-weight: 500;
  color: #374151;
  border-bottom: 1px solid #f3f4f6;
}

.mobile-nav-link:last-child {
  border-bottom: none;
}

.mobile-nav-link.active {
  color: #2563eb;
}
```

### Mobile Course Cards
```css
@media (max-width: 767px) {
  .course-card {
    margin-bottom: 24px;
  }
  
  .course-card-image {
    height: 160px;
  }
  
  .course-card-content {
    padding: 20px;
  }
  
  .course-card-title {
    font-size: 1.125rem;
    line-height: 1.4;
  }
  
  .course-card-description {
    font-size: 0.875rem;
    line-height: 1.5;
  }
  
  .course-card-meta {
    flex-direction: column;
    gap: 8px;
    align-items: flex-start;
  }
  
  .course-card-footer {
    flex-direction: column;
    gap: 16px;
    align-items: stretch;
  }
  
  .course-card-cta {
    width: 100%;
    justify-content: center;
  }
}
```

## 🎨 Layout Utilities

### Flexbox Utilities
```css
.flex { display: flex; }
.flex-col { flex-direction: column; }
.flex-row { flex-direction: row; }
.flex-wrap { flex-wrap: wrap; }
.flex-nowrap { flex-wrap: nowrap; }

.items-start { align-items: flex-start; }
.items-center { align-items: center; }
.items-end { align-items: flex-end; }
.items-stretch { align-items: stretch; }

.justify-start { justify-content: flex-start; }
.justify-center { justify-content: center; }
.justify-end { justify-content: flex-end; }
.justify-between { justify-content: space-between; }
.justify-around { justify-content: space-around; }

.flex-1 { flex: 1 1 0%; }
.flex-auto { flex: 1 1 auto; }
.flex-none { flex: none; }
```

### Positioning Utilities
```css
.relative { position: relative; }
.absolute { position: absolute; }
.fixed { position: fixed; }
.sticky { position: sticky; }

.top-0 { top: 0; }
.right-0 { right: 0; }
.bottom-0 { bottom: 0; }
.left-0 { left: 0; }

.z-10 { z-index: 10; }
.z-20 { z-index: 20; }
.z-30 { z-index: 30; }
.z-40 { z-index: 40; }
.z-50 { z-index: 50; }
```

### Spacing Utilities
```css
/* Margin */
.m-0 { margin: 0; }
.m-1 { margin: 4px; }
.m-2 { margin: 8px; }
.m-4 { margin: 16px; }
.m-6 { margin: 24px; }
.m-8 { margin: 32px; }

.mx-auto { margin-left: auto; margin-right: auto; }
.my-4 { margin-top: 16px; margin-bottom: 16px; }

/* Padding */
.p-0 { padding: 0; }
.p-1 { padding: 4px; }
.p-2 { padding: 8px; }
.p-4 { padding: 16px; }
.p-6 { padding: 24px; }
.p-8 { padding: 32px; }

.px-4 { padding-left: 16px; padding-right: 16px; }
.py-4 { padding-top: 16px; padding-bottom: 16px; }
```

This comprehensive layout specification ensures consistent, responsive, and maintainable layouts across all pages and components of the Shikhbo.AI platform.