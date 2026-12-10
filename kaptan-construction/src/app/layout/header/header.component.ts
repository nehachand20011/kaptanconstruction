import { Component, signal, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { COMPANY_INFO } from '../../core/data/company.data';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly company = COMPANY_INFO;
  protected readonly isScrolled = signal(false);
  protected readonly isMobileMenuOpen = signal(false);

  protected readonly navLinks = [
    { path: '/', label: 'Home', exact: true },
    { path: '/about', label: 'About', exact: false },
    { path: '/services', label: 'Services', exact: false },
    { path: '/projects', label: 'Projects', exact: false },
    { path: '/equipment', label: 'Equipment', exact: false },
    { path: '/gallery', label: 'Gallery', exact: false },
    { path: '/clients', label: 'Clients', exact: false },
    { path: '/careers', label: 'Careers', exact: false },
    { path: '/contact', label: 'Contact', exact: false },
  ];

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 20);
  }

  protected toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((v) => !v);
  }

  protected closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }

  protected onLogoError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = '/assets/images/logo/logo.png';
  }
}
