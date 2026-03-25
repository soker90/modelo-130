# Modelo 130 — Pago fraccionado IRPF

Aplicación de escritorio para cumplimentar y gestionar el **Modelo 130** de la AEAT (pago fraccionado trimestral del IRPF en régimen de Estimación Directa, normal o simplificada).

## Características

- Gestión de múltiples declaraciones por año y trimestre (1T, 2T, 3T, 4T)
- Cálculo automático de todas las casillas derivadas (03, 04, 05, 07, 09, 11, 12, 14, 17, 19)
- La **casilla 05** se calcula automáticamente a partir de los trimestres anteriores del mismo ejercicio guardados en la base de datos
- Las **casillas 15 y 16** se habilitan solo cuando la casilla 14 es positiva
- Avisos de incompatibilidad para la deducción por vivienda habitual (casilla 16)
- Soporte de declaraciones **complementarias** (casilla 18 + número de justificante)
- Indicador del tipo de declaración: A ingresar / A deducir / Negativa / Complementaria
- Configuración de datos del declarante (NIF, nombre, domicilio fiscal)
- Base de datos local SQLite — sin servidor, sin internet
- Impresión / exportación a PDF mediante el sistema operativo

## Estructura del formulario

### Cabecera

NIF · Apellidos y nombre · Ejercicio · Período

### Apartado I — Actividades económicas en Estimación Directa (NO agrícolas)

Importes **acumulados** desde el 1 de enero hasta el fin del trimestre.

| Casilla | Descripción                                                  | Tipo      |
| ------- | ------------------------------------------------------------ | --------- |
| 01      | Ingresos íntegros fiscalmente computables                    | Manual    |
| 02      | Gastos fiscalmente deducibles + amortizaciones + provisiones | Manual    |
| 03      | Rendimiento neto (01 − 02)                                   | Calculada |
| 04      | 20% de 03 si positivo (8% en Ceuta/Melilla)                  | Calculada |
| 05      | Pagos fraccionados de trimestres anteriores del mismo año    | Auto (BD) |
| 06      | Retenciones e ingresos a cuenta acumulados                   | Manual    |
| 07      | Resultado (04 − 05 − 06)                                     | Calculada |

### Apartado II — Actividades agrícolas, ganaderas, forestales y pesqueras en ED

Importes correspondientes **únicamente al trimestre** declarado.

| Casilla | Descripción                                   | Tipo      |
| ------- | --------------------------------------------- | --------- |
| 08      | Ingresos del trimestre                        | Manual    |
| 09      | 2% de 08 (0,8% en Ceuta/Melilla)              | Calculada |
| 10      | Retenciones e ingresos a cuenta del trimestre | Manual    |
| 11      | Resultado (09 − 10)                           | Calculada |

### Apartado III — Total liquidación

| Casilla | Descripción                                                        | Tipo      |
| ------- | ------------------------------------------------------------------ | --------- |
| 12      | Suma de resultados (07 + 11), mínimo 0                             | Calculada |
| 13      | Minoración por RN año anterior                                     | Manual    |
| 14      | Resultado (12 − 13)                                                | Calculada |
| 15      | Resultados negativos de trimestres anteriores (solo si 14 > 0)     | Manual    |
| 16      | Deducción vivienda habitual, límite 660,14 €/trim (solo si 14 > 0) | Manual    |
| 17      | Resultado (14 − 15 − 16)                                           | Calculada |
| 18      | Resultado declaraciones previas (solo complementaria)              | Manual    |
| 19      | **Resultado final** (17 − 18)                                      | Calculada |

## Instalación

### Linux (binario suelto)

Descarga `modelo-130-linux-x86_64` desde la [página de releases](https://github.com/soker90/modelo-130/releases), dale permisos de ejecución y ejecútalo:

```bash
chmod +x modelo-130-linux-x86_64
./modelo-130-linux-x86_64
```

#### Dependencias en Arch Linux

```bash
sudo pacman -S webkit2gtk-4.1 gtk3 libsoup3 sqlite gstreamer \
  libwebp libjxl libavif enchant libsecret hyphen \
  libmanette glycin tinysparql
```

#### Dependencias en Ubuntu/Debian

```bash
sudo apt install libwebkit2gtk-4.1-0 libgtk-3-0 libsoup-3.0-0 \
  libsqlite3-0 libgstreamer1.0-0 libwebp7 libenchant-2-2 \
  libsecret-1-0
```

## Desarrollo

### Requisitos

- [Rust](https://rustup.rs/) (edición 2021)
- [Node.js](https://nodejs.org/) 20+
- [pnpm](https://pnpm.io/)
- Dependencias de sistema para Tauri: ver [prerequisitos oficiales](https://tauri.app/start/prerequisites/)

### Instalación

```bash
pnpm install
```

### Modo desarrollo

```bash
pnpm tauri dev
```

### Build de producción

```bash
pnpm tauri build
```

El binario se genera en `src-tauri/target/release/modelo-130`.

## Stack tecnológico

| Capa          | Tecnología                                                                     |
| ------------- | ------------------------------------------------------------------------------ |
| Shell nativa  | [Tauri 2](https://tauri.app) + Rust                                            |
| Frontend      | [React 19](https://react.dev) + TypeScript                                     |
| Estilos       | [Tailwind CSS 4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) |
| Formularios   | [react-hook-form 7](https://react-hook-form.com) + [Zod 4](https://zod.dev)    |
| Enrutado      | [React Router 7](https://reactrouter.com)                                      |
| Base de datos | SQLite vía [tauri-plugin-sql](https://github.com/tauri-apps/tauri-plugin-sql)  |
| Build         | [Vite 7](https://vitejs.dev)                                                   |

## Licencia

MIT
