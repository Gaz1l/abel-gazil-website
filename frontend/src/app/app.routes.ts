import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('C:/Users/Abel Gazil/Projects/abel-gazil-website/frontend/src/app/views/home/home.component')
        .then(m => m.HomeComponent)
  },
  {
    path: 'empresa',
    loadComponent: () =>
      import('C:/Users/Abel Gazil/Projects/abel-gazil-website/frontend/src/app/views/about/about.component')
        .then(m => m.AboutComponent)
  },
  {
    path: 'servicos',
    loadComponent: () =>
      import('C:/Users/Abel Gazil/Projects/abel-gazil-website/frontend/src/app/views/services/services.component')
        .then(m => m.ServicesComponent)
  },
  {
    path: 'materiais',
    loadComponent: () =>
      import('C:/Users/Abel Gazil/Projects/abel-gazil-website/frontend/src/app/views/materials/materials.component')
        .then(m => m.MaterialsComponent)
  },
  {
    path: 'projetos',
    loadComponent: () =>
      import('C:/Users/Abel Gazil/Projects/abel-gazil-website/frontend/src/app/views/projects/projects.component')
        .then(m => m.ProjectsComponent)
  },
  {
    path: 'contactos',
    loadComponent: () =>
      import('C:/Users/Abel Gazil/Projects/abel-gazil-website/frontend/src/app/views/contact/contact.component')
        .then(m => m.ContactComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
