import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidePannel } from "./page/side-pannel/side-pannel";
import { Dashboard } from "./page/dashboard/dashboard";
import { Footer } from "./page/footer/footer";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SidePannel, Dashboard, Footer, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('demo-app');
}
