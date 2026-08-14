import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadingItem } from './reading-item';

describe('ReadingItem', () => {
  let component: ReadingItem;
  let fixture: ComponentFixture<ReadingItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReadingItem],
    }).compileComponents();

    fixture = TestBed.createComponent(ReadingItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
