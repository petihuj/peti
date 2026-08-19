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

  bodydata_: Record<string, string>[] = [
    { name: 'Dóra Kiss', city: 'Pécs', role: 'Guest' },
    { name: 'Endre Varga', city: 'Győr', role: 'Viewer' }
  ];

  /** Set this (or change useBodydata_()) to switch the table source. */
  showBodydata_ = false;

  /**
   * Logical function that chooses the table source.
   * true  -> bodydata_
   * false -> bodydata
   */
  useBodydata_(): boolean {
    return this.showBodydata_;
  }

  get tableData(): Record<string, string>[] {
    return this.useBodydata_() ? this.bodydata_ : this.bodydata;
  }

  /**
   * Angular's keyvalue pipe sorts keys alphabetically by default.
   * Returning 0 keeps the original property order so columns stay aligned.
   */
  keepOrder = (): number => 0;

  get columns(): string[] {
    const firstRow = this.tableData[0];
    return firstRow ? Object.keys(firstRow) : [];
  }

  toggleSource(event: Event): void {
    this.showBodydata_ = (event.target as HTMLInputElement).checked;
  }

  deleteRow(index: number): void {
    const rows = this.tableData;
    if (index < 0 || index >= rows.length) {
      return;
    }

    rows.splice(index, 1);
  }
}
