import { Component, Input, OnChanges } from '@angular/core';
import { StatsResponse } from '../../../../models/stats.model';

@Component({
  selector: 'app-visits-chart',
  templateUrl: './visits-chart.component.html',
  styleUrls: ['./visits-chart.component.scss'],
  standalone: false
})
export class VisitsChartComponent implements OnChanges {
  @Input() stats!: StatsResponse;
  
  maxVisits = 0;

  ngOnChanges() {
    if (this.stats) {
      this.maxVisits = Math.max(
        this.stats.todayVisits,
        this.stats.weekVisits,
        this.stats.monthVisits
      ) || 1; // Prevent division by zero
    }
  }

  getBarHeight(value: number): number {
    return (value / this.maxVisits) * 100;
  }
}
