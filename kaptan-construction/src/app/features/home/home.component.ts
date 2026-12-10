import { Component, signal, OnInit, OnDestroy, inject, PLATFORM_ID } from '@angular/core';
import { RouterLink } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { COMPANY_INFO } from '../../core/data/company.data';
import { PROJECTS } from '../../core/data/projects.data';
import { SERVICES } from '../../core/data/services.data';
import { GALLERY_ITEMS } from '../../core/data/gallery.data';
import { TESTIMONIALS, CLIENTS } from '../../core/data/clients.data';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);

  protected readonly company = COMPANY_INFO;
  protected readonly featuredProjects = signal(PROJECTS.slice(0, 6));
  protected readonly services = signal(SERVICES.slice(0, 8));
  protected readonly galleryPreview = signal(GALLERY_ITEMS.slice(0, 6));
  protected readonly testimonials = signal(TESTIMONIALS);
  protected readonly clients = signal(CLIENTS.slice(0, 8));
  protected readonly stats = signal(COMPANY_INFO.stats);

  protected readonly processSteps = [
    { number: '01', title: 'Consultation', description: 'We begin by understanding your vision, requirements, and project goals.' },
    { number: '02', title: 'Planning', description: 'Detailed project planning with timelines, budgets, and resource allocation.' },
    { number: '03', title: 'Design & Engineering', description: 'Expert engineering and architectural design tailored to your needs.' },
    { number: '04', title: 'Construction', description: 'Professional construction execution with quality controls at every stage.' },
    { number: '05', title: 'Quality Inspection', description: 'Rigorous quality checks ensuring every detail meets our standards.' },
    { number: '06', title: 'Handover', description: 'On-time project delivery with complete documentation and support.' },
  ];

  protected animatedStats = signal({
    yearsOfExperience: 0,
    completedProjects: 0,
    ongoingProjects: 0,
    professionalTeam: 0,
    clients: 0,
  });

  private observer: IntersectionObserver | null = null;
  private statsAnimated = false;

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.setupIntersectionObserver();
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private setupIntersectionObserver(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.statsAnimated) {
            this.statsAnimated = true;
            this.animateCounters();
          }
        });
      },
      { threshold: 0.3 },
    );

    const statsSection = document.querySelector('.stats');
    if (statsSection) {
      this.observer.observe(statsSection);
    }
  }

  private animateCounters(): void {
    const target = this.stats();
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);

      this.animatedStats.set({
        yearsOfExperience: Math.round(target.yearsOfExperience * eased),
        completedProjects: Math.round(target.completedProjects * eased),
        ongoingProjects: Math.round(target.ongoingProjects * eased),
        professionalTeam: Math.round(target.professionalTeam * eased),
        clients: Math.round(target.clients * eased),
      });

      if (step >= steps) {
        clearInterval(timer);
        this.animatedStats.set(target);
      }
    }, stepDuration);
  }
}
