# Catalina Díaz Couselo — Portfolio 2026

Versión de publicación, basada en la V106 responsive aprobada. Sitio estático en HTML, CSS y JavaScript, sin compilación ni dependencias de npm para publicar. La estructura visual, las interacciones y los textos se conservan; los recursos que estaban embebidos se extrajeron a archivos independientes sin recomprimirlos.

## Estructura

- `index.html`: entrada única del sitio y navegación interna por fragmentos (`#projects`, `#about-me`, etc.).
- `css/style.css`: estilos originales en orden, incluyendo responsive V105/V106.
- `js/`: 13 scripts, en el orden de ejecución original. `portfolio.js` contiene la lógica principal; `loader.js` controla la carga inicial.
- `assets/images/`: 194 imágenes WebP/JPEG únicas; las imágenes idénticas se reutilizan.
- `assets/video/`: Brutal y El Gran Dictador (MP4 originales de V106).
- `assets/models/laboratorio.glb`: modelo 3D con recursos internos.
- `.nojekyll`: permite servir el sitio estático directamente en GitHub Pages.

## Publicación en GitHub Pages

1. Descomprimí el ZIP. Subí **el contenido de la carpeta**, no el ZIP, ni una carpeta contenedora adicional. `index.html`, `css`, `js`, `assets` y `.nojekyll` deben quedar en la raíz de la rama elegida. No es necesario instalar nada.
2. Si estás reemplazando una versión anterior, comprobá que el `index.html` y las carpetas nuevas estén en el lugar correcto. Conservá una copia de la versión anterior.
3. En GitHub, abrí Settings → Pages → Build and deployment. Seleccioná Deploy from a branch, rama `main` (o la rama que uses) y carpeta `/ (root)`. Guardá.
4. Abrí el enlace que GitHub Pages muestre una vez realizado el despliegue. Las rutas de recursos son relativas, por lo que también funcionan bajo una ruta de repositorio.

Si la carga manual tiene límites de cantidad de archivos, subilos en tandas respetando las carpetas, o utilizá GitHub Desktop. Ningún archivo individual de este paquete supera 25 MB.

## Prueba local (opcional)

Desde la carpeta que contiene `index.html`, ejecutá `python3 -m http.server 8000` (en Windows, `py -m http.server 8000`). Abrí `http://localhost:8000`. Conviene usar un servidor HTTP para comprobar el modelo 3D y el formulario, en vez de abrir el HTML como archivo local.

## Servicios externos que ya utilizaba la V106

- El visor 3D usa model-viewer 4.1.0 desde jsDelivr; el GLB sí está incluido localmente. Requiere conexión a internet para cargar esa biblioteca.
- Los prototipos Figma enlazados o incrustados requieren conexión y permisos públicos adecuados.
- El formulario de contacto utiliza FormSubmit; puede requerir confirmar/activar el correo de destino la primera vez. No se realizó ningún envío de prueba.
- Los enlaces externos (redes, correo, etc.) se conservaron.

## Verificación

Se verificó la sintaxis de todos los archivos JavaScript, las referencias a recursos locales, la integridad del contenedor GLB, la validez de los vídeos y que todos los archivos estén incluidos. No se pudo realizar una prueba de navegación completa en Chromium por restricciones del entorno. Después de publicar, comprobar el home, biblioteca, fichas, vídeos, visor 3D, formulario y responsive en un móvil real. No se modificó ni se publicó ningún repositorio desde esta entrega.
