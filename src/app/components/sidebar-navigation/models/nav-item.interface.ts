/**
 * Navigation item configuration for sidebar menu items
 */
export interface NavItem {
  /** Unique identifier for the navigation item */
  id: string;

  /** Display label for the navigation item */
  label: string;

  /** Icon identifier (maps to icon component) */
  icon: NavItemIcon;

  /** Optional badge count (e.g., notification count) */
  badge?: number;

  /** Whether this item has a submenu */
  hasSubmenu?: boolean;

  /** Whether this item is disabled */
  disabled?: boolean;
}

/**
 * Workspace configuration for the sidebar header
 */
export interface Workspace {
  /** Display name of the workspace */
  name: string;

  /** Type/category of the workspace */
  type: string;

  /** Optional avatar image URL */
  avatarUrl?: string;
}

/**
 * Available icon identifiers for navigation items
 */
export type NavItemIcon =
  | 'home'
  | 'chatbot'
  | 'ai'
  | 'campaign'
  | 'chat'
  | 'marketplace'
  | 'growth'
  | 'customers'
  | 'analytics'
  | 'activity'
  | 'speech'
  | 'play'
  | 'setup'
  | 'settings';

/**
 * Default navigation items for the main section
 */
export const DEFAULT_MAIN_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'chatbot-builder', label: 'ChatBot Builder', icon: 'chatbot' },
  { id: 'ai-hub', label: 'AI Hub', icon: 'ai', hasSubmenu: true },
  { id: 'campaign-manager', label: 'Campaign Manager', icon: 'campaign' },
  { id: 'live-chat', label: 'Live Chat', icon: 'chat', badge: 5 },
  { id: 'marketplace', label: 'Marketplace', icon: 'marketplace' },
  { id: 'growth-tool', label: 'Growth Tool', icon: 'growth' },
  { id: 'customer-center', label: 'Customer Center', icon: 'customers' },
  { id: 'analytics-center', label: 'Analytics Center', icon: 'analytics' },
  { id: 'activity-tracker', label: 'Activity tracker', icon: 'activity', hasSubmenu: true },
  { id: 'speech-lab', label: 'Speech Lab', icon: 'speech', hasSubmenu: true },
  { id: 'try-chatbot', label: 'Try ChatBot', icon: 'play', hasSubmenu: true },
];

/**
 * Default navigation items for the bottom section
 */
export const DEFAULT_BOTTOM_NAV_ITEMS: NavItem[] = [
  { id: 'setup', label: 'Set up', icon: 'setup' },
  { id: 'workspace-settings', label: 'Workspace Settings', icon: 'settings' },
];
