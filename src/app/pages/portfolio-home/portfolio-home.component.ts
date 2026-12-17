import { Component } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { HeroStageComponent } from '../../components/hero-stage/hero-stage.component';
import { ExperienceSectionComponent } from '../../components/experience-section/experience-section.component';
import { ProjectsSectionComponent } from '../../components/projects-section/projects-section.component';
import { SkillsEducationComponent } from '../../components/skills-education/skills-education.component';
import { ContactFooterComponent } from '../../components/contact-footer/contact-footer.component';
import { ScrollToTopComponent } from '../../components/scroll-to-top/scroll-to-top.component';

@Component({
  selector: 'app-portfolio-home',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroStageComponent,
    ExperienceSectionComponent,
    ProjectsSectionComponent,
    SkillsEducationComponent,
    ContactFooterComponent,
    ScrollToTopComponent,
  ],
  template: `
    <div class="min-h-screen flex flex-col">
      <app-navbar />
      <main class="flex-1 pt-24 sm:pt-28">
        <app-hero-stage />
        <app-experience-section />
        <app-projects-section />
        <app-skills-education />
        <app-contact-footer />
      </main>
      <app-scroll-to-top />
    </div>
  `,
})
export class PortfolioHomeComponent {}
