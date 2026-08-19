import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render a table row for each bodydata item', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(3);
  });

  it('should remove the selected row when deleteRow is called', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

    app.deleteRow(1);
    fixture.detectChanges();

    expect(app.bodydata.length).toBe(2);
    expect(app.bodydata[0]['name']).toBe('Anna Kovács');
    expect(app.bodydata[1]['name']).toBe('Csilla Tóth');
  });

  it('should ignore out-of-range delete indexes', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    const before = app.bodydata.length;

    app.deleteRow(-1);
    app.deleteRow(99);

    expect(app.bodydata.length).toBe(before);
  });

  it('should delete the clicked row from the table', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll('tbody button') as NodeListOf<HTMLButtonElement>;
    buttons[0].click();
    fixture.detectChanges();

    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain('Béla Nagy');
  });
});
