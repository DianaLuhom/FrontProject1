import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ItemCardComponent } from '../item-card/item-card';
import { Advice } from '../shared/models/advice.model';
import { DataService } from '../shared/data.service';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ItemCardComponent],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.css']
})
export class ItemsListComponent implements OnInit, OnDestroy {

  items: Advice[] = [];
  searchText: string = '';

  private subscription!: Subscription;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.subscription = this.dataService.items$.subscribe(data => {
      this.items = data;
    });
  }

  onSearch(): void {
    this.dataService.filterItems(this.searchText);
  }

  onItemSelected(item: Advice): void {
    console.log('Обраний елемент:', item);
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
