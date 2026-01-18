import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/sidebar';
import type { NavItem, WorkspaceInfo } from './components/sidebar/sidebar.types';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SidebarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly sidebarCollapsed = signal(false);

  readonly workspace = signal<WorkspaceInfo>({
    name: 'John Doe',
    type: 'Premium',
    initials: 'JD',
  });

  readonly mainNavItems = signal<NavItem[]>([
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { id: 'projects', label: 'Projects', icon: 'folder', route: '/projects' },
    {
      id: 'settings',
      label: 'Settings',
      icon: 'settings',
      children: [
        { id: 'profile', label: 'Profile', icon: 'person', route: '/settings/profile' },
        { id: 'account', label: 'Account', icon: 'account', route: '/settings/account' },
      ],
    },
  ]);

  readonly bottomNavItems = signal<NavItem[]>([
    { id: 'help', label: 'Help', icon: 'help', route: '/help' },
    { id: 'logout', label: 'Logout', icon: 'logout' },
  ]);

  onNavItemClicked(item: NavItem): void {
    console.log('Navigation item clicked:', item);
  }

  onWorkspaceClicked(): void {
    console.log('Workspace clicked');
  }
}
