import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { PROJECTS_LIST, ProjectItem } from '../../data/portfolio.data';
import { MotionRevealDirective } from '../../directives/motion-reveal.directive';

type ProjectFilter = 'all' | ProjectItem['category'];

@Component({
  selector: 'app-projects-section',
  standalone: true,
  imports: [CommonModule, MatIconModule, MotionRevealDirective],
  template: `
    <section id="projects" class="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <!-- Header & Filter Pills -->
        <div appMotionReveal class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#175DDC] neu-inset-well">
              <mat-icon class="!text-[15px] !h-[15px] !w-[15px]">rocket_launch</mat-icon>
              Shipped Systems
            </span>
            <h2 class="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
              Featured Angular & Web Projects
            </h2>
            <p class="mt-2 text-base text-[#475569] max-w-2xl">
              Offline-first PWAs, real-time RxJS event registration systems, and end-to-end production web portals.
            </p>
          </div>

          <div class="flex flex-wrap gap-1.5 p-1.5 rounded-full neu-inset-well self-start">
            @for (tab of filters; track tab.id) {
              <button
                type="button"
                (click)="activeFilter.set(tab.id)"
                [class]="
                  activeFilter() === tab.id
                    ? 'px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-[#175DDC] text-white shadow-md transition-all cursor-pointer'
                    : 'px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#475569] hover:text-[#0F172A] transition-all cursor-pointer'
                "
              >
                {{ tab.label }}
              </button>
            }
          </div>
        </div>

        <!-- Projects Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-7">
          @for (project of filteredProjects(); track project.id; let idx = $index) {
            <article
              appMotionReveal
              [motionDelay]="0.1 * idx"
              class="neu-glass-card rounded-[2rem] p-6 sm:p-7 flex flex-col justify-between group hover:-translate-y-1.5 transition-all duration-300"
            >
              <div>
                <!-- Top Icon & Category -->
                <div class="flex items-center justify-between gap-3 mb-5">
                  <div
                    class="h-12 w-12 rounded-2xl flex items-center justify-center shadow-sm"
                    [class]="getAccentIconClass(project.accent)"
                  >
                    <mat-icon class="!text-[24px] !h-[24px] !w-[24px]">{{ project.icon }}</mat-icon>
                  </div>
                  <span class="px-3 py-1 rounded-full text-xs font-bold neu-inset-well text-[#175DDC]">
                    {{ project.categoryLabel }}
                  </span>
                </div>

                <h3 class="text-xl font-extrabold text-[#0F172A] group-hover:text-[#175DDC] transition-colors">
                  {{ project.title }}
                </h3>
                <p class="mt-2 text-sm text-[#475569] leading-relaxed">
                  {{ project.tagline }}
                </p>

                <!-- Impact Banner -->
                <div class="mt-4 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-[#175DDC]/10 to-sky-400/10 border border-[#175DDC]/20 text-xs font-bold text-[#0B3A9E] flex items-center gap-2">
                  <mat-icon class="!text-[16px] !h-[16px] !w-[16px] text-[#175DDC]">bolt</mat-icon>
                  <span>{{ project.impact }}</span>
                </div>

                <!-- Bullets -->
                <ul class="mt-5 space-y-2.5">
                  @for (bullet of project.bullets; track bullet) {
                    <li class="flex items-start gap-2.5 text-sm text-[#334155]">
                      <mat-icon class="!text-[17px] !h-[17px] !w-[17px] text-[#175DDC] shrink-0 mt-0.5">
                        check_circle
                      </mat-icon>
                      <span>{{ bullet }}</span>
                    </li>
                  }
                </ul>
              </div>

              <!-- Footer Stack & Live Links -->
              <div class="mt-6 pt-5 border-t border-slate-200/80">
                <div class="flex flex-wrap gap-1.5">
                  @for (tech of project.stack; track tech) {
                    <span class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/80 border border-slate-200/80 text-[#1E293B]">
                      {{ tech }}
                    </span>
                  }
                </div>

                @if (project.liveUrls?.length) {
                  <div class="mt-4 flex flex-wrap gap-2">
                    @for (link of project.liveUrls; track link.url) {
                      <a
                        [href]="link.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-white bg-[#175DDC] hover:bg-[#0B3A9E] transition-colors"
                      >
                        <span>{{ link.label }}</span>
                        <mat-icon class="!text-[14px] !h-[14px] !w-[14px]">open_in_new</mat-icon>
                      </a>
                    }
                  </div>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ProjectsSectionComponent {
  readonly activeFilter = signal<ProjectFilter>('all');

  readonly filters: { id: ProjectFilter; label: string }[] = [
    { id: 'all', label: 'All Projects' },
    { id: 'angular-pwa', label: 'Angular & PWA' },
    { id: 'realtime', label: 'Real-Time RxJS' },
    { id: 'fullstack', label: 'Full-Stack' },
  ];

  readonly filteredProjects = computed(() => {
    const f = this.activeFilter();
    return f === 'all'
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((p) => p.category === f);
  });

  getAccentIconClass(accent: ProjectItem['accent']): string {
    const map = {
      cobalt: 'bg-gradient-to-br from-[#175DDC] to-[#0B3A9E] text-white',
      cyan: 'bg-gradient-to-br from-sky-500 to-cyan-500 text-white',
      emerald: 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white',
    };
    return map[accent];
  }
}
