import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Advice } from '../shared/models/advice.model';
import { ShortTextPipe } from '../shared/pipes/short-text.pipe';
import { HoverHighlightDirective } from '../shared/directives/hover-highlight.directive';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ShortTextPipe,
    HoverHighlightDirective
  ],
  templateUrl: './item-card.html',
  styleUrls: ['./item-card.css']
})
export class ItemCardComponent {
  @Input() item!: Advice;
}
