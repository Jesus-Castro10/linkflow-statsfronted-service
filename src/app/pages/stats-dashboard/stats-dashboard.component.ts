import { Component } from '@angular/core';
import { StatsResponse } from '../../models/stats.model';
import { StatsService } from '../../services/stats.service';

@Component({
  selector: 'app-stats-dashboard',
  templateUrl: './stats-dashboard.component.html',
  styleUrls: ['./stats-dashboard.component.scss'],
  standalone: false
})
export class StatsDashboardComponent {
  stats: StatsResponse | null = null;
  loading: boolean = false;
  error: boolean = false;

  constructor(private statsService: StatsService) {}

  onSearch(code: string) {
    if (!code) return;

    // this.loading = true;
    this.error = false;
    this.stats = null;

    this.statsService.getStats(code).subscribe({
      next: (data) => {
        this.stats = data;
        console.log('Stats data:', data);
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }
}
