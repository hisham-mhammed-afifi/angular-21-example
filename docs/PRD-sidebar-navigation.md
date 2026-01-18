# Product Requirements Document: Sidebar Navigation Component

## Overview

### Product Name
AQL Sidebar Navigation

### Version
1.0.0

### Last Updated
January 2026

### Tech Stack
- **Framework:** Angular v21 (standalone components)
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript

### Angular v21 Coding Standards

This project **MUST** follow the Angular v21 style guide and leverage modern Angular features:

#### Signals (Required)
All component state management must use Angular Signals instead of traditional properties:

| Pattern | Use | Avoid |
|---------|-----|-------|
| Component state | `signal<T>()` | Plain properties |
| Computed values | `computed()` | Getters with side effects |
| Side effects | `effect()` | Manual subscriptions |
| Input binding | `input<T>()` | `@Input()` decorator |
| Required input | `input.required<T>()` | `@Input({ required: true })` |
| Output binding | `output<T>()` | `@Output()` decorator |
| Two-way binding | `model<T>()` | Input + Output combination |
| Queries | `viewChild()`, `viewChildren()`, `contentChild()`, `contentChildren()` | `@ViewChild()`, `@ContentChild()` decorators |

#### Control Flow Syntax (Required)
Use the new built-in control flow syntax instead of structural directives:

| New Syntax | Replaces |
|------------|----------|
| `@if (condition) { }` | `*ngIf` |
| `@for (item of items; track item.id) { }` | `*ngFor` |
| `@switch (value) { @case { } }` | `[ngSwitch]` |
| `@defer { }` | Lazy loading patterns |
| `@empty { }` | Empty state handling in `@for` |

#### Component Structure (Required)
```typescript
@Component({
  selector: 'app-example',
  standalone: true,  // Always standalone
  imports: [],       // Explicit imports
  templateUrl: './example.html',
  styleUrl: './example.css',
  changeDetection: ChangeDetectionStrategy.OnPush,  // Required for signals
})
export class Example {
  // Inputs using signal-based input()
  readonly expanded = input<boolean>(true);
  readonly darkMode = input<boolean>(false);
  readonly activeItem = input.required<string>();

  // Outputs using output()
  readonly itemClick = output<string>();
  readonly toggleExpanded = output<void>();

  // Internal state using signal()
  private readonly isHovered = signal(false);

  // Computed values
  readonly sidebarWidth = computed(() =>
    this.expanded() ? '256px' : '72px'
  );

  // Methods
  onItemClick(itemId: string): void {
    this.itemClick.emit(itemId);
  }
}
```

#### File Naming Conventions
| Type | Pattern | Example |
|------|---------|---------|
| Component | `kebab-case.ts` | `sidebar-navigation.ts` |
| Template | `kebab-case.html` | `sidebar-navigation.html` |
| Styles | `kebab-case.css` | `sidebar-navigation.css` |
| Interface | `kebab-case.interface.ts` | `nav-item.interface.ts` |
| Service | `kebab-case.service.ts` | `navigation.service.ts` |

#### Additional Requirements
- **Change Detection:** Use `ChangeDetectionStrategy.OnPush` with all signal-based components
- **Dependency Injection:** Use `inject()` function instead of constructor injection
- **Lifecycle Hooks:** Prefer `afterNextRender()` and `afterRender()` over `ngAfterViewInit`
- **Cleanup:** Use `DestroyRef` with `takeUntilDestroyed()` for RxJS subscriptions
- **Zoneless:** Prepare for zoneless change detection (signals are zoneless-compatible)

---

## 1. Executive Summary

The Sidebar Navigation component is a core UI element for the AQL platform that provides primary navigation across all application modules. It supports multiple display modes (expanded/collapsed), theme variants (light/dark), and internationalization (LTR/RTL layouts).

---

## 2. Goals & Objectives

| Goal | Description | Success Metric |
|------|-------------|----------------|
| Consistent Navigation | Provide unified navigation experience across all platform sections | 100% feature parity across all variants |
| Accessibility | Ensure WCAG 2.1 AA compliance | Pass automated accessibility audits |
| Performance | Minimize layout shifts and render time | < 50ms render time |
| Responsiveness | Support multiple viewport sizes | Functional on all screen sizes |
| Internationalization | Support RTL languages (Arabic, Hebrew) | Full RTL mirror support |

