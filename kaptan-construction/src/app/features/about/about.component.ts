import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY_INFO } from '../../core/data/company.data';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  protected readonly company = COMPANY_INFO;
  protected readonly timeline = COMPANY_INFO.timeline;
  protected readonly values = COMPANY_INFO.values;
  protected readonly leadership = [
    { name: 'Mehmet Kaptan', role: 'Founder & CEO', description: 'With over 30 years in construction, Mehmet founded Kaptan Construction with a vision for engineering excellence.', initials: 'MK' },
    { name: 'Ayse Kaptan', role: 'Director of Operations', description: 'Ayse oversees all project operations, ensuring quality and safety standards are consistently met.', initials: 'AK' },
    { name: 'Emre Yildiz', role: 'Chief Engineer', description: 'Emre leads our engineering team with expertise in structural design and innovative construction methods.', initials: 'EY' },
    { name: 'Zeynep Demir', role: 'Head of Business Development', description: 'Zeynep drives our growth strategy, building lasting partnerships with clients and stakeholders.', initials: 'ZD' },
  ];
}
