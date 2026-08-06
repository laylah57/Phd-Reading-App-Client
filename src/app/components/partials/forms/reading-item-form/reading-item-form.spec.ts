import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadingItemForm } from './reading-item-form';

describe('ReadingItemForm', () => {
  let component: ReadingItemForm;
  let fixture: ComponentFixture<ReadingItemForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReadingItemForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ReadingItemForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
