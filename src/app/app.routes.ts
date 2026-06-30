import { Routes } from '@angular/router';
import { Home } from './frontend/home/home';
import { About } from './frontend/about/about';
import { Contact } from './frontend/contact/contact';
import { Project } from './frontend/project/project';
import { Skills } from './frontend/skills/skills';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'project', component: Project },
  { path: 'skills', component: Skills },
  { path: 'contact', component: Contact },
];
