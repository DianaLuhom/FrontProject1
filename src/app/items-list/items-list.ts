import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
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
export class ItemsListComponent implements OnInit {

  adviceList: Advice[] = [];
  filteredList: Advice[] = [];
  searchText: string = '';

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.adviceList = this.dataService.getItems();
    this.filteredList = this.adviceList;
  }

  onItemSelected(item: Advice): void {
    console.log('Обраний елемент:', item);
  }

  filterList(): void {
    this.filteredList = this.adviceList.filter(item =>
      item.title.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}
