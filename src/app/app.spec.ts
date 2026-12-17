import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { App } from './app';
import { routes } from './app.routes';
import { PortfolioHomeComponent } from './pages/portfolio-home/portfolio-home.component';
import { InquiryService } from './services/inquiry.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, PortfolioHomeComponent],
      providers: [provideRouter(routes), provideAnimationsAsync()],
    }).compileComponents();
  });

  it('should create the portfolio app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render Prateek Mishra headline on home page', async () => {
    const fixture = TestBed.createComponent(PortfolioHomeComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Prateek Mishra');
    expect(compiled.textContent).toContain('Secure, Scalable Angular');
  });

  it('should save and manage recruiter inquiries in InquiryService', () => {
    const service = TestBed.inject(InquiryService);
    service.clearAll();

    const created = service.addInquiry({
      name: 'Test Recruiter',
      company: 'Acme Corp',
      email: 'recruiter@acme.com',
      roleType: 'Angular Frontend Engineer (3+ Yrs)',
      message: 'We would love to schedule an Angular technical round.',
    });

    expect(service.totalCount()).toBe(1);
    expect(created.status).toBe('new');

    service.toggleStatus(created.id);
    expect(service.reviewedCount()).toBe(1);

    service.deleteInquiry(created.id);
    expect(service.totalCount()).toBe(0);
  });
});
