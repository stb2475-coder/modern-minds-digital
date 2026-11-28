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

  // Hover is enabled only on desktop.
  private isDesktop(): boolean {
    return window.matchMedia('(min-width: 901px)').matches;
  }

  openDropdown(name: string): void {
    if (this.isDesktop()) {
      this.activeDropdown = name;
    }
  }

  // Arrow button works on both desktop and mobile.
  toggleDropdown(name: string): void {
    this.activeDropdown = this.activeDropdown === name ? null : name;
  }

  // Mouse leaving closes dropdown only on desktop.
  closeDropdown(): void {
    if (this.isDesktop()) {
      this.activeDropdown = null;
    }
  }

  // Open or close the mobile navigation.
  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
    this.activeDropdown = null;
  }

  // Close everything after navigation.
  closeMenu(): void {
    this.menuOpen = false;
    this.activeDropdown = null;
  }

  // Close when clicking outside the navbar.
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (!target.closest('.site-header')) {
      this.closeMenu();
    }
  }

  // Close when pressing Escape.
  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeMenu();
  }
}
