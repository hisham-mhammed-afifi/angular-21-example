import {
  Component,
  ChangeDetectionStrategy,
  input,
  output,
  computed,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import type { NavItem, WorkspaceInfo } from './sidebar.types';

/**
 * Sidebar Navigation Component - Based on Figma Design
 *
 * Features:
 * - 4 distinct sections: Logo, Workspace Info, Main Nav, Bottom Nav
 * - Active state highlighting for selected items
 * - Badge support for notifications
 * - Icon support via URL or CSS classes
 * - Full Angular v21 signal-based architecture
 * - Clean, light theme design
 *
 * @example
 * ```html
 * <app-sidebar
 *   [workspace]="workspaceInfo()"
 *   [mainNavItems]="mainItems()"
 *   [bottomNavItems]="bottomItems()"
 *   (itemClicked)="handleNavigation($event)"
 * />
 * ```
 */
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  // ═══════════════════════════════════════════════════════════════════════════
  // INPUTS - Using Angular v21 signal-based input() function
  // ═══════════════════════════════════════════════════════════════════════════

  /** Workspace information (user/team details) */
  readonly workspace = input.required<WorkspaceInfo>();

  /** Main navigation items array */
  readonly mainNavItems = input.required<NavItem[]>();

  /** Bottom navigation items array */
  readonly bottomNavItems = input.required<NavItem[]>();

  // ═══════════════════════════════════════════════════════════════════════════
  // OUTPUTS - Using Angular v21 signal-based output() function
  // ═══════════════════════════════════════════════════════════════════════════

  /** Emitted when any navigation item is clicked */
  readonly itemClicked = output<NavItem>();

  /** Emitted when workspace section is clicked */
  readonly workspaceClicked = output<void>();

  // ═══════════════════════════════════════════════════════════════════════════
  // PUBLIC METHODS - Component API
  // ═══════════════════════════════════════════════════════════════════════════

  /**
   * Handle click on a navigation item
   * Emits click event unless item is disabled
   * @param item - The clicked navigation item
   */
  onNavItemClick(item: NavItem): void {
    if (item.disabled) return;
    this.itemClicked.emit(item);
  }

  /**
   * Handle click on workspace section
   */
  onWorkspaceClick(): void {
    this.workspaceClicked.emit();
  }
}