---

## 3. User Stories

### 3.1 Navigation
- **As a user**, I want to navigate between platform modules using the sidebar so that I can access different features quickly.
- **As a user**, I want to see which module I'm currently in so that I understand my location in the application.
- **As a user**, I want to see notification badges on menu items so that I'm aware of pending actions.

### 3.2 Workspace Management
- **As a user**, I want to see my current workspace name and type so that I know which workspace I'm working in.
- **As a user**, I want to switch between workspaces using the workspace selector dropdown.

### 3.3 Customization
- **As a user**, I want to collapse the sidebar to maximize my working area.
- **As a user**, I want to use the platform in dark mode to reduce eye strain.
- **As a user**, I want to use the platform in my native language (including RTL languages).

---

## 4. Functional Requirements

### 4.1 Component Variants

| Variant | Width | Description |
|---------|-------|-------------|
| Expanded | 256px | Full sidebar with icons, labels, badges, and workspace selector |
| Collapsed | 72px | Compact sidebar with icons only |

### 4.2 Theme Support

| Theme | Background | Text Primary | Text Active | Border |
|-------|------------|--------------|-------------|--------|
| Light | `#FFFFFF` | `#0B1011` | `#8001D5` | `#E1E8EA` |
| Dark | `#1A2426` | `#FFFFFF` | `#C77DFF` | `#2D3B3E` |

### 4.3 Navigation Structure

#### Primary Navigation Items
| Item | Icon | Has Submenu | Has Badge |
|------|------|-------------|-----------|
| Home | home | No | No |
| ChatBot Builder | chatbot | No | No |
| AI Hub | ai-sparkle | Yes | No |
| Campaign Manager | broadcast | No | No |
| Live Chat | chat-bubble | No | Yes (count) |
| Marketplace | shopping-bag | No | No |
| Growth Tool | trending-up | No | No |
| Customer Center | users | No | No |
| Analytics Center | bar-chart | No | No |
| Activity Tracker | activity | Yes | No |
| Speech Lab | audio-waves | Yes | No |
| Try ChatBot | play-circle | Yes | No |

#### Secondary Navigation Items (Bottom)
| Item | Icon |
|------|------|
| Set up | plus-circle |
| Workspace Settings | gear |

### 4.4 Interactive States

| State | Visual Treatment |
|-------|------------------|
| Default | Icon and text in tertiary color (`#5D696C` light / `#8A9699` dark) |
| Hover | Background highlight (`#F1F6F9` light / `#243033` dark) |
| Active/Selected | Purple icon/text (`#8001D5` light / `#C77DFF` dark), highlighted background |
| Focus | 2px outline ring with offset |
| Disabled | 50% opacity, no pointer events |

### 4.5 Workspace Selector (Expanded Mode Only)

| Element | Description |
|---------|-------------|
| Avatar | 36x36px rounded square with 4px border radius |
| Workspace Name | Primary text, medium weight, 14px |
| Workspace Type | Secondary text, regular weight, 12px |
| Dropdown Arrow | Chevron icon indicating expandable |

### 4.6 Badge Component

| Property | Value |
|----------|-------|
| Background | `#F1F6F9` (light) / `#243033` (dark) |
| Border | 1px solid `#E1E8EA` (light) / `#2D3B3E` (dark) |
| Border Radius | 2px |
| Padding | 2px 6px |
| Font Size | 12px |
| Font Weight | Medium (500) |
| Min Width | 12px |

---

## 5. Technical Requirements

### 5.1 Component API (Signal-Based)

