import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarNavigation } from './components/sidebar-navigation';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SidebarNavigation],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
