//Cree un componente Perfil que reciba { nombre, edad, ciudad } por 
//destructuración. Si ciudad viene vacía o undefined, muestre “Ciudad no 
//registrada” usando `
function Perfil({ nombre, edad, ciudad }) {
    return (
        <div>
            <p>{`Nombre: ${nombre}`}</p>
            <p>{`Edad: ${edad}`}</p>
            <p>{`Ciudad: ${ciudad ? ciudad : "Ciudad no registrada"}`}</p>
        </div>
    );
}

export default Perfil;