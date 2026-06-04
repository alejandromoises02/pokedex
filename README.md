# Pokédex

Aplicación web para explorar, buscar y comparar Pokémon usando la [PokéAPI](https://pokeapi.co/).

**Live demo:** [https://pokedex-al-fer.vercel.app/](https://pokedex-al-fer.vercel.app/)

## Stack

- **React 18** + **Vite 5**
- **Redux Toolkit** + **RTK Query** — gestión de estado y data fetching
- **redux-persist** — persistencia del equipo en localStorage
- **React Router v6** — navegación con `createBrowserRouter`
- **Styled Components** — estilos en archivos `.styles.js` junto a cada componente
- **Formik + Yup** — formulario de comparación con validación
- **Recharts** — radar chart en la vista de comparación
- **react-hot-toast** — notificaciones de acciones

---

## Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo (http://localhost:5173)
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

---

## Funcionalidades

- **Listado con infinite scroll** — carga progresiva con skeleton placeholders
- **Búsqueda en tiempo real** — debounce de 300 ms, scroll infinito en resultados
- **Filtros combinables** — por tipo (OR) y generación (OR), persistidos en URL query params
- **Vista de detalle** — sprites alternativos, stats con barras animadas, tipos, habilidades, datos físicos
- **Comparador** — selector buscable, validación Formik/Yup, radar chart y barras comparativas
- **Mi Equipo** — hasta 6 Pokémon, drag & drop para reordenar, persiste entre sesiones
- **Indicador de conexión** — banner en sidebar cuando no hay red

---

## Decisiones técnicas

### Cache con RTK Query

Se optó por **no persistir el cache de RTK Query** con redux-persist. RTK Query maneja estado interno con referencias no serializables (timers, subscriptions) que se corrompen al deserializarse desde localStorage. El patrón correcto es configurar `keepUnusedDataFor` en un valor alto:

```js
keepUnusedDataFor: 86400  // 24 horas
```

Esto mantiene los datos en memoria durante toda la sesión sin riesgo de estado corrupto tras un refresh. Combinado con `refetchOnReconnect: true`, los datos se actualizan automáticamente al recuperar conexión.

### Persistencia selectiva

Solo se persiste el slice de `team` (el equipo del usuario), que es el único estado que debe sobrevivir un refresh. Para evitar el bug conocido de redux-persist con Vite (falla al importar el storage nativo), se usa un adapter manual:

```js
const storage = {
  getItem:    (key)        => Promise.resolve(localStorage.getItem(key)),
  setItem:    (key, value) => Promise.resolve(localStorage.setItem(key, value)),
  removeItem: (key)        => Promise.resolve(localStorage.removeItem(key)),
};
```

El slice de equipo usa `{ members: [] }` como estado inicial (objeto, no array) porque redux-persist no puede añadir su clave `_persist` a un array directamente sin corromper el tipo.

### Query individual por card en la lista

El endpoint de lista de PokéAPI (`/pokemon?limit=N`) solo devuelve `name` y `url` por cada Pokémon — sin tipos, stats ni sprites. Para mostrar los type badges y el gradiente de color en cada card, la app realiza una query adicional a `/pokemon/{name}` por cada Pokémon visible en la lista.

Esto implica que al cargar la primera página (24 cards) se lanzan 24 requests en paralelo, y otros 24 en cada siguiente lote de infinite scroll. El impacto se mitiga con el cache de RTK Query (`keepUnusedDataFor: 86400`): una vez que un Pokémon fue cargado, no vuelve a consultarse durante la sesión.

**Deuda técnica conocida:** una mejora directa sería pre-generar un JSON estático con los tipos de todos los Pokémon y bundlearlo con la app, eliminando completamente estos requests. La alternativa es usar el endpoint GraphQL beta de PokéAPI (`https://beta.pokeapi.co/graphql/v1beta`) que permite traer múltiples Pokémon con sus tipos en una sola consulta.

### Filtrado client-side

Los filtros por tipo usan el endpoint `/type/{name}` (uno por tipo seleccionado, cacheado 24 h). El filtrado por generación es puramente client-side: se deriva el ID numérico de la URL de cada Pokémon y se compara contra los rangos de cada generación, sin requests adicionales.

La búsqueda filtra sobre la lista completa (~1300 nombres) cacheada en memoria, con debounce de 300 ms.

### Infinite scroll

Se usa `IntersectionObserver` con `rootMargin: '300px'` para pre-cargar antes de llegar al final. El hook resuelve el caso donde el contenido inicial no llena el viewport usando `setTimeout(0)` para romper la cadena síncrona que dispararía el error de React "Maximum update depth exceeded".

### Filtros en URL

Los filtros (tipos, generaciones, búsqueda) se persisten en query params con `useSearchParams`. Permite compartir una URL con el estado de búsqueda completo y restaurarlo al navegar hacia atrás.

---

## Estructura del proyecto

```
src/
  components/ui/     # Componentes reutilizables (cada uno con su .styles.js)
  constants/         # URLs de API y rangos de generaciones
  hooks/             # useFilters, useInfiniteScroll, useDebounce, useConnectionStatus
  pages/             # Una página por ruta, con su .styles.js
  router/            # Configuración de rutas
  store/             # pokemonApi (RTK Query) + teamSlice (Redux)
  utils/             # typeColors, pokemon (getIdFromUrl), color (darkenHex)
```

---

## Mejoras futuras

- **JSON estático de tipos** — pre-generar un `pokemon-types.json` para eliminar los requests a `/type/{name}` y hacer el filtrado completamente offline
- **Lazy loading de rutas** — aplicar `React.lazy` + `Suspense` en `TeamPage` y `ComparePage` para reducir el bundle inicial (~800 KB actualmente)
- **Vista de evoluciones** — mostrar la cadena evolutiva en el detalle usando el endpoint `/pokemon-species/{id}`
- **Tests** — cubrir los hooks (`useFilters`, `useInfiniteScroll`) y el slice de Redux con Jest + Testing Library
- **PWA / Service Worker** — para soporte offline real más allá del cache en memoria de RTK Query
- **Ordenamiento** — permitir ordenar la lista por número, nombre o stat base
- **Internacionalización** — nombres de Pokémon y tipos en español usando el campo `language` de la API
