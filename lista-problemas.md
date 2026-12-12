# Lista de problemas: sitio Raíz y Brisa

Revisión de `index.html`, `productos.html`, `css/styles.css`, `js/main.js`, `robots.txt`, `sitemap.xml` e `img/`, comparada con `contexto.md` (la fuente de verdad). No se cambió ningún archivo del sitio.

---

## 1. Datos que contradicen `contexto.md`

| # | Dónde | Qué dice el sitio | Qué dice `contexto.md` |
|---|---|---|---|
| 1.1 | `index.html:44`, `productos.html:32`, `productos.html:12` (JSON-LD) | Jabón de avena a **$150** | **$180** |
| 1.2 | `index.html:36` | "Más de **5 años** de experiencia" | Fundada en **2024** (dos años). No se publican años de experiencia que no estén en el archivo. |
| 1.3 | `index.html:36` | "Productos **certificados por COFEPRIS**" | **Sin certificaciones**. No se puede decir que está certificada. |
| 1.4 | `index.html:36` | "Enviados a todo el país en **24 horas**" | Entrega real de **3 a 5 días hábiles**. No hay envío en 24 horas. |
| 1.5 | `index.html:50-54` | Testimonios de "María G., CDMX" y "Ana P., Monterrey" | **Todavía no hay testimonios**. No se pueden inventar. Además, "Llegó en un día" repite la promesa falsa de 24 h y "mi piel cambió en una semana" es una promesa exagerada. |
| 1.6 | `index.html:58` | Teléfono **442 555 0124** | **442 555 0142** (los dos últimos dígitos están invertidos; el del menú sí es correcto). |
| 1.7 | `index.html:62`, `productos.html:42` | "© **2019**" | Fundada en **2024**. |
| 1.8 | `index.html:25` | "ENVÍO GRATIS EN TODOS LOS PEDIDOS" | El envío le cuesta $95 al negocio. Con envío gratis la dueña no llega al 30% de margen que pide (ver sección 2). |
| 1.9 | `index.html`, `productos.html` | No aparece WhatsApp, ni el enlace `https://wa.me/524425550142`, ni el correo `hola@raizybrisa.example`, ni el horario (L-V 10:00 a 18:00) | Son datos reales del archivo, y las clientas compran desde el celular y piden por WhatsApp. `index.html:58` dice "Escríbenos al correo" pero no da ningún correo. |
| 1.10 | `index.html`, `productos.html` | Los precios no dicen moneda ni "IVA incluido" | Precios en MXN con IVA incluido. |
| 1.11 | Ambas páginas | Productos sin ingredientes ni tiempo de entrega | A la clienta le importa de qué está hecho cada producto y cuándo llega. Si falta el dato de ingredientes, se escribe [PENDIENTE]. |
| 1.12 | `index.html:30`, `index.html:29` | "Somos una empresa dedicada a la venta de productos", "Bienvenidos a nuestra página web" | Texto genérico. No dice qué vende (cosmética natural hecha a mano), ni desde dónde (Querétaro), ni que envía a todo el país. |
| 1.13 | `index.html:29`, `index.html:30` | Habla de "ustedes"/"bienvenidos" e impersonal | El tono pide **tutear**, cercano y tranquilo. |
| 1.14 | `js/main.js:1` | `alert("Bienvenido a nuestra tienda!!!")` | Choca con el tono tranquilo. Además es masculino y la clienta son mujeres. |

---

## 2. Envío gratis y margen (lo que pide Lucía)

Fórmula de `contexto.md`: margen = (precio − costo − comisión 3.5% + $3 − envío) ÷ precio.

| Pedido | Precio | Margen con envío gratis ($95 lo paga el negocio) | Margen si la clienta paga el envío |
|---|---|---|---|
| 1 Jabón de avena | $180 | **−5.2%** (se pierde dinero) | 47.6% |
| 1 Crema de caléndula | $320 | **22.1%** | 51.8% |
| 1 Set de regalo | $540 | 35.8% | 53.4% |
| 2 Jabones | $360 | 22.1% | 48.4% |
| Jabón + Crema | $500 | 31.9% | 50.9% |
| 3 Jabones | $540 | 31.1% | 48.7% |
| 2 Cremas | $640 | 37.4% | 52.3% |

