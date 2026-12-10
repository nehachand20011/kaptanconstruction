import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY_INFO } from '../../core/data/company.data';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  protected readonly company = COMPANY_INFO;
  protected readonly currentYear = new Date().getFullYear();

   protected onLogoError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = '/assets/images/logo/logo.png';
  }
  
  protected readonly quickLinks = [
    { path: '/about', label: 'About Us' },
    { path: '/services', label: 'Services' },
    { path: '/projects', label: 'Projects' },
    { path: '/equipment', label: 'Equipment' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/careers', label: 'Careers' },
  ];

  protected readonly serviceLinks = [
    { path: '/services/building-construction', label: 'Building Construction' },
    { path: '/services/road-construction', label: 'Road Construction' },
    { path: '/services/bridge-construction', label: 'Bridge Construction' },
    { path: '/services/infrastructure-development', label: 'Infrastructure' },
    { path: '/services/commercial-construction', label: 'Commercial Construction' },
    { path: '/services/residential-construction', label: 'Residential Construction' },
  ];
}
