import { Routes } from '@angular/router';
import { PortfolioHomeComponent } from './pages/portfolio-home/portfolio-home.component';
import { UserContactAdminComponent } from './pages/user-contact-admin/user-contact-admin.component';

export const routes: Routes = [
  {
    path: '',
    component: PortfolioHomeComponent,
    title: 'Prateek Mishra — Frontend Software Engineer | Angular, TypeScript, Web Security',
  },
  {
    path: 'usercontact',
    component: UserContactAdminComponent,
    title: 'Recruiter Inquiries Admin | Prateek Mishra',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
