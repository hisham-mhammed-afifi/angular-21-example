import {
  Component,
  ChangeDetectionStrategy,
  input,
  output,
  computed,
  signal,
} from '@angular/core';
import { SidebarIcon } from './icons/sidebar-icon';
import {
  NavItem,
  DEFAULT_MAIN_NAV_ITEMS,
  DEFAULT_BOTTOM_NAV_ITEMS,
} from './models/nav-item.interface';

/**
 * Sidebar Navigation Component
 *
 * A responsive sidebar navigation component that supports:
 * - Expanded (256px) and collapsed (72px) states
 * - Light and dark themes
 * - Workspace selector with avatar
 * - Navigation items with icons, badges, and submenus
 * - Full keyboard accessibility
 *
 * @example
 * ```html
 * <app-sidebar-navigation
 *   [expanded]="true"
 *   [darkMode]="false"
 *   [activeItem]="'home'"
 *   (itemClick)="onNavigate($event)"
 * />
 * ```
 */
@Component({
  selector: 'app-sidebar-navigation',
  standalone: true,
  imports: [SidebarIcon],
  templateUrl: './sidebar-navigation.html',
  styleUrl: './sidebar-navigation.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.sidebar--expanded]': 'expanded()',
    '[class.sidebar--collapsed]': '!expanded()',
    '[class.sidebar--dark]': 'darkMode()',
  },
})
export class SidebarNavigation {
  // ═══════════════════════════════════════════════════════════════════════════
  // INPUTS
  // ═══════════════════════════════════════════════════════════════════════════

  /** Whether the sidebar is expanded (true) or collapsed (false) */
  readonly expanded = input<boolean>(true);

  /** Whether to use dark theme */
  readonly darkMode = input<boolean>(false);

  /** Currently active navigation item ID */
  readonly activeItem = input<string>('');

  /** Workspace display name */
  readonly workspaceName = input<string>('Omar Workspace');

  /** Workspace type label */
  readonly workspaceType = input<string>('Default');

  /** Workspace avatar URL (optional) */
  readonly workspaceAvatar = input<string>('');

  /** Main navigation items (uses defaults if not provided) */
  readonly mainNavItems = input<NavItem[]>(DEFAULT_MAIN_NAV_ITEMS);

  /** Bottom navigation items (uses defaults if not provided) */
  readonly bottomNavItems = input<NavItem[]>(DEFAULT_BOTTOM_NAV_ITEMS);

  // ═══════════════════════════════════════════════════════════════════════════
  // OUTPUTS
  // ═══════════════════════════════════════════════════════════════════════════

  /** Emitted when a navigation item is clicked */
  readonly itemClick = output<string>();

  /** Emitted when the expand/collapse toggle is clicked */
  readonly toggleExpanded = output<void>();

  /** Emitted when the workspace selector is clicked */
  readonly workspaceClick = output<void>();

  // ═══════════════════════════════════════════════════════════════════════════
  // COMPUTED VALUES
  // ═══════════════════════════════════════════════════════════════════════════

  /** First character of workspace name for avatar fallback */
  readonly workspaceInitial = computed(() => this.workspaceName().charAt(0).toUpperCase());

  /** Whether workspace has a custom avatar */
  readonly hasWorkspaceAvatar = computed(() => !!this.workspaceAvatar());

  // ═══════════════════════════════════════════════════════════════════════════
  // INTERNAL STATE
  // ═══════════════════════════════════════════════════════════════════════════

  /** Currently hovered item for tooltip display */
  readonly hoveredItem = signal<string | null>(null);

  // ═══════════════════════════════════════════════════════════════════════════
  // PUBLIC METHODS
  // ═══════════════════════════════════════════════════════════════════════════

  /**
   * Handle navigation item click
   * @param itemId - The ID of the clicked navigation item
   */
  onItemClick(itemId: string): void {
    this.itemClick.emit(itemId);
  }

  /**
   * Handle logo/toggle click to expand/collapse sidebar
   */
  onToggleClick(): void {
    this.toggleExpanded.emit();
  }

  /**
   * Handle workspace selector click
   */
  onWorkspaceClick(): void {
    this.workspaceClick.emit();
  }

  /**
   * Check if a navigation item is currently active
   * @param itemId - The ID of the navigation item to check
   */
  isItemActive(itemId: string): boolean {
    return this.activeItem() === itemId;
  }

  /**
   * Handle mouse enter on navigation item (for collapsed tooltip)
   * @param itemId - The ID of the hovered item
   */
  onItemMouseEnter(itemId: string): void {
    if (!this.expanded()) {
      this.hoveredItem.set(itemId);
    }
  }

  /**
   * Handle mouse leave on navigation item
   */
  onItemMouseLeave(): void {
    this.hoveredItem.set(null);
  }

  /**
   * Get ARIA label for navigation item (used in collapsed mode)
   * @param item - The navigation item
   */
  getItemAriaLabel(item: NavItem): string {
    let label = item.label;
    if (item.badge) {
      label += ` (${item.badge} notifications)`;
    }
    return label;
  }

  /**
   * Track function for ngFor optimization
   * @param index - Item index
   * @param item - Navigation item
   */
  trackByItemId(_index: number, item: NavItem): string {
    return item.id;
  }
}
