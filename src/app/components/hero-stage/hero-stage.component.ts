import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import {
  CANDIDATE_PROFILE,
  RBAC_SIMULATIONS,
  RECRUITER_METRICS,
  RbacRoleSimulation,
} from '../../data/portfolio.data';
import { MotionRevealDirective } from '../../directives/motion-reveal.directive';
import { MotionFloatDirective } from '../../directives/motion-float.directive';

@Component({
  selector: 'app-hero-stage',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatSnackBarModule,
    MatTooltipModule,
    MotionRevealDirective,
    MotionFloatDirective,
  ],
  template: `
    <section id="top" class="relative pt-6 pb-14 sm:pt-10 sm:pb-20 px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <!-- Top Recruiter Editorial Header -->
        <div class="text-center max-w-4xl mx-auto">
          <div
            appMotionReveal
            [motionDelay]="0.05"
            class="inline-flex items-center gap-2.5 px-4 py-2 rounded-full neu-glass-card mb-6"
          >
            <span class="relative flex h-2.5 w-2.5">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span class="text-xs sm:text-sm font-semibold text-[#1E293B]">
              Open to Frontend / Angular Engineer Roles •
              <span class="text-[#175DDC]">{{ profile.experienceYears }} Production Experience</span>
            </span>
          </div>

          <h1
            appMotionReveal
            [motionDelay]="0.12"
            class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0F172A] leading-[1.1]"
          >
            Engineering
            <span class="bg-gradient-to-r from-[#0B3A9E] via-[#175DDC] to-[#0EA5E9] bg-clip-text text-transparent">
              Secure, Scalable Angular
            </span>
            Experiences
          </h1>

          <p
            appMotionReveal
            [motionDelay]="0.2"
            class="mt-5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-3xl mx-auto"
          >
            {{ profile.summary }}
          </p>

          <!-- Primary Recruiter Action Row -->
          <div
            appMotionReveal
            [motionDelay]="0.28"
            class="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <a
              [href]="profile.cvFile"
              download="Prateek_Mishra_Angular_CV.pdf"
              class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-white bg-gradient-to-r from-[#175DDC] to-[#1E6DF2] shadow-[0_14px_28px_-8px_rgba(23,93,220,0.58)] hover:shadow-[0_18px_34px_-8px_rgba(23,93,220,0.7)] hover:-translate-y-0.5 transition-all duration-200"
            >
              <mat-icon class="!text-[20px] !h-[20px] !w-[20px]">download</mat-icon>
              <span>Download Resume (PDF)</span>
            </a>

            <a
              href="#experience"
              class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-[#0F172A] neu-pill-btn"
            >
              <mat-icon class="!text-[20px] !h-[20px] !w-[20px] text-[#175DDC]">layers</mat-icon>
              <span>Explore 3+ Yrs Experience</span>
            </a>

            <button
              type="button"
              (click)="copyEmail()"
              matTooltip="Click to copy email"
              class="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-sm font-semibold text-[#175DDC] neu-pill-btn cursor-pointer"
            >
              <mat-icon class="!text-[18px] !h-[18px] !w-[18px]">content_copy</mat-icon>
              <span>{{ profile.email }}</span>
            </button>
          </div>
        </div>

        <!-- Bitwarden-Inspired Cobalt Glassmorphic Showcase Stage -->
        <div
          appMotionReveal
          [motionDelay]="0.34"
          class="mt-12 cobalt-stage rounded-[2rem] p-6 sm:p-10 lg:p-12 text-white"
        >
          <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <!-- Left Floating Card: Live Angular RBAC Route Guard Simulator -->
            <div class="lg:col-span-7 flex flex-col gap-5">
              <!-- Signature Vault / Auth Guard Pill (Reference Centerpiece) -->
              <div
                appMotionFloat
                [floatDistance]="4"
                [floatDuration]="6.2"
                class="rounded-2xl overflow-hidden border border-white/35 shadow-[0_18px_36px_rgba(6,26,82,0.34)] flex flex-col sm:flex-row"
              >
                <div class="flex-1 bg-white/16 backdrop-blur-md px-5 py-4 flex items-center gap-3">
                  <div class="h-10 w-10 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
                    <mat-icon class="!text-[22px] text-white">lock</mat-icon>
                  </div>
                  <div class="min-w-0">
                    <div class="text-[11px] uppercase tracking-wider text-white/85 font-semibold">
                      Angular AuthGuard • JWT + RBAC
                    </div>
                    <div class="text-lg sm:text-xl font-extrabold tracking-tight text-white">
                      CanActivate
                    </div>
                  </div>
                </div>

                <div class="sm:w-[46%] bg-gradient-to-r from-[#2BE0E8] to-[#23D4EC] px-5 py-4 flex items-center justify-center">
                  <div class="font-mono-code text-xs sm:text-sm font-bold text-[#08245E] tracking-wide px-3 py-1.5 rounded-lg bg-white/35 backdrop-blur-sm text-center">
                    {{ activeSimulation().tokenScope }}
                  </div>
                </div>
              </div>

              <!-- Interactive RBAC Card -->
              <div class="glass-white-floating rounded-3xl p-5 sm:p-6 text-[#0F172A]">
                <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#175DDC]">
                      <mat-icon class="!text-[16px] !h-[16px] !w-[16px]">admin_panel_settings</mat-icon>
                      Interactive RBAC Architecture Demo
                    </span>
                    <h2 class="text-lg font-bold text-[#0F172A] mt-0.5">
                      Role-Based Route Guard Simulator
                    </h2>
                  </div>

                  <!-- Role Switcher Pills -->
                  <div class="flex items-center gap-1 p-1 rounded-full bg-[#EAF1FB] border border-[#D4E2F7]">
                    @for (role of rbacRoles; track role.id) {
                      <button
                        type="button"
                        (click)="selectedRoleId.set(role.id)"
                        [class]="
                          selectedRoleId() === role.id
                            ? 'px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#175DDC] text-white shadow-sm transition-all cursor-pointer'
                            : 'px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#475569] hover:text-[#0F172A] transition-all cursor-pointer'
                        "
                      >
                        {{ role.label }}
                      </button>
                    }
                  </div>
                </div>

                <p class="text-xs sm:text-sm text-[#475569] mb-4">
                  {{ activeSimulation().summary }}
                </p>

                <!-- Route Access Matrix -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  @for (route of activeSimulation().routes; track route.path) {
                    <div
                      class="flex items-center justify-between px-3.5 py-2.5 rounded-xl border transition-all duration-200"
                      [class]="
                        route.allowed
                          ? 'bg-emerald-50/80 border-emerald-200/80 text-emerald-950'
                          : 'bg-rose-50/80 border-rose-200/80 text-rose-950'
                      "
                    >
                      <span class="font-mono-code text-xs font-medium truncate">
                        {{ route.path }}
                      </span>
                      <span
                        class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ml-2"
                        [class]="
                          route.allowed
                            ? 'bg-emerald-500/15 text-emerald-700'
                            : 'bg-rose-500/15 text-rose-700'
                        "
                      >
                        <mat-icon class="!text-[13px] !h-[13px] !w-[13px]">
                          {{ route.allowed ? 'check_circle' : 'block' }}
                        </mat-icon>
                        {{ route.allowed ? 'ALLOW' : 'DENY' }}
                      </span>
                    </div>
                  }
                </div>
              </div>
            </div>

            <!-- Right Floating Widgets: Reports-Style Security & Delivery Telemetry -->
            <div class="lg:col-span-5 flex flex-col gap-5">
              <!-- Telemetry Card (Reference Reports Card Aesthetic) -->
              <div
                appMotionFloat
                [floatDistance]="6"
                [floatDuration]="7"
                [floatDelay]="0.4"
                class="glass-white-floating rounded-3xl p-5 sm:p-6 text-[#0F172A]"
              >
                <div class="flex items-center justify-between mb-4">
                  <div class="flex items-center gap-2">
                    <div class="h-8 w-8 rounded-lg bg-[#175DDC]/10 text-[#175DDC] flex items-center justify-center">
                      <mat-icon class="!text-[18px] !h-[18px] !w-[18px]">insights</mat-icon>
                    </div>
                    <span class="text-sm font-bold text-[#0F172A]">Production Telemetry</span>
                  </div>
                  <span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#175DDC]/10 text-[#175DDC]">
                    Verified CV Impact
                  </span>
                </div>

                <div class="grid grid-cols-2 gap-3">
                  <div class="rounded-2xl p-3.5 bg-[#FDECEC] border border-rose-200/70">
                    <div class="text-2xl font-extrabold text-[#DC2626]">0</div>
                    <div class="text-xs font-semibold text-rose-900/80 mt-0.5">
                      Data loss across DB migrations
                    </div>
                  </div>
                  <div class="rounded-2xl p-3.5 bg-[#FEF3C7] border border-amber-200/70">
                    <div class="text-2xl font-extrabold text-[#D97706]">60%+</div>
                    <div class="text-xs font-semibold text-amber-900/80 mt-0.5">
                      CI/CD manual effort reduced
                    </div>
                  </div>
                  <div class="rounded-2xl p-3.5 bg-[#E0F2FE] border border-sky-200/70">
                    <div class="text-2xl font-extrabold text-[#0284C7]">1,000+</div>
                    <div class="text-xs font-semibold text-sky-900/80 mt-0.5">
                      Offline PWA leads synced
                    </div>
                  </div>
                  <div class="rounded-2xl p-3.5 bg-[#DCFCE7] border border-emerald-200/70">
                    <div class="text-2xl font-extrabold text-[#059669]">3+</div>
                    <div class="text-xs font-semibold text-emerald-900/80 mt-0.5">
                      Live healthcare Angular apps
                    </div>
                  </div>
                </div>
              </div>

              <!-- Translucent Frosted Stack Pill on Cobalt -->
              <div class="glass-on-cobalt rounded-2xl p-4 flex items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                  <div class="h-10 w-10 rounded-xl bg-white/20 border border-white/35 flex items-center justify-center text-white">
                    <mat-icon>terminal</mat-icon>
                  </div>
                  <div>
                    <div class="text-xs font-semibold text-white/75">Primary Engineering Stack</div>
                    <div class="text-sm font-bold text-white">
                      Angular • TypeScript • RxJS • NgRx • Material
                    </div>
                  </div>
                </div>
                <a
                  [href]="profile.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-3 py-1.5 rounded-full bg-white text-[#0B3A9E] text-xs font-bold hover:bg-[#FEF08A] hover:text-[#0B3A9E] transition-colors shrink-0"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- 4-Column Neumorphic Recruiter Quick-Scan Strip -->
        <div class="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          @for (metric of metrics; track metric.label; let idx = $index) {
            <div
              appMotionReveal
              [motionDelay]="0.08 * idx"
              class="neu-glass-card rounded-2xl p-5 flex items-start gap-4"
            >
              <div
                class="h-12 w-12 rounded-2xl flex items-center justify-center shrink-0"
                [class]="getMetricBadgeClass(metric.tone)"
              >
                <mat-icon>{{ metric.icon }}</mat-icon>
              </div>
              <div>
                <div class="text-2xl font-extrabold text-[#0F172A] tracking-tight">
                  {{ metric.value }}
                </div>
                <div class="text-sm font-bold text-[#175DDC]">{{ metric.label }}</div>
                <p class="text-xs text-[#475569] mt-1 leading-relaxed">{{ metric.detail }}</p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class HeroStageComponent {
  private readonly snackBar = inject(MatSnackBar);

  readonly profile = CANDIDATE_PROFILE;
  readonly metrics = RECRUITER_METRICS;
  readonly rbacRoles = RBAC_SIMULATIONS;
  readonly selectedRoleId = signal<RbacRoleSimulation['id']>('admin');

  readonly activeSimulation = computed(
    () =>
      this.rbacRoles.find((r) => r.id === this.selectedRoleId()) ??
      this.rbacRoles[0]
  );

  copyEmail(): void {
    navigator.clipboard?.writeText(this.profile.email);
    this.snackBar.open(`Copied ${this.profile.email} to clipboard`, 'Dismiss', {
      duration: 2800,
    });
  }

  getMetricBadgeClass(tone: 'cobalt' | 'cyan' | 'emerald' | 'amber'): string {
    const map = {
      cobalt: 'bg-[#175DDC]/12 text-[#175DDC]',
      cyan: 'bg-sky-500/12 text-sky-600',
      emerald: 'bg-emerald-500/12 text-emerald-600',
      amber: 'bg-amber-500/12 text-amber-600',
    };
    return map[tone];
  }
}
