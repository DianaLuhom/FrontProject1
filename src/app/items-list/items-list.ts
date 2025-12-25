import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Observable } from 'rxjs';

import { DataService } from '../shared/data.service';
import { Advice } from '../shared/models/advice.model';
import { ItemCardComponent } from '../item-card/item-card';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ItemCardComponent
  ],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.css']
})
export class ItemsListComponent {

  items$: Observable<Advice[]>;
  searchText = '';

  constructor(private dataService: DataService) {
    this.items$ = this.dataService.items$;
  }

  onSearch(): void {
    this.dataService.filterItems(this.searchText);
  }
}
