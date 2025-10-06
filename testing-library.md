
# Guía: Configuración de Testing Library con Vitest y React ⚛️

## 1\. ¿Por Qué Necesito Testing Library (RTL) si ya Tengo Vitest? 🤔

Esta distinción es fundamental para entender el ecosistema de pruebas moderno:

| Herramienta | Tipo | Propósito |
| :--- | :--- | :--- |
| **Vitest** | **Runner** (Ejecutor) | Es el **marco de pruebas** (framework) que maneja: la sintaxis (`describe`, `test`), la ejecución, los Mocks, y los informes. **Vitest no simula un navegador.** |
| **Testing Library (RTL)** | **Utilidad / Filosofía** | Provee los **métodos** (`render`, `screen.getByRole`) para **interactuar** con tus componentes de React simulando las acciones de un **usuario final**. |

**En resumen:** **Vitest** es el motor, y **Testing Library** es el juego de herramientas que te permite simular la interfaz de usuario dentro de ese motor.

-----

## 2\. Guía de Instalación y Configuración ⚙️

### Paso A: Instalación de Testing Library para React

Instala las librerías necesarias para renderizar componentes de React y sus tipos de TypeScript.

```bash
npm install --save-dev @testing-library/react @testing-library/dom @types/react @types/react-dom
```

### Paso B: Instalación del Entorno DOM Simulado (JSDOM)

Como Vitest no simula el navegador por defecto, debemos instalar **JSDOM** para que pueda interpretar y manipular el Document Object Model (DOM) de tus componentes.

```bash
npm install --save-dev jsdom
```

### Paso C: Configuración del Entorno en `vite.config.ts`

Modifica tu archivo de configuración de Vite (que también usa Vitest) para indicarle que use el entorno JSDOM en lugar del entorno Node.js, y activa los globales para una sintaxis de prueba más limpia.

```typescript
// vite.config.ts

import { defineConfig } from 'vitest/config' // 👈 Asegúrate de importar desde 'vitest/config'

import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    // 👈 Sección CLAVE para Testing Library
    environment: 'jsdom', // 👈 Indica a Vitest que use el entorno simulado de navegador
    globals: true         // 👈 Permite usar describe, test, expect, sin necesidad de importarlos
  }
})
```

-----

## 3\. Ejemplo de Prueba de Componente (Component Testing) ✅

Una vez configurado, puedes usar los métodos de Testing Library para renderizar y hacer aserciones sobre el componente.

```typescript
// Por ejemplo, MyAwesomeApp.test.tsx

import { describe, test } from "vitest";
// Importamos las utilidades de renderizado y el objeto screen de Testing Library
import {render, screen} from "@testing-library/react"; 
import MyAwesomeApp from "./MyAwesomeApp";

//? https://testing-library.com/🌐
// El enfoque principal es probar cómo el usuario ve e interactúa con el componente.
describe("MyAwesomeApp", () => {
    test("Ver que esté name y apellido en el renderizado", () => {
        
        // 1. Acto: Renderizar el componente en el entorno JSDOM
        const {container} = render(<MyAwesomeApp/>)
        
        // 👉 Utilería de ayuda: Muestra el HTML renderizado en la consola de tu terminal
        screen.debug()
        
        // 2. Aserción (Ejemplo de uso de screen para buscar elementos)
        // Puedes buscar por texto, rol, etc., siguiendo las buenas prácticas de RTL
        // expect(screen.getByText(/Nombre/i)).toBeDefined(); 
        
        // console.log(container.innerHTML) // menos recomendado que usar screen
            
    })
})
```
