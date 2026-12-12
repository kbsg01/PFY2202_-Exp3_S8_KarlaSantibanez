# Pulso — Seguimiento de entrenamientos (PFY2202 · Experiencia 3 · Semana 8)

**Estudiante:** Karla Santibáñez Gutiérrez
**Asignatura:** PFY2202 — Desarrollo Frontend II
**Actividad:** Actividad Sumativa 3 · «Desarrollando componentes frontend con calidad en el código»

Profesor, esta es mi entrega de la semana 8. **Pulso** es una aplicación en React para registrar y seguir un
plan de ejercicios:

- Una **API REST** simulada lista los entrenamientos con su título, duración y categoría (cardio, fuerza,
  flexibilidad y HIIT).
- Una **API GraphQL** simulada entrega el detalle de cada entrenamiento: sus ejercicios con series y
  repeticiones (o segundos), el descanso, el equipamiento y las calorías estimadas.
- La usuaria filtra el catálogo, abre el detalle y agrega el entrenamiento a un día de la semana en **Mi plan**.
- En **Mi plan** marca las sesiones completadas y ve su progreso: sesiones, minutos y calorías.

La calidad del código se revisa con las tres herramientas de la experiencia: **Jest + React Testing Library +
MSW** (99 pruebas, 100 % de cobertura), **ESLint** (0 errores) y **Cypress** (11 pruebas E2E en 5 archivos,
aprobadas en Electron y Firefox).

## Cómo ejecutarlo

Se necesita Node.js 22 o superior.

```bash
npm ci                   # instala exactamente lo del package-lock.json
npm run dev              # app en http://localhost:5173
npm run lint             # ESLint en todo el proyecto
npm run test:coverage    # pruebas unitarias e integradas + reporte de cobertura (carpeta coverage/)
npm run e2e              # levanta Vite, corre Cypress sin interfaz y apaga el servidor
```

- **Cypress con interfaz:** con `npm run dev` corriendo, en otra terminal `npm run cy:open`, elegir
  **E2E Testing** y un navegador.
- **Otro navegador sin interfaz:** con `npm run dev` corriendo, `npx cypress run --browser firefox`.
- **`NODE_ENV=production`:** si está definido en el equipo, se instala con `npm ci --include=dev`. Jest fija
  `NODE_ENV=test` en su configuración, así que las pruebas funcionan igual.

## Requerimientos y dónde se cumplen

| Requerimiento de las instrucciones                                                  | Dónde se cumple                                                                                                                     |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| App de seguimiento de entrenamientos con HTML, CSS, JavaScript y React              | `src/`: React 18 con Vite, rutas con React Router y estilos con Tailwind CSS                                                       |
| **API REST mock** para listar entrenamientos (título, duración, categoría) | `GET /api/entrenamientos` y `GET /api/entrenamientos/:id` en `src/mocks/handlers.js`; cliente en `src/api/`                  |
| **API GraphQL mock** con ejercicios, repeticiones y calorías                 | Operación `DetalleEntrenamiento` en `src/mocks/handlers.js`; consulta en `src/apollo/operaciones.js` con Apollo Client        |
| Listar entrenamientos y ver el detalle de cada uno                                  | `src/pages/Entrenamientos.jsx` y `src/pages/DetalleEntrenamiento.jsx` (más `components/DetalleRutina.jsx`)                    |
| Registrar y seguir el plan de ejercicio                                             | `components/AgregarAlPlan.jsx`, `context/PlanContext.jsx` y `pages/MiPlan.jsx`                                                 |
| **Jest + React Testing Library**                                              | `jest.config.cjs`, `babel.config.cjs` y `src/__tests__/`                                                                       |
| **MSW** para todas las integraciones con el backend                           | El mismo `handlers.js` sirve al navegador (`mocks/browser.js`, Service Worker) y a Jest (`mocks/servidor.js`, `setupServer`) |
| Cobertura de al menos **70 %** en Stmts, Funcs y Lines                        | **100 %** en las cuatro métricas. Además, `coverageThreshold` hace fallar `npm run test:coverage` si baja de 70 %        |
| **Cypress** con al menos **4 pruebas E2E**                              | `cypress.config.js` y `cypress/e2e/`: 5 archivos con 11 pruebas                                                                  |

## Criterios de la pauta

