import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BotonComprar } from './boton-comprar';

describe('BotonComprar', () => {
  let component: BotonComprar;
  let fixture: ComponentFixture<BotonComprar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotonComprar],
    }).compileComponents();

    fixture = TestBed.createComponent(BotonComprar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
