import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-scroll-to-top',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatTooltipModule],
  template: `
    <button
      type="button"
      (click)="scrollToTop()"
      aria-label="Scroll to top"
      matTooltip="Back to top"
      matTooltipPosition="left"
      class="fixed bottom-6 right-6 z-50 h-12 w-12 rounded-2xl bg-gradient-to-br from-[#175DDC] to-[#0B3A9E] text-white flex items-center justify-center border border-white/35 shadow-[0_14px_28px_-6px_rgba(23,93,220,0.6),inset_0_1px_1px_rgba(255,255,255,0.35)] hover:-translate-y-1 hover:shadow-[0_18px_34px_-6px_rgba(23,93,220,0.75)] active:translate-y-0 transition-all duration-300 cursor-pointer"
      [class.opacity-100]="visible()"
      [class.translate-y-0]="visible()"
      [class.scale-100]="visible()"
      [class.pointer-events-auto]="visible()"
      [class.opacity-0]="!visible()"
      [class.translate-y-4]="!visible()"
      [class.scale-90]="!visible()"
      [class.pointer-events-none]="!visible()"
    >
      <mat-icon class="!text-[22px] !h-[22px] !w-[22px]">arrow_upward</mat-icon>
    </button>
  `,
})
export class ScrollToTopComponent {
  readonly visible = signal(false);

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.visible.set(window.scrollY > 280);
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