```typescript
import {
  Component,
  ChangeDetectionStrategy,
  input,
  output,
  computed,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-sidebar-navigation',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // ...
})
export class SidebarNavigation {
  // ═══════════════════════════════════════════════════════════════
  // INPUTS (using signal-based input())
  // ═══════════════════════════════════════════════════════════════

  /** Toggle expanded/collapsed state */
  readonly expanded = input<boolean>(true);

  /** Toggle light/dark theme */
  readonly darkMode = input<boolean>(false);

  /** Currently active navigation item ID */
  readonly activeItem = input<string>('');

  /** Display name for workspace */
  readonly workspaceName = input<string>('Workspace');

  /** Workspace type label (e.g., "Default") */
  readonly workspaceType = input<string>('Default');

  /** Optional avatar image URL */
  readonly workspaceAvatar = input<string>('');

  // ═══════════════════════════════════════════════════════════════
  // OUTPUTS (using signal-based output())
  // ═══════════════════════════════════════════════════════════════

  /** Emits item ID when navigation item is clicked */
  readonly itemClick = output<string>();

  /** Emits when collapse/expand is toggled */
  readonly toggleExpanded = output<void>();

  /** Emits when workspace selector is clicked */
  readonly workspaceClick = output<void>();

  // ═══════════════════════════════════════════════════════════════
  // COMPUTED VALUES
  // ═══════════════════════════════════════════════════════════════

  /** Sidebar width based on expanded state */
  readonly sidebarWidth = computed(() =>
    this.expanded() ? '256px' : '72px'
  );

  /** CSS class for current theme */
  readonly themeClass = computed(() =>
    this.darkMode() ? 'sidebar--dark' : 'sidebar--light'
  );

  // ═══════════════════════════════════════════════════════════════
  // INTERNAL STATE
  // ═══════════════════════════════════════════════════════════════

  /** Navigation items loaded from configuration */
  readonly mainNavItems = signal<NavItem[]>([]);

  /** Bottom navigation items */
  readonly bottomNavItems = signal<NavItem[]>([]);
}

// ═══════════════════════════════════════════════════════════════════
// INTERFACES
// ═══════════════════════════════════════════════════════════════════

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  badge?: number;
  hasSubmenu?: boolean;
  disabled?: boolean;
}
```

#### Template Usage (New Control Flow)

```html
<nav
  class="sidebar"
  [class.sidebar--expanded]="expanded()"
  [class.sidebar--collapsed]="!expanded()"
  [class.sidebar--dark]="darkMode()"
>
  @if (expanded()) {
    <div class="sidebar__workspace">
      <!-- Workspace content -->
    </div>
  }

  <div class="sidebar__nav">
    @for (item of mainNavItems(); track item.id) {
      <button
        class="sidebar__item"
        [class.sidebar__item--active]="activeItem() === item.id"
        (click)="onItemClick(item.id)"
      >
        <span class="sidebar__item-icon">{{ item.icon }}</span>
        @if (expanded()) {
          <span class="sidebar__item-label">{{ item.label }}</span>
          @if (item.badge) {
            <span class="sidebar__item-badge">{{ item.badge }}</span>
          }
        }
      </button>
    }
  </div>
</nav>
```

### 5.2 CSS Custom Properties (Design Tokens)

```css
:host {
  /* Spacing */
  --spacing-1: 4px;
  --spacing-2: 8px;
  --spacing-3: 12px;
  --spacing-4: 16px;
  --spacing-6: 24px;

  /* Border Radius */
  --corner-radius-2xs: 2px;
  --corner-radius-xs: 4px;

  /* Typography */
  --font-family: 'Rubik', sans-serif;
  --font-size-sm: 12px;
  --font-size-md: 14px;
  --line-height-sm: 16px;
  --line-height-md: 20px;

  /* Colors (Light Theme) */
  --sidebar-bg: #FFFFFF;
  --sidebar-border: #E1E8EA;
  --sidebar-item-hover: #F1F6F9;
  --sidebar-item-active: #F1F6F9;
  --sidebar-text-primary: #0B1011;
  --sidebar-text-secondary: #29373A;
  --sidebar-text-tertiary: #5D696C;
  --sidebar-text-active: #8001D5;
}
```

### 5.3 Accessibility Requirements

| Requirement | Implementation |
|-------------|----------------|
| Keyboard Navigation | Full tab navigation support |
| Focus Indicators | Visible focus ring on all interactive elements |
| ARIA Labels | `aria-label` on icon-only buttons in collapsed mode |
| ARIA Current | `aria-current="page"` on active navigation item |
| Role | `role="navigation"` on container |
| Reduced Motion | Respect `prefers-reduced-motion` media query |

### 5.4 RTL Support

| Aspect | Implementation |
|--------|----------------|
| Layout Direction | Automatic flip using `dir="rtl"` attribute |
| Border Position | Right border becomes left border |
| Text Alignment | Automatic via CSS logical properties |
| Icons | Directional icons (arrows) flip automatically |
| Submenu Arrows | Point left instead of right |

