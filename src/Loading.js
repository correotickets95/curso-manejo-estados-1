import React from 'react';
 
// Creamos un componente de clase.
// Extiende React.Component para heredar las funcionalidades de React.
class Loading extends React.Component {
 
  // componentWillUnmount se ejecuta justo antes de que el componente
  // sea eliminado del DOM (Document Object Model).
  componentWillUnmount() {
 
    // Mostramos un mensaje en consola cuando el componente se desmonta.
    console.log('componentWillUnmount');
  }
 
  // El método render() define lo que se mostrará en pantalla.
  render() {
    return (
      <p>Cargando...</p>
    );
  }
}
 
// Exportamos el componente para utilizarlo en otros archivos.
export { Loading };