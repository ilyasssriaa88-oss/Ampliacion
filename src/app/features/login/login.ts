import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  correo = '';
contrasena = '';
  iniciarSesion() {
    alert('Bienvenido a URBAN STYLE, ' + this.correo);

    this.correo = '';
this.contrasena = '';  }

}