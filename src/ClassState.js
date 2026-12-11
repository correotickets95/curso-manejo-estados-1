import React from 'react';

class ClassState extends React.Component {
    render() {
        return(
            <div>
                <h2>Eliminar classState</h2>

                <p>Porfvor escribe el código de seguridad</p>

                <input placeholder='Código de suguridad' />
                <button>Comprobar</button>
            </div>
        );
    }
}

export {ClassState};