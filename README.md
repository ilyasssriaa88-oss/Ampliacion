# URBAN STYLE – Tienda de ropa online

## 1. Descripción del proyecto

URBAN STYLE es una aplicación web desarrollada con Angular que simula una tienda online de ropa urbana. Su objetivo es ofrecer una experiencia sencilla e intuitiva para consultar diferentes prendas de vestir, conocer sus precios y descubrir las ofertas disponibles.

La aplicación cuenta con diferentes apartados para facilitar la navegación y permitir al usuario explorar el catálogo de productos.

## 2. Tecnologías utilizadas

Para desarrollar este proyecto se han utilizado las siguientes tecnologías:

- **Angular 22:** framework utilizado para desarrollar la aplicación.
- **TypeScript:** lenguaje utilizado para programar los componentes y funcionalidades.
- **HTML:** estructura de las diferentes páginas.
- **CSS:** diseño y estilos visuales.
- **Vitest:** herramienta utilizada para realizar las pruebas unitarias.
- **Visual Studio Code:** entorno de desarrollo.

## 3. Estructura del proyecto

El proyecto está organizado mediante componentes y carpetas para facilitar su mantenimiento.

- `core`: contiene los modelos y servicios principales.
- `features`: contiene las páginas principales de la aplicación.
- `shared`: contiene componentes reutilizables.
- `app.routes.ts`: configura las rutas de navegación.
- `app.html`: contiene la estructura principal de la aplicación.
- `app.css`: contiene los estilos generales.

## 4. Apartados de la aplicación

### Inicio
Página principal de URBAN STYLE. Presenta la tienda y muestra las principales categorías de ropa.

### Productos
Muestra el catálogo completo de prendas disponibles, incluyendo imágenes, nombres, descripciones y precios.

También incorpora:
- Buscador por nombre de producto.
- Filtro por categoría.
- Filtro por precio máximo.
- Botón para limpiar los filtros.

### Ofertas
Apartado donde se muestran los productos que tienen promociones especiales.

### Contacto
Incluye un formulario para que los usuarios puedan introducir sus datos y enviar consultas.

### Login
Contiene un formulario de inicio de sesión con campos para correo electrónico y contraseña.

Al iniciar sesión se muestra un mensaje de bienvenida y se limpian los campos.

### Ayuda
Incluye una guía para explicar el funcionamiento de la tienda.

También permite abrir la ventana de impresión del navegador para guardar la guía en formato PDF.

## 5. Componentes reutilizables

La aplicación utiliza diferentes componentes compartidos para evitar repetir código:

- Tarjeta de producto.
- Tarjeta de oferta.
- Tarjeta de categoría.
- Botón de compra.

Estos componentes permiten organizar mejor la interfaz y reutilizar elementos en diferentes páginas.

## 6. Servicios y datos

Se utiliza un servicio llamado `ProductoService` para gestionar la información de los productos.

Cada producto contiene los siguientes datos:

- Identificador.
- Nombre.
- Precio.
- Categoría.
- Imagen.
- Descripción.
- Estado de oferta.

El servicio permite obtener todos los productos, consultar las ofertas y buscar productos por su identificador.

## 7. Pruebas unitarias

Se han desarrollado pruebas unitarias utilizando Vitest.

Las pruebas de Login comprueban:
- Que el componente se crea correctamente.
- Que los campos comienzan vacíos.
- Que se muestra el mensaje de bienvenida.
- Que los campos se limpian después de iniciar sesión.

Las pruebas de Home comprueban:
- Que el componente se crea correctamente.
- Que existen cuatro categorías.
- Que los nombres de las categorías son correctos.
- Que todas las categorías tienen una imagen.

Para ejecutar las pruebas:

```bash
ng test
```

## 8. Instalación y ejecución

Para ejecutar el proyecto en otro ordenador es necesario tener instalado Node.js y Angular CLI.

Primero, descargar o clonar el proyecto y acceder a su carpeta desde la terminal.

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
ng serve
```

Abrir el navegador y acceder a:

```text
http://localhost:4200/
```

## 9. Compilación

Para generar la versión de producción:

```bash
ng build
```

Los archivos generados se guardarán dentro de la carpeta `dist`.

## 10. Conclusión

URBAN STYLE es un proyecto desarrollado para poner en práctica los conocimientos adquiridos sobre Angular, TypeScript, componentes, servicios, navegación mediante rutas y pruebas unitarias.

Durante su desarrollo se han trabajado aspectos como la reutilización de componentes, la organización del código, la búsqueda y filtrado de productos y la creación de una interfaz visual sencilla y funcional.