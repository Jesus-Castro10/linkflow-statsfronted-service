import { Component, Input } from '@angular/core';
import { StatsResponse } from '../../../../models/stats.model';

@Component({
  selector: 'app-stats-overview-card',
  templateUrl: './stats-overview-card.component.html',
  styleUrls: ['./stats-overview-card.component.scss'],
  standalone: false
})
export class StatsOverviewCardComponent {
  @Input() stats!: StatsResponse;
}
