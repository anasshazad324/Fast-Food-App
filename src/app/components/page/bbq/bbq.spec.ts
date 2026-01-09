import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bbq } from './bbq';

describe('Bbq', () => {
  let component: Bbq;
  let fixture: ComponentFixture<Bbq>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bbq]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Bbq);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
