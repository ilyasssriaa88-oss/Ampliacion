import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('debe crear el componente correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('debe mostrar cuatro categorías', () => {
    expect(component.categorias.length).toBe(4);
  });

  it('debe tener los nombres de las categorías correctos', () => {
    const nombres = component.categorias.map(categoria => categoria.nombre);

    expect(nombres).toEqual([
      'Camisetas',
      'Sudaderas',
      'Pantalones',
      'Chaquetas'
    ]);
  });

  it('todas las categorías deben tener una imagen', () => {
    component.categorias.forEach(categoria => {
      expect(categoria.imagen).toBeTruthy();
      expect(categoria.imagen).toContain('https://');
    });
  });
});