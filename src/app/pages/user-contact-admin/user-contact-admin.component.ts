import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { InquiryService, RecruiterInquiry } from '../../services/inquiry.service';
import { CANDIDATE_PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-user-contact-admin',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    DatePipe,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule,
    MatTooltipModule,
  ],
  template: `
    <div class="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-6xl">
        <!-- Top Bar -->
        <div class="neu-glass-card rounded-2xl px-5 py-3.5 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="h-10 w-10 rounded-xl bg-gradient-to-br from-[#175DDC] to-[#0B3A9E] text-white flex items-center justify-center shadow-[0_8px_18px_rgba(23,93,220,0.35)]">
              <mat-icon class="!text-[20px]">admin_panel_settings</mat-icon>
            </div>
            <div>
              <h1 class="text-base sm:text-lg font-extrabold text-[#0F172A] leading-tight">
                Recruiter Inquiries Vault
              </h1>
              <p class="text-xs font-semibold text-[#175DDC]">
                /usercontact • Local Hosting Storage
              </p>
            </div>
          </div>

          <div class="flex items-center gap-2.5">
            <a
              routerLink="/"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#0F172A] neu-pill-btn"
            >
              <mat-icon class="!text-[17px] !h-[17px] !w-[17px] text-[#175DDC]">arrow_back</mat-icon>
              <span>Back to Portfolio</span>
            </a>

            @if (inquiryService.isAuthenticated()) {
              <button
                type="button"
                (click)="logout()"
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#175DDC] to-[#1E6DF2] shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <mat-icon class="!text-[17px] !h-[17px] !w-[17px]">logout</mat-icon>
                <span>Logout</span>
              </button>
            }
          </div>
        </div>

        @if (!inquiryService.isAuthenticated()) {
          <!-- Login Gate -->
          <div class="mx-auto max-w-md mt-12">
            <div class="cobalt-stage rounded-[2rem] p-7 sm:p-9 text-white">
              <div class="relative z-10">
                <div class="flex items-center gap-3 mb-5">
                  <div class="h-12 w-12 rounded-2xl bg-white/20 border border-white/35 flex items-center justify-center text-white">
                    <mat-icon class="!text-[24px]">lock</mat-icon>
                  </div>
                  <div>
                    <span class="text-xs font-bold uppercase tracking-wider text-[#FEF08A]">
                      Protected Route
                    </span>
                    <h2 class="text-2xl font-extrabold">Admin Sign In</h2>
                  </div>
                </div>

                <p class="text-xs sm:text-sm text-white/80 mb-6 leading-relaxed">
                  Sign in to view recruiter inquiries submitted through your portfolio’s Quick Recruiter Inquiry form.
                </p>

                <div class="glass-white-floating rounded-2xl p-5 sm:p-6 text-[#0F172A]">
                  <form [formGroup]="loginForm" (ngSubmit)="onLogin()" class="space-y-4">
                    <mat-form-field appearance="outline" class="w-full">
                      <mat-label>Admin Email</mat-label>
                      <input matInput type="email" formControlName="email" placeholder="prateek.mishra.cs@gmail.com" />
                    </mat-form-field>

                    <mat-form-field appearance="outline" class="w-full">
                      <mat-label>Passcode</mat-label>
                      <input
                        matInput
                        [type]="hidePassword() ? 'password' : 'text'"
                        formControlName="passcode"
                        placeholder="Enter admin passcode"
                      />
                      <button
                        mat-icon-button
                        matSuffix
                        type="button"
                        (click)="hidePassword.set(!hidePassword())"
                        aria-label="Toggle passcode visibility"
                      >
                        <mat-icon>{{ hidePassword() ? 'visibility_off' : 'visibility' }}</mat-icon>
                      </button>
                    </mat-form-field>

                    @if (loginError()) {
                      <div class="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700 flex items-center gap-2">
                        <mat-icon class="!text-[16px] !h-[16px] !w-[16px]">error</mat-icon>
                        <span>{{ loginError() }}</span>
                      </div>
                    }

                    <button
                      type="submit"
                      class="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#175DDC] to-[#1E6DF2] shadow-[0_10px_22px_-6px_rgba(23,93,220,0.55)] hover:shadow-[0_14px_28px_-6px_rgba(23,93,220,0.7)] transition-all cursor-pointer"
                    >
                      <mat-icon class="!text-[18px] !h-[18px] !w-[18px]">login</mat-icon>
                      <span>Unlock Inquiries</span>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        } @else {
          <!-- Authenticated Dashboard -->
          <div class="space-y-6">
            <!-- Summary Cards -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div class="neu-glass-card rounded-2xl p-5 flex items-center gap-4">
                <div class="h-12 w-12 rounded-2xl bg-[#175DDC]/12 text-[#175DDC] flex items-center justify-center">
                  <mat-icon>inbox</mat-icon>
                </div>
                <div>
                  <div class="text-2xl font-extrabold text-[#0F172A]">
                    {{ inquiryService.totalCount() }}
                  </div>
                  <div class="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Total Inquiries
                  </div>
                </div>
              </div>

              <div class="neu-glass-card rounded-2xl p-5 flex items-center gap-4">
                <div class="h-12 w-12 rounded-2xl bg-sky-500/12 text-sky-600 flex items-center justify-center">
                  <mat-icon>mark_email_unread</mat-icon>
                </div>
                <div>
                  <div class="text-2xl font-extrabold text-[#0F172A]">
                    {{ inquiryService.newCount() }}
                  </div>
                  <div class="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    New / Unread
                  </div>
                </div>
              </div>

              <div class="neu-glass-card rounded-2xl p-5 flex items-center gap-4">
                <div class="h-12 w-12 rounded-2xl bg-emerald-500/12 text-emerald-600 flex items-center justify-center">
                  <mat-icon>task_alt</mat-icon>
                </div>
                <div>
                  <div class="text-2xl font-extrabold text-[#0F172A]">
                    {{ inquiryService.reviewedCount() }}
                  </div>
                  <div class="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Reviewed
                  </div>
                </div>
              </div>
            </div>

            <!-- Filter & Actions Bar -->
            <div class="neu-glass-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
              <div class="flex flex-wrap gap-1.5 p-1 rounded-full neu-inset-well">
                @for (tab of filterTabs; track tab.id) {
                  <button
                    type="button"
                    (click)="statusFilter.set(tab.id)"
                    [class]="
                      statusFilter() === tab.id
                        ? 'px-4 py-1.5 rounded-full text-xs font-bold bg-[#175DDC] text-white shadow-sm cursor-pointer'
                        : 'px-4 py-1.5 rounded-full text-xs font-semibold text-[#475569] hover:text-[#0F172A] cursor-pointer'
                    "
                  >
                    {{ tab.label }}
                  </button>
                }
              </div>

              <div class="flex items-center gap-2.5">
                <button
                  type="button"
                  (click)="exportJson()"
                  [disabled]="inquiryService.totalCount() === 0"
                  class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-[#175DDC] neu-pill-btn disabled:opacity-50 cursor-pointer"
                >
                  <mat-icon class="!text-[16px] !h-[16px] !w-[16px]">download</mat-icon>
                  <span>Export JSON</span>
                </button>
              </div>
            </div>

            <!-- Storage Notice -->
            <div class="px-4 py-3 rounded-2xl bg-[#175DDC]/8 border border-[#175DDC]/20 text-xs sm:text-sm text-[#1E293B] flex items-center gap-2.5">
              <mat-icon class="!text-[18px] !h-[18px] !w-[18px] text-[#175DDC] shrink-0">info</mat-icon>
              <span>
                Inquiries are stored locally in browser <code class="font-mono-code text-xs bg-white/80 px-1.5 py-0.5 rounded">localStorage</code> on this hosting origin (no external database required).
              </span>
            </div>

            <!-- Inquiries List -->
            @if (filteredInquiries().length === 0) {
              <div class="neu-glass-card rounded-[2rem] p-12 text-center">
                <div class="h-14 w-14 mx-auto rounded-2xl bg-[#175DDC]/10 text-[#175DDC] flex items-center justify-center mb-4">
                  <mat-icon class="!text-[28px] !h-[28px] !w-[28px]">inbox</mat-icon>
                </div>
                <h3 class="text-lg font-extrabold text-[#0F172A]">No Inquiries Yet</h3>
                <p class="text-sm text-[#475569] mt-1 max-w-md mx-auto">
                  When a recruiter submits the Quick Recruiter Inquiry form on your portfolio, their details will appear here immediately.
                </p>
              </div>
            } @else {
              <div class="grid grid-cols-1 gap-5">
                @for (item of filteredInquiries(); track item.id) {
                  <article class="neu-glass-card rounded-3xl p-6 transition-all">
                    <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div>
                        <div class="flex flex-wrap items-center gap-2.5 mb-2">
                          <span
                            class="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider"
                            [class]="
                              item.status === 'new'
                                ? 'bg-sky-500/15 text-sky-700'
                                : 'bg-emerald-500/15 text-emerald-700'
                            "
                          >
                            {{ item.status === 'new' ? 'New Inquiry' : 'Reviewed' }}
                          </span>
                          <span class="px-3 py-1 rounded-full text-xs font-semibold bg-[#175DDC]/10 text-[#175DDC]">
                            {{ item.roleType }}
                          </span>
                          <span class="text-xs text-[#64748B] font-medium">
                            {{ item.submittedAt | date: 'medium' }}
                          </span>
                        </div>

                        <h3 class="text-xl font-extrabold text-[#0F172A]">
                          {{ item.name }}
                          <span class="text-[#175DDC] font-bold">• {{ item.company }}</span>
                        </h3>

                        <div class="mt-1 flex items-center gap-2 text-sm text-[#475569]">
                          <mat-icon class="!text-[16px] !h-[16px] !w-[16px] text-[#175DDC]">mail</mat-icon>
                          <a [href]="'mailto:' + item.email" class="font-semibold hover:text-[#175DDC]">
                            {{ item.email }}
                          </a>
                          <button
                            type="button"
                            (click)="copyEmail(item.email)"
                            matTooltip="Copy email"
                            class="text-[#64748B] hover:text-[#175DDC] cursor-pointer"
                          >
                            <mat-icon class="!text-[15px] !h-[15px] !w-[15px]">content_copy</mat-icon>
                          </button>
                        </div>
                      </div>

                      <div class="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          (click)="inquiryService.toggleStatus(item.id)"
                          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold neu-pill-btn text-[#0F172A] cursor-pointer"
                        >
                          <mat-icon class="!text-[16px] !h-[16px] !w-[16px] text-emerald-600">
                            {{ item.status === 'new' ? 'check_circle' : 'replay' }}
                          </mat-icon>
                          <span>{{ item.status === 'new' ? 'Mark Reviewed' : 'Mark New' }}</span>
                        </button>

                        <button
                          type="button"
                          (click)="deleteEntry(item)"
                          matTooltip="Delete inquiry"
                          class="h-9 w-9 rounded-full neu-pill-btn text-rose-600 flex items-center justify-center hover:bg-rose-50 cursor-pointer"
                        >
                          <mat-icon class="!text-[18px] !h-[18px] !w-[18px]">delete_outline</mat-icon>
                        </button>
                      </div>
                    </div>

                    <div class="mt-4 rounded-2xl p-4 neu-inset-well text-sm text-[#1E293B] leading-relaxed whitespace-pre-line">
                      {{ item.message }}
                    </div>
                  </article>
                }
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
})
export class UserContactAdminComponent {
  readonly inquiryService = inject(InquiryService);
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);

  readonly hidePassword = signal(true);
  readonly loginError = signal('');
  readonly statusFilter = signal<'all' | 'new' | 'reviewed'>('all');

  readonly filterTabs: { id: 'all' | 'new' | 'reviewed'; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'new', label: 'New' },
    { id: 'reviewed', label: 'Reviewed' },
  ];

  readonly filteredInquiries = computed(() => {
    const f = this.statusFilter();
    const list = this.inquiryService.inquiries();
    return f === 'all' ? list : list.filter((i) => i.status === f);
  });

  readonly loginForm = this.fb.nonNullable.group({
    email: [CANDIDATE_PROFILE.email, [Validators.required, Validators.email]],
    passcode: ['', [Validators.required]],
  });

  onLogin(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, passcode } = this.loginForm.getRawValue();
    if (this.inquiryService.login(email, passcode)) {
      this.loginError.set('');
      this.snackBar.open('Welcome back! Inquiries unlocked.', 'OK', { duration: 2500 });
    } else {
      this.loginError.set('Invalid admin email or passcode.');
    }
  }

  logout(): void {
    this.inquiryService.logout();
    this.loginForm.patchValue({ passcode: '' });
  }

  copyEmail(email: string): void {
    navigator.clipboard?.writeText(email);
    this.snackBar.open(`Copied ${email}`, 'OK', { duration: 2200 });
  }

  deleteEntry(item: RecruiterInquiry): void {
    this.inquiryService.deleteInquiry(item.id);
    this.snackBar.open(`Removed inquiry from ${item.name}`, 'Dismiss', { duration: 2500 });
  }

  exportJson(): void {
    const data = JSON.stringify(this.inquiryService.inquiries(), null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `recruiter-inquiries-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
}
