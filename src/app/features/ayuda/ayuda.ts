import { Component } from '@angular/core';

@Component({
  selector: 'app-ayuda',
  imports: [],
  templateUrl: './ayuda.html',
  styleUrl: './ayuda.css'
})
export class Ayuda {

  descargarPDF(): void {

    const contenido = `
      URBAN STYLE - CENTRO DE AYUDA

      1. INICIO
      En la página principal puedes conocer nuestra tienda y descubrir las categorías de ropa.

      2. PRODUCTOS
      En el apartado Productos puedes consultar todas las prendas disponibles, sus imágenes, descripciones y precios.

      3. BUSCADOR
      Puedes escribir el nombre de una prenda en el buscador para encontrarla rápidamente.

      4. FILTROS
      Puedes filtrar los productos por categoría y establecer un precio máximo.

      5. OFERTAS
      En esta sección encontrarás los productos que tienen promociones especiales.

      6. CONTACTO
      Puedes enviar un mensaje mediante el formulario de contacto indicando tu nombre, correo electrónico y consulta.

      7. LOGIN
      Puedes introducir tu correo electrónico y contraseña en el formulario de acceso.

      8. LIMPIAR FILTROS
      El botón Limpiar filtros permite recuperar todos los productos del catálogo.

      URBAN STYLE - Tu tienda de moda urbana.
    `;

    const ventana = window.open('', '_blank');

    if (ventana) {
      ventana.document.write(`
        <html>
          <head>
            <title>Ayuda URBAN STYLE</title>
            <style>
              body {
                font-family: Arial, sans-serif;
                padding: 40px;
                line-height: 1.7;
                color: #222;
              }
              h1 {
                text-align: center;
                color: #111;
              }
              pre {
                white-space: pre-wrap;
                font-family: Arial, sans-serif;
                font-size: 14px;
              }
            </style>
          </head>
          <body>
            <h1>URBAN STYLE</h1>
            <pre>${contenido}</pre>
            <script>
              window.onload = function() {
                window.print();
              };
            <\/script>
          </body>
        </html>
      `);

      ventana.document.close();
    }
  }

}