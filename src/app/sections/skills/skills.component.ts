import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

type SkillGroup = {
  title: string;
  icon: string;
  items: string[];
};

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsSectionComponent {
  readonly groups: SkillGroup[] = [
    {
      title: 'Backend',
      icon: 'bi bi-hdd-network',
      items: ['ASP.NET Core', 'Web APIs', 'Entity Framework Core', 'JWT Authentication', 'Background Services', 'Hangfire']
    },
    {
      title: 'Frontend',
      icon: 'bi bi-window',
      items: ['Angular', 'TypeScript', 'RxJS', 'Bootstrap']
    },
    {
      title: 'Architecture',
      icon: 'bi bi-diagram-3',
      items: ['Clean Architecture', 'Onion Architecture', 'Domain-Driven Design (DDD)',
        'ABP Framework', 'SOLID Principles', 'Clean Code']
    },
    {
      title: 'Tools',
      icon: 'bi bi-tools',
      items: ['SQL Server', 'Redis', 'Git/GitHub', 'Postman', 'Serilog']
    }
  ];
}

