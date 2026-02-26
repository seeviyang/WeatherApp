import { Component } from '@angular/core';
import { WeatherService } from '../weather.service';

@Component({
  selector: 'app-search',
  template: `
    <div class="card">
      <h3>Search City</h3>
      <input [(ngModel)]="city" placeholder="City name" />
      <button (click)="search()">Search</button>
  <button (click)="useMyLocation()" style="margin-left:8px">Use my location</button>

      <div *ngIf="weather">
        <h4>{{ weather.name }} — {{ weather.sys?.country }}</h4>
        <p>Temperature: {{ weather.main?.temp }} °C</p>
        <p>Weather: {{ weather.weather[0]?.description }}</p>
        <button (click)="saveFavorite()">Save to favorites</button>
      </div>

      <div *ngIf="error" style="color:red">{{ error }}</div>
    </div>
  `
})
export class SearchComponent {
  city = '';
  weather: any = null;
  error = '';

  constructor(private weatherService: WeatherService) {}

  search() {
    this.error = '';
    this.weatherService.getWeather(this.city).subscribe({
      next: (res) => this.weather = res,
      error: (err) => this.error = err.error?.message || 'Error fetching weather'
    });
  }

  useMyLocation() {
    this.error = '';
    if (!navigator.geolocation) {
      this.error = 'Geolocation is not supported by your browser.';
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        this.weatherService.getWeatherByCoords(lat, lon).subscribe({
          next: (res) => this.weather = res,
          error: (err) => this.error = err.error?.message || 'Error fetching weather by location'
        });
      },
      (err) => {
        this.error = 'Unable to retrieve your location: ' + (err.message || err.code);
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  }

  saveFavorite() {
    if (!this.weather) return;
    this.weatherService.addFavorite({ city: this.weather.name }).subscribe({
      next: () => alert('Saved'),
      error: () => alert('Failed to save')
    });
  }
}
