import { Injectable, computed, signal } from '@angular/core';
import { CANDIDATE_PROFILE } from '../data/portfolio.data';

export interface RecruiterInquiry {
  id: string;
  name: string;
  company: string;
  email: string;
  roleType: string;
  message: string;
  submittedAt: string;
  status: 'new' | 'reviewed';
}

const STORAGE_KEY = 'prateek_portfolio_inquiries_v1';
const SESSION_KEY = 'prateek_admin_session_v1';

// Client-side admin gate for local-storage-backed hosting (no backend DB)
const ADMIN_EMAIL = CANDIDATE_PROFILE.email;
const ADMIN_PASSCODE = 'Prateek@2026';

@Injectable({
  providedIn: 'root',
})
export class InquiryService {
  private readonly _inquiries = signal<RecruiterInquiry[]>(this.loadFromStorage());
  private readonly _isAuthenticated = signal<boolean>(this.loadSession());

  readonly inquiries = this._inquiries.asReadonly();
  readonly isAuthenticated = this._isAuthenticated.asReadonly();

  readonly totalCount = computed(() => this._inquiries().length);
  readonly newCount = computed(
    () => this._inquiries().filter((item) => item.status === 'new').length
  );
  readonly reviewedCount = computed(
    () => this._inquiries().filter((item) => item.status === 'reviewed').length
  );

  addInquiry(payload: Omit<RecruiterInquiry, 'id' | 'submittedAt' | 'status'>): RecruiterInquiry {
    const entry: RecruiterInquiry = {
      ...payload,
      id:
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      submittedAt: new Date().toISOString(),
      status: 'new',
    };

    const updated = [entry, ...this._inquiries()];
    this._inquiries.set(updated);
    this.saveToStorage(updated);
    return entry;
  }

  toggleStatus(id: string): void {
    const updated = this._inquiries().map((item) =>
      item.id === id
        ? { ...item, status: (item.status === 'new' ? 'reviewed' : 'new') as 'new' | 'reviewed' }
        : item
    );
    this._inquiries.set(updated);
    this.saveToStorage(updated);
  }

  deleteInquiry(id: string): void {
    const updated = this._inquiries().filter((item) => item.id !== id);
    this._inquiries.set(updated);
    this.saveToStorage(updated);
  }

  clearAll(): void {
    this._inquiries.set([]);
    this.saveToStorage([]);
  }

  login(email: string, passcode: string): boolean {
    const valid =
      email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
      passcode === ADMIN_PASSCODE;

    if (valid) {
      this._isAuthenticated.set(true);
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem(SESSION_KEY, 'active');
      }
    }
    return valid;
  }

  logout(): void {
    this._isAuthenticated.set(false);
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.removeItem(SESSION_KEY);
    }
  }

  private loadFromStorage(): RecruiterInquiry[] {
    if (typeof localStorage === 'undefined') {
      return [];
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(items: RecruiterInquiry[]): void {
    if (typeof localStorage === 'undefined') {
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  private loadSession(): boolean {
    if (typeof sessionStorage === 'undefined') {
      return false;
    }
    return sessionStorage.getItem(SESSION_KEY) === 'active';
  }
}
