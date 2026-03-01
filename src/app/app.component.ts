import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="min-h-screen flex flex-col bg-white">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: []
})
export class AppComponent {}
