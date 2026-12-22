import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SummaryCardComponent } from './components/summary-card/summary-card.component';
import { SummaryItem } from './models/summary-item.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SummaryCardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'expense-tracker';

  items: SummaryItem[] = [
    { label: 'Income', amount: 1000 },
    { label: 'Expenses', amount: 500 },
    { label: 'Balance', amount: 500 }
  ];

}
