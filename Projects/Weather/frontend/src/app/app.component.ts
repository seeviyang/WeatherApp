import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="container">
      <header>
        <h1>Minimal Weather Dashboard</h1>
      </header>

      <app-search></app-search>
      <app-favorites></app-favorites>
    </div>
  `
})
export class AppComponent { }
