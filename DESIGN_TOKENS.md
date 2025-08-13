# Shikhbo.AI - Design Tokens

## 🎨 Design Token System

Design tokens are the visual design atoms of the design system — specifically, they are named entities that store visual design attributes. They provide a single source of truth for design decisions across the entire platform.

### Token Categories
- **Color Tokens** - All color values used in the system
- **Typography Tokens** - Font families, sizes, weights, and line heights
- **Spacing Tokens** - Margins, paddings, and layout spacing
- **Size Tokens** - Component dimensions and sizing
- **Shadow Tokens** - Box shadows and elevation levels
- **Border Tokens** - Border radius, width, and styles
- **Animation Tokens** - Timing, easing, and duration values

## 🎨 Color Tokens

### Brand Colors
```json
{
  "color": {
    "brand": {
      "primary": {
        "50": "#eff6ff",
        "100": "#dbeafe",
        "200": "#bfdbfe",
        "300": "#93c5fd",
        "400": "#60a5fa",
        "500": "#3b82f6",
        "600": "#2563eb",
        "700": "#1d4ed8",
        "800": "#1e40af",
        "900": "#1e3a8a"
      },
      "secondary": {
        "400": "#a78bfa",
        "500": "#8b5cf6",
        "600": "#7c3aed",
        "700": "#6d28d9",
        "800": "#5b21b6"
      }
    }
  }
}
```

### Semantic Colors
```json
{
  "color": {
    "semantic": {
      "success": {
        "50": "#ecfdf5",
        "100": "#d1fae5",
        "500": "#10b981",
        "600": "#059669",
        "700": "#047857",
        "800": "#065f46",
        "900": "#064e3b"
      },
      "warning": {
        "50": "#fffbeb",
        "100": "#fef3c7",
        "400": "#fbbf24",
        "500": "#f59e0b",
        "600": "#d97706",
        "700": "#b45309"
      },
      "error": {
        "50": "#fef2f2",
        "100": "#fee2e2",
        "500": "#ef4444",
        "600": "#dc2626",
        "700": "#b91c1c",
        "800": "#991b1b"
      },
      "info": {
        "50": "#f0f9ff",
        "100": "#e0f2fe",
        "500": "#06b6d4",
        "600": "#0891b2",
        "700": "#0e7490"
      }
    }
  }
}
```

### Neutral Colors
```json
{
  "color": {
    "neutral": {
      "white": "#ffffff",
      "black": "#000000",
      "gray": {
        "50": "#f9fafb",
        "100": "#f3f4f6",
        "200": "#e5e7eb",
        "300": "#d1d5db",
        "400": "#9ca3af",
        "500": "#6b7280",
        "600": "#4b5563",
        "700": "#374151",
        "800": "#1f2937",
        "900": "#111827"
      }
    }
  }
}
```

### Text Colors
```json
{
  "color": {
    "text": {
      "primary": "#111827",
      "secondary": "#374151",
      "tertiary": "#6b7280",
      "disabled": "#9ca3af",
      "inverse": "#ffffff",
      "link": "#2563eb",
      "link-hover": "#1d4ed8"
    }
  }
}
```

### Background Colors
```json
{
  "color": {
    "background": {
      "primary": "#ffffff",
      "secondary": "#f9fafb",
      "tertiary": "#f3f4f6",
      "overlay": "rgba(0, 0, 0, 0.5)",
      "gradient": {
        "primary": "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
        "hero": "linear-gradient(135deg, #eff6ff 0%, #e0e7ff 50%, #f3e8ff 100%)",
        "card": "linear-gradient(135deg, #ffffff 0%, #f9fafb 100%)"
      }
    }
  }
}
```

## 📝 Typography Tokens

### Font Families
```json
{
  "typography": {
    "fontFamily": {
      "primary": "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      "mono": "'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', Consolas, 'Courier New', monospace"
    }
  }
}
```

### Font Sizes
```json
{
  "typography": {
    "fontSize": {
      "xs": "0.75rem",     // 12px
      "sm": "0.875rem",    // 14px
      "base": "1rem",      // 16px
      "lg": "1.125rem",    // 18px
      "xl": "1.25rem",     // 20px
      "2xl": "1.5rem",     // 24px
      "3xl": "1.875rem",   // 30px
      "4xl": "2.25rem",    // 36px
      "5xl": "3rem",       // 48px
      "6xl": "3.75rem",    // 60px
      "7xl": "4.5rem",     // 72px
      "8xl": "6rem",       // 96px
      "9xl": "8rem"        // 128px
    }
  }
}
```

### Font Weights
```json
{
  "typography": {
    "fontWeight": {
      "thin": "100",
      "extralight": "200",
      "light": "300",
      "normal": "400",
      "medium": "500",
      "semibold": "600",
      "bold": "700",
      "extrabold": "800",
      "black": "900"
    }
  }
}
```

