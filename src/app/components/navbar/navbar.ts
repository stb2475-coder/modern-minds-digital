import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  menuOpen = false;
  activeDropdown: string | null = null;

  // Open dropdown on desktop hover
  openDropdown(name: string): void {
    this.activeDropdown = name;
  }

  // Toggle dropdown using its arrow button
  toggleDropdown(name: string): void {
    this.activeDropdown = this.activeDropdown === name ? null : name;
  }

  // Close dropdown when mouse leaves its area
  closeDropdown(): void {
    this.activeDropdown = null;
  }

  // Mobile navigation menu
  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
    this.activeDropdown = null;
  }

  // Close everything after navigation
  closeMenu(): void {
    this.menuOpen = false;
    this.activeDropdown = null;
  }

  // Close menu when clicking outside navbar
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (!target.closest('.site-header')) {
      this.closeMenu();
    }
  }

  // Close menu using Escape key
  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeMenu();
  }
}