| Criterio                                                          | Evidencia                                                                                                                                                                                                                              |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Construcción y funcionamiento del frontend** (20 pts) | Las cuatro pantallas (inicio, catálogo, detalle y Mi plan) y la 404 funcionan. Cada una tiene estados de carga y de error con «Reintentar», que se pueden probar desde el **Simulador del servidor** del pie de página       |
| **2. Jest** (10 pts)                                        | 99 pruebas en 11 suites, todas aprobadas. Uso `describe` e `it.each`, `jest.fn`, `jest.spyOn` y un umbral de cobertura                                                                                                         |
| **3. React Testing Library** (10 pts)                       | Pruebas de interacción y de flujo de datos en componentes complejos: filtros del catálogo, detalle que combina REST y GraphQL, formulario «Agregar a mi plan», plan con checkboxes y barra de progreso, y menú móvil con teclado |
| **4. Cobertura** (25 pts)                                   | **100 %** de sentencias, ramas, funciones y líneas ([`docs/resultado-cobertura.txt`](docs/resultado-cobertura.txt)). Las pruebas están ordenadas por capa y cada archivo explica lo que valida                                |
| **5. Cypress** (10 pts)                                     | Configuración, comandos propios y Testing Library para Cypress. El script `npm run e2e` las ejecuta de principio a fin                                                                                                              |
| **6. Pruebas E2E** (25 pts)                                 | 11 pruebas sobre los flujos principales (tabla de abajo), aprobadas en Electron y en Firefox                                                                                                                                           |

## Pruebas unitarias e integradas (Jest + RTL + MSW)

Las pruebas usan el **mismo backend simulado** que el navegador. `src/__tests__/apoyo/configurarPruebas.js`:

- inicia el servidor MSW con `onUnhandledRequest: 'error'`, para que una petición sin handler haga fallar la
  prueba;
- después de cada prueba limpia los handlers temporales, el escenario del simulador, la caché de Apollo,
  `localStorage` y `sessionStorage`. Así ninguna prueba depende de otra.

| Capa        | Archivo                                   | Pruebas | Qué valida                                                                                                                                             |
| ----------- | ----------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Utilidades  | `utils/utilidades.test.js`              | 26      | Ids y días válidos; formato de minutos, segundos, series y repeticiones; resumen y agrupación del plan                                               |
| API REST    | `api/api.test.js`                       | 19      | Listado y detalle, id inválido sin llamar a la API, 404, 500, 400, JSON inválido, falla de red, tiempo de espera, escenario lento y mensajes de error |
| Mock        | `mocks/mock.test.js`                    | 9       | Escenarios del simulador y respuestas GraphQL: detalle, `null` y error                                                                                |
| Contexto    | `context/PlanContext.test.jsx`          | 10      | Agregar sin duplicar, día inválido, completar, quitar, persistencia y datos dañados en `localStorage`                                              |
| Hook        | `hooks/useConsulta.test.jsx`            | 4       | Carga, error, reintento, cambio de clave y respuestas que llegan tarde                                                                                  |
| Componentes | `componentes/Navbar.test.jsx`           | 5       | Enlaces, página activa, insignia de pendientes, menú móvil con Escape y foco                                                                         |
|             | `componentes/componentes.test.jsx`      | 6       | Carga, error con y sin «Reintentar», insignia de categoría, tarjeta y simulador                                                                      |
| Páginas    | `paginas/Entrenamientos.test.jsx`       | 5       | Carga, filtro por categoría, búsqueda sin tildes, combinación de filtros y error con reintento                                                       |
|             | `paginas/DetalleEntrenamiento.test.jsx` | 8       | REST y GraphQL juntos, ejercicios por tiempo, agregar al plan, duplicado, 404 y errores de cada API                                                     |
|             | `paginas/MiPlan.test.jsx`               | 4       | Plan vacío, resumen, progreso al completar y quitar sesiones                                                                                           |
|             | `paginas/navegacion.test.jsx`           | 3       | Inicio, flujo completo catálogo → detalle → plan, y 404                                                                                              |

![Cobertura de Jest](docs/capturas/cobertura-jest.png)

Solo excluí de la cobertura `src/main.jsx` (usa `import.meta.env`) y `src/mocks/browser.js` (registra el
Service Worker), porque no se pueden ejecutar en Jest.

## Linting con ESLint

`eslint.config.js` usa ESLint 9 (configuración *flat*). En lugar del `eslintConfig` de `package.json` que
muestra la guía (propio de Create React App), está en un archivo aparte porque el proyecto usa Vite. Lo que
incluye:

