# Portfolio — instalación y mantenimiento

## Publicar en GitHub
1. Descomprimir el ZIP y copiar la carpeta `docs/` y los documentos de mantenimiento a la raíz de `portfolio-luciano-kremer`. Conservar el README actual o integrar el contenido de `README_PORTFOLIO.md`.
2. Commit y push a `main`.
3. En GitHub: Settings → Pages → Build and deployment → Deploy from a branch → main → /docs → Save.
4. Revisar el despliegue en Actions y abrir https://lucianoakremer.github.io/portfolio-luciano-kremer/ antes de compartirlo. El enlace solo funcionará tras activar Pages y completar el despliegue.

## Vista previa local
Desde la raíz: `python -m http.server 8000 --directory docs` y abrir http://localhost:8000/. También se puede abrir index.html directamente.

## Ampliación
Las páginas `docs/index.html` y `docs/es.html` son HTML estático, sin dependencias. Para agregar un proyecto, copiar un bloque `article.project` en ambas páginas, con el mismo ID único y uno de los tipos `professional`, `personal`, `academic`. Usar `CASE_STUDY_TEMPLATE.md` para organizar el contenido. Guardar evidencias autorizadas en `docs/media/<id>/` y añadir enlaces relativos a capturas, diagramas, páginas de detalle y demos. Mantener la paridad de idiomas. Revisar enlaces, filtros y navegación móvil después de cambios.

## Revisión de publicación
Separar trabajo profesional, académico y personal. Revisar código, arquitectura, resultados y pruebas antes de hacer afirmaciones. Usar datos sintéticos y capturas recreadas para trabajos de clientes. No publicar código propietario, documentos internos, nombres de clientes sin autorización, datos productivos, credenciales, claves ni hostnames. Confirmar autorización de métricas agregadas. Incorporar el CV solo tras revisar datos de contacto y autorizar su publicación.
