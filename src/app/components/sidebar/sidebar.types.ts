/**
 * Navigation Item Interface
 * Represents a single navigation menu item with optional nested children
 */
export interface NavItem {
  /** Unique identifier for the navigation item */
  id: string;

  /** Display label for the navigation item */
  label: string;

  /** Icon class or identifier (e.g., 'icon-dashboard') */
  icon?: string;

  /** Icon URL from Figma or other sources */
  iconUrl?: string;

  /** Optional route path for navigation */
  route?: string;

  /** Optional badge count (e.g., notification counter) */
  badge?: number;

  /** Whether the item is disabled */
  disabled?: boolean;

  /** Whether the item is active/selected */
  active?: boolean;

  /** Optional child navigation items for nested menus */
  children?: NavItem[];
}

/**
 * Workspace Information Interface
 * Contains user/workspace details displayed in the sidebar header
 */
export interface WorkspaceInfo {
  /** Full name of the user or workspace */
  name: string;

  /** Type or tier of workspace (e.g., 'Premium', 'Free', 'Team') */
  type: string;

  /** Optional avatar image URL */
  avatar?: string;

  /** Optional initials for avatar fallback (auto-generated if not provided) */
  initials?: string;
}
