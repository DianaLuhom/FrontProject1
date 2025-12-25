import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Advice } from './models/advice.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private items: Advice[] = [
    {
      id: 1,
      title: 'Плануйте свій день',
      description: 'Складіть список справ на ранок.',
      category: 'Організація',
      image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe'
    },
    {
      id: 2,
      title: 'Пийте більше води',
      description: 'Регулярне споживання води покращує самопочуття.',
      category: 'Здоровʼя',
      image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504'
    },
    {
      id: 3,
      title: 'Провітрюйте кімнату',
      description: 'Свіже повітря допомагає краще концентруватися.',
      category: 'Побут',
      image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb'
    }
  ];

  private itemsSubject = new BehaviorSubject<Advice[]>(this.items);
  items$ = this.itemsSubject.asObservable();


  getItems(): Observable<Advice[]> {
    return of(this.items);
  }


  filterItems(searchText: string): void {
    const filtered = this.items.filter(item =>
      item.title.toLowerCase().includes(searchText.toLowerCase())
    );
    this.itemsSubject.next(filtered);
  }
}
