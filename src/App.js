import React from 'react';
 
// Importamos los componentes que vamos a utilizar en App.
import { UseState } from './UseState.js';
import { ClassState } from './ClassState.js';
 
// Importamos los estilos CSS correspondientes a App.
import './App.css';
 
// Componente principal de la aplicación.
// Aquí organizamos y mostramos los componentes secundarios.
function App() {
  return (
    <div className="App">
 
      {/* Componente que demuestra el manejo de estado con useState */}
      <UseState name='UseState' />
 
      {/* Componente que demuestra el manejo de estado mediante clases */}
      <ClassState name='ClassState' />
 
    </div>
  );
}
 
// Exportamos App para que pueda importarse desde otros archivos,
// por ejemplo, desde index.js.
export default App;