import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { ItemsListComponent } from './items-list/items-list';
import { ItemDetailsComponent } from './item-details/item-details';
import { ItemFormComponent } from './item-form/item-form';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'items', pathMatch: 'full' },

      { path: 'items', component: ItemsListComponent },
      { path: 'items/:id', component: ItemDetailsComponent },

      { path: 'add-item', component: ItemFormComponent }
    ]
  }
];
