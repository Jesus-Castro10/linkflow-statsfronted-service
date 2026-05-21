import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../shared/shared.module';
import { StatsDashboardRoutingModule } from './stats-dashboard-routing.module';
import { StatsDashboardComponent } from './stats-dashboard.component';
import { HeroHeaderComponent } from './components/hero-header/hero-header.component';
import { SearchPanelComponent } from './components/search-panel/search-panel.component';
import { StatsOverviewCardComponent } from './components/stats-overview-card/stats-overview-card.component';
import { MetricsGridComponent } from './components/metrics-grid/metrics-grid.component';
import { ActivityTimelineComponent } from './components/activity-timeline/activity-timeline.component';
import { VisitsChartComponent } from './components/visits-chart/visits-chart.component';

@NgModule({
  declarations: [
    StatsDashboardComponent,
    HeroHeaderComponent,
    SearchPanelComponent,
    StatsOverviewCardComponent,
    MetricsGridComponent,
    ActivityTimelineComponent,
    VisitsChartComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    StatsDashboardRoutingModule
  ]
})
export class StatsDashboardModule { }
