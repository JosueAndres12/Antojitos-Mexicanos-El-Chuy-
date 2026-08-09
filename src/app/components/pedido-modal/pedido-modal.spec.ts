import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PedidoModal } from './pedido-modal';

describe('PedidoModal', () => {
  let component: PedidoModal;
  let fixture: ComponentFixture<PedidoModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PedidoModal],
    }).compileComponents();

    fixture = TestBed.createComponent(PedidoModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
