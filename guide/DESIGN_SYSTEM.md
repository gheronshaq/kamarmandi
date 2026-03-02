# Design System

## 🎨 Color Palette

### Primary Colors
```css
--color-primary: #6366f1        /* Indigo - Main brand color */
--color-primary-dark: #4f46e5   /* Darker indigo for hover states */
--color-primary-light: #818cf8  /* Lighter indigo for backgrounds */
```

**Usage**:
- Primary buttons
- Active states
- Links
- Progress indicators
- Focus outlines

### Neutral Colors
```css
--color-background: #fafafa     /* Light gray background */
--color-surface: #ffffff        /* White surface (cards, modals) */
--color-text-primary: #1f2937   /* Dark gray for main text */
--color-text-secondary: #6b7280 /* Medium gray for secondary text */
--color-border: #e5e7eb         /* Light gray for borders */
```

**Usage**:
- Background: Page background
- Surface: Cards, modals, elevated components
- Text Primary: Headings, important text
- Text Secondary: Descriptions, helper text
- Border: Dividers, input borders

### Status Colors
```css
--color-success: #10b981        /* Green for success states */
--color-error: #ef4444          /* Red for error states */
--color-warning: #f59e0b        /* Orange for warning states */
--color-info: #3b82f6           /* Blue for info states */
```

**Usage**:
- Success: Conversion complete, download ready
- Error: Validation errors, conversion failures
- Warning: File size warnings
- Info: Informational messages

## 📝 Typography

### Font Family
```css
--font-family-base: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

**Inter** is a modern, highly legible sans-serif font designed for UI.

### Font Sizes
```css
--font-size-xs: 0.75rem     /* 12px - Small labels */
--font-size-sm: 0.875rem    /* 14px - Secondary text */
--font-size-base: 1rem      /* 16px - Body text */
--font-size-lg: 1.125rem    /* 18px - Emphasized text */
--font-size-xl: 1.25rem     /* 20px - Subheadings */
--font-size-2xl: 1.5rem     /* 24px - Section headings */
--font-size-3xl: 2rem       /* 32px - Page title */
```

### Font Weights
```css
--font-weight-normal: 400    /* Regular text */
--font-weight-medium: 500    /* Slightly emphasized */
--font-weight-semibold: 600  /* Buttons, labels */
--font-weight-bold: 700      /* Headings */
```

### Line Heights
```css
--line-height-tight: 1.25    /* Headings */
--line-height-normal: 1.5    /* Body text */
--line-height-relaxed: 1.75  /* Long-form content */
```

## 📏 Spacing System

Based on 8px grid system:

```css
--spacing-xs: 0.5rem    /* 8px */
--spacing-sm: 0.75rem   /* 12px */
--spacing-md: 1rem      /* 16px */
--spacing-lg: 1.5rem    /* 24px */
--spacing-xl: 2rem      /* 32px */
--spacing-2xl: 3rem     /* 48px */
--spacing-3xl: 4rem     /* 64px */
```

**Usage Guidelines**:
- XS: Icon spacing, tight gaps
- SM: Between related elements
- MD: Standard component padding
- LG: Between component sections
- XL: Card padding
- 2XL: Section padding
- 3XL: Large section spacing

## 🔲 Borders & Radius

### Border Radius
```css
--border-radius-sm: 0.375rem   /* 6px - Small elements */
--border-radius-md: 0.5rem     /* 8px - Buttons, inputs */
--border-radius-lg: 0.75rem    /* 12px - Cards */
--border-radius-xl: 1rem       /* 16px - Large cards */
--border-radius-full: 9999px   /* Fully rounded */
```

### Border Width
```css
--border-width: 1px         /* Standard borders */
--border-width-thick: 2px   /* Emphasized borders */
```

## 🌑 Shadows

Layered shadows for depth:

```css
--shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05)
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)
```

**Usage**:
- SM: Subtle elevation (hover states)
- MD: Cards, dropdowns
- LG: Modals, important cards
- XL: Large modals, overlays

## ⚡ Transitions

```css
--transition-fast: 150ms ease-in-out    /* Quick interactions */
--transition-base: 200ms ease-in-out    /* Standard transitions */
--transition-slow: 300ms ease-in-out    /* Smooth animations */
```

**Usage**:
- Fast: Color changes, opacity
- Base: Transform, background
- Slow: Layout changes, complex animations

## 🎯 Component Patterns

### Buttons

**Primary Button**:
- Background: `var(--color-primary)`
- Text: White
- Padding: `var(--spacing-md) var(--spacing-xl)`
- Border Radius: `var(--border-radius-lg)`
- Shadow: `var(--shadow-md)`
- Hover: Darker background, larger shadow, slight lift

**Disabled State**:
- Opacity: 0.5
- Cursor: not-allowed
- No hover effects

### Cards

- Background: `var(--color-surface)`
- Border Radius: `var(--border-radius-xl)`
- Shadow: `var(--shadow-lg)`
- Padding: `var(--spacing-2xl)`

### Upload Area

- Border: 2px dashed `var(--color-border)`
- Border Radius: `var(--border-radius-lg)`
- Background: `var(--color-background)`
- Hover: Border color changes to primary
- Drag Over: Background tint, scale transform

### Progress Bar

- Height: 8px
- Background: `var(--color-border)`
- Fill: `var(--color-primary)`
- Border Radius: `var(--border-radius-full)`
- Smooth width transition

## 📱 Responsive Breakpoints

```css
/* Mobile First Approach */
@media (max-width: 768px) {
  /* Tablet and below */
}

@media (max-width: 480px) {
  /* Mobile phones */
}
```

**Responsive Adjustments**:
- Reduce font sizes on mobile
- Stack conversion options vertically
- Reduce card padding
- Adjust upload area size

## ♿ Accessibility

- Focus visible outlines: 2px solid primary color
- Sufficient color contrast (WCAG AA compliant)
- Semantic HTML elements
- Keyboard navigation support
- Screen reader friendly labels

## 🎨 Visual Hierarchy

1. **Primary Action**: Convert button - largest, most prominent
2. **Content Area**: Upload area - central focus
3. **Secondary Actions**: Conversion type selector
4. **Feedback**: Progress, results, errors - clear visual states
5. **Supporting Text**: Labels, descriptions - subtle but readable