- "Envío gratis en todos los pedidos" no cumple la condición de la propia dueña: 2 de los 3 productos sueltos quedan por debajo del 30%, y el jabón deja pérdida.
- **Recomendación:** envío gratis en pedidos **desde $500**. Todas las combinaciones reales de $500 o más quedan arriba del 30% (la más baja, 3 jabones, da 31.1%). Debajo de $500, la clienta paga los $95 de envío.
- Hay que cambiar el banner (`index.html:25`) a algo como "Envío gratis en pedidos desde $500" y confirmarlo con Lucía antes de publicarlo.

---

## 3. Problemas de diseño

- **Colores fuera de marca** (`css/styles.css`): rosa `#ff00aa`, cian `#00ffee`, amarillo `#ffff00`, verde `#00cc44`, naranja `#ff6600`, morado `#6600ff`, azul `#0066ff`. Fondo `#fff7e0` y texto `#222`. La marca usa salvia `#5b7f6a`, crema `#f6f1e7`, terracota `#b5654a` y texto `#2b2b2b`. Solo `.hero` usa el crema correcto (`styles.css:16`).
- **Cinco tipografías** (`styles.css:2, 12, 13, 14`): Comic Sans MS, Impact, Courier New, Georgia y la sans-serif genérica. El máximo es dos: una serif para títulos y una sans-serif para texto.
- **Contraste ilegible**:
  - Párrafos de las secciones `#d0d0d0` sobre crema (`styles.css:25`): casi invisibles. Afecta la historia, precios, testimonios y contacto.
  - Subtítulo del hero `#cfcfcf` (`styles.css:19`).
  - Botón: texto `#eeeeee` sobre fondo `#dddddd` (`styles.css:20`): no se lee.
  - Footer: `#555` sobre `#333` (`styles.css:29`).
  - Teléfono `#cfcfcf` sobre rosa (`styles.css:14`); menú amarillo sobre rosa (`styles.css:13`).
- **Tamaños de letra muy chicos**: menú y teléfono 11px, banner 12px, párrafos 13px, botón 10px, footer 10px.
- **Jerarquía invertida**: el `h1` del hero mide 16px, más chico que los `h3`/`h4` de las tarjetas (22px). `h1`, `h2`, `h3` y `h4` de las secciones miden lo mismo (22px).
- **Botones**:
  - Hay varios botones con el mismo peso (`index.html:31`, `index.html:59`, `productos.html:39`). La regla pide **un solo botón principal**.
  - Sus textos ("Clic aquí", "Haz clic aquí") no dicen qué pasa al pulsarlos. Debería ser algo como "Pide por WhatsApp".
  - Todos van a `href="#"` (no hacen nada).
  - Padding de 2px: se ven como texto, no como botón.
- **Sin espacio en blanco**: `.seccion` tiene `padding: 0; margin: 0` y `.tarjeta` `margin: 0`. El estilo pide mucho espacio en blanco.
- **Fotos de producto deformadas**: las imágenes son de 600×600 (cuadradas) y se fuerzan a 340×120 (`styles.css:28`). Se aplastan. Además el set no lleva `alt` y los demás tienen `alt` genérico.
- **Floats sin limpiar** (`styles.css:27`): `.tarjeta` usa `float: left` y nada lo limpia, así que la sección siguiente se monta encima de las tarjetas.
- **El header no usa ancho completo**: `.header`, `.hero`, `.seccion` y `.footer` miden 1100px fijos sin centrar. En pantallas anchas queda pegado a la izquierda.
- **Banner** verde chillón de 12px con texto en mayúsculas sostenidas.
- Logo en Impact cian: no tiene que ver con una marca natural.
- `js/main.js:4-6`: la función `cambiarColor()` pinta el fondo de rojo. No se usa, pero es código basura.
- `index.html:37`: "Lo que nos hace diferentes" es `h4` después de un `h1`. Se salta niveles.

---

## 4. Problemas en celular

