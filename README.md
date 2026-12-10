# CD Sierra Azul · BS-A1

Web de un club deportivo ficticio hecha con **Angular** y **Bootstrap 5**. Ejercicio BS-A1 (Bootstrap + Angular, nivel fácil) de la Tarea 1 de Diseño de Interfaces Web (DIW), 2.º DAW, IES L'Estació.

## Descripción

La página presenta el club con:
- Un **menú de navegación** fijo que se pliega en móvil.
- Un **carrusel** de portada con mensajes del club.
- Las **tarjetas de deportes** con precio, edades y aviso de plazas limitadas.
- Una **tabla de horarios** con filtro por deporte.
- Un **formulario de inscripción** con validación.
- Un **pie de página** con contacto y redes sociales.

Todo el diseño es responsive (móvil, tablet y escritorio) gracias a la rejilla y los componentes de Bootstrap.

## Tecnologías

- Angular 22 (componentes standalone, señales y control flow `@for` / `@if`)
- Bootstrap 5.3 (CSS y JavaScript instalados con npm)
- TypeScript
- Node.js, npm y Angular CLI

## Instalación y ejecución

1. Clona el repositorio:
   ```bash
   git clone https://github.com/Cristian82-a/bs-a1-timoftesanchez.git
   ```
2. Entra en la carpeta:
   ```bash
   cd bs-a1-timoftesanchez
   ```
3. Instala las dependencias:
   ```bash
   npm install
   ```
4. Arranca el servidor de desarrollo:
   ```bash
   npm start
   ```
   (Si tienes Angular CLI instalado de forma global, también puedes usar `ng serve`).
5. Abre en el navegador `http://localhost:4200`.

## Integración de Bootstrap

Bootstrap se ha instalado con `npm install bootstrap` y se ha registrado en `angular.json`:
- En `styles`: `node_modules/bootstrap/dist/css/bootstrap.min.css`
- En `scripts`: `node_modules/bootstrap/dist/js/bootstrap.bundle.min.js` (necesario para el menú plegable y el carrusel)

## Estructura de componentes

```
src/app/
├── app.ts / app.html           → Componente raíz que une todas las secciones
└── components/
    ├── navbar/                 → Menú de navegación plegable
    ├── hero/                   → Carrusel de portada
    ├── deportes/               → Lista de deportes (componente padre)
    ├── tarjeta-deporte/        → Tarjeta de un deporte (componente hijo)
    ├── horarios/               → Tabla de horarios con filtro
    ├── inscripcion/            → Formulario de inscripción validado
    └── footer/                 → Contacto, redes sociales y copyright
```

Cada componente tiene su lógica (`.ts`), su plantilla (`.html`) y sus estilos encapsulados (`.css`), y se ha creado con `ng generate component`.

| Componente | Conceptos de Angular utilizados | Componentes de Bootstrap |
|---|---|---|
| Navbar | `@for`, `[href]` | navbar, collapse |
| Hero | `@for` con `$index` y `$first`, `[class.active]`, `[attr.*]` | carousel |
| Deportes | `@for`, paso de datos al hijo con `[deporte]` | grid (`row-cols-*`) |
| TarjetaDeporte | `input.required()`, interfaz TypeScript, `@if` | card, badge |
| Horarios | `signal()`, `computed()`, `(click)`, `@empty` | table, table-responsive, buttons |
| Inscripcion | `FormsModule`, `[(ngModel)]`, `(ngSubmit)`, validación, `@if` | forms, validation, alert |
| Footer | `@for`, `[href]` | grid, utilidades de color |

## Diseño responsive

- **Móvil:** el menú se pliega en un botón de hamburguesa, las tarjetas y las columnas del footer se apilan y la tabla de horarios se desplaza en horizontal.
- **Tablet (`md`):** las tarjetas de deportes pasan a 2 columnas y el formulario a 2 columnas.
- **Escritorio (`lg`):** el menú se muestra completo y las tarjetas pasan a 4 columnas.

## Uso de inteligencia artificial

En este proyecto he usado **Claude (Anthropic)** como asistente para:
- Planificar la estructura de componentes.
- Generar y revisar parte del código de Angular y de las clases de Bootstrap.
- Resolver errores durante el desarrollo.
- Redactar este README y la memoria.

He revisado, probado y entendido todo el código antes de incluirlo en el proyecto.

## Autor

**Cristian Timofte Sánchez** · critimsan@alu.edu.gva.es · [GitHub](https://github.com/Cristian82-a)

> El club, los datos de contacto, los horarios y los precios son ficticios. Las imágenes del carrusel son marcadores de posición de placehold.co.