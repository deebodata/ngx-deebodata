import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SparklineDataCell } from './sparkline-data-cell';

describe('SparklineDataCell', () => {
  let component: SparklineDataCell;
  let fixture: ComponentFixture<SparklineDataCell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SparklineDataCell]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SparklineDataCell);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
