# SoffCreative
Sitio web institucional preparado para GitHub Pages.

## Vista local
python3 -m http.server 8000

Abrir http://localhost:8000

## Formulario
Pendiente de integrar un proveedor de formularios y verificar el destinatario.

## Publicación
Subir los archivos a la rama main de un repositorio y activar GitHub Pages desde Settings > Pages.


## Formularios y brief privado

- Formulario público: `index.html`, envía solicitudes a `juliocastro0357@gmail.com` mediante FormSubmit.
- Brief: `brief-proyecto-privado-7f3c9a.html`. No aparece en menús ni enlaces públicos y lleva `noindex,nofollow`; comparte su URL únicamente con cada cliente.
- Ambos formularios utilizan FormSubmit. En el primer envío, FormSubmit enviará un correo de activación al destinatario. Debes abrirlo y confirmar la dirección para habilitar la recepción.
- La página del brief no tiene autenticación del servidor. La URL no está enlazada ni indexada, pero quien reciba o reenvíe el enlace podrá abrirla. Para exigir contraseña de verdad, protege esa ruta con Cloudflare Access o una función de autenticación del hosting.
- Las fotografías de las tarjetas de servicios se cargan desde Unsplash y requieren conexión a internet. La fotografía principal del estudio está incluida localmente en `assets/hero-estudio.jpg`.


## Portafolio de proyectos

La página principal incluye una selección de 13 proyectos tomada del repositorio público `juliocastro0357-dot/Portafolio`:
- 8 sitios listados como publicados en el portafolio existente.
- 5 experiencias listadas como demostraciones o conceptos.

Las tarjetas distinguen los dos estados y abren los sitios correspondientes en una pestaña nueva.

## Privacidad del brief

El formulario de brief privado se excluye intencionalmente de este paquete público. GitHub Pages sirve archivos estáticos públicamente y `noindex` o una URL difícil de adivinar no equivalen a autenticación. Para compartir briefs con clientes, alojar esa página en un servicio con autenticación real o protegerla con Cloudflare Access antes de distribuirla.
