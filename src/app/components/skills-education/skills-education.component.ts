import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CANDIDATE_PROFILE, SKILL_GROUPS } from '../../data/portfolio.data';
import { MotionRevealDirective } from '../../directives/motion-reveal.directive';

@Component({
  selector: 'app-skills-education',
  standalone: true,
  imports: [CommonModule, MatIconModule, MotionRevealDirective],
  template: `
    <section id="skills" class="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <!-- Header -->
        <div appMotionReveal class="mb-12">
          <span class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#175DDC] neu-inset-well">
            <mat-icon class="!text-[15px] !h-[15px] !w-[15px]">psychology</mat-icon>
            Technical Arsenal
          </span>
          <h2 class="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
            Angular-First Engineering Stack
          </h2>
          <p class="mt-2 text-base text-[#475569] max-w-2xl">
            Depth in Angular, TypeScript, state management, and web security — paired with full-stack APIs and automated cloud delivery.
          </p>
        </div>

        <!-- Skills Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          @for (group of skillGroups; track group.id; let idx = $index) {
            <div
              appMotionReveal
              [motionDelay]="0.08 * idx"
              class="rounded-[2rem] p-6 sm:p-8"
              [class]="
                group.priority
                  ? 'cobalt-stage text-white'
                  : 'neu-glass-card text-[#0F172A]'
              "
            >
              <div class="relative z-10">
                <div class="flex items-center justify-between gap-3 mb-5">
                  <div class="flex items-center gap-3">
                    <div
                      class="h-11 w-11 rounded-2xl flex items-center justify-center"
                      [class]="
                        group.priority
                          ? 'bg-white text-[#175DDC] shadow-sm'
                          : 'bg-[#175DDC]/12 text-[#175DDC]'
                      "
                    >
                      <mat-icon>{{ group.icon }}</mat-icon>
                    </div>
                    <div>
                      <h3 class="text-lg font-extrabold">{{ group.title }}</h3>
                      <p
                        class="text-xs font-medium"
                        [class]="group.priority ? 'text-white/80' : 'text-[#64748B]'"
                      >
                        {{ group.subtitle }}
                      </p>
                    </div>
                  </div>
                  @if (group.priority) {
                    <span class="px-3 py-1 rounded-full text-[11px] font-bold bg-[#FEF08A] text-[#0B3A9E] shadow-sm">
                      Priority Focus
                    </span>
                  }
                </div>

                <div class="flex flex-wrap gap-2.5">
                  @for (skill of group.skills; track skill.name) {
                    <div
                      class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-transform hover:-translate-y-0.5"
                      [class]="
                        group.priority
                          ? 'glass-on-cobalt text-white'
                          : 'bg-white/80 border border-white text-[#0F172A] shadow-[4px_4px_10px_rgba(186,203,232,0.4),-3px_-3px_8px_rgba(255,255,255,0.9)]'
                      "
                    >
                      <span>{{ skill.name }}</span>
                      <span
                        class="text-[10px] font-bold px-2 py-0.5 rounded-full"
                        [class]="
                          group.priority
                            ? 'bg-white text-[#0B3A9E]'
                            : 'bg-[#175DDC]/10 text-[#175DDC]'
                        "
                      >
                        {{ skill.level }}
                      </span>
                    </div>
                  }
                </div>
              </div>
            </div>
          }
        </div>

        <!-- Education Card -->
        <div
          appMotionReveal
          [motionDelay]="0.15"
          class="mt-8 neu-glass-card rounded-[2rem] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div class="flex items-start sm:items-center gap-4">
            <div class="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#175DDC] to-[#0B3A9E] text-white flex items-center justify-center shrink-0 shadow-[0_10px_20px_rgba(23,93,220,0.3)]">
              <mat-icon class="!text-[28px] !h-[28px] !w-[28px]">school</mat-icon>
            </div>
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-[#175DDC]">
                Education
              </span>
              <h3 class="text-lg sm:text-xl font-extrabold text-[#0F172A]">
                {{ profile.education.degree }}
              </h3>
              <p class="text-sm text-[#475569] font-medium mt-0.5">
                {{ profile.education.university }} • {{ profile.education.location }}
              </p>
            </div>
          </div>

          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full neu-inset-well text-xs sm:text-sm font-bold text-[#0F172A] self-start md:self-center shrink-0">
            <mat-icon class="!text-[16px] !h-[16px] !w-[16px] text-[#175DDC]">calendar_month</mat-icon>
            <span>{{ profile.education.period }}</span>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class SkillsEducationComponent {
  readonly skillGroups = SKILL_GROUPS;
  readonly profile = CANDIDATE_PROFILE;
}
