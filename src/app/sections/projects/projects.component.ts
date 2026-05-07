import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

type Project = {
  name: string;
  description: string;
  features: string[];
  tech: string[];
  highlight?: string;
  live?: string;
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
      name: 'RentSaaS Platform', live: 'https://www.rentsaas.com',
      highlight: 'Multi-tenant SaaS',
      description: 'Multi-tenant property management SaaS platform with automated rent processing.',
      features: ['Lease Management', 'Stripe Integration', 'Payment Automation', 'Background Services', 'Role-Based Authorization'],
      tech: ['ASP.NET Core', 'Angular', 'SQL Server', 'Stripe', 'JWT', 'Angular']
    },
    {
      name: 'SaaS Subscription Management',
      live: 'https://github.com/KareemAliAbozaid/SaaS.SubscriptionManagement',
      highlight: 'Subscription & Billing API',
      description:
        'Subscription management system with authentication, billing, Stripe integration, and webhook processing.',
      features: [
        'JWT Authentication',
        'Subscription Billing',
        'Stripe Integration',
        'Webhook Handling',
        'Plan Management'
      ],
      tech: ['ASP.NET Core', 'SQL Server', 'Stripe', 'JWT', 'Swagger']
    },

    {
      name: 'Survey Basket',
      live: 'https://github.com/KareemAliAbozaid/SurveyBasket',
      highlight: 'Jobs & logging',
      description: 'Survey and polling platform focused on reliability and observability.',
      features: ['Hangfire Jobs', 'Serilog Logging', 'RBAC', 'Memory Cache'],
      tech: ['ASP.NET Web API', 'Angular', 'SQL Server', 'Hangfire', 'Serilog']
    },
    {
      name: 'Store Management System',
      live: '#',
      highlight: 'Work In Progress',
      description:
        'Modern enterprise store management platform built using ABP Framework and Clean Architecture principles.',
      features: [
        'Inventory Management',
        'Order Tracking',
        'Authentication & Authorization',
        'Dashboard Analytics',
        'Multi-Tenancy',
        'Role Management'
      ],
      tech: [
        'ASP.NET Core',
        'Angular',
        'SQL Server',
        'ABP Framework'
      ]
    }
  ];
}

