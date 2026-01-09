import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fastfood } from './fastfood';

describe('Fastfood', () => {
  let component: Fastfood;
  let fixture: ComponentFixture<Fastfood>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fastfood]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fastfood);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