### Line Heights
```json
{
  "typography": {
    "lineHeight": {
      "none": "1",
      "tight": "1.25",
      "snug": "1.375",
      "normal": "1.5",
      "relaxed": "1.625",
      "loose": "2"
    }
  }
}
```

### Letter Spacing
```json
{
  "typography": {
    "letterSpacing": {
      "tighter": "-0.05em",
      "tight": "-0.025em",
      "normal": "0em",
      "wide": "0.025em",
      "wider": "0.05em",
      "widest": "0.1em"
    }
  }
}
```

## 📏 Spacing Tokens

### Base Spacing Scale (8px grid)
```json
{
  "spacing": {
    "0": "0px",
    "1": "0.25rem",   // 4px
    "2": "0.5rem",    // 8px
    "3": "0.75rem",   // 12px
    "4": "1rem",      // 16px
    "5": "1.25rem",   // 20px
    "6": "1.5rem",    // 24px
    "7": "1.75rem",   // 28px
    "8": "2rem",      // 32px
    "9": "2.25rem",   // 36px
    "10": "2.5rem",   // 40px
    "11": "2.75rem",  // 44px
    "12": "3rem",     // 48px
    "14": "3.5rem",   // 56px
    "16": "4rem",     // 64px
    "20": "5rem",     // 80px
    "24": "6rem",     // 96px
    "28": "7rem",     // 112px
    "32": "8rem",     // 128px
    "36": "9rem",     // 144px
    "40": "10rem",    // 160px
    "44": "11rem",    // 176px
    "48": "12rem",    // 192px
    "52": "13rem",    // 208px
    "56": "14rem",    // 224px
    "60": "15rem",    // 240px
    "64": "16rem",    // 256px
    "72": "18rem",    // 288px
    "80": "20rem",    // 320px
    "96": "24rem"     // 384px
  }
}
```

### Semantic Spacing
```json
{
  "spacing": {
    "component": {
      "xs": "0.5rem",    // 8px
      "sm": "1rem",      // 16px
      "md": "1.5rem",    // 24px
      "lg": "2rem",      // 32px
      "xl": "3rem",      // 48px
      "2xl": "4rem"      // 64px
    },
    "layout": {
      "xs": "1rem",      // 16px
      "sm": "1.5rem",    // 24px
      "md": "2rem",      // 32px
      "lg": "3rem",      // 48px
      "xl": "4rem",      // 64px
      "2xl": "5rem",     // 80px
      "3xl": "6rem",     // 96px
      "4xl": "8rem"      // 128px
    }
  }
}
```

## 📐 Size Tokens

### Component Sizes
```json
{
  "size": {
    "button": {
      "sm": {
        "height": "2rem",      // 32px
        "paddingX": "0.75rem", // 12px
        "paddingY": "0.5rem",  // 8px
        "fontSize": "0.875rem" // 14px
      },
      "md": {
        "height": "2.5rem",    // 40px
        "paddingX": "1rem",    // 16px
        "paddingY": "0.625rem", // 10px
        "fontSize": "1rem"     // 16px
      },
      "lg": {
        "height": "3rem",      // 48px
        "paddingX": "1.5rem",  // 24px
        "paddingY": "0.75rem", // 12px
        "fontSize": "1.125rem" // 18px
      }
    },
    "input": {
      "sm": {
        "height": "2rem",      // 32px
        "paddingX": "0.75rem", // 12px
        "fontSize": "0.875rem" // 14px
      },
      "md": {
        "height": "2.5rem",    // 40px
        "paddingX": "1rem",    // 16px
        "fontSize": "1rem"     // 16px
      },
      "lg": {
        "height": "3rem",      // 48px
        "paddingX": "1.25rem", // 20px
        "fontSize": "1.125rem" // 18px
      }
    },
    "avatar": {
      "xs": "1.5rem",  // 24px
      "sm": "2rem",    // 32px
      "md": "2.5rem",  // 40px
      "lg": "3rem",    // 48px
      "xl": "4rem",    // 64px
      "2xl": "5rem"    // 80px
    }
  }
}
```

### Container Sizes
```json
{
  "size": {
    "container": {
      "sm": "640px",
      "md": "768px",
      "lg": "1024px",
      "xl": "1280px",
      "2xl": "1536px"
    },
    "maxWidth": {
      "prose": "65ch",
      "reading": "45rem",
      "content": "48rem"
    }
  }
}
```

## 🌑 Shadow Tokens

### Box Shadows
```json
{
  "shadow": {
    "none": "none",
    "sm": "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    "base": "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
    "md": "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    "lg": "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    "xl": "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    "inner": "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)"
  }
}
```

