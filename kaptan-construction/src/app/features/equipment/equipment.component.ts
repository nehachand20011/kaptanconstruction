import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EQUIPMENT } from '../../core/data/equipment.data';

@Component({
  selector: 'app-equipment',
  imports: [RouterLink],
  templateUrl: './equipment.component.html',
  styleUrl: './equipment.component.scss',
})
export class EquipmentComponent {
  protected readonly equipment = signal(EQUIPMENT);
  protected readonly selectedEquipment = signal<string | null>(null);

  protected toggleSpecs(id: string): void {
    this.selectedEquipment.update((current) => (current === id ? null : id));
  }

  protected getSpecEntries(specs: Record<string, string>): [string, string][] {
    return Object.entries(specs);
  }
}
