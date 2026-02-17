function Arreglo_Productos2() {

    const productos = [
        { id: 1, nombre: "televisor", precio: 10000, stock: 5 },
        { id: 2, nombre: "computadora", precio: 20000, stock: 0 },
        { id: 3, nombre: "mouse", precio: 30000, stock: 10 },
    ];

    return (
        <div>
            <h2>Lista de Productos</h2>

            {productos.map((producto) => (
                <div 
                    key={producto.id}
                    style={{
                        border: "1px solid gray",
                        padding: "10px",
                        margin: "10px",
                        borderRadius: "8px"
                    }}
                >
                    <h3>{producto.nombre}</h3>
                    <p>Precio: ${producto.precio.toLocaleString()}</p>

                    <p>
                        Estado: {" "}
                        <span style={{ 
                            color: producto.stock > 0 ? "green" : "red",
                            fontWeight: "bold"
                        }}>
                            {producto.stock > 0 ? "Disponible" : "Agotado"}
                        </span>
                    </p>

                </div>
            ))}
        </div>
    );
}

export default Arreglo_Productos2;
