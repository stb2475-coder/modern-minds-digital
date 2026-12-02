import { Component, inject, signal } from '@angular/core';

import { NavigationEnd, Router, RouterOutlet, ActivatedRouteSnapshot } from '@angular/router';

import { Title, Meta } from '@angular/platform-browser';

import { filter } from 'rxjs';

import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { Chatbot } from './components/chatbot/chatbot';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Footer, Chatbot],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private router = inject(Router);
  private title = inject(Title);
  private meta = inject(Meta);

  isAdminRoute = signal(this.router.url.startsWith('/admin'));

  constructor() {
    this.updateSeo(this.router.routerState.snapshot.root);

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.isAdminRoute.set(event.urlAfterRedirects.startsWith('/admin'));

        this.updateSeo(this.router.routerState.snapshot.root);
      });
  }

  private updateSeo(route: ActivatedRouteSnapshot): void {
    while (route.firstChild) {
      route = route.firstChild;
    }

    if (this.router.url.startsWith('/admin')) {
      return;
    }

    const seo = route.data['seo'];

    if (!seo) {
      return;
    }

    // Update browser title.
    this.title.setTitle(seo.title);

    // Update standard SEO description.
    this.meta.updateTag({
      name: 'description',
      content: seo.description,
    });

    // Update Open Graph title.
    this.meta.updateTag({
      property: 'og:title',
      content: seo.title,
    });

    // Update Open Graph description.
    this.meta.updateTag({
      property: 'og:description',
      content: seo.description,
    });

    // Update Open Graph website type.
    this.meta.updateTag({
      property: 'og:type',
      content: 'website',
    });

    // Update Open Graph URL.
    this.meta.updateTag({
      property: 'og:url',
      content: 'https://www.modernmindsdigital.com' + this.router.url,
    });

    // Update Open Graph preview image (JPG).
    this.meta.updateTag({
      property: 'og:image',
      content: 'https://www.modernmindsdigital.com/og-image.jpg',
    });

    // Identify website.
    this.meta.updateTag({
      property: 'og:site_name',
      content: 'Modern Minds Digital',
    });

    // Specify image type.
    this.meta.updateTag({
      property: 'og:image:type',
      content: 'image/jpeg',
    });

    // Specify image dimensions.
    this.meta.updateTag({
      property: 'og:image:width',
      content: '1200',
    });

    this.meta.updateTag({
      property: 'og:image:height',
      content: '630',
    });
  }
}
