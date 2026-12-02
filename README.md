# mijal.org — sitio de Mijal Iastrebner

Sitio estático (HTML + React vía CDN), sin paso de compilación. Bilingüe ES/EN.

## Estructura

```
index.html              Página principal
colors_and_type.css     Colores y tipografía de la marca (Lato)
site/                   Secciones del sitio (componentes .jsx)
  MujeresEnRojo.jsx     Sección del proyecto Mujeres en Rojo
assets/                 Imágenes y logos
fonts/                  Tipografía Lato
```

## Publicar con GitHub Pages

1. Subí todo el contenido de esta carpeta a la raíz del repositorio (`index.html` tiene que quedar en la raíz).
2. En el repositorio: **Settings › Pages › Build and deployment**, elegí **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
3. Para usar el dominio propio, escribí `mijal.org` en **Custom domain** y configurá el DNS como indica GitHub.

## Probar en tu computadora

Los componentes se cargan por archivo, así que la página no funciona si se abre con doble clic. Desde esta carpeta:

```
python3 -m http.server 8000
```

y abrí http://localhost:8000.
