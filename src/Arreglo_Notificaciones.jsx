function Arreglo_Notificaciones() {

    const notificaciones = ["Notificación 1", "Notificación 2", "Notificación 3"];
    const mostrarNotificaciones = true;

    return (
        <div>
            <h2>Notificaciones</h2>

            {mostrarNotificaciones && notificaciones.length > 0 && (
                <ul>
                    {notificaciones.map((notificacion, index) => (
                        <li key={index}>{notificacion}</li>
                    ))}
                </ul>
            )}

            {(!mostrarNotificaciones || notificaciones.length === 0) && (
                <p>No hay notificaciones</p>
            )}

        </div>
    );
}

export default Arreglo_Notificaciones;