### Elevation System
```json
{
  "elevation": {
    "0": "none",
    "1": "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
    "2": "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    "3": "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
    "4": "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    "5": "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
  }
}
```

## 🔲 Border Tokens

### Border Radius
```json
{
  "borderRadius": {
    "none": "0px",
    "sm": "0.125rem",   // 2px
    "base": "0.25rem",  // 4px
    "md": "0.375rem",   // 6px
    "lg": "0.5rem",     // 8px
    "xl": "0.75rem",    // 12px
    "2xl": "1rem",      // 16px
    "3xl": "1.5rem",    // 24px
    "full": "9999px"
  }
}
```

### Border Width
```json
{
  "borderWidth": {
    "0": "0px",
    "1": "1px",
    "2": "2px",
    "4": "4px",
    "8": "8px"
  }
}
```

## ⏱️ Animation Tokens

### Duration
```json
{
  "animation": {
    "duration": {
      "instant": "0ms",
      "fast": "150ms",
      "normal": "200ms",
      "slow": "300ms",
      "slower": "500ms",
      "slowest": "1000ms"
    }
  }
}
```

### Easing Functions
```json
{
  "animation": {
    "easing": {
      "linear": "linear",
      "easeIn": "cubic-bezier(0.4, 0, 1, 1)",
      "easeOut": "cubic-bezier(0, 0, 0.2, 1)",
      "easeInOut": "cubic-bezier(0.4, 0, 0.2, 1)",
      "bounce": "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
      "elastic": "cubic-bezier(0.175, 0.885, 0.32, 1.275)"
    }
  }
}
```

### Transition Properties
```json
{
  "animation": {
    "transition": {
      "all": "all",
      "colors": "color, background-color, border-color",
      "transform": "transform",
      "shadow": "box-shadow",
      "opacity": "opacity"
    }
  }
}
```

## 📱 Breakpoint Tokens

### Screen Sizes
```json
{
  "breakpoint": {
    "xs": "320px",
    "sm": "640px",
    "md": "768px",
    "lg": "1024px",
    "xl": "1280px",
    "2xl": "1536px"
  }
}
```

### Media Queries
```json
{
  "media": {
    "mobile": "(max-width: 767px)",
    "tablet": "(min-width: 768px) and (max-width: 1023px)",
    "desktop": "(min-width: 1024px)",
    "touch": "(hover: none) and (pointer: coarse)",
    "mouse": "(hover: hover) and (pointer: fine)",
    "reducedMotion": "(prefers-reduced-motion: reduce)",
    "darkMode": "(prefers-color-scheme: dark)"
  }
}
```

## 🎯 Z-Index Tokens

### Layer System
```json
{
  "zIndex": {
    "hide": "-1",
    "auto": "auto",
    "base": "0",
    "docked": "10",
    "dropdown": "1000",
    "sticky": "1100",
    "banner": "1200",
    "overlay": "1300",
    "modal": "1400",
    "popover": "1500",
    "skipLink": "1600",
    "toast": "1700",
    "tooltip": "1800"
  }
}
```

## 🔧 Usage Guidelines

### CSS Custom Properties Implementation
```css
:root {
  /* Color tokens */
  --color-primary-600: #2563eb;
  --color-primary-700: #1d4ed8;
  --color-text-primary: #111827;
  --color-text-secondary: #374151;
  
  /* Typography tokens */
  --font-family-primary: 'Inter', sans-serif;
  --font-size-base: 1rem;
  --font-weight-medium: 500;
  --line-height-normal: 1.5;
  
  /* Spacing tokens */
  --spacing-4: 1rem;
  --spacing-6: 1.5rem;
  --spacing-8: 2rem;
  
  /* Shadow tokens */
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  
  /* Border tokens */
  --border-radius-lg: 0.5rem;
  --border-radius-xl: 0.75rem;
  
  /* Animation tokens */
  --duration-normal: 200ms;
  --easing-ease-out: cubic-bezier(0, 0, 0.2, 1);
}

/* Usage example */
.button-primary {
  background-color: var(--color-primary-600);
  color: var(--color-text-inverse);
  padding: var(--spacing-3) var(--spacing-6);
  border-radius: var(--border-radius-lg);
  font-family: var(--font-family-primary);
  font-weight: var(--font-weight-medium);
  box-shadow: var(--shadow-md);
  transition: all var(--duration-normal) var(--easing-ease-out);
}

.button-primary:hover {
  background-color: var(--color-primary-700);
  box-shadow: var(--shadow-lg);
}
```

This comprehensive design token system ensures consistency, maintainability, and scalability across the entire Shikhbo.AI platform while providing a single source of truth for all design decisions.