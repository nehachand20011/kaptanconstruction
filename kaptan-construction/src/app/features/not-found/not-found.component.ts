import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="not-found">
      <div class="container">
        <div class="not-found__content">
          <span class="not-found__code">404</span>
          <h1>Page Not Found</h1>
          <p>The page you're looking for doesn't exist or has been moved.</p>
          <a routerLink="/" class="btn btn--primary btn--lg">Return to Home</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .not-found {
      min-height: 80vh;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
    }

    .not-found__code {
      display: block;
      font-family: var(--font-heading);
      font-size: clamp(6rem, 15vw, 12rem);
      font-weight: 800;
      color: var(--color-gray-200);
      line-height: 1;
      margin-bottom: 1rem;
    }

    h1 {
      font-size: clamp(1.5rem, 3vw, 2.25rem);
      margin-bottom: 1rem;
    }

    p {
      color: var(--color-gray-500);
      font-size: 1.0625rem;
      margin-bottom: 2rem;
    }
  `,
})
export class NotFoundComponent {}
