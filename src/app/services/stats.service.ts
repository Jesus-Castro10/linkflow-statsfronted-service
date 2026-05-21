import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StatsResponse } from '../models/stats.model';
import { APP_CONFIG } from '../core/config/app.config';

@Injectable({
  providedIn: 'root'
})
export class StatsService {
  private baseUrl = APP_CONFIG.API_BASE_URL;
  private endpoint = APP_CONFIG.STATS_ENDPOINT;

  constructor(private http: HttpClient) { }

  getStats(code: string): Observable<StatsResponse> {
    return this.http.get<StatsResponse>(`${this.baseUrl}${this.endpoint}/${code}`);
  }
}
