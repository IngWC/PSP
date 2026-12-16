# Starbien – Programa de Soporte a Pacientes (PSP)

Sitio web de una sola página (HTML + CSS + JS, sin dependencias de compilación).

## Estructura

```
index.html          Página principal
css/styles.css      Estilos (paleta Starbien, modo oscuro, responsive)
js/main.js          Interacciones, textos ES/EN y datos de contacto
assets/images/      Logo, fondos del hero y fotos de misión/visión
assets/icons/       Favicon
```

## Secciones

Inicio (foto de Visión y título fijo) · Pilares · Nosotros (Misión y Visión 2030) ·
Servicios (con modal) · Cómo funciona · Valores institucionales · Enlace al formulario ·
Contacto · Footer.

## Datos de contacto

Correo `contacto@pspstarbien.com.co`, dirección Cra 22 # 81-50 (Bogotá) y horario
(L–V 7:30–16:00, sáb 7:30–12:00) están en `index.html`, tanto en el texto visible como
en el bloque `application/ld+json` del `<head>`. Si cambian, actualizar ambos.

Redes sociales: pegar las URL en `CONFIG.socials` (`js/main.js`) y aparecen en el footer.

El formulario de contacto abre el correo del visitante (`mailto:`) con el mensaje
armado. Si se desea envío directo, se puede conectar EmailJS como en Full Services.

## Posicionamiento en Google (SEO)

Incluido: título y descripción, URL canónica, Open Graph/Twitter (`og-image.jpg`),
datos estructurados de negocio local (Schema.org), `robots.txt`, `sitemap.xml`,
`site.webmanifest`, íconos y `.htaccess` (compresión y caché en hosting Apache).

Al publicar en https://www.pspstarbien.com.co :

1. Subir el sitio salvo README.md a `public_html` (incluido `.htaccess`).
2. Activar SSL y descomentar la redirección a `https://www.` en `.htaccess`.
3. Dar de alta el dominio en **Google Search Console** y enviar `sitemap.xml`.
4. En el **Perfil de Empresa de Google** (Maps), poner el sitio web y revisar que la
   dirección y el pin coincidan con los de la página.
5. Si el dominio queda sin `www`, cambiar `https://www.pspstarbien.com.co` en
   `index.html`, `robots.txt` y `sitemap.xml`.

Los textos de servicios y del paso a paso son una propuesta basada en la misión;
validar con el cliente.

El mapa y Cómo llegar buscan la dirección escrita. Confirmar la sede antes de publicar. Se retiraron las coordenadas contradictorias.