- **Reglas base:** `@eslint/js` recomendado, React (recomendado + JSX runtime), hooks y accesibilidad
  (`jsx-a11y`).
- **Reglas propias del proyecto:** `capitalized-comments`, la regla de ejemplo de la guía; `eqeqeq`,
  `no-var`, `prefer-const`, `curly` y `no-console`, que solo permite `warn` y `error`, para que no quede un
  `console.log` olvidado. En React agregué `react/self-closing-comp` y `react/jsx-no-useless-fragment`.
- **Un bloque para las pruebas:** `eslint-plugin-jest` para Jest y `eslint-plugin-cypress` para Cypress.
- **VS Code:** `.vscode/settings.json` tiene `"source.fixAll.eslint": "always"`, como en la guía, así que los
  problemas que tienen arreglo automático se corrigen al guardar.

Cuando activé `capitalized-comments`, ESLint encontró 15 comentarios que empezaban con minúscula
([`docs/lint-antes-de-corregir.txt`](docs/lint-antes-de-corregir.txt)). Los corregí con `npm run lint:fix`, y
ahora `npm run lint` termina sin errores ni advertencias.

## Pruebas E2E con Cypress

Corren contra el servidor de desarrollo de Vite. Ahí MSW (Service Worker) responde REST y GraphQL, así que
Cypress recorre la aplicación completa en un navegador real.

| Archivo                              | Prueba                                                                           | Flujo                                                                   |
| ------------------------------------ | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `01-explorar-entrenamientos.cy.js` | llega al catálogo desde el inicio y ve los 8 entrenamientos                     | Inicio → catálogo (REST)                                              |
|                                      | filtra por categoría, busca por nombre y avisa cuando no hay resultados         | Categoría «Fuerza», búsqueda «GLUTEOS» y búsqueda sin resultados |
| `02-detalle-entrenamiento.cy.js`   | abre el detalle y muestra ejercicios, repeticiones y calorías                   | Catálogo → detalle (REST + GraphQL)                                   |
|                                      | muestra los ejercicios medidos en segundos y vuelve al catálogo                 | HIIT Tabata → «Volver»                                               |
| `03-plan-semanal.cy.js`            | agrega entrenamientos a dos días, completa una sesión y ve el progreso         | Agregar, aviso de duplicado, Mi plan, completar y progreso al 50 %      |
|                                      | el plan se conserva al recargar y se puede quitar una sesión                    | `localStorage`, «Quitar» y plan vacío                              |
| `04-errores-y-rutas.cy.js`         | si falla la API REST muestra el error y «Reintentar» recupera el catálogo     | Escenario «Error en la API REST»                                      |
|                                      | si falla la API GraphQL mantiene la ficha y permite reintentar la rutina         | Escenario «Error en la API GraphQL»                                   |
|                                      | una dirección inexistente muestra la página 404                                | Ruta 404                                                                |
| `05-movil-y-teclado.cy.js`         | abre el menú, elige «Mi plan» y el menú se cierra; Escape también lo cierra | Móvil (375 × 812)                                                     |
|                                      | llega al catálogo con Tab y Enter y abre un entrenamiento                       | Solo teclado (`cy.press`)                                             |

Apliqué las buenas prácticas de la guía de esta semana:

- **Perspectiva del usuario:** los elementos se buscan por rol y nombre accesible (`@testing-library/cypress`),
  no por clases ni ids. Las únicas excepciones son `data-testid="calorias"` y el id `#menu-movil`.
- **Pruebas reproducibles e independientes:** cada prueba parte con el almacenamiento vacío. Los errores se
  provocan con el simulador del propio sitio y no con datos reales.
- **Sin esperas fijas:** Cypress reintenta cada aserción hasta 8 s y no hay `cy.wait(ms)`.
- **Comandos propios** en `cypress/support/commands.js`: `cy.abrir`, `cy.elegirEscenario`, `cy.tarjetas` y
  `cy.tabularHasta`.

![ESLint y Cypress](docs/capturas/lint-y-cypress.png)

| Navegador                             | Resultado        | Salida completa                                                                             |
| ------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------- |
| Electron 150 (Chromium), sin interfaz | 11 de 11 · 18 s | [`resultado-cypress-electron.txt`](docs/evidencias-cypress/resultado-cypress-electron.txt) |
| Firefox 161, sin interfaz, con video  | 11 de 11 · 25 s | [`resultado-cypress-firefox.txt`](docs/evidencias-cypress/resultado-cypress-firefox.txt)   |

