import ItemCounter from "./shopping-cart/ItemCounter";

interface ItemInCart {
  productName: string; 
  quantity: number;
}

const ItemsinCart: ItemInCart[] = [
  {productName: 'Iphone', quantity: 2000},
  {productName: 'Galaxi', quantity: 1988},
  {productName: 'Xbos', quantity: 6567},
  {productName: 'Laptop', quantity: 767},  
  {productName: 'DesktopPC', quantity: 1289},

]


export default function FirstStepsApp() {
  return (
    <div>
        <h1>Carro de compras</h1>
     {/*    {ItemsinCart.map((item, idx) => (
          <p key={idx}>{item.quantity}</p>
        ))} */}
         {/**No usar indece (idx) como key del element a iterar */}
        {ItemsinCart.map(({productName, quantity}, idx) => (
          <ItemCounter key={idx} name={productName} quantity={quantity}/>
        ))}
       {/*  <ItemCounter name="Nintendo jale" quantity={10}/>
        <ItemCounter name="Xbox" quantity={20}/>
        <ItemCounter name="Play stations" quantity={30}/> */}


        {/* <MyAwesomeApp/> */}
    </div>
  )
}

/**
 * Diferencias entre declarar un componente en React
 * =================================================
 *
 * 1. Declaración como Function Declaration
 * ----------------------------------------
 * export default function ItemCounter() {
 *   return <div>ItemCounter</div>;
 * }
 *
 * - Es una función declarada de manera tradicional.
 * - Tiene un nombre propio (`ItemCounter`) que aparece en herramientas de debug
 *   y en los mensajes de error, incluso si NO lo exportas con ese nombre.
 * - Hoisting: JavaScript "eleva" la declaración, por lo que puede usarse
 *   antes de estar definida en el archivo.
 * - Se suele usar cuando quieres exportar el componente directamente sin asignarlo a una variable.
 * 
 * CARACTERÍSTICAS:
 * 
 * ✅ Hoisting: La función se "eleva" al inicio del módulo.
 *    Puedes usar el componente antes de declararlo en el archivo.
 * 
 * ✅ Export en línea: Exportas mientras declaras, código más conciso.
 * 
 * ✅ Nombre en stack traces: Aparece como "ItemCounter" en errores
 *    y herramientas de debugging, facilitando el rastreo de bugs.
 * 
 * ✅ Sintaxis clásica: Más familiar para desarrolladores que vienen
 *    de JavaScript tradicional.
 * 
 * ⚠️  Solo puede haber UN export default por archivo.
 *
 *
 *
 * 2. Declaración como Function Expression (Arrow Function)
 * --------------------------------------------------------
 * const ItemCounter = () => {
 *   return <div>ItemCounter</div>;
 * }
 * export default ItemCounter;
 *
 * - Es una función anónima asignada a una constante (`const`).
 * - No se eleva (no tiene hoisting), por lo que solo puedes usarla después de definirla.
 * - Más común en proyectos modernos porque:
 *    • Es consistente con cómo declaramos hooks, handlers y otras funciones.
 *    • Hace más fácil aplicar props de tipo genérico en TypeScript.
 * - Necesita una línea extra para exportarla si no se usa inline.
 * * CARACTERÍSTICAS:
 * 
 * ❌ NO hay hoisting: Debes declarar la función ANTES de usarla.
 *    Si intentas referenciar ItemCounter antes de esta línea,
 *    obtendrás un ReferenceError.
 * 
 * ✅ Sintaxis moderna: Arrow functions son más concisas y populares
 *    en el ecosistema React actual.
 * 
 * ✅ Flexibilidad: Puedes exportar la función como named export
 *    antes del export default si necesitas:
 *    export const ItemCounter = () => {...}
 *    export default ItemCounter
 * 
 * ⚠️  this binding: Arrow functions no tienen su propio 'this'
 *    (aunque esto raramente importa en componentes funcionales).
 * 
 * ⚠️  Nombre en debugging: Depende de la asignación a la constante.
 *    Herramientas modernas lo manejan bien, pero en algunos casos
 *    puede aparecer como función anónima.
 *
 *
 * ⚖️ En la práctica:
 * - Ambas son válidas y funcionan igual en React.
 * - Con TypeScript y proyectos modernos, suele preferirse la versión con Arrow Function.
 * - Si quieres claridad inmediata y menos código, la Function Declaration puede ser útil.
 */
