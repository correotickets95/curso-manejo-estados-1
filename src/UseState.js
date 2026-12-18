import React from 'react';
 
// Componente funcional que recibe la propiedad (prop) name.
// Las llaves permiten extraer directamente name del objeto props.
function UseState({ name }) {
 
  // useState permite crear y administrar estados dentro del componente.
  // error: variable que almacena el estado actual.
  // setError: función utilizada para actualizar ese estado.
  // false: valor inicial del estado.
  const [error, setError] = React.useState(false);
 
  // Creamos un segundo estado para controlar el proceso de carga.
  // loading: indica si el proceso de validación está en ejecución.
  // setLoading: función para actualizar el estado de carga.
  // false: inicialmente no hay ningún proceso de carga.
  const [loading, setLoading] = React.useState(false);
 
  // useEffect permite ejecutar efectos secundarios dentro del componente.
  // En este caso, se utiliza para controlar el proceso de validación.
  React.useEffect(() => {
 
    console.log("Empezando el efecto");
 
    // Verificamos si loading es true.
    // El operador !! convierte el valor en un booleano.
    // Si loading es true, ejecutamos el proceso de validación.
    if (!!loading) {
 
      // setTimeout ejecuta una función después de 3000 milisegundos (3 segundos).
      // Simulamos el tiempo que tarda el proceso de validación.
      setTimeout(() => {
 
        console.log("Haciendo la validacion");
 
        // Finalizamos el proceso de carga.
        // Al cambiar loading a false, se provoca una nueva renderización.
        // Esto también vuelve a ejecutar el efecto porque loading es una dependencia.
        setLoading(false);
 
        console.log("Terminando la validacion");
 
      }, 3000);
    }
 
    console.log("Terminando el efecto");
 
  // Array de dependencias:
  // El efecto se ejecuta al montar el componente y cada vez que loading cambia.
  // Si loading no cambia, el efecto no vuelve a ejecutarse.
  }, [loading]);
 
  return (
    <div>
 
      {/* Mostramos el nombre recibido mediante props. */}
      <h2>Eliminar {name}</h2>
 
      <p>Por favor escribe el código de seguridad</p>
 
      {/* Renderizado condicional:
          El mensaje solamente aparece cuando error es true.
          El operador && permite evaluar una condición antes de mostrar JSX.
      */}
      {error && (
        <p>Error: El código es incorrecto</p>
      )}
 
      {/* Mostramos el mensaje de carga únicamente cuando loading es true. */}
      {loading && (
        <p>Cargando...</p>
      )}
 
      {/* Campo de entrada para escribir el código de seguridad. */}
      <input placeholder='Código de seguridad' />
 
      {/* Evento onClick:
          Al presionar el botón se ejecuta setLoading(true).
          Esto cambia el estado loading y provoca una nueva renderización.
          El cambio también activa el useEffect.
      */}
      <button onClick={() => setLoading(true)}>
        Comprobar
      </button>
 
    </div>
  );
}
 
// Exportamos el componente para poder utilizarlo en otros archivos.
export { UseState };