import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-page-placeholder',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './page-placeholder.html',
  styleUrl: './page-placeholder.scss',
})
export class PagePlaceholder implements OnInit {
  title = '';
  description = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      this.title = data['title'] || 'Coming Soon';
      this.description = data['description'] || 'We are preparing this page.';
    });
  }
}
