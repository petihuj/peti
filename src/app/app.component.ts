import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'peti';

  bodydata: Record<string, string>[] = [
    { name: 'Anna Kovács', city: 'Budapest', role: 'Editor' },
    { name: 'Béla Nagy', city: 'Debrecen', role: 'Reviewer' },
    { name: 'Csilla Tóth', city: 'Szeged', role: 'Admin' }
  ];

  /**
   * Angular's keyvalue pipe sorts keys alphabetically by default.
   * Returning 0 keeps the original property order so columns stay aligned.
   */
  keepOrder = (): number => 0;

  get columns(): string[] {
    const firstRow = this.bodydata[0];
    return firstRow ? Object.keys(firstRow) : [];
  }

  deleteRow(index: number): void {
    if (index < 0 || index >= this.bodydata.length) {
      return;
    }

    this.bodydata.splice(index, 1);
  }
}
