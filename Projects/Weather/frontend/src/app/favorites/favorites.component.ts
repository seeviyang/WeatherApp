import { Component, OnInit } from '@angular/core';
import { WeatherService } from '../weather.service';

@Component({
  selector: 'app-favorites',
  template: `
    <div class="card">
      <h3>Favorites</h3>
      <ul>
        <li *ngFor="let f of favorites">
          {{ f.city }}
          <button (click)="remove(f.id)">Remove</button>
        </li>
      </ul>
    </div>
  `
})
export class FavoritesComponent implements OnInit {
  favorites: any[] = [];
  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.weatherService.getFavorites().subscribe({
      next: (res) => this.favorites = res,
      error: () => this.favorites = []
    });
  }

  remove(id: string) {
    this.weatherService.deleteFavorite(id).subscribe({
      next: () => this.load(),
      error: () => alert('Failed to remove')
    });
  }
}
