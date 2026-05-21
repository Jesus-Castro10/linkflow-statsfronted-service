import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-activity-timeline',
  templateUrl: './activity-timeline.component.html',
  styleUrls: ['./activity-timeline.component.scss'],
  standalone: false
})
export class ActivityTimelineComponent {
  @Input() visits: string[] = [];
}
