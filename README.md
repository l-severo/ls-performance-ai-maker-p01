# LS Performance | Proyecto 01 de AI Maker

Landing personal de Luisa Severo, entrenadora personal. El objetivo académico es presentar su trayectoria y su servicio de entrenamiento online mediante una página semántica, adaptable y preparada para alojamiento estático.

La página presenta las áreas de entrenamiento, la trayectoria profesional, la metodología, el acompañamiento y una muestra visual de la plataforma de seguimiento. El contacto es demostrativo.

## Contexto y autoría

Luisa Severo definió y revisó el contenido, la identidad visual y las decisiones de la página. El trabajo partió de un prototipo realizado en Lovable y continuó en una copia académica independiente con desarrollo asistido por IA en Codex, edición y revisión en VS Code y control de versiones con Git.

## Tecnologías y estructura

El proyecto utiliza React, TypeScript, Vite, Tailwind CSS y TanStack Start. TanStack Start prerenderiza la ruta principal durante la compilación.

| Ruta | Contenido |
| --- | --- |
| `src/routes/index.tsx` | Contenido y secciones de la landing, menú, capturas ampliables y formulario. |
| `src/routes/__root.tsx` | Documento raíz, metadatos generales y recursos compartidos. |
| `src/styles.css` | Tailwind CSS y estilos visuales. |
| `src/assets/` | Logotipo, retrato y capturas tratadas de la plataforma. |
| `public/` | Favicon y reglas de rastreo. |
| `vite.config.ts` | Compilación y prerenderización de la ruta principal. |
| `src/test/` | Configuración y prueba de enrutamiento. |

## Instalación y desarrollo

Se requiere Node.js 20.19 o posterior de la rama 20, o Node.js 22.12 o posterior, y npm. El archivo `package-lock.json` registra las versiones de las dependencias.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Para ejecutar las comprobaciones locales:

```sh
npm exec --offline -- tsc --noEmit
npm run lint
npm test
```

## Compilación y vista previa estática

```sh
npm run build
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist/client
```

Abre [la vista previa local](http://127.0.0.1:4173/). Para el alojamiento estático se publica **solo `dist/client`**, con `index.html` en la raíz. El directorio `dist/server` se usa durante la prerenderización. El sitio publicado funciona con un servidor de archivos, sin backend de aplicación, base de datos, Worker ni Pages Functions.

## Accesibilidad y privacidad

- El contenido incluye títulos jerárquicos, etiquetas asociadas a los campos, textos alternativos y controles accesibles por teclado. El menú móvil desplaza el foco a la sección elegida. El diálogo de ampliación admite Escape y devuelve el foco al control de origen.
- El formulario es una demostración. Sus controles están desactivados hasta la hidratación. Al activarse, el formulario muestra una confirmación local sin enviar ni guardar los datos introducidos.
- Las capturas excluyen las barras del navegador. Los registros visibles son demostrativos, de prueba o propios, y Luisa Severo ha autorizado su divulgación. No contienen datos de clientes reales.

## Limitaciones y posibles evoluciones

- La tipografía Manrope se solicita a Google Fonts. La página puede mostrarse con las fuentes de respaldo del sistema.
- La URL canónica y las URLs definitivas de los metadatos sociales se establecerán cuando se conozca la dirección pública.
- El HTML prerenderizado incluye tres caracteres NUL en el script de hidratación generado por el framework. La versión se verificó en Chrome. La validación formal del HTML5 queda pendiente.
- ESLint mantiene avisos de Fast Refresh en componentes auxiliares. Vite también recomienda revisar en el futuro el uso de `vite-tsconfig-paths`.
- El código Node de Vite 8.1.6 incorpora `cross-spawn@7.0.6`, fuera del árbol que inspecciona `npm audit`. El aviso se refiere a ejecuciones de archivos por lotes en Windows. El servidor de archivos que aloja la landing no ejecuta Vite.
- Una futura versión podría incorporar un canal de contacto real, con los requisitos de privacidad y operación correspondientes. Esa evolución queda fuera del alcance académico actual.
