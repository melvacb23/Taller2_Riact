//Cree un componente hijo SaludoUsuario que reciba por props los valores 
//mensaje y nombre. Muestre: “{mensaje}, {nombre}”. Llame el componente 
//desde el padre con 3 combinaciones distintas. 

function Saludo_Usuario({ mensaje, nombre }) {
    return (
        <div>
            <p>{`${mensaje}, ${nombre}`}</p>
        </div>
    );
}

export default Saludo_Usuario;