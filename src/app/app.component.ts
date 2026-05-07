import { Component } from '@angular/core';

import { NavbarComponent } from './layout/navbar/navbar.component';
import { FooterComponent } from './layout/footer/footer.component';

import { HeroSectionComponent } from './sections/hero/hero.component';
import { AboutSectionComponent } from './sections/about/about.component';
import { SkillsSectionComponent } from './sections/skills/skills.component';
import { ProjectsSectionComponent } from './sections/projects/projects.component';
import { ContactSectionComponent } from './sections/contact/contact.component';

@Component({
  selector: 'app-root',
  standalone: true,

  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [NavbarComponent, FooterComponent,
    HeroSectionComponent, AboutSectionComponent,
    SkillsSectionComponent, ProjectsSectionComponent,
    ContactSectionComponent]
})
export class AppComponent {

}