Las capturas que toman las propias pruebas (`cy.screenshot`) están en `docs/evidencias-cypress/capturas` y los
videos de cada archivo en `docs/evidencias-cypress/videos`.

| Catálogo y detalle                                                               | Plan, errores y móvil                                                            |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| ![Filtro por categoría](docs/evidencias-cypress/capturas/01-filtro-fuerza.png)   | ![Mi plan con progreso](docs/evidencias-cypress/capturas/03-mi-plan-progreso.png) |
| ![Detalle con ejercicios](docs/evidencias-cypress/capturas/02-detalle-fuerza.png) | ![Error GraphQL](docs/evidencias-cypress/capturas/04-error-graphql.png)           |

**Un problema que encontré con las pruebas E2E:** en la primera versión del flujo del plan, el segundo
entrenamiento se abría con `cy.visit`. Como solo cambiaba el hash de la URL, la página no se recargaba a tiempo
y el formulario seguía siendo el del entrenamiento anterior. Lo cambié para que la prueba navegue por la
interfaz («Volver a entrenamientos» → «Ver detalle»), que además es lo que haría una persona.

## Integración continua

`.github/workflows/calidad.yml` ejecuta en cada push a `main` y en cada pull request:

1. `npm run lint`.
2. `npm run test:coverage`, que falla si la cobertura baja de 70 %.
3. `npm run e2e`.

Si algo falla, el cambio no debería integrarse. Así la calidad se revisa siempre y no solo antes de entregar.

## Arquitectura

```
src/
├── api/            # Cliente REST (fetch con tiempo de espera y errores tipados) y servicio de entrenamientos
├── apollo/         # Cliente Apollo y consulta GraphQL DetalleEntrenamiento
├── components/     # Navbar, tarjetas, detalle de la rutina, formulario del plan, errores y simulador
├── context/        # PlanContext: plan semanal guardado en localStorage
├── hooks/          # useConsulta: estados de carga, error y reintento para REST
├── mocks/          # Datos, handlers REST y GraphQL, escenarios, Service Worker y servidor para Node
├── pages/          # Inicio, Entrenamientos, DetalleEntrenamiento, MiPlan y NoEncontrada
├── utils/          # Funciones puras: validación, formato y resumen del plan
└── __tests__/      # Pruebas unitarias e integradas por capa
cypress/            # Pruebas E2E (e2e/) y comandos propios (support/)
docs/               # Resultados de cobertura, lint y Cypress, capturas y videos
```

```mermaid
flowchart LR
  UI["Páginas React"] -->|"useConsulta · fetch"| REST["GET /api/entrenamientos"]
  UI -->|"useQuery · Apollo"| GQL["POST /graphql · DetalleEntrenamiento"]
  REST --> MSW["MSW (Service Worker en el navegador · setupServer en Jest)"]
  GQL --> MSW
  UI --> PLAN["PlanContext · localStorage"]
```

**Por qué REST y GraphQL juntos:** el listado es simple y siempre el mismo, así que va por REST. El detalle trae
una lista anidada de ejercicios con campos que solo necesita esa pantalla, y con GraphQL se pide exactamente
eso en una sola consulta.

### Simulador del servidor

En el pie de página hay un selector para probar los estados de la app sin backend real: **Normal**, **Servidor
lento (2 s)**, **Error en la API REST (HTTP 500)** y **Error en la API GraphQL**. Lo usan también las pruebas
E2E de errores.

## Seguridad

- **Ids de la URL:** se validan con una lista blanca de caracteres antes de llamar a la API y se codifican con
  `encodeURIComponent`.
- **Plan guardado en `localStorage`:** se valida al leerlo, y una entrada dañada o modificada a mano se descarta.
- **Sin HTML inyectado:** no se usa `dangerouslySetInnerHTML`; React escapa todo el texto.
- **CSP en el build:** el build publicado lleva una **Content-Security-Policy** (`vite.config.js`) que solo
  permite recursos del propio sitio. No hay scripts ni estilos de CDN, por lo que no se necesitan atributos SRI.

## Publicación

```bash
npm run deploy       # build + rama gh-pages
```

Después, en GitHub → *Settings → Pages*, se elige la rama `gh-pages`. El mock sigue activo en el sitio
publicado, así que funciona sin servidor.
