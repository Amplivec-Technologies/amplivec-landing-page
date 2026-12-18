# Amplivec Technologies

&nbsp;
Sitio web institucional de Amplivec Technologies que presenta su comunidad, productos, servicios profesionales, misión, visión y valores.

## Arquitectura

&nbsp;
Sitio estático que usa HTML, CSS y JavaScript nativo, con Bootstrap 5.3.3 y Bootstrap Icons 1.11.3. No requiere instalar dependencias ni compilar el código.

| Ruta                   | Responsabilidad                                         |
| ---------------------- | ------------------------------------------------------- |
| `index.html`           | Estructura y contenido institucional.                   |
| `partials/`            | Fragmentos HTML de la navegación y el pie de página.    |
| `js/load-partials.js`  | Carga los fragmentos indicados mediante `data-include`. |
| `css/variables.css`    | Paleta de marca compartida.                             |
| `css/style.css`        | Estilos de la página y sus componentes.                 |
| `img/` y `favicon.ico` | Recursos gráficos.                                      |
| `CNAME`                | Dominio personalizado de GitHub Pages.                  |

El cargador solicita los fragmentos en paralelo mediante `fetch()`, con rutas relativas a la página.
Si falla una solicitud, registra el error en la consola y permite que las demás se completen.

La configuración de formato del proyecto está en `.vscode/settings.json` y sigue los estándares de
[amplivec-skills](https://github.com/Amplivec-Technologies/amplivec-skills).

## Setup

&nbsp;
El proyecto es una web estática, pero debe ejecutarse mediante un servidor local debido al funcionamiento de sus scripts JavaScript.
Desde el directorio raíz del proyecto, ejecutar:

```bash
python3 -m http.server
```

&nbsp;
El sitio estará disponible en:

```text
http://localhost:8000
```

&nbsp;
También es posible acceder desde otro dispositivo conectado a la misma red reemplazando `IP` por la dirección IP local del equipo:

```text
http://IP:8000
```

## Deploy

| Servicio     | Responsabilidad                                                                     |
| ------------ | ----------------------------------------------------------------------------------- |
| GoDaddy      | Registro y renovación de `amplivec.com`; delegación del DNS a Cloudflare.           |
| Cloudflare   | Administración de la zona DNS de `amplivec.com` en la cuenta de Amplivec.           |
| GitHub Pages | Alojamiento y publicación de la landing page estática en `amplivec.com`.            |
| Mailtrap     | Servicio de correo y validación de dominio mediante los registros DNS que solicita. |

&nbsp;
La cuenta Amplivec de Cloudflare administra de forma centralizada los subdominios de `amplivec.com`. Cada producto conserva su independencia tecnológica y funcional: puede elegir su alojamiento, stack y proceso de despliegue.

&nbsp;
Usá `<producto>.amplivec.com` para el frontend y `<producto>-api.amplivec.com` para el backend. Estos nombres son ejemplos de la convención y no representan subdominios confirmados:

| Producto    | Frontend                   | Backend                        |
| ----------- | -------------------------- | ------------------------------ |
| FísicaMente | `fisicamente.amplivec.com` | `fisicamente-api.amplivec.com` |
| Membriana   | `membriana.amplivec.com`   | `membriana-api.amplivec.com`   |

