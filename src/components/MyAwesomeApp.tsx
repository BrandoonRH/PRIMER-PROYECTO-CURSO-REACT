import type { CSSProperties } from "react";


const name = "Brandon";
const apellido = "Ramirez";

const arrays = ['lsdmd', 'aklslñm', 'alsam']
const isActive = true;

const object = {
  addre: 'sllsm',
  code: 897
}
/* Es mejor tener las constantes fuera del componente de react para que no formen parte del ciclo de ejecucipón de React  */

const myStylesDos : CSSProperties = { //CSSProperties ayuda  al autocompletado de propiedas CSS
    fontFamily: 'monospace'
}
export default function MyAwesomeApp() {
  return (
    <div data-testid="my-awesome-app">
      <h1 data-testid="name-heading" style={myStylesDos}> {name} </h1>
      <h3>{apellido}</h3>
      <p className="mi-clase">{arrays.join(',    ')}</p>
      {/**Los valores booleanos no generan nada de código interno en react */}
      <p>{isActive ? 'Activo' : 'NO activo'}</p>
      <p>Otro parafo</p>
      <p
        style={{
            color: 'red',
            backgroundColor: 'skyblue',
            fontSize: '80px'
        }}
      >{3 + 3}</p>
      <p>{JSON.stringify(object)}</p>
    </div>
  );
}
