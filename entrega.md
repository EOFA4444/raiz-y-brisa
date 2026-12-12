# Entrega: Raíz y Brisa

- Sitio en Vercel: https://raiz-y-brisa-five.vercel.app
- Repositorio: https://github.com/EOFA4444/raiz-y-brisa

## Parte 1. Lo que estaba mal

Lista que hice comparando el sitio con `contexto.md` antes de cambiar nada.

### Datos falsos (no salen de contexto.md)
- El jabón de avena aparecía en $150; el precio real es $180 (en el inicio, en productos y en los datos para Google).
- Decía "más de 5 años de experiencia"; la empresa se fundó en 2024.
- Decía "certificados por COFEPRIS"; no tienen certificaciones.
- Decía "enviados a todo el país en 24 horas"; la entrega real es de 3 a 5 días hábiles.
- Tenía dos testimonios inventados (María G. y Ana P.); todavía no tienen testimonios.
- En contacto, el teléfono estaba mal (442 555 0124 en vez de 442 555 0142).
- El pie decía © 2019, antes de que existiera la empresa.
- El aviso "ENVÍO GRATIS EN TODOS LOS PEDIDOS" hace perder dinero en algunos pedidos (ver Parte 3).
- Faltaban el WhatsApp, el correo y el horario de atención.
- No decía cuánto tarda en llegar el pedido, algo que a las clientas les importa.

### Google (SEO)
- `robots.txt` con `Disallow: /`: le prohibía a Google entrar a todo el sitio.
- `<meta name="robots" content="noindex, nofollow">`: también le decía a Google que no lo mostrara.
- La URL canónica apuntaba a otro dominio (`tiendaejemplo-copia.com`).
- `sitemap.xml` apuntaba a `localhost:3000` y no incluía productos.html.
- Las páginas estaban marcadas en inglés (`lang="en"`).
- Las dos páginas tenían de título "Home" y ninguna tenía descripción.
- La imagen para compartir (`og-compartir.png`) no existe.
- Había varios `h1` en el inicio y los encabezados iban en desorden (h4 antes de h2).
- Las fotos tenían textos alternativos inútiles ("imagen", "foto1") o no tenían.
- Los datos estructurados solo incluían el jabón, y con el precio falso de $150.

### Enlaces y botones
- El menú llevaba a `#catalogo`, que no existe (la sección se llamaba `catalogo-productos`).
- Los botones "Clic aquí" y "Haz clic aquí" apuntaban a `#` y no hacían nada.
- Había varios botones principales y ninguno decía qué pasaba al pulsarlo.
- El teléfono no se podía tocar para llamar y no había enlace a WhatsApp.

### Diseño y celular
- No tenía la etiqueta `viewport`, así que en el celular se veía la versión de computadora en miniatura.
- Todo tenía un ancho fijo de 1100 px y obligaba a desplazarse de lado en el celular.
- Usaba cinco tipografías (Comic Sans, Impact, Courier, Georgia y la del sistema); la regla es máximo dos.
- Los colores (rosa, cian, amarillo, verde, morado y naranja) no eran los de la marca.
- El contraste era ilegible: texto gris claro sobre crema, botón #eee sobre #ddd y pie #555 sobre #333.
- Las letras eran diminutas (10 a 13 px) y los botones eran difíciles de tocar con el dedo.
- Las fotos cuadradas se aplastaban a 340×120.
- Las tarjetas usaban `float` sin espacio entre ellas.
- Los textos eran genéricos ("Bienvenidos a nuestra página web", "empresa dedicada a la venta de productos") y no tuteaban.

### Velocidad y código
- La foto de portada pesaba 3.2 MB (3000×2000) para un fondo.
- Aparecía una ventana de `alert()` cada vez que se abría una página.
- Cargaba jQuery sin usarlo y tenía un `console.log` y una función que nadie llamaba.

### Los tres problemas que más dinero o clientes le hacían perder a Lucía

1. **Google no podía ver el sitio.** Con `Disallow: /`, `noindex` y la canónica apuntando a otro dominio, el sitio no aparecía en ninguna búsqueda. Una clienta que busque "cosmética natural Querétaro" nunca la iba a encontrar, así que el sitio no traía ninguna venta nueva.
2. **En el celular no se podía usar ni comprar.** Sus clientas compran desde el celular y piden por WhatsApp. El sitio se salía de la pantalla, los botones no llevaban a ningún lado, no había enlace a WhatsApp y el teléfono de contacto estaba mal. Quien sí quería comprar no tenía forma de hacerlo.
3. **El envío gratis en todos los pedidos le hacía perder dinero.** Con envío gratis, un jabón solo deja −5.2% de margen (pierde $9.30 por pedido) y una crema 22.1%, abajo del 30% que exige Lucía. Además, prometer 24 horas y certificación COFEPRIS genera reclamos y devoluciones cuando no se cumple, y puede traerle problemas legales.

