import { describe, expect, test } from "vitest"; //!https://vitest.dev/ 🌐
import { add, mult, res } from "./math.helper";

/* 

!   Tests y Tests Unitarios 🧪
*    Los tests son un proceso esencial en el desarrollo de software para verificar que el código funciona como se espera. 
     El objetivo principal es encontrar errores (bugs) antes de que el software llegue a los usuarios finales.
*    Un test unitario es el tipo de test más fundamental. Consiste en probar la unidad más pequeña y aislada de código, que suele ser una función, un método o una clase.
*    Características Clave:
?    Aislamiento: Se prueban las unidades de código independientemente del resto del sistema. 
?    Si una función depende de otra, se utiliza una versión simulada o "mock" de esa dependencia para asegurar que el fallo esté en la unidad que se está probando, no en sus dependencias.

?    Velocidad: Los tests unitarios deben ejecutarse rápidamente para poder correrlos con frecuencia (idealmente cada vez que se hace un cambio).

?    Propósito: Garantizar que cada componente individual del software se comporte correctamente según su especificación.

!    Implementar tests unitarios ayuda a prevenir regresiones (que el nuevo código rompa el viejo) y facilita el refactoring y el mantenimiento del código. 
*/

describe("TEST helpers/math.helper", () => {
  describe("Test function add", () => {
    test("Test a la suma", () => {
      //! 1. Arrange (Arrancar)
      const a = 10;
      const b = 20;

      //? 2. Act (Actuar)
      const result = add(a, b);

      //* 3. Assert (Afirmar)
      expect(result).toBe(30);
      expect(result).toEqual(30);
    });
    test("Test a la suma retorna 0 si es un valor negativo", () => {
      //! 1. Arrange (Arrancar)
      const a = 5;
      const b = -10;

      //? 2. Act (Actuar)
      const result = add(a, b);

      //* 3. Assert (Afirmar)
      expect(result).toBe(0);
      expect(result).toEqual(0);
    });
    test("Test a la suma retorna 0 suma negativo más positivo", () => {
      //! 1. Arrange (Arrancar)
      const a = 10;
      const b = -10;

      //? 2. Act (Actuar)
      const result = add(a, b);

      //* 3. Assert (Afirmar)
      expect(result).toBe(0);
      expect(result).toEqual(0);
    });
  });

  describe("Test function res", () => {
    test("Test a la resta", () => {
      const a = 2;
      const b = 2;

      const result = res(a, b);
      expect(result).toEqual(0);
    });
    test("Test a la resta números negativos", () => {
      const a = -2;
      const b = 7;

      const result = res(a, b);
      expect(result).toEqual(-9);
    });
  });

  describe("Test function mult", () => {
    test("Test a la mult", () => {
      const a = 2;
      const b = 2;

      const result = mult(a, b);
      expect(result).toEqual(4);
    });
    test("Test a la mult números negativos", () => {
      const a = -2;
      const b = -2;

      const result = mult(a, b);
      expect(result).toEqual(4);
    });
  });
});


/* 
!   Un Mock (objeto simulado) es una herramienta utilizada en la programación y, sobre todo, en las pruebas unitarias para reemplazar y simular el comportamiento de una dependencia real.
*   Su objetivo principal es aislar la unidad de código que se está probando, de modo que el test se centre únicamente en su lógica, sin depender de sistemas externos 
*   lentos, costosos o inestables (como una base de datos, una API externa o un servicio de correo electrónico).

*   Características Clave de un Mock
?        Aislamiento: Permite probar un módulo o función de forma aislada. Si el código bajo prueba llama a una función de la base de datos, el Mock imita esa llamada para que no
?        sea necesario conectar realmente a la DB.

?        Verificación de Comportamiento: La característica distintiva de un Mock (a diferencia de un Stub) es que tiene expectativas pre-programadas. Después de ejecutar el código, 
?        se puede verificar si se llamó a un método del Mock, cuántas veces se llamó y con qué argumentos.

?        Control: Se configura el Mock para que devuelva valores específicos o incluso lance errores, lo que permite probar escenarios de éxito, 
?        error y casos límite de manera controlada y repetible. 
*/