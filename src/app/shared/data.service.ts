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
      details: 'Детальне планування дня дозволяє підвищити продуктивність, зменшити стрес та краще контролювати свій час. Рекомендується починати день з найважливіших завдань.',
      category: 'Організація',
      image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe'
    },
    {
      id: 2,
      title: 'Пийте більше води',
      description: 'Регулярне споживання води покращує самопочуття.',
      details: 'Вживання достатньої кількості води сприяє нормальній роботі організму, покращує концентрацію та загальний стан здоровʼя. Рекомендовано пити не менше 1.5–2 літрів води на день.',
      category: 'Здоровʼя',
      image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504'
    },
    {
      id: 3,
      title: 'Провітрюйте кімнату',
      description: 'Свіже повітря допомагає краще концентруватися.',
      details: 'Регулярне провітрювання приміщення знижує рівень вуглекислого газу, покращує самопочуття та підвищує працездатність, особливо під час навчання або роботи.',
      category: 'Побут',
      image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb'
    }
  ];

  private itemsSubject = new BehaviorSubject<Advice[]>(this.items);
  items$ = this.itemsSubject.asObservable();

  getItems(): Observable<Advice[]> {
    return of(this.items);
  }

  getItemById(id: number): Advice | undefined {
    return this.items.find(item => item.id === id);
  }

  filterItems(search: string): void {
    const filtered = this.items.filter(item =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );
    this.itemsSubject.next(filtered);
  }
  addItem(item: any): void {
    const newItem = {
      ...item,
      id: Date.now()
    };

    this.items.push(newItem);
    this.itemsSubject.next(this.items);
  }
}
