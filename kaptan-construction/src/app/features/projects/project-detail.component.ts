import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { Project } from '../../core/models';
import { getProjectBySlug, PROJECTS } from '../../core/data/projects.data';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  protected project = signal<Project | undefined>(undefined);
  protected relatedProjects = signal<Project[]>([]);

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug') || '';
      const found = getProjectBySlug(slug);
      this.project.set(found);
      if (found) {
        this.relatedProjects.set(
          PROJECTS.filter((p) => p.id !== found.id).slice(0, 3),
        );
      }
    });
  }
}
