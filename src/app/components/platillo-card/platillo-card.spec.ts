import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlatilloCard } from './platillo-card';

describe('PlatilloCard', () => {
  let component: PlatilloCard;
  let fixture: ComponentFixture<PlatilloCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlatilloCard],
    }).compileComponents();

    fixture = TestBed.createComponent(PlatilloCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
