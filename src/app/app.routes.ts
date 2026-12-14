import { Routes } from '@angular/router';
import { LandingPage } from './pages/landing-page/landing-page';
import { Imprint } from './pages/imprint/imprint';
import { LegalNotes } from './pages/legal-notes/legal-notes';

/**
 * Application routes: the landing page, the IncuSync case study, the BubblePOP concept, the imprint
 * and the privacy policy.
 * Unknown paths redirect to the landing page.
 */
export const routes: Routes = [
  { path: '', component: LandingPage },
  {
    path: 'projects/incusync',
    loadComponent: () =>
      import('./pages/project-detail/project-detail').then((m) => m.ProjectDetail),
    title: 'PROJECT_DETAIL.TITLE',
  },
  {
    path: 'projects/bubblepop',
    loadComponent: () => import('./pages/bubblepop/bubblepop').then((m) => m.Bubblepop),
    title: 'BUBBLEPOP.TITLE',
  },
  { path: 'imprint', component: Imprint, title: 'IMPRINT.TITLE', data: { noindex: true } },
  { path: 'legal', component: LegalNotes, title: 'PRIVACY_POLICY.TITLE', data: { noindex: true } },
  { path: '**', redirectTo: '' },
];
