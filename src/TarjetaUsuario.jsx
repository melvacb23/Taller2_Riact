function TarjetaUsuario({ nombre, edad, activo, mostrarBoton }) {

  // Si nombre viene vacío o solo con espacios, muestra el texto por defecto
  const nombreFinal = nombre && nombre.trim() !== ""
    ? nombre
    : "Nombre no registrado";

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        margin: "10px",
        borderRadius: "8px",
      }}
    >
      <p><strong>Nombre:</strong> {nombreFinal}</p>
      <p><strong>Edad:</strong> {edad}</p>
      <p><strong>Estado:</strong> {activo ? "Activo" : "Inactivo"}</p>

      {mostrarBoton && <button>Ver detalle</button>}
    </div>
  );
}

export default TarjetaUsuario;

