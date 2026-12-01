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

  private isDesktop(): boolean {
    return window.matchMedia('(min-width: 901px)').matches;
  }

  openDropdown(name: string): void {
    if (this.isDesktop()) {
      this.activeDropdown = name;
    }
  }

  toggleDropdown(name: string): void {
    this.activeDropdown = this.activeDropdown === name ? null : name;
  }

  closeDropdown(): void {
    if (this.isDesktop()) {
      this.activeDropdown = null;
    }
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
    this.activeDropdown = null;
  }

  closeMenu(): void {
    this.menuOpen = false;
    this.activeDropdown = null;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (!target.closest('.site-header')) {
      this.closeMenu();
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeMenu();
  }
}
