import { TestBed } from '@angular/core/testing';

import { ReadingItems } from './reading-items';

describe('ReadingItems', () => {
  let service: ReadingItems;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReadingItems);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
