# El Ukulele Dorado — Prototipo Nivel 1 + Plantilla de Sprite Sheets

## Cómo abrir el juego
Abre `index.html` en cualquier navegador moderno (Chrome, Edge, Safari o Firefox). No requiere servidor ni dependencias.

## Controles
- **Mover (2.5D):** Flechas `← → ↑ ↓` o `WASD`
- **Esquive rápido / Correr:** Doble toque `→→` o `←←` (soltar = esquive / mantener = correr) o `Shift`
- **Saltar:** Doble toque `↑↑` o `Espacio`
- **Salto hacia atrás:** Doble toque hacia la dirección opuesta a tu mirada (y soltar)
- **Agacharse:** Doble toque `↓↓` (manteniendo el segundo toque)

## Plantilla estándar de Sprite Sheets (Personajes elegibles)
El primer personaje elegible es **Samy** (`assets/samy/samy_sheet.png`). Todos los personajes del juego utilizan la misma plantilla estándar PNG con fondo transparente:

- **Resolución total:** `1536 × 1152 px`
- **Cuadrícula:** **8 columnas × 6 filas** (48 cuadros totales)
- **Tamaño de cada celda:** `192 × 192 px` (línea de pies en `y = 180`, centrados horizontalmente para permitir *smear frames* sin recortes ni saltos)
- **Orden de filas:**
  - **Fila 0:** Parado natural / Idle (8 frames)
  - **Fila 1:** Caminar hacia adelante (8 frames + *smear frames*)
  - **Fila 2:** Correr / Esquive (8 frames + *smear frames*)
  - **Fila 3:** Saltar (8 frames + *smear frames*)
  - **Fila 4:** Salto hacia atrás / adelante (8 frames + *smear frames*)
  - **Fila 5:** Agacharse (8 frames)

## Plantilla estándar de Sprite Sheets (Vehículos)
Los vehículos reutilizables (como el auto estacionado destructible y el tráfico en carretera) utilizan una plantilla PNG transparente en `assets/vehicles/`:

- **Archivo base:** `assets/vehicles/auto_sheet.png`
- **Resolución total:** `1536 × 448 px`
- **Cuadrícula:** **4 columnas × 2 filas** (8 cuadros totales)
- **Tamaño de cada celda:** `384 × 224 px` (línea de llantas en `y = 212`, centrados por chasis para evitar saltos por humo o luces)
- **Orden de filas:**
  - **Fila 0 (Estados de daño progresivo):** Col 0 Intacto → Col 1 Daño leve → Col 2 Daño fuerte (cofre doblado + humo) → Col 3 Súper roto (motor expuesto humeando + chispas, listo para explotar)
  - **Fila 1 (Avance hacia adelante / Carretera):** 4 frames en bucle con giro de llantas, rebote de suspensión, faros encendidos y humo del escape
