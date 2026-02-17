const calcularEdad = (anioNacimiento) => {
    const anioActual = new Date().getFullYear();
    return anioActual - anioNacimiento;
};

function Edad() {
    const anioNacimiento1 = 1990;
    const anioNacimiento2 = 1985;
    const anioNacimiento3 = 2000;

    return (
        <div>
            <p>{`La edad aproximada para el año de nacimiento ${anioNacimiento1} es: ${calcularEdad(anioNacimiento1)} años.`}</p>
            <p>{`La edad aproximada para el año de nacimiento ${anioNacimiento2} es: ${calcularEdad(anioNacimiento2)} años.`}</p>
            <p>{`La edad aproximada para el año de nacimiento ${anioNacimiento3} es: ${calcularEdad(anioNacimiento3)} años.`}</p>
        </div>
    );
}

export default Edad;