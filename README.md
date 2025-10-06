# 🚀 Primer Proyecto del Curso de React con Fernando

¡Cuestionario de Repaso sobre Testing con Vitest y React Testing Library (RTL)!

---

## Preguntas y Respuestas Clave

### Pregunta 1: Función `describe()` en Vitest

**En el contexto de Vitest, ¿cuál es el propósito principal de la función `describe()`?**

**Respuesta:**
**Agrupar** un conjunto de pruebas relacionadas bajo un mismo título, mejorando la **organización** y la **legibilidad** de los resultados en la consola.

---

### Pregunta 2: Diferencia entre `screen` y `container` (RTL)

**Al probar un componente de React, ¿cuál es la diferencia fundamental entre usar `screen` y desestructurar `container` desde la función `render`?**

**Respuesta:**
`container` es un elemento HTML estático del renderizado inicial, mientras que **`screen` siempre apunta al estado actual del DOM** y se actualiza después de los eventos, por lo que es la opción **recomendada** para buscar elementos.

---

### Pregunta 3: Pruebas de Snapshot y Lógica

**Verdadero o Falso:** Una prueba de "snapshot" (`.toMatchSnapshot()`) fallará si se modifica la lógica interna de un componente, aunque el HTML resultante sea exactamente el mismo.

**Respuesta:**
**FALSO**. Las pruebas de Snapshot solo comparan el *output* (el árbol de componentes o el HTML renderizado). Si el HTML es idéntico, la prueba pasa, independientemente de los cambios internos de la lógica.

---

### Pregunta 4: Mocking de Componentes Hijos

**¿Cuál es el propósito principal de "mockear" un componente hijo (por ejemplo, `ItemCounter`) cuando se prueba un componente padre (`FirstStepsApp`)?**

**Respuesta:**
Para **aislar el componente padre** y probar *su propia lógica* (como el mapeo de una lista, el estado o la gestión de eventos) sin ejecutar las dependencias y la lógica interna del componente hijo. Esto asegura que la prueba sea **unitaria**.

---

### Pregunta 5: Simulación de Eventos de Usuario

**Para simular un clic de un usuario en un botón dentro de una prueba, ¿qué herramienta de React Testing Library se utiliza?**

**Respuesta:**
Se utiliza la función `fireEvent.click(buttonElement)` o, preferiblemente, la librería **`user-event`** (`userEvent.click(buttonElement)`) ya que simula eventos de una manera más cercana al comportamiento real del navegador.

---

### Pregunta 6: Cobertura y Calidad de Pruebas

**Verdadero o Falso:** El reporte de cobertura de pruebas (**coverage**) indica qué tan bien está escrita la lógica de las pruebas.

**Respuesta:**
**FALSO**. El *Coverage* solo indica qué **líneas de código se han ejecutado**. No evalúa si las aserciones (las validaciones) son correctas o si la lógica de negocio está bien cubierta.

---

### Pregunta 7: Actualización de Snapshots

**Si una prueba falla porque un "snapshot" no coincide con el renderizado actual, y el cambio en el componente fue intencional y correcto, ¿qué se debe hacer?**

**Respuesta:**
Presionar la tecla **`u`** en la terminal de Vitest para **actualizar el snapshot** guardado con la nueva versión del componente.

---

### Pregunta 8: Limpieza de Mocks

**¿Cuál es el propósito de usar `afterEach(() => { vi.clearAllMocks(); })` en un archivo de pruebas?**

**Respuesta:**
Para asegurar que **cada prueba se ejecute de forma aislada**, limpiando el historial de llamadas de las funciones "mock" y evitando que el uso de un mock en una prueba afecte el resultado de la siguiente.

---

### Pregunta 9: Verificación de Props con Mocks

**Para verificar que un componente "mockeado" fue llamado con un conjunto específico de props (por ejemplo, `{ name: 'Producto A', quantity: 5 }`), ¿Qué "matcher" de Vitest se debe usar?**

**Respuesta:**
El matcher `.toHaveBeenCalledWith({ name: 'Producto A', quantity: 5 })`.

---

### Pregunta 10: Estrategia de Búsqueda de Elementos

**Verdadero o Falso:** La mejor estrategia para buscar un elemento en una prueba es siempre usar un `data-testid` porque es la más robusta y directa.

**Respuesta:**
**FALSO**.

**Explicación:** La jerarquía de consultas recomendada por React Testing Library **prioriza métodos que se asemejan a cómo un usuario encontraría los elementos** (por rol, por texto, por *label*), dejando `getByTestId` como una opción de "escape" para cuando otras consultas no son prácticas.

---

¡Excelente trabajo! Este material te servirá como una referencia concisa sobre los conceptos clave de testing en tu desarrollo con React.
