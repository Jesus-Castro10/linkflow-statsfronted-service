import { Component, Input } from '@angular/core';
import { StatsResponse } from '../../../../models/stats.model';

@Component({
  selector: 'app-metrics-grid',
  templateUrl: './metrics-grid.component.html',
  styleUrls: ['./metrics-grid.component.scss'],
  standalone: false
})
export class MetricsGridComponent {
  @Input() stats!: StatsResponse;
}
