import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICES } from '../../core/data/services.data';

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
})
export class ServicesComponent {
  protected readonly services = signal(SERVICES);
}