## Parte 2. Mis skills

### Skill 1: frontend-design (diseño)
- Qué le pedí: rediseñar el sitio solo con los colores de marca de contexto.md (salvia, crema, terracota y texto #2b2b2b), máximo dos tipografías (serif para títulos, sans-serif para texto), mucho espacio en blanco, fotos con la misma proporción y que funcionara en celular.
- Qué arregló: quitó los anchos fijos de 1100 px, agregó el viewport, puso Fraunces y Figtree, dejó un solo botón principal ("Pedir por WhatsApp"), mostró las fotos cuadradas sin aplastarlas y subió el contraste de los textos grises.
- Un problema que no vio: dejó el botón en terracota con texto blanco, que solo llega a 4.3:1 de contraste (el mínimo es 4.5:1), y lo mismo con el salvia (4.48:1). No lo detectó; lo encontró después impeccable y lo corregí. También escribió "que hacemos nosotras", algo que contexto.md no dice, y lo cambié por "que hacemos a mano".

### Skill 2: impeccable (calidad y revisión)
- Qué le pedí: la revisión del sitio ya arreglado contra contexto.md fue manual, porque no había una skill de SEO instalada. Usé impeccable para hacer los arreglos que salieron de esa revisión, con un commit por arreglo, y su revisor de diseño fue el que marcó el problema de contraste.
- Qué arregló: agregó el favicon (no había ninguno, y Google mostraba un ícono genérico y el navegador daba error 404), el og:description en productos.html, una imagen para compartir de 1200×630, enlaces al inicio con ./ para que coincidan con el canonical y quitó la carga diferida de las fotos visibles al abrir productos.html.
- Un problema que no vio: puso "en existencia" (availability) en los datos para Google, pero contexto.md no dice si hay inventario, y la regla es no publicar datos que no estén ahí. Lo detecté al revisar su lista y le pedí quitarlo. El problema de contraste sí lo vio, pero no lo arregló porque no estaba en lo que le pedí.

## Parte 3. La decisión

<!-- Escríbela tú; aquí están las cuentas hechas con contexto.md. -->

Fórmula: margen = (precio − costo − comisión − envío) ÷ precio. La comisión es 3.5% del cobro + $3. El envío le cuesta $95 al negocio.

| Producto | Precio | Costo | Comisión | Envío gratis: utilidad | Envío gratis: margen | Si la clienta paga el envío: margen |
|---|---|---|---|---|---|---|
| Jabón de avena | $180 | $85 | $9.30 | −$9.30 | **−5.2%** | 47.6% |
| Crema de caléndula | $320 | $140 | $14.20 | $70.80 | **22.1%** | 51.8% |
| Set de regalo | $540 | $230 | $21.90 | $193.10 | **35.8%** | 53.4% |

Con envío gratis en todos los pedidos, solo el set de regalo cumple el 30%. El jabón incluso pierde dinero.

**Recomendación:** envío gratis solo en pedidos de **$500 o más**. En pedidos menores, la clienta paga los $95 del envío. Revisé todas las combinaciones posibles de los tres productos: cualquier pedido de $500 o más deja al menos 30% aunque el envío sea gratis.
- Crema + jabón = $500: 31.9%
- Tres jabones = $540: 31.1% (el peor caso)
- Set = $540: 35.8%
- Dos cremas = $640: 37.4%

El pedido más caro que **no** llega al 30% con envío gratis son dos jabones ($360): la utilidad es $79.40 y el margen 22.1%. Con los precios actuales, después de $360 el siguiente pedido posible es crema + jabón, de $500. Por eso puse el mínimo en $500: es un número redondo y fácil de entender, y ningún pedido pierde. Además, sigue sonando a "envío gratis" como la competencia y empuja a la clienta a llevar un producto más.

**Qué cambié en el sitio:** quité "ENVÍO GRATIS EN TODOS LOS PEDIDOS" y puse en la franja superior de las dos páginas: "Envío gratis en pedidos desde $500. Si tu pedido es menor, el envío cuesta $95." También agregué la sección Envíos con ejemplos de pedidos que llegan a $500 y el tiempo real de entrega (3 a 5 días hábiles), y lo incluí en la descripción para Google.
