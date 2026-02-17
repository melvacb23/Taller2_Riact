//Cree una función mensajeEstado(activo) que devuelva JSX: si activo es true 
//retorna un <span> con “Activo”, si es false retorna un <span> con “Inactivo”. 
//Use esa función dentro del return principal. 
function mensajeEstado(activo) {
    return (
        <span>{activo ? "Activo" : "Inactivo"}</span>
    );
}   

function Estado() {
    const estadoActivo = true; // Cambia a false para probar el estado inactivo 
    return (
        <div>
            <p>El estado actual es: {mensajeEstado(estadoActivo)}</p>
        </div>
    );
}

export default Estado;