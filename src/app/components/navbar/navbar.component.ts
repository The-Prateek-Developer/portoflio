import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CANDIDATE_PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  template: `
    <header class="fixed top-0 inset-x-0 z-50 px-4 pt-3 pb-2 sm:px-6 lg:px-8 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        class="pointer-events-auto mx-auto max-w-7xl rounded-2xl px-4 py-3 sm:px-6 neu-glass-card flex items-center justify-between gap-4 transition-shadow duration-300"
        [class.shadow-[0_18px_38px_rgba(15,23,42,0.14)]]="isScrolled()"
      >
        <!-- Brand Mark -->
        <a
          href="#top"
          class="flex items-center gap-3 group focus:outline-none"
        >
          <div
            class="h-10 w-10 rounded-xl bg-gradient-to-br from-[#175DDC]/12 to-[#2BE0E8]/20 border border-white/80 p-1 flex items-center justify-center shadow-[0_6px_14px_rgba(23,93,220,0.22)] group-hover:scale-105 transition-transform duration-300 overflow-hidden"
          >
            <img
              src="avatar-icon.png"
              alt="Prateek Mishra developer icon"
              class="h-full w-full object-contain"
            />
          </div>
          <div class="leading-tight">
            <span class="block text-sm sm:text-base font-bold tracking-tight text-[#0F172A]">
              {{ profile.name }}
            </span>
            <span class="block text-[11px] font-semibold text-[#175DDC] tracking-wide uppercase">
              Frontend Developer • 3+ Yrs
            </span>
          </div>
        </a>

        <!-- Desktop 3D Tactile Links -->
        <div class="hidden md:flex items-center gap-2 neu-inset-well rounded-full px-2.5 py-2">
          @for (item of navLinks; track item.href) {
            <a
              [href]="item.href"
              (click)="activeHref.set(item.href)"
              [class]="
                activeHref() === item.href
                  ? 'px-4 py-1.5 rounded-full text-sm font-bold text-white bg-gradient-to-b from-[#2371F7] to-[#175DDC] border-b-[3px] border-[#0B3A9E] shadow-[0_6px_14px_rgba(23,93,220,0.38),inset_0_1px_0_rgba(255,255,255,0.4)] hover:-translate-y-0.5 active:translate-y-[1px] active:border-b-[1px] transition-all duration-150'
                  : 'px-4 py-1.5 rounded-full text-sm font-semibold text-[#334155] bg-gradient-to-b from-white to-[#ECF3FE] border border-white/90 border-b-[3px] border-b-[#C7D8F2] shadow-[0_4px_10px_rgba(173,194,228,0.45),inset_0_1px_0_rgba(255,255,255,0.95)] hover:text-[#175DDC] hover:-translate-y-0.5 active:translate-y-[1px] active:border-b-[1px] transition-all duration-150'
              "
            >
              {{ item.label }}
            </a>
          }
        </div>

        <!-- Recruiter CTAs -->
        <div class="flex items-center gap-2.5">
          <a
            [href]="profile.cvFile"
            download="Prateek_Mishra_Angular_CV.pdf"
            class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#0F172A] neu-pill-btn"
          >
            <mat-icon class="!text-[17px] !h-[17px] !w-[17px] text-[#175DDC]">download</mat-icon>
            <span>Resume PDF</span>
          </a>

          <a
            href="#contact"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#175DDC] to-[#1E6DF2] shadow-[0_10px_20px_-6px_rgba(23,93,220,0.55)] hover:shadow-[0_14px_26px_-6px_rgba(23,93,220,0.65)] hover:-translate-y-0.5 transition-all duration-200"
          >
            <span>Hire Me</span>
            <mat-icon class="!text-[16px] !h-[16px] !w-[16px]">arrow_forward</mat-icon>
          </a>

          <!-- Mobile Menu Button -->
          <button
            type="button"
            (click)="mobileOpen.set(!mobileOpen())"
            aria-label="Toggle Menu"
            class="md:hidden h-10 w-10 rounded-xl neu-pill-btn flex items-center justify-center text-[#0F172A]"
          >
            <mat-icon>{{ mobileOpen() ? 'close' : 'menu' }}</mat-icon>
          </button>
        </div>
      </nav>

      <!-- Mobile Drawer -->
      @if (mobileOpen()) {
        <div class="pointer-events-auto md:hidden mx-auto max-w-7xl mt-2 rounded-2xl p-4 neu-glass-card flex flex-col gap-2">
          @for (item of navLinks; track item.href) {
            <a
              [href]="item.href"
              (click)="mobileOpen.set(false)"
              class="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#1E293B] hover:bg-[#175DDC]/10 hover:text-[#175DDC] transition-colors"
            >
              {{ item.label }}
            </a>
          }
          <a
            [href]="profile.cvFile"
            download="Prateek_Mishra_Angular_CV.pdf"
            (click)="mobileOpen.set(false)"
            class="mt-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#175DDC] bg-[#175DDC]/10 flex items-center gap-2"
          >
            <mat-icon class="!text-[18px] !h-[18px] !w-[18px]">download</mat-icon>
            Download Resume (PDF)
          </a>
        </div>
      }
    </header>
  `,
})
export class NavbarComponent {
  readonly profile = CANDIDATE_PROFILE;
  readonly mobileOpen = signal(false);
  readonly isScrolled = signal(false);
  readonly activeHref = signal('#top');

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 24);
  }

  readonly navLinks = [
    { label: 'Overview', href: '#top' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];
}
