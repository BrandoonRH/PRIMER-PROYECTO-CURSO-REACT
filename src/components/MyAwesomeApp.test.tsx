import { describe, expect, test } from "vitest";
import {render, screen} from "@testing-library/react";
import MyAwesomeApp from "./MyAwesomeApp";

//? https://testing-library.com/🌐
//https://testing-library.com/docs/react-testing-library/intro  para react ⚛️
//! Necesitamos testing-library para el renderizado de los componentes, para las interacciones con los componentes

describe("MyAwesomeApp", () => {
    test("Ver que este name y apellido en el renderizado", () => {
        
             const {container} = render(<MyAwesomeApp/>)
             
             // !🎯 Usar 'container' y 'querySelector' se considera una mala práctica con RTL.
             // Solo se acepta para:
             // 1. **Testing de regresión:** Cuando migras tests antiguos.
             // 2. **Casos de último recurso:** Cuando NO hay otra manera de acceder al elemento
             //    (por ejemplo, para revisar clases CSS de librerías de terceros).
             // 💡 'container' solo refleja el estado *inicial* después del 'render'. 
             //    No es ideal para simular interacciones o cambios de estado.
             
             const h1 = container.querySelector('h1'); 
             const h3 = container.querySelector('h3'); 

             // expect(1).toBe(2)

             expect(h1?.innerHTML).toContain("Brandon") 
             expect(h3?.innerHTML).toContain("Ramirez")
             
    })
    
    test("Test con screen ", () => {
        render(<MyAwesomeApp/>)
        screen.debug() // Muestra el DOM en la consola
        //! 🚀 Usar 'screen' es la MEJOR PRÁCTICA en Testing Library (RTL).
        // 💡 'screen' siempre está disponible para consultar el DOM *actual* //    y se actualiza automáticamente después de eventos o cambios de estado.
        // 🚨 **¡Importante!** Evita usar 'getByTestId'. RTL recomienda buscar elementos 
        //    como lo haría un usuario (por texto, por rol, etc.) para tener más valor.
        
        // Ejemplo de Búsqueda Recomendada (si el h1 tiene el rol de "heading"):
        // const h1 = screen.getByRole('heading', { name: /Brandon/i }); 
        
        //? Uso de getByTestId (aceptable para casos difíciles, pero no preferido):
        const h1 = screen.getByTestId('name-heading'); 
        
        // screen.debug() // Muestra el DOM en la consola
        
        expect(h1.innerHTML).toContain("Brandon")
    })
    test("Match con snapshot", () => { 
        //snapshot fotofrafia del componente renderizado en ese momento y se usa cuando queremos verificar que 
        // la estructura fisica del componente creado es exactamente igual a la usada previamente
        //el sanpchot es una caracteristica que ofrce vitest
        //usar los snapchots solo en componentes que no van a hacer modificados
        /* const {container} = render(<MyAwesomeApp/>)
        expect(container).toMatchSnapshot() */
        render(<MyAwesomeApp/>)
        expect(screen.getByTestId('my-awesome-app')).toMatchSnapshot()
    })
})

/* 
!   Resumen Rápido sobre Cuándo Usarlos: 🈯
*   Herramienta	                        Cuándo usarla	                                    Por qué
?   screen	                        SIEMPRE que sea posible.	                            Es la forma recomendada por RTL. Consulta el DOM completo de forma dinámica, permitiendo al test "esperar" que los elementos aparezcan después de interacciones o llamadas asíncronas.
?   container	                    NUNCA o como último recurso (ej. para depuración).	    Solo se utiliza para acceder a la estructura cruda (ej. container.querySelector()), lo cual va en contra de la filosofía de RTL de probar desde la perspectiva del usuario. 
*/