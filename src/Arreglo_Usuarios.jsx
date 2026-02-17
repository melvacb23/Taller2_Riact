import TarjetaUsuario from "./TarjetaUsuario";

function ArregloUsuarios() {

    const usuarios = [
        { id: 1, nombre: "Juan", edad: 25, activo: true },
        { id: 2, nombre: "María", edad: 17, activo: true },
        { id: 3, nombre: "", edad: 30, activo: false },
        { id: 4, nombre: "Pedro", edad: 20, activo: true }
    ];

    function puedeVerDetalle(usuario) {
        return usuario.activo && usuario.edad >= 18;
    }

    return (
        <div>
            <h2>Lista de Usuarios</h2>

            {usuarios.map(usuario => (
                <TarjetaUsuario
                    key={usuario.id}
                    nombre={usuario.nombre}
                    edad={usuario.edad}
                    activo={usuario.activo}
                    mostrarBoton={puedeVerDetalle(usuario)}
                />
            ))}
        </div>
    );
}

export default ArregloUsuarios;
