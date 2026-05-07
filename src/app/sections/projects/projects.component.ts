import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

type Project = {
  name: string;
  description: string;
  features: string[];
  tech: string[];
  highlight?: string;
};

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsSectionComponent {
  readonly projects: Project[] = [
    {
      name: 'RentSaaS Platform',
      highlight: 'Multi-tenant SaaS',
      description: 'Multi-tenant property management SaaS platform with automated rent processing.',
      features: ['Lease Management', 'Stripe Integration', 'Payment Automation', 'Background Services', 'Role-Based Authorization'],
      tech: ['ASP.NET Core', 'Angular', 'SQL Server', 'Stripe', 'JWT']
    },
    {
      name: 'Souqna E-Commerce',
      highlight: 'E-commerce',
      description: 'Full-stack e-commerce system with high performance and modern payments.',
      features: ['Redis Caching', 'Stripe Payments', 'Product Management', 'Order Processing'],
      tech: ['ASP.NET Core', 'Angular', 'SQL Server', 'Redis', 'Stripe']
    },
    {
      name: 'Survey Basket',
      highlight: 'Jobs & logging',
      description: 'Survey and polling platform focused on reliability and observability.',
      features: ['Hangfire Jobs', 'Serilog Logging', 'RBAC', 'Memory Cache'],
      tech: ['ASP.NET Web API', 'Angular', 'SQL Server', 'Hangfire', 'Serilog']
    }
  ];
}

