import { CommonModule } from '@angular/common';
import { Component, HostListener, inject } from '@angular/core';
import { ScrollService } from '../../shared/scroll.service';

type NavItem = { id: string; label: string };

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  private readonly scroll = inject(ScrollService);

  readonly items: NavItem[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' }
  ];

  isOpen = false;
  activeId: string = 'home';

  toggle() {
    this.isOpen = !this.isOpen;
  }

  close() {
    this.isOpen = false;
  }

  goTo(id: string) {
    this.close();
    this.scroll.scrollToId(id, 86);
    this.activeId = id;
  }

  @HostListener('window:scroll')
  onScroll() {
    const ids = this.items.map((x) => x.id);
    const y = window.scrollY + 110;

    for (let i = ids.length - 1; i >= 0; i--) {
      const el = document.getElementById(ids[i]);
      if (!el) continue;
      if (y >= el.offsetTop) {
        this.activeId = ids[i];
        return;
      }
    }
  }
}

