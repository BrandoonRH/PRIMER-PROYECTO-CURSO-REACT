import { useState } from "react";
import "./App.css";
//*https://shefali.dev/react-concepts/?ref=dailydev 📦🌐
function App() {
  const [count, setCount] = useState(10000);

  /* 
  ! useState() 📦🔥
  useState es un Hook de React que te permite agregar una variable de estado a tu componente. 
    
    Agregar estado a un componente
    Actualización de estado con base en el estado anterior
    Actualización de objetos y arrays en el estado
    Evitar recrear el estado inicial
    Reinicio del estado con una key
    Almacenamiento de información de renderizados anteriores
  */

  return (
    <>
      <h1>Hello World</h1>
      <p>This is a paragraph</p>
      {count}
    </>
  );
}

export default App;
