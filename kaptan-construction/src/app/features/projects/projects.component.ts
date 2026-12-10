import { Component, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project, ProjectCategory } from '../../core/models';
import { PROJECTS } from '../../core/data/projects.data';

@Component({
  selector: 'app-projects',
  imports: [RouterLink],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  protected readonly allProjects = signal(PROJECTS);
  protected readonly activeCategory = signal<ProjectCategory | 'all'>('all');

  protected readonly categories: { value: ProjectCategory | 'all'; label: string }[] = [
    { value: 'all', label: 'All Projects' },
    { value: 'commercial', label: 'Commercial' },
    { value: 'residential', label: 'Residential' },
    { value: 'infrastructure', label: 'Infrastructure' },
    { value: 'roads', label: 'Roads' },
    { value: 'bridges', label: 'Bridges' },
    { value: 'industrial', label: 'Industrial' },
  ];

  protected readonly filteredProjects = computed(() => {
    const cat = this.activeCategory();
    if (cat === 'all') return this.allProjects();
    return this.allProjects().filter((p) => p.category === cat);
  });

  protected setCategory(cat: ProjectCategory | 'all'): void {
    this.activeCategory.set(cat);
  }
}
