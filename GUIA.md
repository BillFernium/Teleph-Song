# Guía paso a paso

## 1. Cuenta y repositorio
Entra en github.com > **Sign up**. Luego **+ > New repository**, nombre poco obvio (ej. `sala-vinilo-83`), marca **Public** > **Create repository**.

## 2. Subir archivos
Descomprime el zip. En el repositorio: **Add file > Upload files**, arrastra los archivos sueltos (no la carpeta) > **Commit changes**.

## 3. GitHub Pages
**Settings > Pages > Source: Deploy from a branch > main > / (root) > Save**.
Tu dirección: `https://USUARIO.github.io/REPOSITORIO/`

## 4. Token
Tu foto > **Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate new token**.
**Repository access:** Only select repositories (solo este). **Permissions:** Contents = Read and write. **Generate token** y cópialo: no se vuelve a mostrar.

## 5. Panel
Abre `.../admin.html`, escribe usuario, repositorio, `main` y token > **Conectar**.
- Álbum: **Crear álbum**, pega un enlace por línea > **Publicar y guardar**.
- Rellenar por ID: pega primero los enlaces, elige MusicBrainz o TheAudioDB, pega el ID (o la dirección de la página del álbum) > **Rellenar datos**. Revisa el orden. TheAudioDB gratis puede devolver datos limitados.
- Radio: pestaña **Radio**, nombre y enlace > **Guardar estación** > **Guardar cambios**.

## 6. Telegram
1. Abre **@BotFather** > `/newbot` > nombre y usuario terminado en `bot`. Guarda en secreto el token que te da.
2. `/newapp` > elige el bot > título, descripción, foto de 640x360, GIF (o `/empty`), tu dirección de Pages y un nombre corto.
3. El enlace queda `https://t.me/TUBOT/nombrecorto`. Compártelo o pégalo en tu grupo.
4. Alternativa: `/setmenubutton` > tu bot > dirección de Pages > texto del botón.
5. Para añadir el bot al grupo: nombre del grupo > **Añadir miembros** > busca tu bot.
6. Enlace a un álbum: `https://t.me/TUBOT/nombrecorto?startapp=album_ID`. El ID está en data.json.

## 7. Instalar sin Telegram
- Android: Chrome > ⋮ > **Instalar app** (o **Añadir a pantalla de inicio**).
- iPhone: Safari > **Compartir** > **Añadir a pantalla de inicio**.
- PC: icono de instalar en la barra de direcciones (Chrome o Edge).

## 8. Actualizar
Sube solo index.html, admin.html, manifest.json, sw.js e iconos. **Nunca vuelvas a subir data.json**: borraría tu contenido.

## 9. Errores comunes
- **401:** token mal copiado o vencido. Crea otro.
- **403:** falta Contents: Read and write.
- **404:** usuario, repositorio o rama mal escritos, o el token no incluye el repositorio.
- **409:** data.json cambió en otro lado. Recarga el panel y repite el cambio.
- **No veo cambios:** espera 1-2 minutos, Ctrl+F5, cierra y abre Telegram. Si sigue, borra los datos del sitio en el navegador (quita el service worker; tendrás que reconectar el panel).
- **No suena:** enlace http, archivo privado, sitio que bloquea o formato no soportado. Usa **Probar enlace**.
- **La radio se corta:** internet débil o servidor caído. Añade un enlace alternativo.
- **Se para con la pantalla apagada:** pasa en Telegram y con YouTube. Prueba la app instalada; en iPhone hay límites del sistema (tampoco funciona el control de volumen).

## Avisos
No compartas tu token. El repositorio es público: cualquiera puede leer data.json. No hay protección por grupo. No se guarda audio en GitHub. Usa contenido propio, libre o con permiso.
