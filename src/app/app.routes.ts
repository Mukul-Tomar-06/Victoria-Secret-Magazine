import { Routes } from '@angular/router';
import { VictoriaComponent } from './victoria/victoria';
import { AboutComponent } from './about/about';
import { ModelComponent } from './model/model';
import { PageNotFound } from './page-not-found/page-not-found';
import { Contact } from './contact/contact';

export const routes: Routes = [
  { path: '', component: VictoriaComponent },
  { path: 'about', component: AboutComponent },
  { path: 'models', component: ModelComponent },
  { path: 'contact', component: Contact },
  {path: '**', component:PageNotFound}
];
