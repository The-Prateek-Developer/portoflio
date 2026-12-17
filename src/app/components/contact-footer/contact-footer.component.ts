import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CANDIDATE_PROFILE } from '../../data/portfolio.data';
import { MotionRevealDirective } from '../../directives/motion-reveal.directive';
import { InquiryService } from '../../services/inquiry.service';

@Component({
  selector: 'app-contact-footer',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatSnackBarModule,
    MotionRevealDirective,
  ],
  template: `
    <section id="contact" class="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <div
          appMotionReveal
          class="cobalt-stage rounded-[2.25rem] p-6 sm:p-10 lg:p-14 text-white"
        >
          <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <!-- Left Recruiter Info -->
            <div class="lg:col-span-5 space-y-6">
              <div>
                <span class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/18 border border-white/30 text-white">
                  <mat-icon class="!text-[15px] !h-[15px] !w-[15px]">handshake</mat-icon>
                  Recruiter & Hiring Hub
                </span>
                <h2 class="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  Let’s Build Your Next Angular Product
                </h2>
                <p class="mt-3 text-sm sm:text-base text-white/85 leading-relaxed">
                  Looking for a Frontend Software Engineer with 3+ years of production Angular, TypeScript, and Web Security experience? Reach out directly or send an interview brief.
                </p>
              </div>

              <!-- Quick Copy Contact Cards -->
              <div class="space-y-3">
                <button
                  type="button"
                  (click)="copyText(profile.email, 'Email')"
                  class="w-full glass-on-cobalt rounded-2xl p-4 flex items-center justify-between gap-3 text-left hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <div class="flex items-center gap-3 min-w-0">
                    <div class="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                      <mat-icon>mail</mat-icon>
                    </div>
                    <div class="min-w-0">
                      <div class="text-xs text-white/75 font-medium">Direct Email</div>
                      <div class="text-sm font-bold truncate">{{ profile.email }}</div>
                    </div>
                  </div>
                  <mat-icon class="text-white/80 !text-[18px]">content_copy</mat-icon>
                </button>

                <button
                  type="button"
                  (click)="copyText(profile.phone, 'Phone')"
                  class="w-full glass-on-cobalt rounded-2xl p-4 flex items-center justify-between gap-3 text-left hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <div class="flex items-center gap-3">
                    <div class="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                      <mat-icon>call</mat-icon>
                    </div>
                    <div>
                      <div class="text-xs text-white/75 font-medium">Phone / WhatsApp</div>
                      <div class="text-sm font-bold">{{ profile.phone }}</div>
                    </div>
                  </div>
                  <mat-icon class="text-white/80 !text-[18px]">content_copy</mat-icon>
                </button>
              </div>

              <!-- Social & Resume Links -->
              <div class="flex flex-wrap gap-3 pt-1">
                <a
                  [href]="profile.linkedin"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-[#0B3A9E] text-xs sm:text-sm font-bold hover:bg-[#FEF08A] hover:text-[#0B3A9E] transition-colors"
                >
                  <span>LinkedIn</span>
                  <mat-icon class="!text-[16px] !h-[16px] !w-[16px]">open_in_new</mat-icon>
                </a>
                <a
                  [href]="profile.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass-on-cobalt text-white text-xs sm:text-sm font-bold hover:bg-white/25 transition-colors"
                >
                  <span>GitHub</span>
                  <mat-icon class="!text-[16px] !h-[16px] !w-[16px]">open_in_new</mat-icon>
                </a>
                <a
                  [href]="profile.cvFile"
                  download="Prateek_Mishra_Angular_CV.pdf"
                  class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass-on-cobalt text-white text-xs sm:text-sm font-bold hover:bg-white/25 transition-colors"
                >
                  <mat-icon class="!text-[16px] !h-[16px] !w-[16px]">download</mat-icon>
                  <span>CV PDF</span>
                </a>
              </div>
            </div>

            <!-- Right Frosted White Reactive Form -->
            <div class="lg:col-span-7 glass-white-floating rounded-3xl p-6 sm:p-8 text-[#0F172A]">
              <h3 class="text-xl font-extrabold text-[#0F172A] mb-1">
                Quick Recruiter Inquiry
              </h3>
              <p class="text-xs sm:text-sm text-[#475569] mb-5">
                Built with Angular Reactive Forms & Material UI — composes an email directly to {{ profile.email }}.
              </p>

              <form [formGroup]="contactForm" (ngSubmit)="submitInquiry()" class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Your Name / Recruiter</mat-label>
                    <input matInput formControlName="name" placeholder="e.g. Ananya Sharma" />
                  </mat-form-field>

                  <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Company / Team</mat-label>
                    <input matInput formControlName="company" placeholder="e.g. Acme Tech" />
                  </mat-form-field>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Work Email</mat-label>
                    <input matInput type="email" formControlName="email" placeholder="recruiter@company.com" />
                  </mat-form-field>

                  <mat-form-field appearance="outline" class="w-full">
                    <mat-label>Role Focus</mat-label>
                    <mat-select formControlName="roleType">
                      <mat-option value="Angular Frontend Engineer (3+ Yrs)">Angular Frontend Engineer (3+ Yrs)</mat-option>
                      <mat-option value="Senior UI / TypeScript Engineer">Senior UI / TypeScript Engineer</mat-option>
                      <mat-option value="Full-Stack Angular + Node/Python">Full-Stack Angular + Node/Python</mat-option>
                    </mat-select>
                  </mat-form-field>
                </div>

                <mat-form-field appearance="outline" class="w-full">
                  <mat-label>Message or Interview Details</mat-label>
                  <textarea
                    matInput
                    rows="3"
                    formControlName="message"
                    placeholder="Share role details, tech stack, or preferred interview slot..."
                  ></textarea>
                </mat-form-field>

                <div class="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#175DDC] to-[#1E6DF2] shadow-[0_12px_24px_-6px_rgba(23,93,220,0.55)] hover:shadow-[0_16px_30px_-6px_rgba(23,93,220,0.7)] hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <mat-icon class="!text-[18px] !h-[18px] !w-[18px]">send</mat-icon>
                    <span>Send Inquiry</span>
                  </button>

                  @if (submittedSuccess()) {
                    <span class="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-full">
                      <mat-icon class="!text-[16px] !h-[16px] !w-[16px]">check_circle</mat-icon>
                      Saved! Prateek will review your inquiry soon.
                    </span>
                  }
                </div>
              </form>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <footer class="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#64748B] px-2">
          <div>
            © {{ currentYear }} <strong class="text-[#0F172A]">{{ profile.name }}</strong> • {{ profile.location }}
          </div>
          <div class="font-medium">
            Built with Angular 22, TypeScript, Tailwind CSS, Angular Material & Motion
          </div>
        </footer>
      </div>
    </section>
  `,
})
export class ContactFooterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);
  private readonly inquiryService = inject(InquiryService);

  readonly profile = CANDIDATE_PROFILE;
  readonly currentYear = new Date().getFullYear();
  readonly submittedSuccess = signal(false);

  readonly contactForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    company: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    roleType: ['Angular Frontend Engineer (3+ Yrs)', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  copyText(value: string, label: string): void {
    navigator.clipboard?.writeText(value);
    this.snackBar.open(`${label} copied: ${value}`, 'Dismiss', { duration: 2800 });
  }

  submitInquiry(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.snackBar.open('Please complete all required fields.', 'OK', { duration: 3000 });
      return;
    }

    const { name, company, email, roleType, message } = this.contactForm.getRawValue();
    this.inquiryService.addInquiry({ name, company, email, roleType, message });
    this.submittedSuccess.set(true);
    this.contactForm.reset({
      name: '',
      company: '',
      email: '',
      roleType: 'Angular Frontend Engineer (3+ Yrs)',
      message: '',
    });

    this.snackBar.open('Inquiry saved! Thank you for reaching out.', 'OK', { duration: 3500 });
  }
}
