import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

type ContactItem = {
  label: string;
  value: string;
  href: string;
  icon: string;
  external: boolean;
};

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactSectionComponent {

  readonly contacts: ContactItem[] = [

    {
      label: 'Email',
      value: 'karimabozaid487@gmail.com',
      href: 'mailto:karimabozaid487@gmail.com',
      icon: 'bi bi-envelope',
      external: false
    },

    // {
    //   label: 'Phone',
    //   value: '+966596283002',
    //   href: 'tel:+966596283002',
    //   icon: 'bi bi-telephone',
    //   external: false
    // },

    {
      label: 'WhatsApp',
      value: 'Chat on WhatsApp',
      href: 'https://wa.me/966596283002',
      icon: 'bi bi-whatsapp',
      external: true
    },

    {
      label: 'GitHub',
      value: 'github.com/KareemAliAbozaid',
      href: 'https://github.com/KareemAliAbozaid',
      icon: 'bi bi-github',
      external: true
    },

    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/kareem-abozaid-a9089324b/',
      href: 'https://www.linkedin.com/in/kareem-abozaid-a9089324b/',
      icon: 'bi bi-linkedin',
      external: true
    }

  ];
}