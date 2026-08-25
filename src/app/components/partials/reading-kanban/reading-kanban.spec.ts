import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReadingKanban } from './reading-kanban';

describe('ReadingKanban', () => {
  let component: ReadingKanban;
  let fixture: ComponentFixture<ReadingKanban>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReadingKanban],
    }).compileComponents();

    fixture = TestBed.createComponent(ReadingKanban);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
