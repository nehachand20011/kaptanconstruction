import { Component, signal } from '@angular/core';
import { CLIENTS, TESTIMONIALS } from '../../core/data/clients.data';

@Component({
  selector: 'app-clients',
  imports: [],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss',
})
export class ClientsComponent {
  protected readonly clients = signal(CLIENTS);
  protected readonly testimonials = signal(TESTIMONIALS);

  protected getInitials(name: string): string {
    return name
      .split(' ')
      .filter((w) => w.length > 2)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();
  }

  protected getStars(rating: number): number[] {
    return Array.from({ length: rating }, (_, i) => i);
  }
}
