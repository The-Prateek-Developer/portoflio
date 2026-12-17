import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { EXPERIENCE_LIST } from '../../data/portfolio.data';
import { MotionRevealDirective } from '../../directives/motion-reveal.directive';

@Component({
  selector: 'app-experience-section',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatChipsModule, MotionRevealDirective],
  template: `
    <section id="experience" class="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <!-- Section Header -->
        <div appMotionReveal class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#175DDC] neu-inset-well">
              <mat-icon class="!text-[15px] !h-[15px] !w-[15px]">work_history</mat-icon>
              Career Trajectory
            </span>
            <h2 class="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
              Production Experience
            </h2>
            <p class="mt-2 text-base text-[#475569] max-w-2xl">
              3+ years shipping secure healthcare platforms, reusable Angular Material libraries, and automated CI/CD pipelines.
            </p>
          </div>

          <!-- Current Company Badge -->
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-[#175DDC] text-white shadow-md self-start">
            <mat-icon class="!text-[16px] !h-[16px] !w-[16px]">business</mat-icon>
            <span>Meduhub Pvt. Ltd.</span>
          </div>
        </div>

        <!-- Experience Cards -->
        <div class="space-y-8">
          @for (exp of experiences; track exp.id; let i = $index) {
            <article
              appMotionReveal
              [motionDelay]="0.1 * i"
              class="neu-glass-card rounded-[2rem] p-6 sm:p-8 lg:p-10 transition-all duration-300"
            >
              <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
                <div>
                  <div class="flex flex-wrap items-center gap-2.5 mb-2">
                    <span class="px-3 py-1 rounded-full text-xs font-bold bg-[#175DDC]/12 text-[#175DDC]">
                      {{ exp.badge }}
                    </span>
                    <span class="text-xs font-semibold text-[#64748B] flex items-center gap-1">
                      <mat-icon class="!text-[15px] !h-[15px] !w-[15px]">calendar_today</mat-icon>
                      {{ exp.period }}
                    </span>
                    <span class="text-xs font-semibold text-[#64748B] flex items-center gap-1">
                      <mat-icon class="!text-[15px] !h-[15px] !w-[15px]">location_on</mat-icon>
                      {{ exp.location }}
                    </span>
                  </div>
                  <h3 class="text-2xl font-extrabold text-[#0F172A]">
                    {{ exp.role }}
                    <span class="text-[#175DDC]">@ {{ exp.company }}</span>
                  </h3>
                </div>

                <div class="flex flex-wrap gap-2">
                  @for (tech of exp.stack; track tech) {
                    <span class="px-3 py-1 rounded-full text-xs font-semibold text-[#1E293B] neu-inset-well">
                      {{ tech }}
                    </span>
                  }
                </div>
              </div>

              <!-- Architectural Highlights Grid -->
              <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                @for (item of exp.highlights; track item.title) {
                  <div class="rounded-2xl p-5 bg-white/65 border border-white/90 shadow-[6px_6px_16px_rgba(190,206,232,0.32),-4px_-4px_12px_rgba(255,255,255,0.85)] hover:border-[#175DDC]/30 transition-all">
                    <div class="flex items-start justify-between gap-3">
                      <div class="flex items-center gap-2.5">
                        <div class="h-9 w-9 rounded-xl bg-[#175DDC]/10 text-[#175DDC] flex items-center justify-center shrink-0">
                          <mat-icon class="!text-[19px] !h-[19px] !w-[19px]">{{ item.icon }}</mat-icon>
                        </div>
                        <h4 class="text-sm sm:text-base font-bold text-[#0F172A]">
                          {{ item.title }}
                        </h4>
                      </div>
                      @if (item.metric) {
                        <span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/12 text-emerald-700 shrink-0">
                          {{ item.metric }}
                        </span>
                      }
                    </div>
                    <p class="mt-2.5 text-sm text-[#475569] leading-relaxed">
                      {{ item.detail }}
                    </p>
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
export class ExperienceSectionComponent {
  readonly experiences = EXPERIENCE_LIST;
}
