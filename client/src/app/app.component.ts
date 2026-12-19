import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SummaryCardComponent } from './components/summary-card/summary-card.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,SummaryCardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'expense-tracker';
}
