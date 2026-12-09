# Despliegue en Hostinger (hosting compartido, Apache/PHP)

1. `npm run build` → genera la carpeta `dist/` (sitio estático + `api/diagnostico.php` + `.htaccess`).
2. Crea `public/api/config.php` a partir de `public/api/config.ejemplo.php` (host SMTP, usuario, contraseña de aplicación de Zoho). **No se sube a git**; al compilar queda copiado en `dist/api/`.
3. En hPanel → Administrador de archivos → `public_html`: sube **el contenido** de `dist/` (incluido el archivo oculto `.htaccess` y `api/config.php`).
4. Dominio `www.puntodequiebre.pro` con SSL activo (el `.htaccess` redirige http→https y sin-www→www).
5. Prueba: abrir `/`, `/crm`, `/aviso-de-privacidad`, enviar el formulario de `/diagnostico` y revisar que llegue el correo.
6. Search Console: dar de alta el dominio y enviar `https://www.puntodequiebre.pro/sitemap-index.xml`.

Requisitos: PHP 7.4+ con OpenSSL y mbstring (vienen activos en Hostinger) y salida SMTP al puerto 465.