- **No hay `<meta name="viewport">`** en ninguna página. En el celular el sitio se ve como escritorio miniatura. Es el problema más grave, porque la clienta compra desde el celular.
- **Anchos fijos de 1100px** (`.header`, `.hero`, `.hero img`, `.seccion`, `.fila`, `.footer`) y tarjetas de 340px: obligan a hacer scroll horizontal.
- **No hay media queries**: las tarjetas no se acomodan en una columna.
- **Áreas táctiles diminutas**: enlaces del menú de 11px con `padding: 0`, y botón de 10px con padding de 2px. Están muy por debajo de los ~44×44px recomendados.
- **El teléfono no es enlace** (`index.html:21`, `index.html:58`, `productos.html:24`). No se puede tocar para llamar (`tel:`), y no hay enlace a WhatsApp, que es como piden las clientas.
- **Imagen hero de 3.2 MB y 3000×2000** (`img/hero-original.jpg`): muy pesada para datos móviles. Además no tiene `alt` ni `width`/`height`, y no está optimizada (sin WebP ni `srcset`).
- **jQuery** cargado en el `<head>` sin `defer` (`index.html:11`). Bloquea el render y no se usa en ningún lado.
- **`alert()` al abrir** (`js/main.js:1`): en el celular es un pop-up que bloquea la página en cada visita.

---

## 5. Problemas de Google / SEO

- **`robots.txt` bloquea todo** (`Disallow: /`). Google no puede rastrear el sitio.
- **`<meta name="robots" content="noindex, nofollow">`** (`index.html:6`): le dice a Google que no indexe la portada.
- **Canonical a otro dominio** (`index.html:7`): `https://tiendaejemplo-copia.com/`. Le dice a Google que la página original es otra.
- **`sitemap.xml`** apunta a `http://localhost:3000/` (`sitemap.xml:3`). No sirve fuera de tu computadora y no incluye `productos.html`. Tampoco está declarado en `robots.txt`.
- **`lang="en"`** en las dos páginas, pero el contenido está en español. Debe ser `es` o `es-MX`.
- **Título "Home"** en ambas páginas (`index.html:5`, `productos.html:5`): duplicado, en inglés y sin marca ni palabras clave.
- **No hay `<meta name="description">`** en ninguna página.
- **Open Graph incompleto**: `og:image` apunta a `img/og-compartir.png`, que **no existe**, y la ruta es relativa (debe ser una URL absoluta). Faltan `og:description`, `og:url` y `og:type`. `productos.html` no tiene ninguna etiqueta OG.
- **Varios `h1` en `index.html`** (líneas 29, 35 y 42). El h1 principal es "Bienvenidos a nuestra página web", que no dice nada del negocio.
- **JSON-LD de `productos.html`**: precio incorrecto ($150), describe solo el jabón, no lleva `image`, `description` ni `brand`. No hay datos estructurados de negocio (`LocalBusiness`/`Organization`) con teléfono, horario y ciudad.
- **`alt` vacíos o genéricos**: "imagen", "foto1" y el set y el hero sin `alt`.
- **HTML sin semántica**: todo es `<div>`; faltan `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.
- **Sin favicon**.
- **Rendimiento** (afecta el posicionamiento): hero de 3.2 MB, jQuery bloqueante sin usar y `alert()` al cargar.

---

## 6. Enlaces rotos o que no llevan a nada

| Dónde | Enlace | Problema |
|---|---|---|
| `index.html:18` | `#catalogo` | No existe ningún `id="catalogo"`. La sección se llama `id="catalogo-productos"` (`index.html:41`). |
| `index.html:31` | `#` ("Clic aquí") | No lleva a ningún lado. |
| `index.html:59` | `#` ("Haz clic aquí") | No lleva a ningún lado. Debería abrir WhatsApp o el correo. |
| `productos.html:39` | `#` ("Clic aquí") | No lleva a ningún lado. |
| `index.html:9` | `img/og-compartir.png` | El archivo no existe en `img/`. |
| `index.html:7` | `https://tiendaejemplo-copia.com/` | Dominio ajeno como canonical. |
| `sitemap.xml:3` | `http://localhost:3000/` | Solo funciona en local. |
| Ambas páginas | Logo "RAÍZ Y BRISA" | No enlaza al inicio. |
| `index.html` | Menú | No tiene enlace a "Inicio"; `productos.html` sí. Los menús no coinciden. |

---

## 7. Otros

- `README.md` dice "Lo hizo alguien con prisa y se nota" e "Instrucciones completas en Aprenbiz". No afecta al sitio publicado, pero conviene saber que no es documentación real del proyecto.
- `js/main.js:2`: `console.log` de depuración olvidado.
- La imagen se llama `hero-original.jpg`: parece el archivo sin procesar de la cámara o del banco de imágenes.
