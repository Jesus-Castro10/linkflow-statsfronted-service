import { Component, ChangeDetectorRef } from '@angular/core';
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

  constructor(private statsService: StatsService, private cdr: ChangeDetectorRef) { }

  onSearch(code: string) {
    if (!code) return;

    this.loading = true;
    this.error = false;
    this.stats = null;
    this.cdr.detectChanges();

    this.statsService.getStats(code).subscribe({
      next: (data: StatsResponse) => {
        console.log('Stats data:', data);
        this.stats = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching stats:', err);
        this.error = true;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
}
