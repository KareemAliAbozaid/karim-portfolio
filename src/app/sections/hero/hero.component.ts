import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ScrollService } from '../../shared/scroll.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroSectionComponent {

  private readonly scroll = inject(ScrollService);

  readonly badges = [
    'ASP.NET Core',
    'Angular',
    'Clean Architecture',
    'Stripe',
    'JWT',
    'Redis'
  ];

  toProjects() {
    this.scroll.scrollToId('projects', 86);
  }

  toContact() {
    this.scroll.scrollToId('contact', 86);
  }
}