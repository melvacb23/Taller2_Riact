//Cree variables logueado y rol (por ejemplo: "admin", "user"). Muestre: si no 
//está logueado → “Inicie sesión”; si está logueado y rol es "admin" → “Panel 
//Admin”; si está logueado y rol es "user" → “Panel Usuario”. Use ternario 
//anidado o una lógica equivalente. 

function Logeo_Rol() {

    const logueado = true;   // Cambia a false para probar
    const rol = "admin";     // Cambia a "user" para probar

    return (
        <div>
            <h2>Logeo y Rol</h2>

            <p>
                {
                    !logueado
                        ? "Inicie sesión"
                        : rol === "admin"
                            ? "Panel Admin"
                            : "Panel Usuario"
                }
            </p>

        </div>
    );
}

export default Logeo_Rol;
