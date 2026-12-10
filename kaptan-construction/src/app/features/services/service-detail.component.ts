import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { Service } from '../../core/models';
import { getServiceBySlug, SERVICES } from '../../core/data/services.data';

@Component({
  selector: 'app-service-detail',
  imports: [RouterLink],
  templateUrl: './service-detail.component.html',
  styleUrl: './service-detail.component.scss',
})
export class ServiceDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  protected service = signal<Service | undefined>(undefined);
  protected relatedServices = signal<Service[]>([]);

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug') || '';
      const found = getServiceBySlug(slug);
      this.service.set(found);
      if (found) {
        this.relatedServices.set(
          SERVICES.filter((s) => s.id !== found.id).slice(0, 3),
        );
      }
    });
  }
}
