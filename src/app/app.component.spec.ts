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

  it('should render bodydata when the logical function is false', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    app.showBodydata_ = false;
    fixture.detectChanges();

    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(app.useBodydata_()).toBeFalse();
    expect(app.tableData).toBe(app.bodydata);
    expect(rows.length).toBe(3);
    expect(rows[0].textContent).toContain('Anna Kovács');
  });

  it('should render bodydata_ when the logical function is true', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    app.showBodydata_ = true;
    fixture.detectChanges();

    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(app.useBodydata_()).toBeTrue();
    expect(app.tableData).toBe(app.bodydata_);
    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain('Dóra Kiss');
  });

  it('should remove the selected row from the active table source', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    app.showBodydata_ = true;

    app.deleteRow(0);
    fixture.detectChanges();

    expect(app.bodydata_.length).toBe(1);
    expect(app.bodydata_[0]['name']).toBe('Endre Varga');
    expect(app.bodydata.length).toBe(3);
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
