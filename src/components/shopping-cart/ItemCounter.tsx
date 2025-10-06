import { useState } from "react";

import "./ItemCounter.css";
interface Props {
  name: string;
  quantity?: number;
}

export default function ItemCounter({ name, quantity = 10 }: Props) {
  const [count, setCount] = useState(quantity);

  //setCount(30)//!❌🔴Nooooo Error: Too many re-renders. React limits the number of renders to prevent an infinite loop.

  const handleAdd = () => setCount(count + 1);
  const quitarUno = () => {
    if (count <= 1) return;
    setCount(count - 1);
  };

  /*  const handleClick = () => {
        console.log(`Click en ${name}`)
    } */
  const handleMause = () => {
    console.log(`Click en ${name}`);
  };
  return (
    <section
      /* style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginTop: 10
        }} */
      className="item-row"
    >
      {/**
         * CSS Modules
         * import styles from './Box.module.css';
            export const CssModuleBox: React.FC = () =>
            {
            return <div className={styles.box}>Caja
            con CSS Module</div>;
            };
         */}
      <span
        className="width-text"
        style={{
          color: count === 2000 ? "red" : "blue",
        }}
      >
        {name}
      </span>

      <button onMouseEnter={handleMause} onClick={handleAdd}>
        +1
      </button>

      <span>{count}</span>
      <button onClick={quitarUno}>-1</button>
    </section>
  );
}

/**
 * Props en React
 * ==============
 * - "props" viene de "properties" (propiedades).
 * - Son el mecanismo que tiene React para pasar información de un componente padre a un componente hijo.
 * - Los props son inmutables dentro del componente hijo (no se pueden modificar directamente).
 * - Funcionan como parámetros de una función: el padre los define, el hijo los recibe.
 *
 * Ejemplo:
 * --------
 * function Greeting({ name }) {
 *   return <h1>Hola, {name}!</h1>;
 * }
 *
 * export default function App() {
 *   return <Greeting name="Brandon" />;
 * }
 *
 * En este caso:
 * - El componente <Greeting /> recibe un prop llamado "name".
 * - El valor "Brandon" lo pasa el componente padre (<App />).
 * - Dentro de Greeting, se accede a "name" como si fuera una variable.
 *
 * Beneficio principal:
 * --------------------
 * - Reutilización: Un mismo componente puede personalizarse con diferentes props.
 *   Ejemplo:
 *     <Greeting name="Ana" />
 *     <Greeting name="Luis" />
 *
 * En ambos casos se usa el mismo componente, pero se muestran datos distintos.
 */
