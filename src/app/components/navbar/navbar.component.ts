import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',

  styles: [`
    nav {
      @apply fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-transparent transition-all duration-500;
    }
    
    .nav-scrolled {
      @apply bg-slate-900/90 border-slate-800/50 shadow-2xl;
    }
    
    .nav-hidden {
      @apply -translate-y-full;
    }
  `]
})
export class NavbarComponent {
  isScrolled = false;
  isNavbarHidden = false;
  mobileMenuOpen = false;
  private lastScroll = 0;

  navItems = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Tools', href: '#tools' },
    { label: 'Journey', href: '#journey' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ];

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    const currentScroll = window.pageYOffset;

    // Update scrolled state for blur effect
    this.isScrolled = currentScroll > 50;

    // Auto-hide logic: hide when scrolling down, show when scrolling up
    if (currentScroll > this.lastScroll && currentScroll > 100) {
      // Scrolling down & past threshold - hide navbar
      this.isNavbarHidden = true;
      this.mobileMenuOpen = false; // Close mobile menu when hiding
    } else if (currentScroll < this.lastScroll) {
      // Scrolling up - show navbar
      this.isNavbarHidden = false;
    }

    // Always show navbar at top of page
    if (currentScroll <= 50) {
      this.isNavbarHidden = false;
    }

    this.lastScroll = currentScroll;
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }
}