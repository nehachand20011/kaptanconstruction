import { Component, signal, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GalleryItem, GalleryCategory } from '../../core/models';
import { GALLERY_ITEMS } from '../../core/data/gallery.data';

@Component({
  selector: 'app-gallery',
  imports: [RouterLink],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryComponent {
  protected readonly allItems = signal(GALLERY_ITEMS);
  protected readonly activeCategory = signal<GalleryCategory>('all');
  protected readonly lightboxOpen = signal(false);
  protected readonly lightboxIndex = signal(0);

  protected readonly categories: { value: GalleryCategory; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'projects', label: 'Projects' },
    { value: 'construction', label: 'Construction' },
    { value: 'equipment', label: 'Equipment' },
    { value: 'team', label: 'Team' },
    { value: 'events', label: 'Events' },
  ];

  protected get filteredItems(): GalleryItem[] {
    const cat = this.activeCategory();
    if (cat === 'all') return this.allItems();
    return this.allItems().filter((item) => item.category === cat);
  }

  protected setCategory(cat: GalleryCategory): void {
    this.activeCategory.set(cat);
  }

  protected openLightbox(index: number): void {
    this.lightboxIndex.set(index);
    this.lightboxOpen.set(true);
  }

  protected closeLightbox(): void {
    this.lightboxOpen.set(false);
  }

  protected nextImage(): void {
    const items = this.filteredItems;
    this.lightboxIndex.update((i) => (i + 1) % items.length);
  }

  protected prevImage(): void {
    const items = this.filteredItems;
    this.lightboxIndex.update((i) => (i - 1 + items.length) % items.length);
  }

  @HostListener('document:keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (!this.lightboxOpen()) return;
    if (event.key === 'Escape') this.closeLightbox();
    if (event.key === 'ArrowRight') this.nextImage();
    if (event.key === 'ArrowLeft') this.prevImage();
  }
}
