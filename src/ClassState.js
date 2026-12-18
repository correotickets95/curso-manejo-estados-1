import React from 'react';
import { Loading } from './Loading';
 
// Creamos un componente de clase.
// Extiende React.Component para heredar las funcionalidades de React.
class ClassState extends React.Component {
 
  // El constructor se ejecuta al crear una instancia del componente.
  // Recibe props como parámetro.
  constructor(props) {
 
    // super(props) llama al constructor de la clase padre (React.Component).
    // Es necesario antes de utilizar this dentro del constructor.
    super(props);
 
    // Inicializamos el estado del componente.
    // error comienza con el valor false.
    // loading comienza con el valor false.
    this.state = {
      error: false,
      loading: false,
    };
  }
 
  // componentDidUpdate se ejecuta después de que el componente se actualiza.
  // Por ejemplo, cuando cambia alguno de sus estados mediante setState().
  componentDidUpdate() {
 
    // Mostramos un mensaje en consola cada vez que el componente se actualiza.
    console.log('componentDidUpdate');
 
    // Verificamos si el estado loading es true.
    // Los dos signos de admiración (!!) convierten el valor en un booleano.
    if (!!this.state.loading) {
 
      // setTimeout ejecuta una función después de 3000 milisegundos (3 segundos).
      setTimeout(() => {
 
        // Mostramos en consola que comienza la validación.
        console.log('Haciendo la validacion');
 
        // Actualizamos el estado loading a false.
        // Esto provoca una nueva actualización del componente.
        this.setState({ loading: false });
 
        // Mostramos en consola que terminó la validación.
        console.log('Termino la validacion');
 
      }, 3000);
    }
  }
 
  // El método render() define lo que se mostrará en pantalla.
  render() {
    return (
      <div>
 
        {/* Accedemos a la propiedad name mediante this.props. */}
        <h2>Eliminar {this.props.name}</h2>
 
        <p>Por favor escribe el código de seguridad</p>
 
        {/* Renderizado condicional:
            El mensaje solamente aparece cuando this.state.error es true. */}
        {this.state.error && (
          <p>Error: El código es incorrecto</p>
        )}
 
        {/* Renderizado condicional:
            El componente Loading solamente aparece cuando loading es true. */}
        {this.state.loading && (
          <Loading />
        )}
 
        {/* Campo de entrada para escribir el código de seguridad. */}
        <input placeholder='Código de seguridad' />
 
        {/* Evento onClick:
            Se ejecuta cuando el usuario presiona el botón.
            setState actualiza el estado loading a true.
            React detecta el cambio y vuelve a ejecutar render().
            Posteriormente se ejecuta componentDidUpdate(). */}
        <button
          onClick={() => this.setState({ loading: true })}
        >
          Comprobar
        </button>
 
      </div>
    );
  }
}
 
// Exportamos el componente para utilizarlo en otros archivos.
export { ClassState };