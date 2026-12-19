import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Login } from './login';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('debe crear el componente correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('debe tener los campos vacíos al comenzar', () => {
    expect(component.correo).toBe('');
    expect(component.contrasena).toBe('');
  });

  it('debe mostrar un mensaje al iniciar sesión', () => {
    const alerta = vi.spyOn(window, 'alert').mockImplementation(() => {});

    component.correo = 'usuario@gmail.com';
    component.contrasena = '123456';

    component.iniciarSesion();

    expect(alerta).toHaveBeenCalledWith(
      'Bienvenido a URBAN STYLE, usuario@gmail.com'
    );

    alerta.mockRestore();
  });

  it('debe limpiar los campos después de iniciar sesión', () => {
    vi.spyOn(window, 'alert').mockImplementation(() => {});

    component.correo = 'usuario@gmail.com';
    component.contrasena = '123456';

    component.iniciarSesion();

    expect(component.correo).toBe('');
    expect(component.contrasena).toBe('');

    vi.restoreAllMocks();
  });
});