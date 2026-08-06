import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadingItems } from './reading-items';

describe('ReadingItems', () => {
  let component: ReadingItems;
  let fixture: ComponentFixture<ReadingItems>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReadingItems],
    }).compileComponents();

    fixture = TestBed.createComponent(ReadingItems);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
