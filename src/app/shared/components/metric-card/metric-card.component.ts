import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-metric-card',
  templateUrl: './metric-card.component.html',
  styleUrls: ['./metric-card.component.scss'],
  standalone: false
})
export class MetricCardComponent {
  @Input() label: string = '';
  @Input() value: number | string | null = 0;
}
