import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private base = 'http://localhost:8000/api';
  constructor(private http: HttpClient) {}

  getWeather(city: string): Observable<any> {
    return this.http.get<any>(`${this.base}/weather`, { params: { city } });
  }

  getWeatherByCoords(lat: number, lon: number): Observable<any> {
    return this.http.get<any>(`${this.base}/weather`, { params: { lat: String(lat), lon: String(lon) } });
  }

  addFavorite(payload: { city: string }) {
    return this.http.post<any>(`${this.base}/favorites`, payload);
  }

  getFavorites() {
    return this.http.get<any[]>(`${this.base}/favorites`);
  }

  deleteFavorite(id: string) {
    return this.http.delete(`${this.base}/favorites/${id}`);
  }
}