---

## 6. Design Specifications

### 6.1 Dimensions

| Element | Expanded | Collapsed |
|---------|----------|-----------|
| Sidebar Width | 256px | 72px |
| Logo Section Height | 80px | 114px |
| Workspace Section Height | 68px | N/A |
| Navigation Item Height | 44px | 44px |
| Icon Size | 20x20px | 20x20px |
| Avatar Size | 36x36px | N/A |

### 6.2 Spacing

| Element | Value |
|---------|-------|
| Logo Padding | 16px horizontal, 24px bottom |
| Workspace Padding | 12px horizontal, 16px vertical |
| Nav Container Padding | 12px |
| Nav Item Padding | 12px |
| Nav Item Gap | 12px (between icon and label) |
| Nav Items Gap | 4px (between items) |

### 6.3 Typography

| Element | Font | Size | Weight | Line Height |
|---------|------|------|--------|-------------|
| Workspace Name | Rubik | 14px | Medium (500) | 20px |
| Workspace Type | Rubik | 12px | Regular (400) | 16px |
| Nav Item Label | Rubik | 14px | Regular (400) | 20px |
| Nav Item Label (Active) | Rubik | 14px | Medium (500) | 20px |
| Badge Text | Rubik | 12px | Medium (500) | 16px |

---

## 7. Component Structure

```
sidebar-navigation/
├── sidebar-navigation.ts          # Component logic
├── sidebar-navigation.html        # Template
├── sidebar-navigation.css         # Styles
├── index.ts                       # Public exports
└── models/
    └── nav-item.interface.ts      # Type definitions
```

---

## 8. Dependencies

| Dependency | Version | Purpose |
|------------|---------|---------|
| @angular/core | ^21.x | Component framework |
| @angular/common | ^21.x | CommonModule directives |
| tailwindcss | ^4.x | Utility CSS framework |
| Rubik Font | - | Typography (Google Fonts) |

---

## 9. Testing Requirements

### 9.1 Unit Tests

| Test Case | Description |
|-----------|-------------|
| Render expanded | Component renders in expanded state |
| Render collapsed | Component renders in collapsed state |
| Theme switching | Light/dark mode toggles correctly |
| Active item | Active item is visually highlighted |
| Item click | Click events emit correct item ID |
| Badge display | Badges render with correct count |
| Submenu arrow | Items with submenus show arrow icon |

### 9.2 Accessibility Tests

| Test Case | Tool |
|-----------|------|
| Color contrast | axe-core |
| Keyboard navigation | Manual + Cypress |
| Screen reader | NVDA/VoiceOver |
| Focus management | Manual |

### 9.3 Visual Regression Tests

| Scenario | Variants |
|----------|----------|
| Expanded light | Default, hover, active states |
| Expanded dark | Default, hover, active states |
| Collapsed light | Default, hover, active states |
| Collapsed dark | Default, hover, active states |
| RTL expanded | Light and dark |
| RTL collapsed | Light and dark |

---

## 10. Acceptance Criteria

- [ ] Component renders in all 4 variants (expanded/collapsed × light/dark)
- [ ] All navigation items are clickable and emit events
- [ ] Active item is visually distinguished with purple highlight
- [ ] Badges display correct notification counts
- [ ] Workspace selector shows name, type, and avatar
- [ ] Clicking logo toggles expanded/collapsed state
- [ ] Component supports RTL layout direction
- [ ] All interactive elements are keyboard accessible
- [ ] Component passes WCAG 2.1 AA accessibility audit
- [ ] Transitions are smooth (200ms ease-in-out)
- [ ] Component respects `prefers-reduced-motion`

---

## 11. Future Considerations

| Feature | Priority | Description |
|---------|----------|-------------|
| Nested Submenus | Medium | Expandable submenu sections |
| Drag & Drop Reorder | Low | Allow users to customize nav order |
| Favorites/Pinning | Medium | Pin frequently used items to top |
| Search | Medium | Quick search within navigation |
| Keyboard Shortcuts | Low | Hotkeys for navigation items |
| Tooltip on Collapsed | High | Show item label on hover when collapsed |

---

## 12. Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | Jan 2026 | - | Initial PRD |
| 1.1.0 | Jan 2026 | - | Added Angular v21 coding standards: signals, new control flow syntax, and style guide requirements |
