import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Notification {
  id: number;
  event: string;
  source: string;
  message: string;
  payload: string;
  receivedAt: Date;
  processedAt?: Date;
  status: string;
}

export interface NotificationStats {
  total: number;
  processed: number;
  pending: number;
  failed: number;
  bySource: { [key: string]: number };
}

interface NotificationStatsResponse {
  total?: number;
  processed?: number;
  pending?: number;
  failed?: number;
  bySource?: { [key: string]: number };
  TotalNotifications?: number;
  KafkaNotifications?: number;
  RabbitMQNotifications?: number;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private readonly API_URL = 'https://localhost:5000/alert-service/api/Notifications';

  constructor(private http: HttpClient) { }

  getAllNotifications(): Observable<Notification[]> {
    return this.http.get<Notification[]>(this.API_URL);
  }

  getNotificationById(id: number): Observable<Notification> {
    return this.http.get<Notification>(`${this.API_URL}/${id}`);
  }

  getNotificationsBySource(source: string): Observable<Notification[]> {
    console.log(`${this.API_URL}/source/${source}`)
    return this.http.get<Notification[]>(`${this.API_URL}/source/${source}`);
  }

  getNotificationStats(): Observable<NotificationStats> {
    return this.http.get<NotificationStatsResponse>(`${this.API_URL}/stats`).pipe(
      map((response) => ({
        total: response.total ?? response.TotalNotifications ?? 0,
        processed: response.processed ?? 0,
        pending: response.pending ?? 0,
        failed: response.failed ?? 0,
        bySource: response.bySource ?? {
          Kafka: response.KafkaNotifications ?? 0,
          RabbitMQ: response.RabbitMQNotifications ?? 0
        }
      }))
    );
  }
}
