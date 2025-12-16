import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Victoria } from './victoria';

describe('Victoria', () => {
  let component: Victoria;
  let fixture: ComponentFixture<Victoria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Victoria]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Victoria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
